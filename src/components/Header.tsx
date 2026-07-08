import React, { useState, useEffect } from 'react';
import { Search, Sun, Moon, Menu, X, ArrowRight, Sparkles, Sliders, Cloud } from 'lucide-react';
import siteLogo from '../assets/images/site_logo_1782768712806.jpg';

interface HeaderProps {
  onNavigate: (view: string, id?: string) => void;
  onSearch: (query: string) => void;
  activeView: string;
}

export default function Header({ onNavigate, onSearch, activeView }: HeaderProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Load and apply theme
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (savedTheme === 'dark' || (!savedTheme && systemPrefersDark)) {
      document.documentElement.classList.add('dark');
      setIsDarkMode(true);
    } else {
      document.documentElement.classList.remove('dark');
      setIsDarkMode(false);
    }
  }, []);

  // Listen for scroll behavior to enhance sticky menu bar feedback
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 15);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleDarkMode = () => {
    if (isDarkMode) {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
      setIsDarkMode(false);
    } else {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
      setIsDarkMode(true);
    }
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      onSearch(searchQuery);
      setIsMobileMenuOpen(false);
    }
  };

  const handleNavLink = (view: string, id?: string) => {
    onNavigate(view, id);
    setIsMobileMenuOpen(false);
  };

  return (
    <header className={`sticky top-0 z-50 w-full transition-all duration-300 border-b ${
      isScrolled 
        ? 'bg-white/95 dark:bg-gray-900/95 border-gray-200 dark:border-gray-800/80 shadow-md backdrop-blur-md py-0' 
        : 'bg-white/90 dark:bg-gray-900/90 border-transparent dark:border-transparent py-1'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4">
          
          {/* Logo Section */}
          <div 
            onClick={() => handleNavLink('home')}
            className="flex items-center gap-2 cursor-pointer select-none group shrink-0"
            id="header-logo"
          >
            <div className="w-10 h-10 rounded-full overflow-hidden bg-amber-500 flex items-center justify-center shadow-md shadow-amber-500/15 group-hover:scale-105 transition-all duration-300 border border-amber-500/20">
              <img 
                src={siteLogo} 
                alt="Hindi Deals Reviews Logo" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div>
              <span className="font-sans font-bold text-xl tracking-tight text-gray-900 dark:text-white">
                Hindi Deals <span className="text-amber-500">Reviews</span>
              </span>
              <span className="block text-[9px] font-mono text-gray-400 dark:text-gray-500 -mt-1 leading-none">
                HINDI DEALS & REVIEWS
              </span>
            </div>
          </div>

          {/* Search Bar - Desktop */}
          <form 
            onSubmit={handleSearchSubmit}
            className="hidden md:flex flex-1 max-w-md mx-4 relative"
            id="desktop-search-form"
          >
            <input
              type="text"
              placeholder="Search products, tech, gear..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-1.5 rounded-full border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 text-sm transition-colors"
            />
            <Search className="absolute left-3.5 top-2.5 h-4 w-4 text-gray-400" />
            <button
              type="submit"
              className="absolute right-1 top-1 px-3 py-1 bg-amber-500 hover:bg-amber-600 text-white font-medium text-xs rounded-full transition-colors"
            >
              Search
            </button>
          </form>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-7 text-sm font-medium">
            <button 
              onClick={() => handleNavLink('home')}
              className={`relative py-1.5 transition-colors duration-200 group/nav ${
                activeView === 'home' 
                  ? 'text-amber-500 dark:text-amber-400 font-semibold' 
                  : 'text-gray-600 dark:text-gray-300 hover:text-amber-500 dark:hover:text-amber-400'
              }`}
            >
              <span>Home</span>
              <span className={`absolute -bottom-1 left-0 h-[2px] bg-amber-500 rounded-full transition-all duration-300 origin-left ${
                activeView === 'home' ? 'w-full scale-x-100' : 'w-full scale-x-0 group-hover/nav:scale-x-100'
              }`} />
            </button>
            <button 
              onClick={() => handleNavLink('compare-matrix')}
              className={`relative py-1.5 flex items-center gap-1.5 transition-colors duration-200 group/nav ${
                activeView === 'compare-matrix' 
                  ? 'text-amber-500 dark:text-amber-400 font-semibold' 
                  : 'text-gray-600 dark:text-gray-300 hover:text-amber-500 dark:hover:text-amber-400'
              }`}
            >
              <Sliders className="h-3.5 w-3.5 text-amber-500" />
              <span>Compare</span>
              <span className={`absolute -bottom-1 left-0 h-[2px] bg-amber-500 rounded-full transition-all duration-300 origin-left ${
                activeView === 'compare-matrix' ? 'w-full scale-x-100' : 'w-full scale-x-0 group-hover/nav:scale-x-100'
              }`} />
            </button>
            <button 
              onClick={() => handleNavLink('blog')}
              className={`relative py-1.5 transition-colors duration-200 group/nav ${
                activeView === 'blog' 
                  ? 'text-amber-500 dark:text-amber-400 font-semibold' 
                  : 'text-gray-600 dark:text-gray-300 hover:text-amber-500 dark:hover:text-amber-400'
              }`}
            >
              <span>Blog</span>
              <span className={`absolute -bottom-1 left-0 h-[2px] bg-amber-500 rounded-full transition-all duration-300 origin-left ${
                activeView === 'blog' ? 'w-full scale-x-100' : 'w-full scale-x-0 group-hover/nav:scale-x-100'
              }`} />
            </button>
            <button 
              onClick={() => handleNavLink('faq')}
              className={`relative py-1.5 transition-colors duration-200 group/nav ${
                activeView === 'faq' 
                  ? 'text-amber-500 dark:text-amber-400 font-semibold' 
                  : 'text-gray-600 dark:text-gray-300 hover:text-amber-500 dark:hover:text-amber-400'
              }`}
            >
              <span>FAQs</span>
              <span className={`absolute -bottom-1 left-0 h-[2px] bg-amber-500 rounded-full transition-all duration-300 origin-left ${
                activeView === 'faq' ? 'w-full scale-x-100' : 'w-full scale-x-0 group-hover/nav:scale-x-100'
              }`} />
            </button>
            <button 
              onClick={() => handleNavLink('about')}
              className={`relative py-1.5 transition-colors duration-200 group/nav ${
                activeView === 'about' 
                  ? 'text-amber-500 dark:text-amber-400 font-semibold' 
                  : 'text-gray-600 dark:text-gray-300 hover:text-amber-500 dark:hover:text-amber-400'
              }`}
            >
              <span>About</span>
              <span className={`absolute -bottom-1 left-0 h-[2px] bg-amber-500 rounded-full transition-all duration-300 origin-left ${
                activeView === 'about' ? 'w-full scale-x-100' : 'w-full scale-x-0 group-hover/nav:scale-x-100'
              }`} />
            </button>
            <button 
              onClick={() => handleNavLink('google-drive')}
              className={`relative py-1.5 flex items-center gap-1 transition-colors duration-200 group/nav ${
                activeView === 'google-drive' 
                  ? 'text-amber-500 dark:text-amber-400 font-semibold' 
                  : 'text-gray-600 dark:text-gray-300 hover:text-amber-500 dark:hover:text-amber-400'
              }`}
            >
              <Cloud className="h-3.5 w-3.5 text-amber-500" />
              <span>Google Drive</span>
              <span className={`absolute -bottom-1 left-0 h-[2px] bg-amber-500 rounded-full transition-all duration-300 origin-left ${
                activeView === 'google-drive' ? 'w-full scale-x-100' : 'w-full scale-x-0 group-hover/nav:scale-x-100'
              }`} />
            </button>
            <button 
              onClick={() => handleNavLink('ai-assistant')}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 bg-gradient-to-r from-amber-500 to-orange-500 text-white rounded-full font-semibold shadow-sm hover:shadow-md hover:shadow-amber-500/15 hover:scale-105 active:scale-95 transition-all duration-300 ${
                activeView === 'ai-assistant' ? 'ring-2 ring-amber-500 ring-offset-2 dark:ring-offset-gray-900 shadow-md scale-105' : ''
              }`}
            >
              <Sparkles className="h-3.5 w-3.5 animate-pulse" />
              <span>AI Assistant</span>
            </button>
          </nav>

          {/* Controls (Theme Switcher, Hamburger) */}
          <div className="flex items-center gap-2">
            <button
              onClick={toggleDarkMode}
              className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500 dark:text-gray-400 transition-all"
              aria-label="Toggle Theme"
              id="theme-toggle-btn"
            >
              {isDarkMode ? <Sun className="h-5 w-5 text-amber-400" /> : <Moon className="h-5 w-5" />}
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-300 transition-all"
              aria-label="Toggle Menu"
              id="mobile-menu-btn"
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu Slide-down */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 animate-in slide-in-from-top duration-200">
          <div className="px-4 pt-2 pb-6 space-y-4">
            
            {/* Search - Mobile */}
            <form onSubmit={handleSearchSubmit} className="relative w-full">
              <input
                type="text"
                placeholder="Search..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white"
              />
              <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
            </form>

            <div className="flex flex-col gap-3 font-medium text-gray-700 dark:text-gray-200">
              <button 
                onClick={() => handleNavLink('home')}
                className="text-left py-1 hover:text-amber-500 transition-colors"
              >
                Home
              </button>
              <button 
                onClick={() => handleNavLink('compare-matrix')}
                className="text-left py-1 hover:text-amber-500 transition-colors flex items-center gap-2"
              >
                <Sliders className="h-4 w-4" /> Compare Products
              </button>
              <button 
                onClick={() => handleNavLink('blog')}
                className="text-left py-1 hover:text-amber-500 transition-colors"
              >
                Blog Section
              </button>
              <button 
                onClick={() => handleNavLink('faq')}
                className="text-left py-1 hover:text-amber-500 transition-colors"
              >
                FAQs
              </button>
              <button 
                onClick={() => handleNavLink('about')}
                className="text-left py-1 hover:text-amber-500 transition-colors"
              >
                About Us
              </button>
              <button 
                onClick={() => handleNavLink('google-drive')}
                className="text-left py-1 hover:text-amber-500 transition-colors flex items-center gap-2"
              >
                <Cloud className="h-4 w-4 text-amber-500" /> Google Drive
              </button>
              <button 
                onClick={() => handleNavLink('contact')}
                className="text-left py-1 hover:text-amber-500 transition-colors"
              >
                Contact
              </button>
              
              <button 
                onClick={() => handleNavLink('ai-assistant')}
                className="flex items-center justify-center gap-2 w-full py-2 bg-gradient-to-r from-amber-500 to-orange-500 text-white rounded-lg shadow-sm"
              >
                <Sparkles className="h-4 w-4" />
                <span>Ask AI Assistant</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
