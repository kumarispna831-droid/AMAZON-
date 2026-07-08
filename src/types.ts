export interface Product {
  id: string;
  title: string;
  slug: string;
  category: string;
  price: number;
  rating: number;
  reviewCount: number;
  image: string;
  description: string;
  longDescription: string;
  specs: Record<string, string>;
  pros: string[];
  cons: string[];
  affiliateUrl: string;
  isFeatured: boolean;
  popularScore: number;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  date: string;
  author: string;
  category: string;
  image: string;
  readTime: string;
  metaDescription?: string;
  keywords?: string[];
}

export interface FAQItem {
  question: string;
  answer: string;
  category: string;
}

export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  recommendedProducts?: string[]; // list of product IDs recommended by AI
}
