import { useState, useEffect } from 'react';
import { HelpCircle, ChevronDown, ChevronUp, AlertCircle, Code, Copy, Check } from 'lucide-react';
import { FAQ_ITEMS } from '../data';
import { generateFAQSchema } from '../utils/schema';

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [showSchemaCode, setShowSchemaCode] = useState(false);
  const [copiedSchema, setCopiedSchema] = useState(false);

  // Auto-inject FAQPage Schema in Head for SEO optimization
  useEffect(() => {
    let scriptTag = document.getElementById('faq-json-ld') as HTMLScriptElement;
    if (!scriptTag) {
      scriptTag = document.createElement('script');
      scriptTag.type = 'application/ld+json';
      scriptTag.id = 'faq-json-ld';
      document.head.appendChild(scriptTag);
    }

    const schemaData = generateFAQSchema(FAQ_ITEMS);
    scriptTag.textContent = JSON.stringify(schemaData, null, 2);

    return () => {
      const existingTag = document.getElementById('faq-json-ld');
      if (existingTag) {
        existingTag.remove();
      }
    };
  }, []);

  const handleCopySchema = () => {
    const schemaData = generateFAQSchema(FAQ_ITEMS);
    navigator.clipboard.writeText(JSON.stringify(schemaData, null, 2));
    setCopiedSchema(true);
    setTimeout(() => setCopiedSchema(false), 2000);
  };

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  // Group FAQ items by category
  const categories = Array.from(new Set(FAQ_ITEMS.map((item) => item.category)));

  return (
    <section className="space-y-6" id="faq-section-container">
      
      {/* FAQ Header & FTC Banner */}
      <div className="bg-white dark:bg-gray-800 p-6 md:p-8 rounded-2xl border border-gray-150 dark:border-gray-700 shadow-sm space-y-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-amber-500/10 text-amber-500">
            <HelpCircle className="h-6 w-6" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">
              Frequently Asked Questions & Disclosures
            </h2>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              How we review products, select comparisons, and earn commissions. Transparency is our highest priority.
            </p>
          </div>
        </div>

        {/* FTC Disclosure Alert Banner */}
        <div className="flex gap-3 text-sm text-amber-800 dark:text-amber-400 bg-amber-500/10 p-4 rounded-xl border border-amber-500/20 leading-relaxed">
          <AlertCircle className="h-5 w-5 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <h4 className="font-bold">Federal Trade Commission (FTC) Affiliate Disclosure:</h4>
            <p className="text-xs">
              We believe in 100% honesty on the web. Our website uses Amazon affiliate referral links. When you click these links and make a purchase, we earn a small percentage of that purchase as a commission from Amazon. This does not change the price you pay, and it helps support our independent review staff so we can buy, test, and write detailed buying guides.
            </p>
          </div>
        </div>

        {/* Dynamic FAQ JSON-LD Schema Toolkit Block */}
        <div className="border-t border-gray-150 dark:border-gray-700/60 pt-4 space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400 dark:text-gray-500">
                SEO Schema.org Metadata Engine
              </h4>
              <p className="text-[11px] text-gray-500 dark:text-gray-400 mt-0.5">
                Google-compliant <strong className="font-semibold text-gray-700 dark:text-gray-300">FAQPage JSON-LD</strong> markup is automatically active in the page source.
              </p>
            </div>
            
            <div className="flex items-center gap-2">
              <button
                onClick={() => setShowSchemaCode(!showSchemaCode)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gray-50 hover:bg-gray-100 dark:bg-gray-850 dark:hover:bg-gray-750 text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-750 transition-colors text-xs font-bold"
              >
                <Code className="h-3.5 w-3.5 text-amber-500" />
                <span>{showSchemaCode ? 'Hide Schema' : 'View Schema'}</span>
              </button>

              <button
                onClick={handleCopySchema}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white transition-colors text-xs font-bold shadow-sm"
              >
                {copiedSchema ? (
                  <>
                    <Check className="h-3.5 w-3.5" />
                    <span>Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copy JSON-LD</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {showSchemaCode && (
            <div className="space-y-2 animate-fadeIn">
              <div className="flex items-center justify-between px-3 py-1 bg-gray-950/90 text-gray-400 rounded-t-xl text-[10px] font-mono border-b border-gray-800">
                <span>FAQPage JSON-LD (Schema.org compliant)</span>
                <span className="text-emerald-400">● Live Injected in head</span>
              </div>
              <pre className="bg-gray-950 text-emerald-400 p-4 rounded-b-xl text-[10px] overflow-x-auto max-h-[350px] font-mono border border-gray-800 scrollbar-thin leading-relaxed">
                {JSON.stringify(generateFAQSchema(FAQ_ITEMS), null, 2)}
              </pre>
            </div>
          )}
        </div>
      </div>

      {/* Categorized FAQ Grid */}
      <div className="space-y-6">
        {categories.map((category) => {
          const itemsInCat = FAQ_ITEMS.filter((item) => item.category === category);
          return (
            <div key={category} className="space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-gray-400 dark:text-gray-500 pl-1">
                {category}
              </h3>
              
              <div className="space-y-2.5">
                {itemsInCat.map((item, index) => {
                  // Generate unique index for tracking
                  const globalIndex = FAQ_ITEMS.indexOf(item);
                  const isOpen = openIndex === globalIndex;
                  
                  return (
                    <div
                      key={globalIndex}
                      className="bg-white dark:bg-gray-800 rounded-xl border border-gray-150 dark:border-gray-700 shadow-sm overflow-hidden transition-all"
                    >
                      {/* Accordion Trigger */}
                      <button
                        onClick={() => toggleAccordion(globalIndex)}
                        className="w-full flex items-center justify-between p-4 text-left font-bold text-gray-800 dark:text-gray-100 hover:text-amber-500 dark:hover:text-amber-400 transition-colors text-sm"
                      >
                        <span className="pr-4">{item.question}</span>
                        {isOpen ? (
                          <ChevronUp className="h-4 w-4 text-gray-400 shrink-0" />
                        ) : (
                          <ChevronDown className="h-4 w-4 text-gray-400 shrink-0" />
                        )}
                      </button>

                      {/* Accordion Content Panel */}
                      {isOpen && (
                        <div className="px-4 pb-4 pt-1 border-t border-gray-50 dark:border-gray-750 text-xs md:text-sm text-gray-600 dark:text-gray-300 leading-relaxed bg-gray-50/50 dark:bg-gray-850/10">
                          {item.answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

    </section>
  );
}
