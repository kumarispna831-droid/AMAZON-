import { Product, FAQItem } from '../types';
import { getAffiliateUrl } from './affiliate';

/**
 * Get the proper brand name for a product based on category and ID
 */
export function getBrandName(product: Product): string {
  const category = product.category;
  const id = product.id;
  if (category === 'Laptops') {
    if (id.includes('macbook')) return 'Apple';
    if (id.includes('dell')) return 'Dell';
    return 'ASUS';
  }
  if (category === 'Smart Home') {
    if (id.includes('hue')) return 'Philips Hue';
    if (id.includes('ecobee')) return 'Ecobee';
    return 'Ring';
  }
  if (category === 'Fitness & Outdoors') {
    if (id.includes('fenix')) return 'Garmin';
    if (id.includes('yeti')) return 'YETI';
    return 'Osprey';
  }
  return 'Premium Brand';
}

/**
 * Generate a standard-compliant, rich Product Schema (JSON-LD)
 * for maximum SEO performance.
 */
export function generateProductSchema(product: Product, imageList: string[]) {
  const brandName = getBrandName(product);
  
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    "name": product.title,
    "image": imageList,
    "description": product.description,
    "brand": {
      "@type": "Brand",
      "name": brandName
    },
    "sku": `${product.id.toUpperCase()}-2026`,
    "mpn": `${product.id.toUpperCase()}-MPN`,
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": product.rating,
      "reviewCount": product.reviewCount,
      "bestRating": "5",
      "worstRating": "1"
    },
    "offers": {
      "@type": "Offer",
      "url": getAffiliateUrl(product.affiliateUrl),
      "priceCurrency": "USD",
      "price": product.price,
      "priceValidUntil": "2027-12-31",
      "itemCondition": "https://schema.org/NewCondition",
      "availability": "https://schema.org/InStock",
      "seller": {
        "@type": "Organization",
        "name": "Amazon"
      }
    },
    "review": {
      "@type": "Review",
      "author": {
        "@type": "Person",
        "name": "Alex Carter"
      },
      "datePublished": "2026-06-29",
      "reviewBody": product.longDescription ? product.longDescription.slice(0, 150) + '...' : product.description,
      "reviewRating": {
        "@type": "Rating",
        "ratingValue": product.rating,
        "bestRating": "5",
        "worstRating": "1"
      }
    }
  };
}

/**
 * Generate standard-compliant rich FAQ Schema (JSON-LD)
 * for maximum SEO performance.
 */
export function generateFAQSchema(faqItems: FAQItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqItems.map(item => ({
      "@type": "Question",
      "name": item.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": item.answer
      }
    }))
  };
}
