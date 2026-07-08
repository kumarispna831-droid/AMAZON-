import { useState, useRef, useEffect } from 'react';
import { Sparkles, Send, Bot, User, Trash2, ArrowRight, Star, ShoppingBag, Loader2 } from 'lucide-react';
import { Message, Product } from '../types';
import { PRODUCTS } from '../data';

interface AIChatAssistantProps {
  onNavigate: (view: string, id?: string) => void;
}

export default function AIChatAssistant({ onNavigate }: AIChatAssistantProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome-msg',
      role: 'assistant',
      content: "Hello! I am **PickAssist**, your personal AI Shopping Assistant. I have read through our complete reviews database of laptops, smart home systems, and outdoor equipment. \n\nTell me about your daily routine, budget limits, or specific features you are looking for, and I will recommend the absolute best match for you with pros and cons!",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [userInput, setUserInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom of conversation
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const starterPrompts = [
    { text: "Help me choose a laptop for college & light video editing.", icon: "💻" },
    { text: "What is the best smart home gadget for saving power bills?", icon: "⚡" },
    { text: "I need an indestructible camping setup, any advice?", icon: "🏔️" }
  ];

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim() || isLoading) return;

    const userMsgId = 'user-msg-' + Date.now();
    const newUserMessage: Message = {
      id: userMsgId,
      role: 'user',
      content: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, newUserMessage]);
    setUserInput('');
    setIsLoading(true);

    try {
      // Send conversation history + catalog context to backend
      const response = await fetch('/api/ai-chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: [...messages, newUserMessage].map((m) => ({
            role: m.role,
            content: m.content
          })),
          productCatalog: PRODUCTS // Send real catalog details for grounding
        })
      });

      const data = await response.json();

      if (response.ok) {
        setMessages((prev) => [
          ...prev,
          {
            id: 'assistant-msg-' + Date.now(),
            role: 'assistant',
            content: data.text,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            recommendedProducts: data.recommendedProducts || []
          }
        ]);
      } else {
        throw new Error(data.error || 'Server error occurred');
      }
    } catch (error) {
      console.error('Chat error:', error);
      setMessages((prev) => [
        ...prev,
        {
          id: 'error-msg-' + Date.now(),
          role: 'assistant',
          content: "I ran into a connection glitch. Please make sure your server is online or try sending another prompt in a moment!",
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleClearChat = () => {
    setMessages([
      {
        id: 'welcome-msg',
        role: 'assistant',
        content: "Hello! Chat cleared. How can I help you choose your next gadget or gear today?",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ]);
  };

  // Helper to parse markdown-like bold/list lines in a basic, bulletproof way
  const formatMsgContent = (text: string) => {
    return text.split('\n').map((line, idx) => {
      let formattedLine = line;
      
      // Handle bold blocks **text**
      const boldRegex = /\*\*(.*?)\*\*/g;
      const parts = [];
      let lastIndex = 0;
      let match;
      
      while ((match = boldRegex.exec(formattedLine)) !== null) {
        // Add preceding text
        parts.push(formattedLine.substring(lastIndex, match.index));
        // Add bolded text
        parts.push(<strong key={match.index} className="font-extrabold text-gray-900 dark:text-white">{match[1]}</strong>);
        lastIndex = boldRegex.lastIndex;
      }
      parts.push(formattedLine.substring(lastIndex));

      // Handle bullet lines "- " or "* "
      const isBullet = line.trim().startsWith('- ') || line.trim().startsWith('* ');
      if (isBullet) {
        return (
          <li key={idx} className="ml-4 list-disc pl-1 py-0.5 text-gray-750 dark:text-gray-300">
            {parts.length > 0 ? parts : line.substring(2)}
          </li>
        );
      }

      // Handle headings
      if (line.trim().startsWith('### ')) {
        return (
          <h4 key={idx} className="font-extrabold text-sm uppercase tracking-wider text-amber-500 pt-2 pb-1">
            {line.replace('### ', '')}
          </h4>
        );
      }

      return (
        <p key={idx} className="min-h-[1rem] leading-relaxed text-gray-700 dark:text-gray-300 text-sm md:text-base">
          {parts.length > 0 ? parts : line}
        </p>
      );
    });
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-150 dark:border-gray-700 shadow-sm overflow-hidden flex flex-col h-[650px]" id="ai-assistant-container">
      
      {/* Chat header */}
      <div className="bg-gray-900 text-white p-4 flex items-center justify-between border-b border-gray-850">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-500 to-orange-500 flex items-center justify-center shadow-md shadow-amber-500/20">
            <Sparkles className="h-5 w-5 text-white animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-black tracking-tight text-sm">PickAssist</span>
              <span className="text-[9px] font-mono font-bold uppercase tracking-wider bg-amber-500/10 text-amber-400 border border-amber-500/20 px-1.5 py-0.5 rounded">
                Gemini AI Active
              </span>
            </div>
            <span className="block text-[11px] text-gray-400">Your personal affiliate shopping consultant</span>
          </div>
        </div>

        <button
          onClick={handleClearChat}
          className="p-2 text-gray-400 hover:text-rose-500 rounded-lg hover:bg-gray-800 transition-colors"
          title="Clear Conversation"
        >
          <Trash2 className="h-4.5 w-4.5" />
        </button>
      </div>

      {/* Messages Feed View */}
      <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6 bg-gray-50 dark:bg-gray-900/40">
        {messages.map((msg) => {
          const isModel = msg.role === 'assistant';
          return (
            <div
              key={msg.id}
              className={`flex gap-3.5 max-w-[85%] ${
                isModel ? 'mr-auto' : 'ml-auto flex-row-reverse'
              }`}
            >
              {/* Profile Icon */}
              <div className={`w-8.5 h-8.5 rounded-full flex items-center justify-center shrink-0 ${
                isModel 
                  ? 'bg-amber-500 text-white shadow-sm shadow-amber-500/10' 
                  : 'bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-300'
              }`}>
                {isModel ? <Bot className="h-4 w-4" /> : <User className="h-4 w-4" />}
              </div>

              {/* Message Bubble Panel */}
              <div className="space-y-3">
                <div className={`p-4 rounded-2xl shadow-sm text-sm space-y-2 leading-relaxed ${
                  isModel
                    ? 'bg-white dark:bg-gray-800 text-gray-850 dark:text-gray-200 border border-gray-150 dark:border-gray-700 rounded-tl-none'
                    : 'bg-amber-500 text-white rounded-tr-none font-medium'
                }`}>
                  {isModel ? formatMsgContent(msg.content) : msg.content}
                  <span className={`block text-[10px] text-right mt-1 font-semibold select-none ${
                    isModel ? 'text-gray-400' : 'text-amber-100'
                  }`}>
                    {msg.timestamp}
                  </span>
                </div>

                {/* Gemini Recommended Products Row */}
                {isModel && msg.recommendedProducts && msg.recommendedProducts.length > 0 && (
                  <div className="space-y-2 animate-in fade-in slide-in-from-bottom-2 duration-200">
                    <span className="block text-[11px] font-mono font-extrabold text-amber-500 uppercase tracking-widest pl-1">
                      ★ Recommended Shopping Targets:
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {msg.recommendedProducts.map((pId) => {
                        const recProduct = PRODUCTS.find((p) => p.id === pId);
                        if (!recProduct) return null;
                        return (
                          <div
                            key={recProduct.id}
                            className="bg-white dark:bg-gray-800 p-3 rounded-xl border border-gray-150 dark:border-gray-700 flex items-center gap-3 shadow-sm hover:border-amber-500/40 transition-all group"
                          >
                            <img
                              src={recProduct.image}
                              alt={recProduct.title}
                              className="w-12 h-12 rounded-lg object-cover shrink-0 border border-gray-100 dark:border-gray-700"
                              referrerPolicy="no-referrer"
                            />
                            <div className="min-w-0 flex-1">
                              <h5 
                                onClick={() => onNavigate('product-review', recProduct.id)}
                                className="text-xs font-bold text-gray-850 dark:text-gray-200 line-clamp-1 group-hover:text-amber-500 transition-colors cursor-pointer"
                              >
                                {recProduct.title}
                              </h5>
                              <div className="flex items-center gap-2 mt-0.5">
                                <span className="text-[11px] font-black text-gray-900 dark:text-white">${recProduct.price}</span>
                                <div className="flex items-center text-amber-500 text-[10px] font-bold">
                                  <Star className="h-3 w-3 fill-amber-500 shrink-0" />
                                  <span>{recProduct.rating}</span>
                                </div>
                              </div>
                            </div>
                            <button
                              onClick={() => onNavigate('product-review', recProduct.id)}
                              className="p-1.5 rounded-lg bg-gray-50 hover:bg-amber-500 dark:bg-gray-750 dark:hover:bg-amber-500 text-gray-400 hover:text-white transition-colors"
                            >
                              <ArrowRight className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            </div>
          );
        })}

        {/* Loading Bubble Indicator */}
        {isLoading && (
          <div className="flex gap-3 max-w-[85%] mr-auto">
            <div className="w-8.5 h-8.5 rounded-full flex items-center justify-center shrink-0 bg-amber-500 text-white shadow-sm shadow-amber-500/10 animate-spin">
              <Loader2 className="h-4 w-4" />
            </div>
            <div className="p-4 bg-white dark:bg-gray-800 rounded-2xl rounded-tl-none border border-gray-150 dark:border-gray-700 shadow-sm text-sm text-gray-500 dark:text-gray-400 flex items-center gap-2">
              <span>PickAssist is searching our reviews catalog...</span>
            </div>
          </div>
        )}

        <div ref={chatEndRef} />
      </div>

      {/* Suggestion Chips Box */}
      {messages.length === 1 && (
        <div className="px-4 py-2 bg-gray-50 dark:bg-gray-900/20 border-t border-gray-150 dark:border-gray-750 flex gap-2 overflow-x-auto select-none shrink-0 scrollbar-none">
          {starterPrompts.map((chip, i) => (
            <button
              key={i}
              onClick={() => handleSendMessage(chip.text)}
              className="px-3.5 py-1.5 bg-white dark:bg-gray-800 hover:bg-amber-50 dark:hover:bg-amber-950/20 text-gray-700 dark:text-gray-300 hover:text-amber-500 dark:hover:text-amber-400 border border-gray-200 dark:border-gray-700 text-xs font-bold rounded-full transition-all flex items-center gap-1.5 shrink-0 shadow-sm"
            >
              <span>{chip.icon}</span>
              <span>{chip.text}</span>
            </button>
          ))}
        </div>
      )}

      {/* Input panel */}
      <div className="p-4 bg-white dark:bg-gray-800 border-t border-gray-150 dark:border-gray-700 shrink-0">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSendMessage(userInput);
          }}
          className="flex gap-2"
        >
          <input
            type="text"
            value={userInput}
            onChange={(e) => setUserInput(e.target.value)}
            disabled={isLoading}
            placeholder="Ask about specs, pros/cons, or comparisons..."
            className="flex-1 px-4 py-2.5 rounded-xl border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-850 text-gray-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-colors disabled:opacity-50"
          />
          <button
            type="submit"
            disabled={!userInput.trim() || isLoading}
            className="p-2.5 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white rounded-xl transition-all shadow shadow-amber-500/20 hover:shadow-md disabled:opacity-50 shrink-0 flex items-center justify-center w-11 h-11"
          >
            <Send className="h-4.5 w-4.5" />
          </button>
        </form>
      </div>

    </div>
  );
}
