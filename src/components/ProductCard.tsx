import React from 'react';
import { Star, Check, ArrowRight, ExternalLink } from 'lucide-react';
import { Product } from '../types';
import { getAffiliateUrl } from '../utils/affiliate';

interface ProductCardProps {
  product: Product;
  onNavigate: (view: string, id?: string) => void;
  key?: string;
}

export default function ProductCard({ product, onNavigate }: ProductCardProps) {
  // Renders star ratings based on product rating float
  const renderStars = (rating: number) => {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    
    return (
      <div className="flex items-center gap-0.5 text-amber-500">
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
    <div 
      className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-150 dark:border-gray-700 shadow-sm hover:shadow-lg transition-all duration-350 flex flex-col overflow-hidden group"
      id={`product-card-${product.id}`}
    >
      {/* Product Image Section */}
      <div className="relative aspect-video w-full overflow-hidden bg-gray-100 dark:bg-gray-900 border-b border-gray-100 dark:border-gray-700">
        <img 
          src={product.image} 
          alt={product.title} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          referrerPolicy="no-referrer"
        />
        
        {/* Category Badge */}
        <span className="absolute top-3 left-3 bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm text-gray-900 dark:text-white font-mono font-bold text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full border border-gray-200/50 dark:border-gray-700/50 shadow-sm">
          {product.category}
        </span>

        {/* Popularity or Featured Badge */}
        {product.isFeatured && (
          <span className="absolute top-3 right-3 bg-amber-500 text-white font-bold text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full shadow-md shadow-amber-500/20">
            Editor's Choice
          </span>
        )}
      </div>

      {/* Product Information Body */}
      <div className="p-5 flex-1 flex flex-col">
        {/* Rating and Review Count */}
        <div className="flex items-center gap-2 mb-2">
          {renderStars(product.rating)}
          <span className="text-xs font-semibold text-gray-700 dark:text-gray-300">
            {product.rating}
          </span>
          <span className="text-xs text-gray-400 font-medium">
            ({product.reviewCount} Reviews)
          </span>
        </div>

        {/* Title */}
        <h3 
          onClick={() => onNavigate('product-review', product.id)}
          className="text-lg font-bold text-gray-900 dark:text-white group-hover:text-amber-500 dark:group-hover:text-amber-400 transition-colors cursor-pointer line-clamp-2 min-h-[3.5rem] leading-snug"
        >
          {product.title}
        </h3>

        {/* Pricing tag */}
        <div className="flex items-baseline gap-1.5 mt-2 mb-3">
          <span className="text-2xl font-black text-gray-900 dark:text-white">${product.price}</span>
          <span className="text-xs font-medium text-gray-400 uppercase tracking-wider">On Amazon</span>
        </div>

        {/* Snippet Description */}
        <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed mb-4 line-clamp-2">
          {product.description}
        </p>

        {/* Pros Highlight List */}
        <div className="space-y-1.5 mb-6 flex-1">
          {product.pros.slice(0, 2).map((pro, index) => (
            <div key={index} className="flex items-start gap-2 text-xs">
              <div className="p-0.5 rounded-full bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5">
                <Check className="h-3 w-3 stroke-[3]" />
              </div>
              <span className="text-gray-600 dark:text-gray-300 line-clamp-1">{pro}</span>
            </div>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-2 gap-2.5 pt-4 border-t border-gray-100 dark:border-gray-700/60 mt-auto">
          <button
            onClick={() => onNavigate('product-review', product.id)}
            className="py-2.5 px-4 bg-gray-50 hover:bg-gray-100 dark:bg-gray-800 dark:hover:bg-gray-750 text-gray-700 dark:text-gray-200 border border-gray-200 dark:border-gray-700 font-bold text-xs rounded-xl transition-all flex items-center justify-center gap-1.5"
          >
            <span>Full Review</span>
            <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition-transform" />
          </button>

          <a
            href={getAffiliateUrl(product.affiliateUrl)}
            target="_blank"
            rel="noopener noreferrer nofollow"
            className="py-2.5 px-4 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-bold text-xs rounded-xl transition-all shadow-md shadow-amber-500/10 hover:shadow-lg flex items-center justify-center gap-1.5"
            id={`buy-button-${product.id}`}
          >
            <span>View on Amazon</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
}
