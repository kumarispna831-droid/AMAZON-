import React, { useState } from 'react';
import { ArrowRight, Mail, Sparkles, Sliders, Laptop, Home, Trees, AlertCircle, ShoppingBag, CheckCircle2 } from 'lucide-react';
import { BLOG_POSTS } from '../data';
import { getAffiliateUrl } from '../utils/affiliate';

interface SidebarProps {
  onNavigate: (view: string, id?: string) => void;
  onSubscribe: (email: string) => void;
  affiliateTag: string;
  onAffiliateTagChange: (tag: string) => void;
}

export default function Sidebar({ onNavigate, onSubscribe, affiliateTag, onAffiliateTagChange }: SidebarProps) {
  const categories = [
    { name: 'Laptops', count: 3, icon: Laptop, color: 'text-blue-500 bg-blue-50 dark:bg-blue-950/40' },
    { name: 'Smart Home', count: 3, icon: Home, color: 'text-purple-500 bg-purple-50 dark:bg-purple-950/40' },
    { name: 'Fitness & Outdoors', count: 3, icon: Trees, color: 'text-emerald-500 bg-emerald-50 dark:bg-emerald-950/40' }
  ];

  const handleSubscribeSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const emailInput = e.currentTarget.elements.namedItem('sidebarEmail') as HTMLInputElement;
    if (emailInput && emailInput.value) {
      onSubscribe(emailInput.value);
      emailInput.value = '';
    }
  };

  return (
    <aside className="space-y-6" id="site-sidebar">
      
      {/* Amazon Associates Tag Controller Widget */}
      <div className="bg-gradient-to-br from-amber-500/10 via-amber-500/5 to-transparent dark:from-amber-500/10 dark:via-gray-900 dark:to-gray-900 p-6 rounded-2xl border border-amber-500/20 shadow-md space-y-4" id="amazon-associates-widget">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 bg-amber-500 rounded-lg flex items-center justify-center shadow-md shadow-amber-500/20 text-white font-black text-sm">
            a
          </div>
          <div>
            <h3 className="text-xs uppercase font-mono tracking-widest text-amber-500 font-bold leading-none">Publisher Dashboard</h3>
            <span className="text-sm font-black text-gray-900 dark:text-white leading-normal block">Amazon Associates Tag</span>
          </div>
        </div>
        
        <p className="text-[11px] text-gray-500 dark:text-gray-400 leading-normal">
          Swap the default tracking tag with your personal affiliate tag. This instantly rewrites all <strong className="font-extrabold text-gray-900 dark:text-white">Buy on Amazon</strong> links across comparison sheets, post tables, and review cards.
        </p>

        <form onSubmit={(e) => {
          e.preventDefault();
          const target = e.currentTarget.elements.namedItem('affiliateInput') as HTMLInputElement;
          if (target) {
            onAffiliateTagChange(target.value);
          }
        }} className="space-y-2">
          <div className="flex gap-2">
            <input
              type="text"
              name="affiliateInput"
              defaultValue={affiliateTag}
              key={affiliateTag}
              placeholder="e.g., yourtag-20"
              className="flex-1 px-3 py-1.5 rounded-xl text-xs bg-white dark:bg-gray-800 border border-gray-250 dark:border-gray-700 font-mono font-bold text-gray-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-amber-500"
            />
            <button
              type="submit"
              className="px-3.5 py-1.5 bg-amber-500 hover:bg-amber-600 text-white text-xs font-black rounded-xl transition-all shadow-md shadow-amber-500/10 hover:shadow-lg shrink-0"
            >
              Apply Tag
            </button>
          </div>
        </form>

        {/* Live Link Verification & Preview */}
        <div className="p-3 bg-gray-50 dark:bg-gray-850 border border-gray-150 dark:border-gray-750/50 rounded-xl space-y-1.5">
          <span className="text-[9px] uppercase font-mono font-bold tracking-wider text-gray-400 dark:text-gray-500 block leading-none">Live URL Injector Test</span>
          <div className="flex items-center justify-between text-[11px] font-medium leading-none">
            <span className="font-mono text-gray-400 dark:text-gray-500 truncate max-w-[120px]">www.amazon.com/dp/...</span>
            <span className="font-mono text-amber-500 font-bold">?tag={affiliateTag}</span>
          </div>
          <a
            href={getAffiliateUrl('https://www.amazon.com/dp/B0CX225D76', affiliateTag)}
            target="_blank"
            rel="noopener noreferrer nofollow"
            className="w-full flex items-center justify-between text-[10px] font-bold text-emerald-600 dark:text-emerald-400 hover:underline pt-1 border-t border-gray-200/50 dark:border-gray-750/50"
          >
            <span className="flex items-center gap-1">
              <CheckCircle2 className="h-3 w-3" /> Verify Live Target Link
            </span>
            <ArrowRight className="h-3 w-3" />
          </a>
        </div>
      </div>

      {/* Category List Widget */}
      <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl border border-gray-150 dark:border-gray-700 shadow-sm">
        <h3 className="text-base font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
          <span>Explore Categories</span>
        </h3>
        <div className="space-y-2">
          {categories.map((cat) => {
            const IconComponent = cat.icon;
            return (
              <button
                key={cat.name}
                onClick={() => onNavigate(`category-${cat.name}`)}
                className="w-full flex items-center justify-between p-2.5 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-750 transition-all text-left group"
              >
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-lg ${cat.color} group-hover:scale-110 transition-transform`}>
                    <IconComponent className="h-4 w-4" />
                  </div>
                  <span className="text-sm font-semibold text-gray-700 dark:text-gray-300 group-hover:text-amber-500 transition-colors">
                    {cat.name}
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="text-xs text-gray-400 font-mono bg-gray-100 dark:bg-gray-700 px-2 py-0.5 rounded-full">
                    {cat.count}
                  </span>
                  <ArrowRight className="h-3 w-3 text-gray-400 opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all" />
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* AI Assistant Quick Callout */}
      <div className="bg-gradient-to-br from-amber-500/10 to-orange-500/10 dark:from-amber-500/5 dark:to-orange-500/5 p-6 rounded-2xl border border-amber-500/20 shadow-sm relative overflow-hidden">
        <div className="absolute top-0 right-0 p-3 opacity-20 transform translate-x-1 translate-y-[-5px]">
          <Sparkles className="h-16 w-16 text-amber-500" />
        </div>
        <h3 className="text-base font-bold text-gray-900 dark:text-white flex items-center gap-2 mb-2">
          <Sparkles className="h-4 w-4 text-amber-500" />
          <span>Shopping Assistant</span>
        </h3>
        <p className="text-xs text-gray-600 dark:text-gray-400 mb-4 leading-relaxed">
          Stuck between a MacBook Air and a Dell XPS? Ask our smart AI Assistant to analyze your work routine and recommend the perfect match!
        </p>
        <button
          onClick={() => onNavigate('ai-assistant')}
          className="w-full py-2 bg-amber-500 hover:bg-amber-600 text-white rounded-xl text-xs font-bold transition-all shadow-md shadow-amber-500/10 hover:shadow-lg flex items-center justify-center gap-2"
        >
          <span>Ask Assistant</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>

      {/* Recent Blog Posts Widget */}
      <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl border border-gray-150 dark:border-gray-700 shadow-sm">
        <h3 className="text-base font-bold text-gray-900 dark:text-white mb-4">
          Latest Buying Tips
        </h3>
        <div className="space-y-4">
          {BLOG_POSTS.slice(0, 3).map((post) => (
            <div 
              key={post.id}
              onClick={() => onNavigate('blog-post', post.id)}
              className="group cursor-pointer flex gap-3 items-start hover:bg-gray-50 dark:hover:bg-gray-750 p-2 rounded-lg transition-all"
            >
              <img 
                src={post.image} 
                alt={post.title} 
                className="w-14 h-14 rounded-lg object-cover shrink-0 border border-gray-200 dark:border-gray-700"
                referrerPolicy="no-referrer"
              />
              <div className="space-y-1 min-w-0">
                <h4 className="text-xs font-bold text-gray-800 dark:text-gray-200 line-clamp-2 leading-snug group-hover:text-amber-500 transition-colors">
                  {post.title}
                </h4>
                <div className="flex items-center gap-2 text-[10px] text-gray-400 dark:text-gray-500 font-medium">
                  <span>{post.date}</span>
                  <span>•</span>
                  <span>{post.readTime}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Newsletter Signup Form Widget */}
      <div className="bg-gray-900 text-white p-6 rounded-2xl border border-gray-850 shadow-sm">
        <h3 className="text-base font-bold flex items-center gap-2 mb-2">
          <Mail className="h-4 w-4 text-amber-500" />
          <span>Save on Smart Gear</span>
        </h3>
        <p className="text-xs text-gray-400 mb-4 leading-relaxed">
          Join our newsletter to receive curated lists of the deepest Amazon tech sales and outdoor equipment coupons weekly. No spam, ever.
        </p>
        <form onSubmit={handleSubscribeSubmit} className="space-y-2.5">
          <input
            type="email"
            id="sidebarEmail"
            name="sidebarEmail"
            required
            placeholder="Your best email address"
            className="w-full px-3.5 py-2 rounded-xl text-xs bg-gray-800 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-amber-500 focus:border-amber-500"
          />
          <button
            type="submit"
            className="w-full py-2 bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold rounded-xl transition-colors"
          >
            Subscribe To Alerts
          </button>
        </form>
      </div>

      {/* FTC Disclaimer Sidebar Card */}
      <div className="bg-gray-50 dark:bg-gray-850 p-5 rounded-2xl border border-gray-200 dark:border-gray-750 text-center">
        <div className="flex justify-center mb-2.5">
          <div className="p-2 rounded-full bg-amber-500/10 text-amber-500">
            <AlertCircle className="h-5 w-5" />
          </div>
        </div>
        <h4 className="text-xs font-bold text-gray-800 dark:text-gray-200 mb-1.5 uppercase tracking-wide">Affiliate Disclaimer</h4>
        <p className="text-[11px] text-gray-500 dark:text-gray-400 leading-relaxed">
          Hindi Deals Reviews is an independent reviewer funded by commissions. Clicking links inside our lists or reviews earns us a fee from Amazon at no cost to you.
        </p>
      </div>

    </aside>
  );
}
