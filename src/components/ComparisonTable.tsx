import { useState } from 'react';
import { 
  Sliders, 
  Check, 
  X, 
  Star, 
  ExternalLink, 
  HelpCircle, 
  ArrowRight, 
  ShoppingBag, 
  Search, 
  Filter, 
  Award, 
  ShieldCheck, 
  Info,
  Battery,
  Tv,
  Sparkles,
  Lock,
  Compass,
  Laptop
} from 'lucide-react';
import { Product } from '../types';
import { PRODUCTS } from '../data';
import { getAffiliateUrl } from '../utils/affiliate';

interface ComparisonTableProps {
  onNavigate: (view: string, id?: string) => void;
}

// Custom specifications mappings for all 9 products in the comparison page
const PRODUCT_BATTERIES: Record<string, string> = {
  'macbook-air-m3': 'Up to 18 Hours (Wireless Web)',
  'dell-xps-15': 'Up to 8-10 Hours (Productivity)',
  'asus-zephyrus-g14': 'Up to 6-7 Hours (Standard Use)',
  'philips-hue-kit': 'Continuous AC Power Required',
  'ecobee-thermostat': 'Continuous 24VAC C-Wire Required',
  'ring-doorbell-pro-2': 'Continuous Wired Power Needed',
  'garmin-fenix-7': 'Up to 22 Days (Solar Charged)',
  'yeti-tundra-45': 'N/A (Up to 7 Days Ice Retention)',
  'osprey-talon-22': 'N/A (Ergonomic Backpack)'
};

const PRODUCT_DISPLAYS: Record<string, string> = {
  'macbook-air-m3': '13.6" Liquid Retina (2560x1664)',
  'dell-xps-15': '15.6" 3.5K OLED Touchscreen',
  'asus-zephyrus-g14': '14.0" 3K ROG Nebula OLED 120Hz',
  'philips-hue-kit': 'None (Mesh Zigbee Connected Bulb)',
  'ecobee-thermostat': '4.0" Edge-to-Edge Glass Touchscreen',
  'ring-doorbell-pro-2': '1536p HD+ Color Camera Feed',
  'garmin-fenix-7': '1.3" Power Sapphire MIP Solar Screen',
  'yeti-tundra-45': 'None (Insulated Roto-molded Build)',
  'osprey-talon-22': 'None (AirScape Airflow System)'
};

const PRODUCT_WARRANTIES: Record<string, string> = {
  'macbook-air-m3': '1-Year Apple Limited Warranty',
  'dell-xps-15': '1-Year Dell Premium Support',
  'asus-zephyrus-g14': '1-Year ASUS Accidental Protection',
  'philips-hue-kit': '2-Year Philips Manufacturer Warranty',
  'ecobee-thermostat': '3-Year Ecobee Premium Warranty',
  'ring-doorbell-pro-2': '1-Year Ring Theft Replacement Protection',
  'garmin-fenix-7': '1-Year Garmin Worldwide Warranty',
  'yeti-tundra-45': '5-Year Yeti Legendary Shield Warranty',
  'osprey-talon-22': 'All Mighty Guarantee (Lifetime Warranty)'
};

export default function ComparisonTable({ onNavigate }: ComparisonTableProps) {
  // Navigation State inside comparison page
  const [activeTab, setActiveTab] = useState<'sheet' | 'side-by-side'>('sheet');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [categoryFilter, setCategoryFilter] = useState<string>('All');

  // Head-to-head comparison IDs state
  const [selectedIds, setSelectedIds] = useState<string[]>([
    'macbook-air-m3',
    'dell-xps-15',
    'asus-zephyrus-g14'
  ]);

  const [headToHeadCategory, setHeadToHeadCategory] = useState<string>('Laptops');

  // Handle head-to-head selection toggles
  const toggleProductSelect = (id: string) => {
    if (selectedIds.includes(id)) {
      if (selectedIds.length > 1) {
        setSelectedIds(selectedIds.filter((item) => item !== id));
      }
    } else {
      if (selectedIds.length < 3) {
        setSelectedIds([...selectedIds, id]);
      } else {
        const newIds = [...selectedIds];
        newIds[2] = id;
        setSelectedIds(newIds);
      }
    }
  };

  const handleHeadToHeadCategoryChange = (cat: string) => {
    setHeadToHeadCategory(cat);
    const itemsInCat = PRODUCTS.filter((p) => p.category === cat).map((p) => p.id);
    setSelectedIds(itemsInCat.slice(0, 3));
  };

  // Filter products for the Comparison Sheet (All-Product Sheet)
  const filteredSheetProducts = PRODUCTS.filter((p) => {
    const matchesCategory = categoryFilter === 'All' || p.category === categoryFilter;
    const matchesSearch = p.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          p.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          p.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const selectedHeadToHeadProducts = PRODUCTS.filter((p) => selectedIds.includes(p.id));

  const specKeys = Array.from(
    new Set(selectedHeadToHeadProducts.flatMap((p) => Object.keys(p.specs)))
  );

  const renderStars = (rating: number) => {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    return (
      <div className="flex items-center gap-0.5 text-amber-500 justify-center md:justify-start">
        {[...Array(5)].map((_, i) => {
          if (i < fullStars) {
            return <Star key={i} className="h-3.5 w-3.5 fill-amber-500 text-amber-500" />;
          } else if (i === fullStars && hasHalfStar) {
            return (
              <div key={i} className="relative">
                <Star className="h-3.5 w-3.5 text-gray-300 dark:text-gray-600" />
                <div className="absolute top-0 left-0 overflow-hidden w-1/2">
                  <Star className="h-3.5 w-3.5 fill-amber-500 text-amber-500" />
                </div>
              </div>
            );
          } else {
            return <Star key={i} className="h-3.5 w-3.5 text-gray-300 dark:text-gray-600" />;
          }
        })}
      </div>
    );
  };

  return (
    <section className="space-y-6" id="comparison-page-root">
      
      {/* Editorial Page Header Banner */}
      <div className="bg-gradient-to-r from-gray-900 via-gray-950 to-gray-900 rounded-3xl p-6 md:p-8 border border-gray-800 shadow-lg text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8 opacity-5 transform translate-x-8 translate-y-[-10px] select-none pointer-events-none">
          <Sliders className="h-56 w-56 text-amber-500" />
        </div>
        <div className="relative z-10 max-w-3xl space-y-3">
          <span className="inline-flex items-center gap-1.5 bg-amber-500/10 border border-amber-500/20 text-amber-400 text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full">
            <Sliders className="h-3 w-3" />
            <span>Buyer's Decision Lab</span>
          </span>
          <h1 className="text-2xl md:text-3.5xl font-black tracking-tight text-white leading-tight">
            Verified Product Comparison Matrix
          </h1>
          <p className="text-xs md:text-sm text-gray-450 leading-relaxed max-w-2xl">
            We check actual manufacturer specifications and run in-house tests. Search, filter, and review details below to find the gear that perfectly fits your budget and lifestyle.
          </p>
        </div>

        {/* Professional Segment Controls Tab Switcher */}
        <div className="flex bg-gray-950/80 border border-gray-800 p-1 rounded-xl max-w-md mt-6 relative z-10">
          <button
            onClick={() => setActiveTab('sheet')}
            className={`flex-1 py-2 text-center text-xs font-bold rounded-lg transition-all ${
              activeTab === 'sheet'
                ? 'bg-amber-500 text-white shadow-md shadow-amber-500/10'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            All-Product Sheet
          </button>
          <button
            onClick={() => setActiveTab('side-by-side')}
            className={`flex-1 py-2 text-center text-xs font-bold rounded-lg transition-all ${
              activeTab === 'side-by-side'
                ? 'bg-amber-500 text-white shadow-md shadow-amber-500/10'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            Head-to-Head (Side-by-Side)
          </button>
        </div>
      </div>

      {/* RENDER TAB 1: ALL-PRODUCT SHEET (Requested custom columns layout) */}
      {activeTab === 'sheet' && (
        <div className="space-y-6" id="comparison-sheet-view">
          
          {/* Filtering and Search Controls bar */}
          <div className="bg-white dark:bg-gray-800 p-5 rounded-2xl border border-gray-150 dark:border-gray-700 shadow-sm flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
            
            {/* Category selection */}
            <div className="flex gap-2.5 flex-wrap items-center">
              <span className="text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider hidden sm:inline mr-1">
                Category:
              </span>
              {['All', 'Laptops', 'Smart Home', 'Fitness & Outdoors'].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setCategoryFilter(cat)}
                  className={`py-1.5 px-3 rounded-xl text-xs font-bold border transition-all ${
                    categoryFilter === cat
                      ? 'bg-amber-500 border-amber-500 text-white shadow shadow-amber-500/10'
                      : 'bg-gray-50 dark:bg-gray-850 border-gray-200 dark:border-gray-750 text-gray-600 dark:text-gray-400 hover:border-gray-350'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Live search input */}
            <div className="relative max-w-xs w-full">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input 
                type="text"
                placeholder="Search gear..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2 border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-850 rounded-xl text-xs font-medium focus:outline-none focus:ring-2 focus:ring-amber-500 text-gray-950 dark:text-white transition-all"
              />
              {searchQuery && (
                <button 
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-650"
                >
                  ✕
                </button>
              )}
            </div>
          </div>

          {/* Interactive Responsive Table */}
          <div className="bg-white dark:bg-gray-800 rounded-3xl border border-gray-150 dark:border-gray-700 shadow-sm overflow-hidden">
            <div className="overflow-x-auto w-full relative">
              
              <table className="w-full text-left border-collapse min-w-[900px]">
                <thead>
                  <tr className="bg-gray-50 dark:bg-gray-850 border-b border-gray-150 dark:border-gray-750 text-gray-500 dark:text-gray-400 text-[11px] font-bold uppercase tracking-wider">
                    {/* Columns: Product, Price, Rating, Battery, Display, Warranty, Buy Button */}
                    <th className="p-4 md:p-5 w-[280px] sticky left-0 bg-gray-50 dark:bg-gray-850 z-10 border-r border-gray-150 dark:border-gray-750">Product</th>
                    <th className="p-4 md:p-5 text-center">Price</th>
                    <th className="p-4 md:p-5">Rating</th>
                    <th className="p-4 md:p-5">Battery Life</th>
                    <th className="p-4 md:p-5">Display Specs</th>
                    <th className="p-4 md:p-5">Warranty Protection</th>
                    <th className="p-4 md:p-5 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 dark:divide-gray-750 text-xs">
                  {filteredSheetProducts.length > 0 ? (
                    filteredSheetProducts.map((p) => {
                      const hasBattery = PRODUCT_BATTERIES[p.id] !== 'None' && PRODUCT_BATTERIES[p.id] !== 'N/A';
                      const hasDisplay = PRODUCT_DISPLAYS[p.id] !== 'None' && PRODUCT_DISPLAYS[p.id] !== 'N/A';
                      
                      return (
                        <tr 
                          key={p.id} 
                          className="hover:bg-gray-50/60 dark:hover:bg-gray-850/40 transition-colors duration-150 group"
                        >
                          {/* Column 1: Product (Image, title, category badge - sticky left for mobile swipe safety) */}
                          <td className="p-4 md:p-5 font-bold sticky left-0 bg-white dark:bg-gray-800 z-10 border-r border-gray-150 dark:border-gray-750">
                            <div className="flex items-center gap-3.5">
                              <div className="w-12 h-12 rounded-xl overflow-hidden bg-gray-100 dark:bg-gray-900 border border-gray-150 dark:border-gray-700 shrink-0 shadow-inner">
                                <img 
                                  src={p.image} 
                                  alt={p.title} 
                                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                                  referrerPolicy="no-referrer"
                                />
                              </div>
                              <div className="min-w-0 space-y-1">
                                <h4 
                                  onClick={() => onNavigate('product-review', p.id)}
                                  className="font-black text-gray-900 dark:text-white hover:text-amber-500 transition-colors cursor-pointer leading-tight line-clamp-2 max-w-[200px]"
                                >
                                  {p.title}
                                </h4>
                                <div className="flex items-center gap-1.5 flex-wrap">
                                  <span className="inline-block text-[8px] font-bold tracking-wider font-mono uppercase bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-300 px-1.5 py-0.2 rounded">
                                    {p.category}
                                  </span>
                                  {p.isFeatured && (
                                    <span className="inline-flex items-center gap-0.5 text-[8px] font-black uppercase tracking-wider bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/15 px-1.5 py-0.2 rounded">
                                      ★ Best Pick
                                    </span>
                                  )}
                                </div>
                              </div>
                            </div>
                          </td>

                          {/* Column 2: Price */}
                          <td className="p-4 md:p-5 text-center">
                            <span className="text-base font-black text-gray-950 dark:text-white block">${p.price}</span>
                            <span className="text-[9px] text-emerald-500 font-bold block mt-0.5 font-mono">Prime Ready</span>
                          </td>

                          {/* Column 3: Rating */}
                          <td className="p-4 md:p-5">
                            <div className="space-y-1 min-w-[110px]">
                              <div className="flex items-center gap-1">
                                <span className="font-mono font-black text-gray-900 dark:text-white">{p.rating}</span>
                                <span className="text-[10px] text-gray-400">/ 5.0</span>
                              </div>
                              {renderStars(p.rating)}
                              <span className="block text-[10px] text-gray-400 font-medium">({p.reviewCount} Ratings)</span>
                            </div>
                          </td>

                          {/* Column 4: Battery */}
                          <td className="p-4 md:p-5 text-gray-700 dark:text-gray-350 font-medium leading-relaxed max-w-[160px]">
                            <div className="flex items-start gap-1.5">
                              <Battery className="h-3.5 w-3.5 text-gray-400 shrink-0 mt-0.5" />
                              <span className="font-semibold text-[11px]">{PRODUCT_BATTERIES[p.id]}</span>
                            </div>
                          </td>

                          {/* Column 5: Display */}
                          <td className="p-4 md:p-5 text-gray-700 dark:text-gray-350 font-medium leading-relaxed max-w-[180px]">
                            <div className="flex items-start gap-1.5">
                              <Tv className="h-3.5 w-3.5 text-gray-400 shrink-0 mt-0.5" />
                              <span className="font-semibold text-[11px]">{PRODUCT_DISPLAYS[p.id]}</span>
                            </div>
                          </td>

                          {/* Column 6: Warranty */}
                          <td className="p-4 md:p-5 text-gray-700 dark:text-gray-350 font-medium leading-relaxed max-w-[170px]">
                            <div className="flex items-start gap-1.5">
                              <ShieldCheck className="h-3.5 w-3.5 text-emerald-500 shrink-0 mt-0.5" />
                              <span className="font-semibold text-[11px]">{PRODUCT_WARRANTIES[p.id]}</span>
                            </div>
                          </td>

                          {/* Column 7: Buy Button / Details Navigation */}
                          <td className="p-4 md:p-5 text-right">
                            <div className="flex flex-col gap-2 shrink-0 min-w-[120px] justify-end">
                              <a
                                href={getAffiliateUrl(p.affiliateUrl)}
                                target="_blank"
                                rel="noopener noreferrer nofollow"
                                className="inline-flex items-center justify-center gap-1.5 py-2 px-3 bg-amber-500 hover:bg-amber-600 text-white font-bold text-[10px] rounded-lg transition-all shadow-sm shadow-amber-500/10 hover:shadow-md"
                              >
                                <span>Buy Now</span>
                                <ShoppingBag className="h-3 w-3" />
                              </a>
                              <button
                                onClick={() => onNavigate('product-review', p.id)}
                                className="inline-flex items-center justify-center gap-1 py-1.5 px-3 bg-gray-50 hover:bg-gray-100 dark:bg-gray-850 dark:hover:bg-gray-750 text-gray-700 dark:text-gray-350 border border-gray-200 dark:border-gray-700 font-bold text-[10px] rounded-lg transition-colors"
                              >
                                <span>Full Specs</span>
                                <ArrowRight className="h-2.5 w-2.5" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })
                  ) : (
                    <tr>
                      <td colSpan={7} className="p-10 text-center text-sm text-gray-400 italic">
                        No products found matching your active filter.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>

            </div>

            {/* Responsive Help Notice in footer of the table */}
            <div className="bg-gray-50 dark:bg-gray-850 p-4 border-t border-gray-150 dark:border-gray-750 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-gray-500 dark:text-gray-400 font-medium">
              <span className="flex items-center gap-1.5">
                <Info className="h-4 w-4 text-amber-500 shrink-0" />
                <span>Swipe left/right on table on mobile screens to view all specifications columns.</span>
              </span>
              <span className="text-[10px] font-bold font-mono text-amber-600 bg-amber-500/10 px-2.5 py-1 rounded border border-amber-500/10">
                Prices and Specifications updated daily
              </span>
            </div>
          </div>

        </div>
      )}

      {/* RENDER TAB 2: DETAILED SIDE-BY-SIDE H2H SPECTACULAR */}
      {activeTab === 'side-by-side' && (
        <div className="space-y-6" id="comparison-h2h-view">
          
          {/* Controls Segment */}
          <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl border border-gray-150 dark:border-gray-700 shadow-sm space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-gray-150 dark:border-gray-750">
              <h3 className="text-sm font-bold text-gray-900 dark:text-white flex items-center gap-1.5">
                <Sliders className="h-4 w-4 text-amber-500" />
                <span>Configure Your Comparison Selections</span>
              </h3>
              <span className="text-[9px] font-mono font-bold uppercase tracking-widest bg-emerald-500/10 text-emerald-600 px-2 py-0.5 rounded">
                Choose up to 3
              </span>
            </div>
            
            <p className="text-xs text-gray-500 dark:text-gray-400">
              Pick a category to populate matching gear options, then click products to toggle them inside the horizontal columns.
            </p>

            {/* Category Select Filters */}
            <div className="flex gap-2 flex-wrap pt-1">
              {['Laptops', 'Smart Home', 'Fitness & Outdoors'].map((cat) => (
                <button
                  key={cat}
                  onClick={() => handleHeadToHeadCategoryChange(cat)}
                  className={`py-1.5 px-3 rounded-xl text-xs font-bold border transition-all ${
                    headToHeadCategory === cat
                      ? 'bg-amber-500 border-amber-500 text-white'
                      : 'bg-gray-50 dark:bg-gray-850 border-gray-200 dark:border-gray-750 text-gray-600 dark:text-gray-400 hover:border-gray-350'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Selector Checkboxes for the active category */}
            <div className="pt-2 space-y-2">
              <span className="block text-[10px] font-black uppercase tracking-widest text-gray-400 dark:text-gray-500">
                Products in {headToHeadCategory}:
              </span>
              <div className="flex gap-2.5 flex-wrap">
                {PRODUCTS.filter((p) => p.category === headToHeadCategory).map((p) => {
                  const isSelected = selectedIds.includes(p.id);
                  return (
                    <button
                      key={p.id}
                      onClick={() => toggleProductSelect(p.id)}
                      className={`py-2 px-3 rounded-xl text-xs font-bold border transition-all flex items-center gap-2 ${
                        isSelected
                          ? 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-400 shadow-sm'
                          : 'bg-white dark:bg-gray-850 border-gray-200 dark:border-gray-750 text-gray-600 dark:text-gray-400 hover:border-gray-350'
                      }`}
                    >
                      <span className="text-[11px] font-mono font-black">{isSelected ? '✓' : '+'}</span>
                      <span className="truncate max-w-[130px]">{p.title}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Comparative Grid Table */}
          <div className="bg-white dark:bg-gray-800 rounded-3xl border border-gray-150 dark:border-gray-700 shadow-sm overflow-hidden">
            <div className="overflow-x-auto w-full">
              <table className="w-full text-left border-collapse min-w-[750px]">
                
                <thead>
                  <tr className="border-b border-gray-200 dark:border-gray-750 bg-gray-50 dark:bg-gray-850">
                    <th className="p-4 md:p-5 w-1/4 font-black text-gray-900 dark:text-white text-xs uppercase tracking-wider bg-gray-50/50 dark:bg-gray-850/50">
                      Specification Column
                    </th>
                    {selectedHeadToHeadProducts.map((p) => (
                      <th key={p.id} className="p-4 md:p-5 w-1/4 align-top border-l border-gray-100 dark:border-gray-750">
                        <div className="space-y-3 min-w-[160px]">
                          <div className="aspect-video w-full overflow-hidden bg-gray-50 dark:bg-gray-900 border border-gray-150 dark:border-gray-750 rounded-xl relative">
                            <img 
                              src={p.image} 
                              alt={p.title} 
                              className="w-full h-full object-cover"
                              referrerPolicy="no-referrer"
                            />
                            {p.isFeatured && (
                              <span className="absolute top-2 left-2 bg-amber-500 text-white font-black text-[8px] uppercase tracking-wider px-1.5 py-0.5 rounded">
                                Pick
                              </span>
                            )}
                          </div>
                          <div className="space-y-1">
                            <h4 
                              onClick={() => onNavigate('product-review', p.id)}
                              className="font-black text-xs text-gray-950 dark:text-white line-clamp-2 hover:text-amber-500 transition-colors cursor-pointer"
                            >
                              {p.title}
                            </h4>
                            <span className="inline-block text-[9px] bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-300 font-bold px-1.5 py-0.2 rounded uppercase">
                              {p.category}
                            </span>
                          </div>
                        </div>
                      </th>
                    ))}
                    {Array.from({ length: Math.max(0, 3 - selectedHeadToHeadProducts.length) }).map((_, idx) => (
                      <th key={idx} className="p-4 md:p-5 w-1/4 text-center text-xs text-gray-400 dark:text-gray-500 italic border-l border-gray-100 dark:border-gray-750">
                        <div className="py-10">Add item above.</div>
                      </th>
                    ))}
                  </tr>
                </thead>

                <tbody className="divide-y divide-gray-100 dark:divide-gray-750 text-xs">
                  
                  {/* Retail Price Row */}
                  <tr className="hover:bg-gray-50/40 dark:hover:bg-gray-850/20">
                    <td className="p-4 font-bold text-gray-500 dark:text-gray-400 bg-gray-50/30 dark:bg-gray-850/10 uppercase tracking-widest text-[9px]">
                      Price
                    </td>
                    {selectedHeadToHeadProducts.map((p) => (
                      <td key={p.id} className="p-4 font-black text-base text-gray-900 dark:text-white border-l border-gray-100 dark:border-gray-750">
                        ${p.price}
                      </td>
                    ))}
                    {Array.from({ length: Math.max(0, 3 - selectedHeadToHeadProducts.length) }).map((_, idx) => (
                      <td key={idx} className="p-4 border-l border-gray-100 dark:border-gray-750"></td>
                    ))}
                  </tr>

                  {/* Rating score */}
                  <tr className="hover:bg-gray-50/40 dark:hover:bg-gray-850/20">
                    <td className="p-4 font-bold text-gray-500 dark:text-gray-400 bg-gray-50/30 dark:bg-gray-850/10 uppercase tracking-widest text-[9px]">
                      User Rating
                    </td>
                    {selectedHeadToHeadProducts.map((p) => (
                      <td key={p.id} className="p-4 border-l border-gray-100 dark:border-gray-750">
                        <div className="space-y-1">
                          <div className="flex items-center gap-1.5">
                            <span className="font-bold text-gray-900 dark:text-white">{p.rating}</span>
                            <span className="text-gray-400">/ 5.0</span>
                          </div>
                          {renderStars(p.rating)}
                        </div>
                      </td>
                    ))}
                    {Array.from({ length: Math.max(0, 3 - selectedHeadToHeadProducts.length) }).map((_, idx) => (
                      <td key={idx} className="p-4 border-l border-gray-100 dark:border-gray-750"></td>
                    ))}
                  </tr>

                  {/* Batteries */}
                  <tr className="hover:bg-gray-50/40 dark:hover:bg-gray-850/20">
                    <td className="p-4 font-bold text-gray-500 dark:text-gray-400 bg-gray-50/30 dark:bg-gray-850/10 uppercase tracking-widest text-[9px]">
                      Battery Support
                    </td>
                    {selectedHeadToHeadProducts.map((p) => (
                      <td key={p.id} className="p-4 font-semibold text-gray-750 dark:text-gray-300 leading-relaxed border-l border-gray-100 dark:border-gray-750">
                        {PRODUCT_BATTERIES[p.id]}
                      </td>
                    ))}
                    {Array.from({ length: Math.max(0, 3 - selectedHeadToHeadProducts.length) }).map((_, idx) => (
                      <td key={idx} className="p-4 border-l border-gray-100 dark:border-gray-750"></td>
                    ))}
                  </tr>

                  {/* Display */}
                  <tr className="hover:bg-gray-50/40 dark:hover:bg-gray-850/20">
                    <td className="p-4 font-bold text-gray-500 dark:text-gray-400 bg-gray-50/30 dark:bg-gray-850/10 uppercase tracking-widest text-[9px]">
                      Display Resolution
                    </td>
                    {selectedHeadToHeadProducts.map((p) => (
                      <td key={p.id} className="p-4 font-semibold text-gray-750 dark:text-gray-300 leading-relaxed border-l border-gray-100 dark:border-gray-750">
                        {PRODUCT_DISPLAYS[p.id]}
                      </td>
                    ))}
                    {Array.from({ length: Math.max(0, 3 - selectedHeadToHeadProducts.length) }).map((_, idx) => (
                      <td key={idx} className="p-4 border-l border-gray-100 dark:border-gray-750"></td>
                    ))}
                  </tr>

                  {/* Warranty */}
                  <tr className="hover:bg-gray-50/40 dark:hover:bg-gray-850/20">
                    <td className="p-4 font-bold text-gray-500 dark:text-gray-400 bg-gray-50/30 dark:bg-gray-850/10 uppercase tracking-widest text-[9px]">
                      Warranty Protection
                    </td>
                    {selectedHeadToHeadProducts.map((p) => (
                      <td key={p.id} className="p-4 font-semibold text-gray-750 dark:text-gray-300 leading-relaxed border-l border-gray-100 dark:border-gray-750">
                        {PRODUCT_WARRANTIES[p.id]}
                      </td>
                    ))}
                    {Array.from({ length: Math.max(0, 3 - selectedHeadToHeadProducts.length) }).map((_, idx) => (
                      <td key={idx} className="p-4 border-l border-gray-100 dark:border-gray-750"></td>
                    ))}
                  </tr>

                  {/* Core specifications loop */}
                  {specKeys.map((key) => (
                    <tr key={key} className="hover:bg-gray-50/40 dark:hover:bg-gray-850/20">
                      <td className="p-4 font-bold text-gray-500 dark:text-gray-400 bg-gray-50/30 dark:bg-gray-850/10 uppercase tracking-widest text-[9px]">
                        {key}
                      </td>
                      {selectedHeadToHeadProducts.map((p) => (
                        <td key={p.id} className="p-4 text-gray-750 dark:text-gray-300 leading-relaxed border-l border-gray-100 dark:border-gray-750 font-medium">
                          {p.specs[key] || <span className="text-gray-400 italic">Not applicable</span>}
                        </td>
                      ))}
                      {Array.from({ length: Math.max(0, 3 - selectedHeadToHeadProducts.length) }).map((_, idx) => (
                        <td key={idx} className="p-4 border-l border-gray-100 dark:border-gray-750"></td>
                      ))}
                    </tr>
                  ))}

                  {/* Pros checklist */}
                  <tr className="hover:bg-gray-50/40 dark:hover:bg-gray-850/20">
                    <td className="p-4 font-bold text-gray-500 dark:text-gray-400 bg-gray-50/30 dark:bg-gray-850/10 uppercase tracking-widest text-[9px]">
                      Key Advantages
                    </td>
                    {selectedHeadToHeadProducts.map((p) => (
                      <td key={p.id} className="p-4 space-y-2 border-l border-gray-100 dark:border-gray-750">
                        {p.pros.slice(0, 3).map((pro, index) => (
                          <div key={index} className="flex gap-1.5 items-start">
                            <Check className="h-3.5 w-3.5 text-emerald-500 shrink-0 stroke-[3] mt-0.5" />
                            <span className="text-gray-650 dark:text-gray-350 leading-snug">{pro}</span>
                          </div>
                        ))}
                      </td>
                    ))}
                    {Array.from({ length: Math.max(0, 3 - selectedHeadToHeadProducts.length) }).map((_, idx) => (
                      <td key={idx} className="p-4 border-l border-gray-100 dark:border-gray-750"></td>
                    ))}
                  </tr>

                  {/* Cons checklist */}
                  <tr className="hover:bg-gray-50/40 dark:hover:bg-gray-850/20">
                    <td className="p-4 font-bold text-gray-500 dark:text-gray-400 bg-gray-50/30 dark:bg-gray-850/10 uppercase tracking-widest text-[9px]">
                      Key Compromises
                    </td>
                    {selectedHeadToHeadProducts.map((p) => (
                      <td key={p.id} className="p-4 space-y-2 border-l border-gray-100 dark:border-gray-750">
                        {p.cons.slice(0, 3).map((con, index) => (
                          <div key={index} className="flex gap-1.5 items-start">
                            <X className="h-3.5 w-3.5 text-rose-500 shrink-0 stroke-[3] mt-0.5" />
                            <span className="text-gray-650 dark:text-gray-350 leading-snug">{con}</span>
                          </div>
                        ))}
                      </td>
                    ))}
                    {Array.from({ length: Math.max(0, 3 - selectedHeadToHeadProducts.length) }).map((_, idx) => (
                      <td key={idx} className="p-4 border-l border-gray-100 dark:border-gray-750"></td>
                    ))}
                  </tr>

                  {/* Buy CTAs */}
                  <tr>
                    <td className="p-4 font-bold text-gray-500 dark:text-gray-400 bg-gray-50/30 dark:bg-gray-850/10 uppercase tracking-widest text-[9px]">
                      Actions
                    </td>
                    {selectedHeadToHeadProducts.map((p) => (
                      <td key={p.id} className="p-4 border-l border-gray-100 dark:border-gray-750">
                        <div className="space-y-2 shrink-0">
                          <a
                            href={getAffiliateUrl(p.affiliateUrl)}
                            target="_blank"
                            rel="noopener noreferrer nofollow"
                            className="w-full inline-flex items-center justify-center gap-1.5 py-2.5 px-3 bg-amber-500 hover:bg-amber-600 text-white font-bold text-xs rounded-lg transition-all shadow-sm"
                          >
                            <span>Buy on Amazon</span>
                            <ExternalLink className="h-3.5 w-3.5" />
                          </a>
                          <button
                            onClick={() => onNavigate('product-review', p.id)}
                            className="w-full inline-flex items-center justify-center gap-1.5 py-2 px-3 bg-gray-100 hover:bg-gray-200 dark:bg-gray-850 dark:hover:bg-gray-700 text-gray-750 dark:text-gray-350 border border-gray-200 dark:border-gray-700 font-bold text-xs rounded-lg transition-colors"
                          >
                            <span>Full Review</span>
                            <ArrowRight className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </td>
                    ))}
                    {Array.from({ length: Math.max(0, 3 - selectedHeadToHeadProducts.length) }).map((_, idx) => (
                      <td key={idx} className="p-4 border-l border-gray-100 dark:border-gray-750"></td>
                    ))}
                  </tr>

                </tbody>

              </table>
            </div>
          </div>

        </div>
      )}

      {/* Affiliate Legal Disclaimer Strip */}
      <div className="bg-gray-100 dark:bg-gray-900 border border-gray-200/50 dark:border-gray-800 p-5 rounded-3xl flex items-start gap-3">
        <Info className="h-5 w-5 text-gray-400 shrink-0 mt-0.5" />
        <div className="space-y-1">
          <span className="block text-xs font-bold text-gray-800 dark:text-gray-200">Affiliate Referral Disclosure Notice</span>
          <p className="text-[11px] text-gray-500 dark:text-gray-400 leading-relaxed">
            Hindi Deals Reviews participates in the Amazon Services LLC Associates Program. Clicking the "Buy Now" or "Buy on Amazon" buttons routes your connection securely to the official Amazon Product Details Catalog. When you make a purchase, we earn an advertising/referral commission at absolutely no additional cost to you. This program enables us to run extensive hands-on specs checking and maintain strict reviews integrity.
          </p>
        </div>
      </div>

    </section>
  );
}
