/**
 * Amazon Affiliate Link Helper and Tracking Tag Rewriter
 * This utility allows publishers to dynamically swap the default tracking tag
 * with their own Amazon Associates ID (e.g., 'yourtag-20') across all links.
 */

export function getAffiliateUrl(url: string, tag?: string): string {
  if (!url) return '';
  
  const savedTag = tag || localStorage.getItem('amazon_affiliate_tag') || 'yourtag-20';
  
  // If the url already has a 'tag=' parameter, replace its value
  if (url.includes('tag=')) {
    return url.replace(/tag=[^&]+/, `tag=${encodeURIComponent(savedTag)}`);
  }
  
  // Otherwise, append the tag parameter safely
  const separator = url.includes('?') ? '&' : '?';
  return `${url}${separator}tag=${encodeURIComponent(savedTag)}`;
}

export function getSavedAffiliateTag(): string {
  return localStorage.getItem('amazon_affiliate_tag') || 'yourtag-20';
}

export function saveAffiliateTag(tag: string): void {
  const cleanTag = tag.trim().toLowerCase();
  if (cleanTag) {
    localStorage.setItem('amazon_affiliate_tag', cleanTag);
  } else {
    localStorage.removeItem('amazon_affiliate_tag');
  }
}
