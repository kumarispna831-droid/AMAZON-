import { ArrowRight, Mail, Phone, MapPin, ExternalLink, ShieldAlert } from 'lucide-react';
import siteLogo from '../assets/images/site_logo_1782768712806.jpg';

interface FooterProps {
  onNavigate: (view: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-gray-950 text-gray-300 border-t border-gray-800 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {/* Brand Column */}
          <div className="space-y-4">
            <div 
              onClick={() => onNavigate('home')}
              className="flex items-center gap-2 cursor-pointer select-none group"
              id="footer-logo"
            >
              <div className="w-9 h-9 rounded-full overflow-hidden bg-amber-500 flex items-center justify-center border border-amber-500/20 group-hover:scale-105 transition-all duration-300">
                <img 
                  src={siteLogo} 
                  alt="Hindi Deals Reviews Logo" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <span className="font-sans font-bold text-lg tracking-tight text-white group-hover:text-amber-400 transition-colors">
                Hindi Deals <span className="text-amber-500">Reviews</span>
              </span>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed">
              We provide comprehensive, high-integrity product reviews, hands-on specs, and dynamic side-by-side product comparisons to make your purchasing decisions stress-free.
            </p>
            <div className="flex items-center gap-2 text-xs text-amber-500 bg-amber-500/10 p-2.5 rounded border border-amber-500/20">
              <ShieldAlert className="h-4 w-4 shrink-0" />
              <span>Independent testing & unbiased expert buying guides.</span>
            </div>
          </div>

          {/* Categories / Navigation Column */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">Explore Gear</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <button 
                  onClick={() => onNavigate('category-Laptops')} 
                  className="hover:text-amber-500 transition-colors text-left text-gray-400 hover:translate-x-1 duration-150 flex items-center gap-1"
                >
                  <ArrowRight className="h-3 w-3" /> Laptops & Tech
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onNavigate('category-Smart Home')} 
                  className="hover:text-amber-500 transition-colors text-left text-gray-400 hover:translate-x-1 duration-150 flex items-center gap-1"
                >
                  <ArrowRight className="h-3 w-3" /> Smart Home Systems
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onNavigate('category-Fitness & Outdoors')} 
                  className="hover:text-amber-500 transition-colors text-left text-gray-400 hover:translate-x-1 duration-150 flex items-center gap-1"
                >
                  <ArrowRight className="h-3 w-3" /> Fitness & Outdoor Gear
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onNavigate('compare-matrix')} 
                  className="hover:text-amber-500 transition-colors text-left text-gray-400 hover:translate-x-1 duration-150 flex items-center gap-1"
                >
                  <ArrowRight className="h-3 w-3" /> Interactive Comparisons
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onNavigate('ai-assistant')} 
                  className="text-amber-400 hover:text-amber-500 transition-colors text-left hover:translate-x-1 duration-150 flex items-center gap-1 font-medium"
                >
                  <ArrowRight className="h-3 w-3" /> AI Shopping Assistant
                </button>
              </li>
            </ul>
          </div>

          {/* Quick Support Column */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <button onClick={() => onNavigate('about')} className="hover:text-amber-500 transition-colors text-gray-400 text-left">
                  About Our Team
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('blog')} className="hover:text-amber-500 transition-colors text-gray-400 text-left">
                  Read our Blog
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('faq')} className="hover:text-amber-500 transition-colors text-gray-400 text-left">
                  FAQ & Disclosures
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('contact')} className="hover:text-amber-500 transition-colors text-gray-400 text-left">
                  Contact Support
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('privacy')} className="hover:text-amber-500 transition-colors text-gray-400 text-left">
                  Privacy Policy
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('terms')} className="hover:text-amber-500 transition-colors text-gray-400 text-left">
                  Terms & Conditions
                </button>
              </li>
            </ul>
          </div>

          {/* Affiliate Disclaimer Callout */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider">Amazon Associate Status</h3>
            <p className="text-xs text-gray-400 leading-relaxed bg-gray-900 p-3 rounded border border-gray-800">
              Hindi Deals Reviews is a participant in the Amazon Services LLC Associates Program, an affiliate advertising program designed to provide a means for sites to earn advertising fees by advertising and linking to Amazon.com. As an Amazon Associate, we earn commissions from qualifying purchases.
            </p>
            <p className="text-[11px] text-gray-500">
              Amazon and the Amazon logo are trademarks of Amazon.com, Inc. or its affiliates.
            </p>
          </div>

        </div>

        {/* Bottom bar with copyright */}
        <div className="border-t border-gray-850 mt-12 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gray-500">
            © {currentYear} Hindi Deals Reviews Inc. All rights reserved. Made for smart shoppers.
          </p>
          <div className="flex gap-4 text-xs text-gray-400">
            <button onClick={() => onNavigate('privacy')} className="hover:underline">Privacy</button>
            <span>•</span>
            <button onClick={() => onNavigate('terms')} className="hover:underline">Terms</button>
            <span>•</span>
            <button onClick={() => onNavigate('contact')} className="hover:underline">Cookies</button>
          </div>
        </div>

      </div>
    </footer>
  );
}
