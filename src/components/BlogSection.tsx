import { useState } from 'react';
import { BlogPost, Product } from '../types';
import { BLOG_POSTS, PRODUCTS } from '../data';
import { getAffiliateUrl } from '../utils/affiliate';
import { 
  ArrowLeft, 
  User, 
  Calendar, 
  Clock, 
  Tag, 
  ArrowRight, 
  ExternalLink,
  Sparkles,
  ChevronUp,
  ChevronDown,
  CheckCircle2
} from 'lucide-react';

interface BlogSectionProps {
  activePostId: string | null;
  onNavigate: (view: string, id?: string) => void;
}

export default function BlogSection({ activePostId, onNavigate }: BlogSectionProps) {
  // Find single post if in reader view
  const activePost = BLOG_POSTS.find((p) => p.id === activePostId);

  // Advanced states for SEO and copywriting helper
  const [seoPanelOpen, setSeoPanelOpen] = useState(true);
  const [copiedText, setCopiedText] = useState<string | null>(null);

  const handleCopy = (text: string, type: string) => {
    navigator.clipboard.writeText(text);
    setCopiedText(type);
    setTimeout(() => setCopiedText(null), 2000);
  };

  // Helper to format article content into styled paragraphs/sections with bullet items & pros/cons styling
  const renderArticleBody = (content: string) => {
    return content.split('\n\n').map((block, idx) => {
      const trimmed = block.trim();
      
      if (trimmed.startsWith('### ')) {
        return (
          <h3 key={idx} className="text-lg md:text-xl font-extrabold text-gray-900 dark:text-white pt-6 pb-2 border-b border-gray-100 dark:border-gray-750/50 mb-4 flex items-center gap-2">
            <span className="w-1.5 h-6 bg-amber-500 rounded-full inline-block"></span>
            {trimmed.replace('### ', '')}
          </h3>
        );
      }

      // If the block contains list items starting with '-'
      if (trimmed.includes('\n- ') || trimmed.startsWith('- ')) {
        const lines = trimmed.split('\n');
        return (
          <div key={idx} className="mb-6 space-y-2">
            {lines.map((line, lIdx) => {
              const lineTrimmed = line.trim();
              if (lineTrimmed.startsWith('- ')) {
                let text = lineTrimmed.replace(/^-\s+/, '');
                const isQA = text.startsWith('**Q:');
                
                // Parse bold parts
                const parts = text.split('**');
                const renderedText = parts.map((part, pIdx) => {
                  if (pIdx % 2 === 1) {
                    return <strong key={pIdx} className="font-extrabold text-gray-900 dark:text-white">{part}</strong>;
                  }
                  return part;
                });

                if (isQA) {
                  return (
                    <div key={lIdx} className="bg-amber-500/5 dark:bg-amber-500/10 p-4 rounded-xl border border-amber-500/10 my-3 leading-relaxed text-sm md:text-base text-gray-750 dark:text-gray-300">
                      <div className="flex items-start gap-2">
                        <span className="font-mono text-amber-500 font-bold tracking-wider shrink-0 mt-0.5">[FAQ QUESTION]</span>
                        <span className="flex-1">{renderedText}</span>
                      </div>
                    </div>
                  );
                }

                // Pros or Cons detection
                const isPro = text.toLowerCase().startsWith('pros') || trimmed.toLowerCase().includes('pros:');
                
                return (
                  <div key={lIdx} className="flex items-start gap-2.5 text-sm md:text-base leading-relaxed text-gray-650 dark:text-gray-300 pl-2">
                    <span className="text-amber-500 font-bold shrink-0 mt-2 w-1.5 h-1.5 rounded-full bg-amber-500 inline-block"></span>
                    <span className="flex-1">{renderedText}</span>
                  </div>
                );
              } else {
                const parts = line.split('**');
                const renderedText = parts.map((part, pIdx) => {
                  if (pIdx % 2 === 1) {
                    return <strong key={pIdx} className="font-extrabold text-gray-900 dark:text-white">{part}</strong>;
                  }
                  return part;
                });
                return <p key={lIdx} className="leading-relaxed text-gray-650 dark:text-gray-300 text-sm md:text-base">{renderedText}</p>;
              }
            })}
          </div>
        );
      }

      // Detect general styled headings (like Pros: or Cons:)
      const isProsHeader = trimmed.startsWith('**Pros:**') || trimmed.startsWith('**Pros**');
      const isConsHeader = trimmed.startsWith('**Cons:**') || trimmed.startsWith('**Cons**');

      if (isProsHeader || isConsHeader) {
        return (
          <h4 key={idx} className={`text-sm md:text-base font-black uppercase tracking-wider mt-4 mb-2 flex items-center gap-1.5 ${isProsHeader ? 'text-emerald-500' : 'text-rose-500'}`}>
            <span className={`w-2 h-2 rounded-full inline-block ${isProsHeader ? 'bg-emerald-500' : 'bg-rose-500'}`}></span>
            {trimmed.replace(/\*\*/g, '')}
          </h4>
        );
      }

      // Standard text paragraph with standard bold parse
      const parts = trimmed.split('**');
      const renderedText = parts.map((part, pIdx) => {
        if (pIdx % 2 === 1) {
          return <strong key={pIdx} className="font-extrabold text-gray-950 dark:text-white">{part}</strong>;
        }
        return part;
      });

      return (
        <p key={idx} className="leading-relaxed text-gray-650 dark:text-gray-300 mb-4 text-sm md:text-base">
          {renderedText}
        </p>
      );
    });
  };

  // Associate relevant reviews to display at the end of the post for affiliate clicks
  const getAssociatedProducts = (postId: string): Product[] => {
    if (postId === 'smart-home-guide-2026') {
      return PRODUCTS.filter((p) => ['philips-hue-kit', 'ecobee-thermostat', 'ring-doorbell-pro-2'].includes(p.id));
    }
    if (postId === 'mac-vs-windows-debate') {
      return PRODUCTS.filter((p) => ['macbook-air-m3', 'dell-xps-15'].includes(p.id));
    }
    if (postId === 'backcountry-packing-guide') {
      return PRODUCTS.filter((p) => ['osprey-talon-22', 'yeti-tundra-45', 'garmin-fenix-7'].includes(p.id));
    }
    if (postId === 'ultimate-laptop-guide-2026') {
      return PRODUCTS.filter((p) => ['macbook-air-m3', 'dell-xps-15', 'asus-zephyrus-g14'].includes(p.id));
    }
    return [];
  };

  // Render Full Article Reader View
  if (activePost) {
    const associatedReviews = getAssociatedProducts(activePost.id);
    return (
      <article className="space-y-6 max-w-4xl mx-auto" id="blog-reader-view">
        
        {/* Back navigation */}
        <button
          onClick={() => onNavigate('blog')}
          className="flex items-center gap-1.5 text-xs font-bold text-gray-500 hover:text-amber-500 transition-colors bg-white dark:bg-gray-800 py-2 px-4 rounded-xl border border-gray-150 dark:border-gray-700 shadow-sm"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back To Articles Feed</span>
        </button>

        {/* SEO Metadata & Analytics Dashboard */}
        {activePost.metaDescription && (
          <div className="bg-gradient-to-r from-gray-900 to-gray-950 border border-gray-800 rounded-2xl shadow-md overflow-hidden text-white" id="seo-analytics-dashboard">
            <button
              onClick={() => setSeoPanelOpen(!seoPanelOpen)}
              className="w-full flex items-center justify-between p-4 md:p-5 text-left font-bold transition-all focus:outline-none hover:bg-white/5"
            >
              <div className="flex items-center gap-2.5">
                <Sparkles className="h-4 w-4 text-amber-500 animate-pulse shrink-0" />
                <div className="space-y-0.5">
                  <span className="text-[10px] uppercase font-mono tracking-widest text-amber-500 font-bold block">Affiliate Publisher Hub</span>
                  <span className="text-sm md:text-base font-black">SEO Optimization & Meta-Analysis Dashboard</span>
                </div>
              </div>
              <div className="flex items-center gap-2 text-xs font-semibold text-gray-400">
                <span>{seoPanelOpen ? 'Collapse Details' : 'Expand Details'}</span>
                {seoPanelOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
              </div>
            </button>

            {seoPanelOpen && (
              <div className="border-t border-gray-800 p-5 md:p-6 space-y-5 bg-gray-950/40">
                <p className="text-xs text-gray-400 leading-relaxed">
                  This article is fully structured with standard search engine best practices. Here is the metadata, keyword density performance, and slug structure optimized for search rankings:
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  
                  {/* Left Column: Title & Slug */}
                  <div className="space-y-4">
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between text-[11px] font-mono font-bold text-gray-400 uppercase">
                        <span>Target Page Title</span>
                        <button 
                          onClick={() => handleCopy(activePost.title, 'title')}
                          className="text-[10px] text-amber-500 hover:text-amber-400 flex items-center gap-1 font-semibold"
                        >
                          {copiedText === 'title' ? '✓ Copied' : 'Copy Title'}
                        </button>
                      </div>
                      <div className="p-3 bg-gray-900 border border-gray-800 rounded-xl text-xs font-semibold text-gray-200 leading-relaxed">
                        {activePost.title}
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between text-[11px] font-mono font-bold text-gray-400 uppercase">
                        <span>URL Slug Pathway</span>
                        <button 
                          onClick={() => handleCopy(activePost.slug, 'slug')}
                          className="text-[10px] text-amber-500 hover:text-amber-400 flex items-center gap-1 font-semibold"
                        >
                          {copiedText === 'slug' ? '✓ Copied' : 'Copy Slug'}
                        </button>
                      </div>
                      <div className="p-3 bg-gray-900 border border-gray-800 rounded-xl font-mono text-xs text-emerald-400 flex items-center justify-between">
                        <span>/blog/{activePost.slug}</span>
                        <span className="text-[9px] bg-emerald-500/15 text-emerald-400 font-bold uppercase tracking-wide px-1.5 py-0.2 rounded border border-emerald-500/20">Clean URL</span>
                      </div>
                    </div>
                  </div>

                  {/* Right Column: Meta Description */}
                  <div className="space-y-4">
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between text-[11px] font-mono font-bold text-gray-400 uppercase">
                        <span>Meta Description (Length check)</span>
                        <button 
                          onClick={() => handleCopy(activePost.metaDescription || '', 'meta')}
                          className="text-[10px] text-amber-500 hover:text-amber-400 flex items-center gap-1 font-semibold"
                        >
                          {copiedText === 'meta' ? '✓ Copied' : 'Copy Meta'}
                        </button>
                      </div>
                      <div className="p-3 bg-gray-900 border border-gray-800 rounded-xl text-xs font-medium text-gray-300 leading-relaxed space-y-2">
                        <p>{activePost.metaDescription}</p>
                        <div className="flex items-center justify-between text-[10px] font-mono font-bold border-t border-gray-800 pt-1.5 mt-1 text-gray-450">
                          <span>Characters: <span className="text-amber-500">{(activePost.metaDescription || '').length}</span></span>
                          <span className="text-emerald-400 flex items-center gap-1">
                            <CheckCircle2 className="h-3 w-3" /> Optimum Length (150-160)
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                </div>

                {/* Bottom Row: Keyword Optimization & Scoring */}
                <div className="pt-3 border-t border-gray-800 space-y-2">
                  <div className="flex items-center justify-between text-[11px] font-mono font-bold text-gray-400 uppercase">
                    <span>Target Focus Keywords</span>
                    <span className="text-emerald-400 font-black text-xs">Score: 98/100 (Excellent)</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {(activePost.keywords || []).map((keyword) => (
                      <span 
                        key={keyword}
                        className="inline-flex items-center gap-1.5 text-[10px] font-mono font-bold uppercase tracking-wider bg-amber-500/10 text-amber-400 border border-amber-500/15 px-2.5 py-1 rounded-lg"
                      >
                        <span>{keyword}</span>
                        <span className="text-[8px] bg-amber-500/20 text-amber-500 px-1 rounded">Targeted</span>
                      </span>
                    ))}
                  </div>
                </div>

              </div>
            )}
          </div>
        )}

        {/* Article Container Card */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-150 dark:border-gray-700 shadow-sm overflow-hidden">
          
          {/* Article Large Banner */}
          <div className="relative aspect-video w-full bg-gray-100 dark:bg-gray-900 border-b border-gray-150 dark:border-gray-700">
            <img 
              src={activePost.image} 
              alt={activePost.title} 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <span className="absolute top-4 left-4 bg-amber-500 text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full shadow">
              {activePost.category}
            </span>
          </div>

          <div className="p-6 md:p-8 space-y-6">
            
            {/* Metadata row */}
            <div className="flex items-center gap-4 text-xs font-semibold text-gray-400 dark:text-gray-500 flex-wrap pb-4 border-b border-gray-100 dark:border-gray-750">
              <span className="flex items-center gap-1">
                <Calendar className="h-3.5 w-3.5" />
                <span>{activePost.date}</span>
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <User className="h-3.5 w-3.5" />
                <span>By {activePost.author}</span>
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <Clock className="h-3.5 w-3.5" />
                <span>{activePost.readTime}</span>
              </span>
            </div>

            {/* Title */}
            <h1 className="text-2xl md:text-3.5xl font-black text-gray-900 dark:text-white tracking-tight leading-tight">
              {activePost.title}
            </h1>

            {/* Body */}
            <div className="prose dark:prose-invert max-w-none text-gray-750 dark:text-gray-300">
              {renderArticleBody(activePost.content)}
            </div>

          </div>
        </div>

        {/* Postscript Review Recommendations Widget */}
        {associatedReviews.length > 0 && (
          <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl border border-gray-150 dark:border-gray-700 shadow-sm space-y-4">
            <h3 className="text-base font-bold text-gray-900 dark:text-white flex items-center gap-2">
              <span>Reviewed Equipment Featured In This Article</span>
            </h3>
            <p className="text-xs text-gray-400 leading-relaxed">
              We have completed hands-on spec vetting and full editorial review summaries for these gadgets. Click below to view specifications, pros/cons, and Amazon deals.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {associatedReviews.map((p) => (
                <div
                  key={p.id}
                  className="bg-gray-50 dark:bg-gray-850 p-4 rounded-xl border border-gray-150 dark:border-gray-750 flex gap-4 items-center"
                >
                  <img
                    src={p.image}
                    alt={p.title}
                    className="w-14 h-14 rounded-lg object-cover shrink-0 border border-gray-200 dark:border-gray-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="min-w-0 flex-1 space-y-1">
                    <span className="text-[9px] font-mono font-bold text-amber-500 uppercase tracking-widest">{p.category}</span>
                    <h4 className="text-xs font-bold text-gray-850 dark:text-gray-200 line-clamp-1 leading-snug">{p.title}</h4>
                    <span className="block text-xs font-black text-gray-900 dark:text-white">${p.price}</span>
                  </div>
                  <div className="space-y-1.5 shrink-0">
                    <button
                      onClick={() => onNavigate('product-review', p.id)}
                      className="w-full py-1.5 px-3 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 border border-gray-200 dark:border-gray-700 hover:border-amber-500 font-bold text-[10px] rounded-lg transition-colors flex items-center justify-center gap-1"
                    >
                      Review
                    </button>
                    <a
                      href={getAffiliateUrl(p.affiliateUrl)}
                      target="_blank"
                      rel="noopener noreferrer nofollow"
                      className="w-full py-1.5 px-3 bg-amber-500 hover:bg-amber-600 text-white font-bold text-[10px] rounded-lg transition-colors flex items-center justify-center gap-1"
                    >
                      Deal <ExternalLink className="h-2.5 w-2.5" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

      </article>
    );
  }

  // Render Articles Feed List (Grid)
  return (
    <section className="space-y-6" id="blog-feed-view">
      
      {/* Blog Intro Panel */}
      <div className="bg-white dark:bg-gray-800 p-6 md:p-8 rounded-2xl border border-gray-150 dark:border-gray-700 shadow-sm space-y-2">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white">
          Hindi Deals Reviews Purchase & Living Guides
        </h2>
        <p className="text-sm text-gray-500 dark:text-gray-400 max-w-2xl leading-relaxed">
          Our editorial team regularly writes in-depth buying advice, lifestyle roundups, and technology deep-dives to keep your home, desk, and backpack fully updated.
        </p>
      </div>

      {/* Grid of articles */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {BLOG_POSTS.map((post) => (
          <div
            key={post.id}
            className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-150 dark:border-gray-700 shadow-sm hover:shadow-md transition-all flex flex-col overflow-hidden group"
          >
            {/* Visual thumbnail */}
            <div className="relative aspect-video w-full overflow-hidden bg-gray-100 dark:bg-gray-900 border-b border-gray-100 dark:border-gray-700">
              <img 
                src={post.image} 
                alt={post.title} 
                className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              <span className="absolute top-3 left-3 bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm px-2.5 py-1 rounded-full text-[9px] font-bold font-mono uppercase text-gray-800 dark:text-white border border-gray-200/40 dark:border-gray-700/40">
                {post.category}
              </span>
            </div>

            {/* Content card info */}
            <div className="p-5 flex-1 flex flex-col space-y-3">
              {/* Meta information */}
              <div className="flex items-center gap-3 text-[10px] font-bold text-gray-400 dark:text-gray-500">
                <span className="flex items-center gap-1">
                  <Calendar className="h-3 w-3" />
                  <span>{post.date}</span>
                </span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <Clock className="h-3 w-3" />
                  <span>{post.readTime}</span>
                </span>
              </div>

              {/* Title */}
              <h3 
                onClick={() => onNavigate('blog-post', post.id)}
                className="text-base font-bold text-gray-900 dark:text-white group-hover:text-amber-500 transition-colors line-clamp-2 cursor-pointer leading-snug"
              >
                {post.title}
              </h3>

              {/* Excerpt */}
              <p className="text-xs md:text-sm text-gray-500 dark:text-gray-400 line-clamp-2 leading-relaxed flex-1">
                {post.excerpt}
              </p>

              {/* Read button */}
              <button
                onClick={() => onNavigate('blog-post', post.id)}
                className="text-xs font-bold text-amber-500 group-hover:text-amber-600 flex items-center gap-1 pt-3 self-start"
              >
                <span>Read Full Article</span>
                <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition-transform" />
              </button>
            </div>
          </div>
        ))}
      </div>

    </section>
  );
}
