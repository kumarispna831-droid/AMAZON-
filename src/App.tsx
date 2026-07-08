import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sparkles, 
  ArrowRight, 
  Flame, 
  Tag, 
  ShieldCheck, 
  AlertCircle, 
  Layers, 
  Info,
  Search,
  Bell,
  X,
  CheckCircle,
  Sliders,
  Laptop,
  Home as HomeIcon,
  Trees,
  Percent,
  TrendingUp,
  BookOpen,
  ShoppingBag
} from 'lucide-react';

import Header from './components/Header';
import Footer from './components/Footer';
import Sidebar from './components/Sidebar';
import ProductCard from './components/ProductCard';
import ProductReview from './components/ProductReview';
import ComparisonTable from './components/ComparisonTable';
import BlogSection from './components/BlogSection';
import FAQSection from './components/FAQSection';
import ContactForm from './components/ContactForm';
import LegalPages from './components/LegalPages';
import AIChatAssistant from './components/AIChatAssistant';
import GoogleDrivePortal from './components/GoogleDrivePortal';

import { PRODUCTS, BLOG_POSTS } from './data';
import { Product } from './types';
import { getSavedAffiliateTag, saveAffiliateTag, getAffiliateUrl } from './utils/affiliate';

export default function App() {
  // Navigation State
  const [view, setView] = useState<string>('home'); // home, category-*, product-review, compare-matrix, blog, blog-post, faq, contact, about, privacy, terms, search-results
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);
  const [selectedBlogPostId, setSelectedBlogPostId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>('');
  
  // Amazon Affiliate Tracking State
  const [affiliateTag, setAffiliateTag] = useState<string>(() => getSavedAffiliateTag());

  const handleAffiliateTagChange = (newTag: string) => {
    saveAffiliateTag(newTag);
    setAffiliateTag(newTag);
    
    // Show premium notification
    setNotification({
      show: true,
      type: 'success',
      message: `Amazon tracking tag updated! All live Buy buttons now inject: ?tag=${newTag}`
    });
    setTimeout(() => {
      setNotification((prev) => ({ ...prev, show: false }));
    }, 5000);
  };
  
  // Notification Banner States
  const [notification, setNotification] = useState<{
    show: boolean;
    type: 'success' | 'info';
    message: string;
  }>({ show: false, type: 'info', message: '' });

  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [view, selectedProductId, selectedBlogPostId]);

  const handleNavigate = (newView: string, id?: string) => {
    if (newView.startsWith('category-')) {
      setView(newView);
      setSelectedProductId(null);
      setSelectedBlogPostId(null);
    } else if (newView === 'product-review') {
      setSelectedProductId(id || null);
      setView('product-review');
    } else if (newView === 'blog-post') {
      setSelectedBlogPostId(id || null);
      setView('blog-post');
    } else {
      setView(newView);
      setSelectedProductId(null);
      setSelectedBlogPostId(null);
    }
  };

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    setView('search-results');
  };

  const handleSubscribe = (email: string) => {
    setNotification({
      show: true,
      type: 'success',
      message: `Successfully joined! We will send prime smart gear discount alerts to: ${email}`
    });
    setTimeout(() => {
      setNotification((prev) => ({ ...prev, show: false }));
    }, 5000);
  };

  // Helper to extract category products
  const getCategoryFromView = (): string => {
    if (view.startsWith('category-')) {
      return view.replace('category-', '');
    }
    return '';
  };

  const activeCategory = getCategoryFromView();
  const categoryProducts = activeCategory 
    ? PRODUCTS.filter((p) => p.category.toLowerCase() === activeCategory.toLowerCase())
    : [];

  // Filtered search products
  const searchedProducts = searchQuery 
    ? PRODUCTS.filter((p) => 
        p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.description.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : [];

  const featuredProducts = PRODUCTS.filter((p) => p.isFeatured);
  const nonFeaturedProducts = PRODUCTS.filter((p) => !p.isFeatured);

  // Determine if the current view should be wrapped in standard 2-column sidebar grid or full-width
  const isFullWidthView = [
    'compare-matrix', 
    'ai-assistant', 
    'contact', 
    'about', 
    'privacy', 
    'terms',
    'google-drive'
  ].includes(view);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-gray-100 flex flex-col font-sans transition-colors duration-200">
      
      {/* Sticky Header */}
      <Header 
        onNavigate={handleNavigate} 
        onSearch={handleSearch} 
        activeView={view} 
      />

      {/* Floating Action Notifications */}
      <AnimatePresence>
        {notification.show && (
          <motion.div 
            initial={{ opacity: 0, y: -50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            className="fixed top-20 right-4 z-50 max-w-sm w-full"
            id="floating-notification"
          >
            <div className="bg-white dark:bg-gray-900 border border-gray-150 dark:border-gray-800 p-4 rounded-xl shadow-xl flex items-start gap-3">
              <CheckCircle className="h-5 w-5 text-emerald-500 shrink-0 mt-0.5" />
              <div className="flex-1 space-y-1">
                <span className="block font-bold text-xs text-gray-900 dark:text-white">Newsletter Active</span>
                <p className="text-xs text-gray-500 dark:text-gray-400 leading-normal">{notification.message}</p>
              </div>
              <button 
                onClick={() => setNotification((prev) => ({ ...prev, show: false }))}
                className="p-1 rounded text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Container Wrapper */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Full-width interactive layouts */}
        {isFullWidthView ? (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="w-full"
          >
            {view === 'compare-matrix' && <ComparisonTable onNavigate={handleNavigate} />}
            {view === 'ai-assistant' && <AIChatAssistant onNavigate={handleNavigate} />}
            {view === 'google-drive' && <GoogleDrivePortal />}
            {view === 'contact' && <ContactForm />}
            {view === 'about' && <LegalPages pageType="about" />}
            {view === 'privacy' && <LegalPages pageType="privacy" />}
            {view === 'terms' && <LegalPages pageType="terms" />}
          </motion.div>
        ) : (
          /* Responsive 2-column sidebar layout for listings & feeds */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Primary content feed - Left */}
            <div className="lg:col-span-8 space-y-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={view + (selectedProductId || '') + (selectedBlogPostId || '')}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                >
                  
                  {/* Home Layout */}
                  {view === 'home' && (
                    <div className="space-y-10">


                      {/* Editorial Quality Badges */}
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <div className="bg-white dark:bg-gray-800 p-4 rounded-xl border border-gray-150 dark:border-gray-700 shadow-sm flex items-start gap-3">
                          <div className="p-2 bg-blue-500/10 text-blue-500 rounded-lg shrink-0">
                            <Laptop className="h-4.5 w-4.5" />
                          </div>
                          <div className="space-y-0.5">
                            <span className="block font-bold text-xs text-gray-800 dark:text-gray-200">Tech & Computing</span>
                            <span className="block text-[11px] text-gray-500 dark:text-gray-400 leading-normal">Laptops, workspaces, and pro creator workstations.</span>
                          </div>
                        </div>
                        <div className="bg-white dark:bg-gray-800 p-4 rounded-xl border border-gray-150 dark:border-gray-700 shadow-sm flex items-start gap-3">
                          <div className="p-2 bg-purple-500/10 text-purple-500 rounded-lg shrink-0">
                            <HomeIcon className="h-4.5 w-4.5" />
                          </div>
                          <div className="space-y-0.5">
                            <span className="block font-bold text-xs text-gray-800 dark:text-gray-200">Smart Home Gear</span>
                            <span className="block text-[11px] text-gray-500 dark:text-gray-400 leading-normal">Connected lighting, safety monitors, and smart thermostats.</span>
                          </div>
                        </div>
                        <div className="bg-white dark:bg-gray-800 p-4 rounded-xl border border-gray-150 dark:border-gray-700 shadow-sm flex items-start gap-3">
                          <div className="p-2 bg-emerald-500/10 text-emerald-500 rounded-lg shrink-0">
                            <Trees className="h-4.5 w-4.5" />
                          </div>
                          <div className="space-y-0.5">
                            <span className="block font-bold text-xs text-gray-800 dark:text-gray-200">Fitness & Outdoors</span>
                            <span className="block text-[11px] text-gray-500 dark:text-gray-400 leading-normal">Survival wear, multi-band GPS, and rotomolded ice chests.</span>
                          </div>
                        </div>
                      </div>

                      {/* Best Deals Shelf */}
                      <div className="space-y-4">
                        <div className="flex items-center justify-between pb-2 border-b border-gray-200 dark:border-gray-800">
                          <h2 className="text-lg font-black text-gray-900 dark:text-white flex items-center gap-2">
                            <Percent className="h-5 w-5 text-emerald-500" />
                            <span>Today's Best Amazon Prime Deals</span>
                          </h2>
                          <span className="text-[10px] font-mono font-bold uppercase tracking-wider bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded animate-pulse">
                            Live Price Feeds
                          </span>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                          {[
                            {
                              id: 'macbook-air-m3',
                              title: 'Apple MacBook Air 13-inch (M3)',
                              price: 1099,
                              listPrice: 1249,
                              image: 'https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?w=600&auto=format&fit=crop&q=80',
                              saving: 150,
                              percent: 12,
                              affiliateUrl: 'https://www.amazon.com/dp/B0CX225D76?tag=yourtag-20'
                            },
                            {
                              id: 'philips-hue-kit',
                              title: 'Philips Hue Starter Kit (4 Bulbs)',
                              price: 199,
                              listPrice: 229,
                              image: 'https://images.unsplash.com/photo-1550985616-10810253b84d?w=600&auto=format&fit=crop&q=80',
                              saving: 30,
                              percent: 13,
                              affiliateUrl: 'https://www.amazon.com/dp/B095K7S8ST?tag=yourtag-20'
                            },
                            {
                              id: 'ecobee-thermostat',
                              title: 'Ecobee Smart Thermostat Premium',
                              price: 249,
                              listPrice: 289,
                              image: 'https://images.unsplash.com/photo-1595853035070-59a39fe84de3?w=600&auto=format&fit=crop&q=80',
                              saving: 40,
                              percent: 14,
                              affiliateUrl: 'https://www.amazon.com/dp/B09Y29C8S3?tag=yourtag-20'
                            }
                          ].map((deal) => (
                            <div 
                              key={deal.id} 
                              className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-150 dark:border-gray-700 p-4 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col relative group overflow-hidden"
                            >
                              <div className="absolute top-3 left-3 bg-emerald-500 text-white font-bold text-[10px] uppercase tracking-wider px-2 py-0.5 rounded z-10 shadow-sm">
                                Save {deal.percent}%
                              </div>
                              <div className="aspect-video w-full rounded-xl overflow-hidden bg-gray-50 dark:bg-gray-900 border border-gray-100 dark:border-gray-750 mb-3">
                                <img 
                                  src={deal.image} 
                                  alt={deal.title} 
                                  className="w-full h-full object-cover group-hover:scale-104 transition-transform duration-300"
                                  referrerPolicy="no-referrer"
                                />
                              </div>
                              <h3 
                                onClick={() => handleNavigate('product-review', deal.id)}
                                className="text-xs font-bold text-gray-850 dark:text-gray-100 line-clamp-1 hover:text-amber-500 transition-colors cursor-pointer"
                              >
                                {deal.title}
                              </h3>
                              <div className="flex items-baseline gap-2 mt-1 mb-3">
                                <span className="text-base font-black text-gray-900 dark:text-white">${deal.price}</span>
                                <span className="text-xs text-gray-400 line-through">${deal.listPrice}</span>
                                <span className="text-[10px] font-bold text-emerald-500 font-mono">(${deal.saving} Off)</span>
                              </div>
                              <div className="mt-auto grid grid-cols-2 gap-2">
                                <button
                                  onClick={() => handleNavigate('product-review', deal.id)}
                                  className="py-1.5 bg-gray-50 hover:bg-gray-100 dark:bg-gray-850 dark:hover:bg-gray-750 border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-200 font-bold text-[10px] rounded-lg transition-colors text-center"
                                >
                                  Read Specs
                                </button>
                                <a
                                  href={getAffiliateUrl(deal.affiliateUrl)}
                                  target="_blank"
                                  rel="noopener noreferrer nofollow"
                                  className="py-1.5 bg-amber-500 hover:bg-amber-600 text-white font-bold text-[10px] rounded-lg transition-colors flex items-center justify-center gap-1 shadow-sm shadow-amber-500/15"
                                >
                                  <span>View Deal</span>
                                  <ShoppingBag className="h-3 w-3" />
                                </a>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Editor's Featured Choices List */}
                      <div className="space-y-4">
                        <div className="flex items-center justify-between pb-2 border-b border-gray-200 dark:border-gray-800">
                          <h2 className="text-lg font-black text-gray-900 dark:text-white flex items-center gap-2">
                            <Flame className="h-5 w-5 text-amber-500 fill-amber-500" />
                            <span>Featured Product Reviews</span>
                          </h2>
                          <button
                            onClick={() => handleNavigate('compare-matrix')}
                            className="text-xs font-bold text-amber-500 hover:text-amber-600 flex items-center gap-1"
                          >
                            <span>Compare All Side-by-Side</span>
                            <ArrowRight className="h-3 w-3" />
                          </button>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          {featuredProducts.map((p) => (
                            <ProductCard 
                              key={p.id} 
                              product={p} 
                              onNavigate={handleNavigate} 
                            />
                          ))}
                        </div>
                      </div>

                      {/* Remaining Products Shelf */}
                      <div className="space-y-4">
                        <h2 className="text-lg font-black text-gray-900 dark:text-white pb-2 border-b border-gray-200 dark:border-gray-800">
                          Latest Verified Reviews
                        </h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          {nonFeaturedProducts.map((p) => (
                            <ProductCard 
                              key={p.id} 
                              product={p} 
                              onNavigate={handleNavigate} 
                            />
                          ))}
                        </div>
                      </div>

                      {/* Curated Buying Guides Section */}
                      <div className="space-y-4 pt-2">
                        <div className="flex items-center justify-between pb-2 border-b border-gray-200 dark:border-gray-800">
                          <h2 className="text-lg font-black text-gray-900 dark:text-white flex items-center gap-2">
                            <BookOpen className="h-5 w-5 text-amber-500" />
                            <span>Expert Buying Guides & Lifestyle Articles</span>
                          </h2>
                          <button
                            onClick={() => handleNavigate('blog')}
                            className="text-xs font-bold text-amber-500 hover:text-amber-600 flex items-center gap-1"
                          >
                            <span>View All Guides</span>
                            <ArrowRight className="h-3 w-3" />
                          </button>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                          {BLOG_POSTS.slice(0, 2).map((post) => (
                            <div 
                              key={post.id} 
                              className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-150 dark:border-gray-700 shadow-sm overflow-hidden flex flex-col group hover:shadow-md transition-all duration-300"
                            >
                              <div className="relative aspect-video w-full overflow-hidden bg-gray-50 dark:bg-gray-900">
                                <img 
                                  src={post.image} 
                                  alt={post.title} 
                                  className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-300"
                                  referrerPolicy="no-referrer"
                                />
                                <span className="absolute top-3 left-3 bg-white/95 dark:bg-gray-900/95 backdrop-blur-sm border border-gray-200/50 dark:border-gray-700/50 text-[9px] font-bold font-mono px-2 py-0.5 rounded-full text-gray-800 dark:text-white uppercase">
                                  {post.category}
                                </span>
                              </div>
                              <div className="p-4 space-y-2 flex-1 flex flex-col">
                                <span className="block text-[10px] text-gray-400 font-bold">{post.date} • {post.readTime}</span>
                                <h3 
                                  onClick={() => handleNavigate('blog-post', post.id)}
                                  className="text-xs font-black text-gray-900 dark:text-white hover:text-amber-500 transition-colors cursor-pointer line-clamp-1"
                                >
                                  {post.title}
                                </h3>
                                <p className="text-xs text-gray-500 dark:text-gray-400 line-clamp-2 leading-relaxed flex-1">
                                  {post.excerpt}
                                </p>
                                <button
                                  onClick={() => handleNavigate('blog-post', post.id)}
                                  className="text-[11px] font-bold text-amber-500 hover:text-amber-600 flex items-center gap-1 self-start pt-2"
                                >
                                  <span>Read Guide</span>
                                  <ArrowRight className="h-3 w-3" />
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Homepage Premium Newsletter Strip */}
                      <div className="bg-gradient-to-r from-amber-500/10 to-orange-500/10 rounded-3xl p-6 border border-amber-500/15 flex flex-col md:flex-row items-center justify-between gap-6">
                        <div className="space-y-1 text-center md:text-left">
                          <h3 className="text-base font-black text-gray-900 dark:text-white flex items-center justify-center md:justify-start gap-1.5">
                            <Bell className="h-4 w-4 text-amber-500 animate-bounce" />
                            <span>Subscribe to Prime Gear Alerts</span>
                          </h3>
                          <p className="text-xs text-gray-500 dark:text-gray-400 max-w-md leading-relaxed">
                            Never miss a flash sale or price mistake. We scan Amazon daily and alert you immediately when premium tested laptops or smart devices hit historically low prices.
                          </p>
                        </div>
                        <form 
                          onSubmit={(e) => {
                            e.preventDefault();
                            const form = e.currentTarget;
                            const input = form.elements.namedItem('homeEmail') as HTMLInputElement;
                            if (input && input.value) {
                              handleSubscribe(input.value);
                              form.reset();
                            }
                          }}
                          className="flex w-full md:w-auto max-w-sm gap-2"
                        >
                          <input 
                            name="homeEmail"
                            type="email" 
                            required
                            placeholder="your.email@gmail.com"
                            className="flex-1 px-4 py-2.5 rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white text-xs focus:outline-none focus:ring-2 focus:ring-amber-500"
                          />
                          <button 
                            type="submit"
                            className="px-5 py-2.5 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-bold text-xs rounded-xl transition-all shadow-md shadow-amber-500/10"
                          >
                            Subscribe
                          </button>
                        </form>
                      </div>

                    </div>
                  )}

                  {/* Category Layout */}
                  {view.startsWith('category-') && (
                    <div className="space-y-6">
                      <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl border border-gray-150 dark:border-gray-700 shadow-sm flex items-center justify-between flex-wrap gap-4">
                        <div>
                          <nav className="flex items-center gap-2 text-xs font-semibold text-gray-400 mb-1">
                            <button onClick={() => handleNavigate('home')} className="hover:text-amber-500">Home</button>
                            <span>/</span>
                            <span>Categories</span>
                          </nav>
                          <h1 className="text-xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
                            <span>Browse category:</span>
                            <span className="text-amber-500 font-extrabold">{activeCategory}</span>
                          </h1>
                        </div>
                        <button
                          onClick={() => handleNavigate('compare-matrix')}
                          className="py-1.5 px-3 bg-amber-500/10 hover:bg-amber-500/20 text-amber-600 dark:text-amber-400 rounded-lg text-xs font-bold border border-amber-500/20 flex items-center gap-1"
                        >
                          <Sliders className="h-3.5 w-3.5" />
                          <span>Compare Category Items</span>
                        </button>
                      </div>

                      {categoryProducts.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          {categoryProducts.map((p) => (
                            <ProductCard 
                              key={p.id} 
                              product={p} 
                              onNavigate={handleNavigate} 
                            />
                          ))}
                        </div>
                      ) : (
                        <div className="text-center py-12 bg-white dark:bg-gray-800 rounded-2xl border border-gray-150 dark:border-gray-700">
                          <p className="text-sm text-gray-400">No products found in this category.</p>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Search Results Layout */}
                  {view === 'search-results' && (
                    <div className="space-y-6">
                      <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl border border-gray-150 dark:border-gray-700 shadow-sm space-y-2">
                        <button
                          onClick={() => handleNavigate('home')}
                          className="flex items-center gap-1 text-xs font-semibold text-gray-400 hover:text-amber-500"
                        >
                          <span>← Back to Homepage</span>
                        </button>
                        <h1 className="text-xl font-bold text-gray-900 dark:text-white">
                          Search results for: "<span className="text-amber-500">{searchQuery}</span>"
                        </h1>
                        <p className="text-xs text-gray-400 font-medium">Found {searchedProducts.length} matching reviews and guides</p>
                      </div>

                      {searchedProducts.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          {searchedProducts.map((p) => (
                            <ProductCard 
                              key={p.id} 
                              product={p} 
                              onNavigate={handleNavigate} 
                            />
                          ))}
                        </div>
                      ) : (
                        <div className="text-center py-12 bg-white dark:bg-gray-800 rounded-2xl border border-gray-150 dark:border-gray-700 space-y-3">
                          <AlertCircle className="h-10 w-10 text-gray-400 mx-auto" />
                          <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">We couldn't find any direct review matches for that term.</p>
                          <p className="text-xs text-gray-400">Try searching for generic terms like "MacBook", "Hue", "GPS", "OLED" or "Yeti".</p>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Single Product Review Layout */}
                  {view === 'product-review' && selectedProductId && (
                    (() => {
                      const productObj = PRODUCTS.find((p) => p.id === selectedProductId);
                      return productObj ? (
                        <ProductReview 
                          product={productObj} 
                          onNavigate={handleNavigate} 
                        />
                      ) : (
                        <p className="text-center text-gray-400">Review not found.</p>
                      );
                    })()
                  )}

                  {/* Blog Feed & Reader Views */}
                  {(view === 'blog' || view === 'blog-post') && (
                    <BlogSection 
                      activePostId={selectedBlogPostId} 
                      onNavigate={handleNavigate} 
                    />
                  )}

                  {/* FAQ Accordion View */}
                  {view === 'faq' && <FAQSection />}

                </motion.div>
              </AnimatePresence>
            </div>

            {/* Sidebar Column - Right */}
            <div className="lg:col-span-4 shrink-0">
              <Sidebar 
                onNavigate={handleNavigate} 
                onSubscribe={handleSubscribe} 
                affiliateTag={affiliateTag}
                onAffiliateTagChange={handleAffiliateTagChange}
              />
            </div>

          </div>
        )}

      </main>

      {/* Footer component */}
      <Footer onNavigate={handleNavigate} />
    </div>
  );
}
