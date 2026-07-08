import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

// Initialize the Gemini API client
const apiKey = process.env.GEMINI_API_KEY;
let ai: GoogleGenAI | null = null;

if (apiKey) {
  ai = new GoogleGenAI({
    apiKey: apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      }
    }
  });
} else {
  console.warn("GEMINI_API_KEY environment variable is not defined. AI Assistant will run in fallback/mock mode.");
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Middleware to parse JSON
  app.use(express.json());

  // API endpoint for AI Buyer's Assistant (Gemini)
  app.post("/api/ai-chat", async (req, res) => {
    try {
      const { messages, productCatalog } = req.body;

      if (!messages || !Array.isArray(messages)) {
        return res.status(400).json({ error: "Invalid messages payload" });
      }

      if (!ai) {
        // Return structured mock assistant response if Gemini API Key is missing
        return res.json({
          text: "I am running in offline demo mode since the API key is not configured. Based on your request, I highly recommend checking out our Featured Products! The Apple MacBook Air M3 is excellent for daily productivity, while the Garmin Fenix 7 Pro Sapphire Solar is unmatched for fitness and trail adventures. Let me know if you would like me to explain any specific features!",
          recommendedProducts: ["macbook-air-m3", "garmin-fenix-7"]
        });
      }

      // Build context of the affiliate product database to ground Gemini
      const catalogContext = productCatalog && Array.isArray(productCatalog) 
        ? productCatalog.map((p: any) => `
- ID: ${p.id}
  Title: ${p.title}
  Category: ${p.category}
  Price: $${p.price}
  Rating: ${p.rating} / 5 (${p.reviewCount} reviews)
  Summary: ${p.description}
  Pros: ${p.pros.join(", ")}
  Cons: ${p.cons.join(", ")}
`).join("\n")
        : "No products currently available in database.";

      const systemInstruction = `You are "PickAssist", the brilliant and helpful AI Shopping Assistant for our Product Review & Comparison Hub.
Your task is to analyze the user's requirements, answer their questions objectively, and guide them to the absolute best purchases from our curated product database.

Here is the exact catalog of affiliate products we have available. You MUST ONLY recommend products from this list when recommending specific items:
${catalogContext}

IMPORTANT GUIDELINES:
1. Always maintain a professional, helpful, objective, and warm tone.
2. Be honest about product pros and cons. Do not overhype.
3. Recommend specific product IDs from the list when appropriate.
4. If a user asks a question about general topics (e.g., smart home setups, outdoor packing, creative setups), try to tie in your advice to our products.
5. In your response, return a JSON object with:
   - "text": Your rich markdown-formatted conversational response to the user.
   - "recommendedProducts": An array of product IDs (strings) from the catalog that are highly relevant to their prompt. If none apply, return an empty array.

Return format must be valid JSON matching this schema:
{
  "text": "Your markdown-formatted message here...",
  "recommendedProducts": ["product-id-1", "product-id-2"]
}`;

      // Format conversation history for Gemini API
      // We map roles to "user" and "model" (Gemini expected)
      const formattedContents = messages.map((m: any) => ({
        role: m.role === "user" ? "user" : "model",
        parts: [{ text: m.content }]
      }));

      // Call Gemini 3.5 Flash with responseSchema for structured JSON output
      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: formattedContents,
        config: {
          systemInstruction: systemInstruction,
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              text: {
                type: Type.STRING,
                description: "The detailed conversational reply to the user in clean Markdown."
              },
              recommendedProducts: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: "Array of product ID strings that directly match the recommendations made in the text."
              }
            },
            required: ["text", "recommendedProducts"]
          }
        }
      });

      const responseText = response.text;
      if (!responseText) {
        throw new Error("Empty response received from Gemini");
      }

      const parsedResponse = JSON.parse(responseText.trim());
      res.json(parsedResponse);

    } catch (error: any) {
      console.error("Gemini API Error in /api/ai-chat:", error);
      res.status(500).json({ 
        error: "AI service is temporarily unavailable.", 
        details: error.message 
      });
    }
  });

  // Mock contact form endpoint
  app.post("/api/contact", (req, res) => {
    const { name, email, subject, message } = req.body;
    if (!name || !email || !message) {
      return res.status(400).json({ error: "Required fields are missing." });
    }
    console.log(`Received Contact Form Submission:`, { name, email, subject, message });
    return res.json({ success: true, message: "Thank you for contacting us! We will get back to you within 24 hours." });
  });

  // Vite integration
  if (process.env.NODE_ENV !== "production") {
    console.log("Starting server in development mode with Vite HMR middleware...");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    console.log("Starting server in production mode serving static assets...");
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Express server is successfully running at http://localhost:${PORT}`);
  });
}

startServer();
