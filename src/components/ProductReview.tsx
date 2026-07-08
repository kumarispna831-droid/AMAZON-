import { useState, useEffect } from 'react';
import { 
  Star, 
  Check, 
  X, 
  ExternalLink, 
  ArrowLeft, 
  ArrowRight, 
  ShieldCheck, 
  Heart, 
  ShoppingBag, 
  ListTodo,
  HelpCircle,
  ChevronDown,
  ChevronUp,
  ThumbsUp,
  Award,
  Flame,
  Eye,
  Sparkles,
  Code,
  Copy,
  CheckCircle2
} from 'lucide-react';
import { Product } from '../types';
import { PRODUCTS } from '../data';
import { getAffiliateUrl } from '../utils/affiliate';
import { generateProductSchema, getBrandName } from '../utils/schema';

interface ProductReviewProps {
  product: Product;
  onNavigate: (view: string, id?: string) => void;
}

interface FeatureItem {
  title: string;
  description: string;
  badge: string;
}

interface FAQItem {
  question: string;
  answer: string;
}

// 1. Detailed multi-angle product images for Gallery
const PRODUCT_IMAGES: Record<string, string[]> = {
  'macbook-air-m3': [
    'https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?w=800&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=800&auto=format&fit=crop&q=80',
  ],
  'dell-xps-15': [
    'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=800&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=800&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=800&auto=format&fit=crop&q=80',
  ],
  'asus-zephyrus-g14': [
    'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=800&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=800&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=800&auto=format&fit=crop&q=80',
  ],
  'philips-hue-kit': [
    'https://images.unsplash.com/photo-1550985616-10810253b84d?w=800&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1565814636199-ae8133055c1c?w=800&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1507646227500-4d389b0012be?w=800&auto=format&fit=crop&q=80',
  ],
  'ecobee-thermostat': [
    'https://images.unsplash.com/photo-1595853035070-59a39fe84de3?w=800&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?w=800&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1545259741-2ea3ebf61fa3?w=800&auto=format&fit=crop&q=80',
  ],
  'ring-doorbell-pro-2': [
    'https://images.unsplash.com/photo-1558002038-1055907df827?w=800&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1508962914676-134849a727f0?w=800&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1585776245991-cf89dd7fc73a?w=800&auto=format&fit=crop&q=80',
  ],
  'garmin-fenix-7': [
    'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=800&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1434494878577-86c23bcb06b9?w=800&auto=format&fit=crop&q=80',
  ],
  'yeti-tundra-45': [
    'https://images.unsplash.com/photo-1531512073830-ba829b44a45b?w=800&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1563227812-0ea4c22e6cc8?w=800&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=800&auto=format&fit=crop&q=80',
  ],
  'osprey-talon-22': [
    'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?w=800&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1501555088652-021faa106b9b?w=800&auto=format&fit=crop&q=80',
  ],
};

// 2. Specific Feature Bullet Points for Feature Grid
const PRODUCT_FEATURES: Record<string, FeatureItem[]> = {
  'macbook-air-m3': [
    { title: 'Apple M3 Silicon Powerhouse', description: 'Engineered with 3nm processor architecture delivering exceptional efficiency and lightning-fast single and multi-core performance.', badge: 'Performance' },
    { title: 'Whisper-Quiet Fanless Architecture', description: 'Remains completely silent and cool even under strenuous productivity workloads, utilizing passive metallic thermal spreaders.', badge: 'Quiet Operation' },
    { title: 'Sublime Liquid Retina Panel', description: 'Features a stunning 500-nit high-brightness display with True Tone technology and wide P3 color accuracy.', badge: 'Display' },
    { title: 'Up to 18 Hours Wireless Web', description: 'Incredible day-and-night battery optimization that lets you reliably tackle work trips without a power adapter.', badge: 'Battery Life' }
  ],
  'dell-xps-15': [
    { title: 'Intel Core H-Series Processing', description: 'Tackle intense compiler projects, architectural rendering, and bulk data exports with up to 14 cores and 20 threads.', badge: 'CPU Power' },
    { title: 'NVIDIA Studio RTX Graphics', description: 'Empowered with dedicated ray tracing and hardware encoders optimized to speed up Adobe Creative Suite and Blender.', badge: 'Graphics' },
    { title: 'InfinityEdge OLED Touchscreen', description: 'A gorgeous near-borderless screen delivering perfect deep blacks, infinite contrast, and professional-grade DCI-P3 tuning.', badge: 'OLED Display' },
    { title: 'Carbon Fiber Palm Comfort', description: 'Crafted with premium black aerospace carbon fiber that remains thermally comfortable and extremely lightweight.', badge: 'Premium Build' }
  ],
  'asus-zephyrus-g14': [
    { title: 'ROG Nebula OLED Panel', description: 'Ultra-fast 120Hz refresh rate OLED screen with a near-instant 0.2ms response time, custom color-calibrated for gaming.', badge: 'Display' },
    { title: 'AMD Ryzen 9 Processor', description: 'Combines supreme multicore processing capability with incredible daily energy conservation protocols.', badge: 'Processor' },
    { title: 'DLSS 3.5 AI Frame Boost', description: 'Harnesses neural rendering to upscale game resolutions and generate fully simulated frames for ultra-fluid gaming.', badge: 'Gaming' },
    { title: 'Tri-Fan Thermal System', description: 'Equipped with liquid metal compound and customized arc flow fans to maintain sustained cool gaming limits.', badge: 'Thermals' }
  ],
  'philips-hue-kit': [
    { title: '16 Million Vivid Colors', description: 'Create stunning interior moods, custom gaming backdrops, or relaxing circadian sleep spaces with custom colors.', badge: 'Color Engine' },
    { title: 'Hue Bridge Controller', description: 'The absolute brain of the network, enabling localized mesh Zigbee signal connections for up to 50 devices.', badge: 'Mesh Controller' },
    { title: 'Circadian Automation schedules', description: 'Automatically mimic sunrise in the morning and transition into eye-strain reducing amber tones at night.', badge: 'Automation' },
    { title: 'Seamless Smart Home Sync', description: 'Integrates natively with Amazon Alexa, Apple HomeKit, Google Home, and home automation systems.', badge: 'Integration' }
  ],
  'ecobee-thermostat': [
    { title: 'SmartSensor Room Balancing', description: 'Measures both room temperature and motion/occupancy to prioritize heating or cooling where you are sitting.', badge: 'Smart sensor' },
    { title: 'Indoor Air Quality monitor', description: 'Proactively measures relative humidity, CO2 levels, and harmful VOCs to advise you on fresh air ventilation.', badge: 'Health & Air' },
    { title: 'Intelligent Energy Algorithms', description: 'Adapts dynamically to local weather changes and your daily schedule to save up to 26% on heating/cooling bills.', badge: 'Energy Savings' },
    { title: 'Built-in Siri & Alexa Speaker', description: 'Provides built-in smart assistant voice support, remote control commands, and ambient music playback directly.', badge: 'Smart Hub' }
  ],
  'ring-doorbell-pro-2': [
    { title: 'Head-to-Toe 1536p HD Video', description: 'Enables an ultra-wide vertical frame so you can view delivery packages left directly on your doorstep floor.', badge: 'Camera HD' },
    { title: '3D Radar Motion Detection', description: 'Employs advanced radar sensors to set precise distance boundaries, preventing traffic triggers from the street.', badge: 'Radar Sensor' },
    { title: 'Bird\'s Eye Map View', description: 'Renders an aerial map trail showing the exact walking pathway visitors traversed when approaching your home.', badge: 'Security' },
    { title: 'Pinpoint Clear Two-Way Audio', description: 'Uses multi-microphone beamforming arrays to filter ambient background noise and traffic roar from voices.', badge: 'Audio' }
  ],
  'garmin-fenix-7': [
    { title: 'Sapphire Solar Charge Lens', description: 'Premium scratch-proof sapphire dome with transparent solar-harvesting rings extending watch battery lifespan.', badge: 'Solar Battery' },
    { title: 'Multiband GPS Precision', description: 'Leverages dual-frequency GPS coordinates to track extreme runs even in heavy forests or skyscraper shadow lines.', badge: 'GPS Mapping' },
    { title: 'Sustained Health Diagnostics', description: 'Continuous metrics tracking heart rate variability, blood oxygen, recovery timers, sleep stages, and daily physical limits.', badge: 'Biometrics' },
    { title: 'Preloaded TOPO Topography', description: 'Preloaded hiking trail layouts, golf courses worldwide, and ski slope maps directly viewable on your wrist offline.', badge: 'Navigation' }
  ],
  'yeti-tundra-45': [
    { title: 'Rotomolded Construction', description: 'Indestructible armored design built like a whitewater kayak to survive rough rapids, heavy impacts, and wild animals.', badge: 'Rugged Build' },
    { title: 'PermaFrost Polyurethane Wall', description: 'Features pressure-injected commercial-grade foam walls ensuring exceptional thermal barrier limits.', badge: 'Ice Retention' },
    { title: 'Interlocking T-Rex Latches', description: 'Heavy-duty rubber tension latches designed with molded keeper pins to seal the lid gasket shut.', badge: 'Sealing' },
    { title: 'Grizzly Bear Proof Certified', description: 'Formally certified as a bear-resistant product when secured with padlocks through its dual corner locks.', badge: 'Certified Safe' }
  ],
  'osprey-talon-22': [
    { title: 'AirScape Ribbed Foam Panel', description: 'Features custom-contoured mesh-covered back ventilation zones that stay comfortable and flush with your spine.', badge: 'Suspension' },
    { title: 'Seamless Wraparound Hipbelt', description: 'Distributes weight perfectly around your skeletal pelvis structure, preventing shoulder strain during climbing.', badge: 'Ergonomics' },
    { title: 'LidLock Cycle Helmet Clip', description: 'Convenient plastic retention clip that secure-locks a standard cycling helmet to the exterior of your backpack.', badge: 'Utility' },
    { title: 'Stash Pocketing Matrix', description: 'Includes expandable side mesh slots, quick harness sleeves, and dual hip belt zipper containers.', badge: 'Storage' }
  ]
};

// 3. Product-Specific FAQ Sheets
const PRODUCT_FAQS: Record<string, FAQItem[]> = {
  'macbook-air-m3': [
    { question: 'Is the 8GB RAM version enough for everyday tasks and editing?', answer: 'The base 8GB memory version is perfectly optimized for general office productivity, casual browsing, and basic photo editing. However, if you plan to edit multi-stream 4K video regularly, run complex software development environments, or manage dozens of background tabs, we strongly recommend purchasing the 16GB or 24GB Unified Memory option to future-proof your setup.' },
    { question: 'How many external monitors can I connect to this MacBook Air?', answer: 'The MacBook Air M3 supports up to two external displays simultaneously. However, this is only possible when the laptop lid is closed (clamshell mode). If the laptop lid is open, it will support only one external display.' },
    { question: 'Does this model get hot or throttle under load since it has no fan?', answer: 'Under everyday use, the MacBook Air remains completely cool and operates silently. For extended high-stress tasks (like continuous 3D renders or exporting long 4K videos), the system will warm up and eventually throttle CPU frequency slightly (by 10-15%) to maintain safe operating temperatures. If you have constant heavy rendering needs, the active fan-cooled MacBook Pro is a more suitable choice.' }
  ],
  'dell-xps-15': [
    { question: 'How is the battery life on the OLED model?', answer: 'The stunning 3.5K OLED touchscreen is highly power-hungry. On standard office tasks and web browsing, you can expect between 6 to 8 hours of battery life. If battery endurance is your highest priority, you may want to consider the non-OLED FHD+ display option or look towards the MacBook Air.' },
    { question: 'Can you upgrade the RAM and storage on this laptop?', answer: 'Yes! Unlike MacBooks, the Dell XPS 15 (9530) has user-accessible expansion slots. It features two DDR5 SO-DIMM memory slots supporting up to 64GB RAM, and two M.2 NVMe PCIe SSD slots, allowing you to easily expand your storage and memory as your workloads grow.' },
    { question: 'Is this laptop suitable for gaming?', answer: 'Yes, the onboard NVIDIA GeForce RTX 40-series GPU provides excellent performance for modern games. While it is designed primarily as a professional creator laptop rather than a dedicated high-refresh gaming machine, it easily handles popular games and esports titles with smooth frame rates at 1080p high settings.' }
  ],
  'asus-zephyrus-g14': [
    { question: 'Is the OLED screen prone to burn-in during long gaming sessions?', answer: 'ASUS equips the ROG Nebula OLED panel with built-in "OLED Care" software utilities. This includes smart pixel shifting, pixel refreshing, and automated taskbar hiding to safeguard the screen. As long as you keep these protective utilities enabled, the real-world burn-in risk is extremely minimal.' },
    { question: 'Does the laptop get loud or hot while gaming?', answer: 'Because it packs high-performance AMD and NVIDIA components into a compact 14-inch chassis, the fans will become quite audible under heavy gaming loads (reaching around 45-50 dB). Using the ASUS Armoury Crate software, you can easily switch to "Silent" or "Performance" profiles to lower fan noise at the cost of slight performance.' },
    { question: 'Can the RAM be upgraded on this specific model?', answer: 'For the 2024 OLED model of the Zephyrus G14, the LPDDR5X RAM is completely soldered to the motherboard to achieve the thin chassis design and maximum speed. Because of this, the memory is NOT user-upgradable, so you should choose either the 16GB or 32GB model at purchase.' }
  ],
  'philips-hue-kit': [
    { question: 'Do I really need the Hue Bridge, or can I just use Bluetooth?', answer: 'The bulbs in this starter kit support both Bluetooth and Zigbee (via the Hue Bridge). While Bluetooth allows you to control up to 10 bulbs inside a single room, the Hue Bridge is highly recommended. The Bridge unlocks out-of-home control, voice integrations, schedules, custom accessory pairing, and support for up to 50 lights.' },
    { question: 'Are these bulbs compatible with 5GHz Wi-Fi routers?', answer: 'Yes. The Hue Bridge connects directly to your router using a physical Ethernet cable. Since the bulbs communicate with the Bridge using the Zigbee protocol (which operates on a separate frequency), they do not put any load on your Wi-Fi network.' },
    { question: 'What is the lifespan of these LED smart bulbs?', answer: 'Philips Hue smart bulbs are rated to last up to 25,000 hours of use, which translates to roughly 22-25 years of average daily operation. They are also backed by a 2-year warranty.' }
  ],
  'ecobee-thermostat': [
    { question: 'Do I need a C-Wire (Common Wire) to install this thermostat?', answer: 'Yes, the Ecobee Smart Thermostat Premium requires a C-Wire for constant power. If your home heating and cooling system does not have a C-Wire, do not worry: Ecobee includes a Power Extender Kit (PEK) in the box, which lets you safely use your existing wires to power the thermostat.' },
    { question: 'How does the included SmartSensor improve heating/cooling?', answer: 'The remote SmartSensor measures both temperature and occupancy. You can place it in a room that gets too hot or cold (like a bedroom). The thermostat can then prioritize that room\'s temperature over the main hallway temperature when it detects someone is in that room.' },
    { question: 'Is there a monthly subscription fee for smart features?', answer: 'No! Unlike some other smart thermostat systems, all core features—including schedules, remote sensor readings, energy reports, smart home integrations, and mobile app controls—are completely free with no monthly subscription required.' }
  ],
  'ring-doorbell-pro-2': [
    { question: 'Does this doorbell require existing doorbell wiring?', answer: 'Yes, the Ring Video Doorbell Pro 2 is a wired-only device. It requires a hardwired connection with an existing doorbell transformer (16-24 VAC, 30VA max, 50/60Hz) to operate. If you do not have wiring, you will need a plug-in adapter or a battery-powered Ring doorbell.' },
    { question: 'Do I need a subscription to view recorded footage?', answer: 'Yes, to view saved video clips and access advanced history features, you need a Ring Protect subscription (starting at $4.99/month). Without a subscription, you will still receive real-time notifications, can view live video feeds, and use two-way talk for free.' },
    { question: 'What is the purpose of the 3D Motion Detection feature?', answer: 'The 3D Motion Detection uses radar technology to pinpoint precisely when and where a motion event starts. You can draw exact distance boundaries on a 3D satellite view of your property so you only get alerts when people enter a specific zone, eliminating false alerts from passing cars.' }
  ],
  'garmin-fenix-7': [
    { question: 'How much extra battery life does the Solar charging add?', answer: 'The Sapphire Solar lens can significantly extend battery life. In smartwatch mode, it can last up to 18 days on standard battery, and solar charging adds up to 4 additional days (assuming at least 3 hours per day outdoors in 50,000 lux light conditions). In GPS mode, it adds several hours of runtime.' },
    { question: 'Is this watch compatible with Apple iPhones and Android phones?', answer: 'Yes! The Garmin Fenix 7 Pro works seamlessly with both iOS and Android. You simply install the free Garmin Connect app to sync your workouts, customize watch faces, view health trends, and receive smart phone notifications.' },
    { question: 'What is the difference between this and a standard Apple Watch?', answer: 'The Garmin Fenix 7 is a professional-grade multisport training watch. While the Apple Watch is a general smartwatch with a 1-day battery life, the Fenix features a durable rugged design, buttons for easy operation during sweaty runs, extensive athletic metrics (VO2 max, training readiness, stamina tracking), preloaded offline maps, and weeks of battery life.' }
  ],
  'yeti-tundra-45': [
    { question: 'How long can the Yeti Tundra 45 keep ice frozen?', answer: 'Under optimal conditions, the Yeti Tundra 45 can keep ice frozen for up to 5 to 7 days. To achieve this, we recommend pre-cooling the cooler with dry ice or a bag of sacrificial ice beforehand, using a 2:1 ice-to-contents ratio, keeping the lid securely latched, and avoiding direct sunlight.' },
    { question: 'What is the actual capacity? Does it hold 45 quarts?', answer: 'Actually, the "45" in the name does not represent its exact capacity in quarts. The Yeti Tundra 45 holds approximately 37.6 quarts (or 9.4 gallons). This fits about 28 cans of beverage when using a recommended 2:1 ice-to-can ratio.' },
    { question: 'Is the cooler certified bear-resistant?', answer: 'Yes! The Tundra 45 is certified as a Bear-Resistant Container by the Interagency Grizzly Bear Committee (IGBC). To make it officially bearproof, you must secure the lid using two Master Lock padlocks in the integrated lock corners.' }
  ],
  'osprey-talon-22': [
    { question: 'Is this backpack fully waterproof?', answer: 'The Osprey Talon 22 is made of highly water-resistant nylon with a DWR (Durable Water Repellent) coating that sheds light rain or snow easily. However, it is not fully waterproof. For heavy rainstorms, we recommend purchasing a separate Osprey Raincover (Hi-Vis Raincover XS/S).' },
    { question: 'Does the pack include a hydration bladder (reservoir)?', answer: 'No, the Talon 22 does not ship with a hydration reservoir. It does, however, feature an external hydration sleeve located between the backpanel and the main compartment, which is compatible with any Osprey Hydraulics reservoir up to 3 liters.' },
    { question: 'What size pack should I get? Small/Medium or Large/X-Large?', answer: 'Osprey sizing is based on torso length, not body height. The Small/Medium is designed for torso lengths between 16 to 20 inches, while the Large/X-Large fits torsos from 19 to 23 inches. You can measure your torso from the C7 vertebra (base of neck) to the hip bones to find your perfect fit.' }
  ]
};

export default function ProductReview({ product, onNavigate }: ProductReviewProps) {
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [expandedFaqIndex, setExpandedFaqIndex] = useState<number | null>(0);
  const [showSchemaCode, setShowSchemaCode] = useState(false);
  const [copiedSchema, setCopiedSchema] = useState(false);
  const [liked, setLiked] = useState(false);

  // Dynamic Image List for product
  const imageList = PRODUCT_IMAGES[product.id] || [product.image];
  const featuresList = PRODUCT_FEATURES[product.id] || [];
  const faqList = PRODUCT_FAQS[product.id] || [];

  // Find products in the same category for comparison
  const categoryProducts = PRODUCTS.filter((p) => p.category === product.category);
  
  // Related Products (excluding current)
  const relatedProducts = PRODUCTS.filter(
    (p) => p.category === product.category && p.id !== product.id
  ).slice(0, 2);

  // Dynamic SEO Friendly Meta tags, Title and Schema JSON-LD Injection
  useEffect(() => {
    // Save previous document state
    const prevTitle = document.title;
    document.title = `${product.title} Complete Review: Specs, Pros, Cons & Deals - Hindi Deals Reviews`;

    // Dynamic meta description
    let metaDesc = document.querySelector('meta[name="description"]');
    const prevDesc = metaDesc ? metaDesc.getAttribute('content') : '';
    if (!metaDesc) {
      metaDesc = document.createElement('meta');
      metaDesc.setAttribute('name', 'description');
      document.head.appendChild(metaDesc);
    }
    metaDesc.setAttribute('content', `Read our honest review of the ${product.title}. We dive into actual specifications, pros and cons, detailed features, competitor comparison matrices, and current Amazon price drops.`);

    // Structured Product Schema JSON-LD Injection
    const scriptId = `seo-schema-ld-${product.id}`;
    let scriptTag = document.getElementById(scriptId) as HTMLScriptElement;
    if (!scriptTag) {
      scriptTag = document.createElement('script');
      scriptTag.id = scriptId;
      scriptTag.type = 'application/ld+json';
      document.head.appendChild(scriptTag);
    }

    const schemaData = generateProductSchema(product, imageList);

    scriptTag.textContent = JSON.stringify(schemaData, null, 2);

    // Reset index on product shift
    setActiveImageIndex(0);
    setExpandedFaqIndex(0);

    return () => {
      document.title = prevTitle;
      if (metaDesc && prevDesc) {
        metaDesc.setAttribute('content', prevDesc);
      } else if (metaDesc) {
        metaDesc.remove();
      }
      const tagToRemove = document.getElementById(scriptId);
      if (tagToRemove) {
        tagToRemove.remove();
      }
    };
  }, [product, imageList]);

  // Copy Schema.org markup helper
  const handleCopySchema = () => {
    const schemaData = generateProductSchema(product, imageList);

    navigator.clipboard.writeText(JSON.stringify(schemaData, null, 2));
    setCopiedSchema(true);
    setTimeout(() => setCopiedSchema(false), 2000);
  };

  const renderStars = (rating: number, sizeClass = "h-4 w-4") => {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    
    return (
      <div className="flex items-center gap-0.5 text-amber-500">
        {[...Array(5)].map((_, i) => {
          if (i < fullStars) {
            return <Star key={i} className={`${sizeClass} fill-amber-500 text-amber-500`} />;
          } else if (i === fullStars && hasHalfStar) {
            return (
              <div key={i} className="relative">
                <Star className={`${sizeClass} text-gray-300 dark:text-gray-600`} />
                <div className="absolute top-0 left-0 overflow-hidden w-1/2">
                  <Star className={`${sizeClass} fill-amber-500 text-amber-500`} />
                </div>
              </div>
            );
          } else {
            return <Star key={i} className={`${sizeClass} text-gray-300 dark:text-gray-600`} />;
          }
        })}
      </div>
    );
  };

  return (
    <article className="space-y-10" id={`product-review-container-${product.id}`}>
      
      {/* Breadcrumbs Navigation */}
      <nav className="flex items-center gap-2 text-xs font-semibold text-gray-500 dark:text-gray-400" aria-label="Breadcrumb">
        <button onClick={() => onNavigate('home')} className="hover:text-amber-500 transition-colors flex items-center gap-1">
          <ArrowLeft className="h-3 w-3" />
          <span>Back to Catalog</span>
        </button>
        <span>/</span>
        <button onClick={() => onNavigate(`category-${product.category}`)} className="hover:text-amber-500 transition-colors">{product.category}</button>
        <span>/</span>
        <span className="text-gray-900 dark:text-white truncate max-w-xs">{product.title}</span>
      </nav>

      {/* Main Product Presentation (Images + Core specs) */}
      <div className="bg-white dark:bg-gray-800 rounded-3xl border border-gray-150 dark:border-gray-700 shadow-sm overflow-hidden p-5 md:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          
          {/* LEFT: Product Images Gallery */}
          <div className="lg:col-span-5 space-y-4">
            <div className="relative aspect-square w-full rounded-2xl overflow-hidden bg-gray-50 dark:bg-gray-900 border border-gray-150 dark:border-gray-700 shadow-inner flex items-center justify-center">
              <img 
                src={imageList[activeImageIndex]} 
                alt={`${product.title} - View ${activeImageIndex + 1}`} 
                className="w-full h-full object-cover transition-all duration-300"
                referrerPolicy="no-referrer"
              />
              <span className="absolute top-3 left-3 bg-gray-950/80 backdrop-blur-sm text-white text-[9px] font-mono font-black uppercase tracking-widest px-2.5 py-1 rounded-full border border-white/10 z-10">
                {product.category}
              </span>
              <button 
                onClick={() => setLiked(!liked)}
                className="absolute top-3 right-3 p-2 rounded-full bg-white/90 dark:bg-gray-800/90 shadow-sm hover:scale-105 active:scale-95 transition-all text-gray-400 hover:text-rose-500 border border-gray-100 dark:border-gray-700"
              >
                <Heart className={`h-4.5 w-4.5 transition-colors ${liked ? 'fill-rose-500 text-rose-500' : ''}`} />
              </button>
            </div>
            
            {/* Gallery Thumbnails */}
            {imageList.length > 1 && (
              <div className="grid grid-cols-3 gap-3">
                {imageList.map((img, index) => (
                  <button
                    key={index}
                    onClick={() => setActiveImageIndex(index)}
                    className={`aspect-video rounded-xl overflow-hidden bg-gray-50 dark:bg-gray-900 border-2 transition-all ${
                      activeImageIndex === index 
                        ? 'border-amber-500 shadow-sm' 
                        : 'border-gray-150 dark:border-gray-700 opacity-70 hover:opacity-100 hover:border-gray-300 dark:hover:border-gray-500'
                    }`}
                  >
                    <img 
                      src={img} 
                      alt={`Thumbnail ${index + 1}`} 
                      className="w-full h-full object-cover" 
                      referrerPolicy="no-referrer"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* RIGHT: Product Core Metadata & Live Buy Block */}
          <div className="lg:col-span-7 space-y-5">
            <div className="flex items-center gap-2 flex-wrap">
              {product.isFeatured ? (
                <span className="bg-amber-500 text-white text-[10px] font-black uppercase tracking-wider px-3 py-1 rounded-full shadow-md shadow-amber-500/10 flex items-center gap-1 animate-pulse">
                  <Award className="h-3 w-3" />
                  <span>Editor's Top Pick</span>
                </span>
              ) : (
                <span className="bg-orange-500 text-white text-[10px] font-black uppercase tracking-wider px-3 py-1 rounded-full shadow-md shadow-orange-500/10 flex items-center gap-1">
                  <Flame className="h-3 w-3" />
                  <span>Popular Gear</span>
                </span>
              )}
              <span className="text-[10px] font-mono font-bold text-gray-400 dark:text-gray-400 uppercase tracking-widest bg-gray-100 dark:bg-gray-700 border border-gray-200/40 dark:border-gray-650 px-2.5 py-0.5 rounded-md">
                Verified price feed
              </span>
            </div>

            <h1 className="text-2xl md:text-3xl lg:text-4xl font-black text-gray-900 dark:text-white tracking-tight leading-tight">
              {product.title}
            </h1>

            {/* Ratings Summary Bar */}
            <div className="flex items-center gap-4 flex-wrap bg-gray-50 dark:bg-gray-850 p-3 rounded-2xl border border-gray-150 dark:border-gray-750">
              <div className="flex items-center gap-2 border-r border-gray-200 dark:border-gray-700 pr-4">
                {renderStars(product.rating, "h-4.5 w-4.5")}
                <span className="text-base font-black text-gray-900 dark:text-white ml-1">{product.rating}</span>
              </div>
              <div className="text-xs text-gray-500 dark:text-gray-400 font-medium">
                <span className="font-bold text-gray-800 dark:text-gray-250">{product.reviewCount}</span> verified Amazon ratings
              </div>
            </div>

            <p className="text-sm md:text-base text-gray-600 dark:text-gray-300 leading-relaxed">
              {product.description}
            </p>

            {/* Price Box with Amazon Buy Button */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 py-5 border-t border-b border-gray-100 dark:border-gray-700/60 justify-between">
              <div>
                <span className="block text-[10px] text-gray-400 dark:text-gray-500 font-bold uppercase tracking-wider mb-0.5">Tested Value Retail</span>
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-black text-gray-900 dark:text-white">${product.price}</span>
                  <span className="text-xs font-semibold text-emerald-500 bg-emerald-500/10 px-2 py-0.5 rounded">Prime Eligible</span>
                </div>
              </div>
              
              <div className="flex flex-col gap-1.5">
                <a
                  href={getAffiliateUrl(product.affiliateUrl)}
                  target="_blank"
                  rel="noopener noreferrer nofollow"
                  className="py-3 px-6 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-bold text-xs rounded-xl transition-all shadow-md shadow-amber-500/10 hover:shadow-lg flex items-center justify-center gap-2 hover:scale-101 active:scale-99"
                >
                  <ShoppingBag className="h-4 w-4 shrink-0" />
                  <span>Buy on Amazon Catalog</span>
                  <ExternalLink className="h-4 w-4 shrink-0" />
                </a>
                <span className="text-[9px] text-center text-gray-400 font-medium">Amazon Link Earns Affiliate Referral Commission</span>
              </div>
            </div>

            {/* Amazon Protections Warning */}
            <div className="flex items-start gap-2 text-xs text-emerald-600 dark:text-emerald-400 font-semibold bg-emerald-50 dark:bg-emerald-950/20 p-3 rounded-2xl border border-emerald-500/10">
              <ShieldCheck className="h-4.5 w-4.5 shrink-0 text-emerald-500 mt-0.5" />
              <div className="space-y-0.5">
                <span>Free Returns & Safe Transit Protections Included</span>
                <p className="text-[10px] text-gray-500 dark:text-gray-400 font-normal leading-relaxed">Purchases processed directly by Amazon under comprehensive customer satisfaction rules.</p>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Dynamic Features Grid Section */}
      {featuresList.length > 0 && (
        <div className="space-y-4">
          <div className="flex items-center gap-2 pb-2 border-b border-gray-150 dark:border-gray-750">
            <Sparkles className="h-5 w-5 text-amber-500" />
            <h2 className="text-lg font-black text-gray-900 dark:text-white">Highlighted Premium Features</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {featuresList.map((feature, i) => (
              <div key={i} className="bg-white dark:bg-gray-800 p-4 rounded-2xl border border-gray-150 dark:border-gray-700 shadow-sm flex flex-col justify-between space-y-3 hover:shadow-md transition-all duration-200">
                <div className="space-y-2">
                  <span className="inline-block text-[9px] font-black uppercase tracking-wider text-amber-600 dark:text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded-full">
                    {feature.badge}
                  </span>
                  <h3 className="text-xs font-black text-gray-850 dark:text-gray-150">{feature.title}</h3>
                  <p className="text-xs text-gray-500 dark:text-gray-450 leading-relaxed">{feature.description}</p>
                </div>
                <div className="pt-2 border-t border-gray-100 dark:border-gray-750 flex items-center gap-1.5 text-[10px] text-emerald-500 font-bold font-mono">
                  <Check className="h-3 w-3" />
                  <span>Tested Excellent</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Structured Pros & Cons Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Pros card */}
        <div className="bg-emerald-50/40 dark:bg-emerald-950/10 border border-emerald-500/15 p-5 md:p-6 rounded-3xl space-y-4">
          <h3 className="text-base font-bold text-emerald-800 dark:text-emerald-400 flex items-center gap-2">
            <div className="p-1 rounded-full bg-emerald-500/10">
              <Check className="h-4.5 w-4.5 text-emerald-600 dark:text-emerald-400 stroke-[3]" />
            </div>
            <span>Key Advantages (What We Loved)</span>
          </h3>
          <ul className="space-y-3">
            {product.pros.map((pro, index) => (
              <li key={index} className="flex gap-2.5 text-sm items-start">
                <div className="p-0.5 rounded-full bg-emerald-100 dark:bg-emerald-900/30 text-emerald-650 dark:text-emerald-400 mt-0.5 shrink-0">
                  <Check className="h-3.5 w-3.5 stroke-[2.5]" />
                </div>
                <span className="text-gray-750 dark:text-gray-300 font-medium leading-relaxed">{pro}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Cons card */}
        <div className="bg-rose-50/40 dark:bg-rose-950/10 border border-rose-500/15 p-5 md:p-6 rounded-3xl space-y-4">
          <h3 className="text-base font-bold text-rose-800 dark:text-rose-400 flex items-center gap-2">
            <div className="p-1 rounded-full bg-rose-500/10">
              <X className="h-4.5 w-4.5 text-rose-600 dark:text-rose-400 stroke-[3]" />
            </div>
            <span>Drawbacks (Areas of Compromise)</span>
          </h3>
          <ul className="space-y-3">
            {product.cons.map((con, index) => (
              <li key={index} className="flex gap-2.5 text-sm items-start">
                <div className="p-0.5 rounded-full bg-rose-100 dark:bg-rose-900/30 text-rose-650 dark:text-rose-400 mt-0.5 shrink-0">
                  <X className="h-3.5 w-3.5 stroke-[2.5]" />
                </div>
                <span className="text-gray-750 dark:text-gray-300 font-medium leading-relaxed">{con}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Dynamic Category Comparison Matrix */}
      {categoryProducts.length > 1 && (
        <div className="space-y-4">
          <div className="flex items-center gap-2 pb-2 border-b border-gray-150 dark:border-gray-750">
            <ListTodo className="h-5 w-5 text-amber-500" />
            <h2 className="text-lg font-black text-gray-900 dark:text-white">Competitor Comparison Matrix ({product.category})</h2>
          </div>
          <div className="overflow-x-auto rounded-2xl border border-gray-150 dark:border-gray-750 bg-white dark:bg-gray-800">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50 dark:bg-gray-850 border-b border-gray-150 dark:border-gray-750">
                  <th className="p-4 text-xs font-black text-gray-400 dark:text-gray-500 uppercase tracking-wider w-[240px]">Product Model</th>
                  <th className="p-4 text-xs font-black text-gray-400 dark:text-gray-500 uppercase tracking-wider text-center">Price</th>
                  <th className="p-4 text-xs font-black text-gray-400 dark:text-gray-500 uppercase tracking-wider text-center">Score</th>
                  <th className="p-4 text-xs font-black text-gray-400 dark:text-gray-500 uppercase tracking-wider">Key Highlight</th>
                  <th className="p-4 text-xs font-black text-gray-400 dark:text-gray-500 uppercase tracking-wider text-right">Review Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-150 dark:divide-gray-750 text-xs">
                {categoryProducts.map((p) => {
                  const isCurrent = p.id === product.id;
                  return (
                    <tr 
                      key={p.id} 
                      className={`transition-colors ${
                        isCurrent 
                          ? 'bg-amber-500/5 hover:bg-amber-500/10' 
                          : 'hover:bg-gray-50 dark:hover:bg-gray-850'
                      }`}
                    >
                      <td className="p-4 font-bold flex items-center gap-3">
                        <img 
                          src={p.image} 
                          alt={p.title} 
                          className="w-10 h-10 rounded-lg object-cover shrink-0 border border-gray-100 dark:border-gray-700"
                        />
                        <div className="min-w-0">
                          <span className="block truncate text-gray-900 dark:text-white max-w-[160px]">{p.title}</span>
                          {isCurrent && (
                            <span className="inline-block mt-0.5 text-[8px] font-mono font-black text-amber-600 bg-amber-500/10 border border-amber-500/20 px-1.5 py-0.2 rounded uppercase">
                              Currently Viewing
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="p-4 text-center font-black text-gray-900 dark:text-white">${p.price}</td>
                      <td className="p-4">
                        <div className="flex flex-col items-center">
                          <span className="font-mono font-bold text-gray-850 dark:text-gray-200">{p.rating} / 5</span>
                          <div className="scale-75 origin-center">{renderStars(p.rating, "h-3.5 w-3.5")}</div>
                        </div>
                      </td>
                      <td className="p-4 text-gray-600 dark:text-gray-450 leading-relaxed font-medium">
                        {p.pros[0] || 'Premium grade performance and build.'}
                      </td>
                      <td className="p-4 text-right">
                        {isCurrent ? (
                          <a
                            href={getAffiliateUrl(p.affiliateUrl)}
                            target="_blank"
                            rel="noopener noreferrer nofollow"
                            className="inline-flex items-center gap-1 py-1.5 px-3 bg-amber-500 hover:bg-amber-600 text-white font-bold text-[10px] rounded-lg transition-colors"
                          >
                            <span>Buy Prime</span>
                            <ShoppingBag className="h-3 w-3" />
                          </a>
                        ) : (
                          <button
                            onClick={() => onNavigate('product-review', p.id)}
                            className="inline-flex items-center gap-1 py-1.5 px-3 bg-gray-100 hover:bg-gray-200 dark:bg-gray-750 dark:hover:bg-gray-700 border border-gray-200 dark:border-gray-650 text-gray-700 dark:text-gray-200 font-bold text-[10px] rounded-lg transition-colors"
                          >
                            <span>Read Review</span>
                            <ArrowRight className="h-3 w-3" />
                          </button>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Specifications Table & Detailed Breakdown Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Specifications Sheet - Left */}
        <div className="lg:col-span-5 bg-white dark:bg-gray-800 p-5 md:p-6 rounded-3xl border border-gray-150 dark:border-gray-700 shadow-sm space-y-4">
          <h3 className="text-base font-bold text-gray-900 dark:text-white flex items-center gap-2 pb-2 border-b border-gray-100 dark:border-gray-750">
            <ListTodo className="h-4.5 w-4.5 text-amber-500" />
            <span>Specifications Sheet</span>
          </h3>
          <dl className="space-y-3 divide-y divide-gray-100 dark:divide-gray-750">
            {Object.entries(product.specs).map(([key, value], i) => (
              <div key={key} className={`flex justify-between gap-4 text-xs pt-3 ${i === 0 ? 'pt-0' : ''}`}>
                <dt className="font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider shrink-0 w-24">
                  {key}
                </dt>
                <dd className="font-bold text-gray-850 dark:text-gray-150 text-right">
                  {value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Detailed Review Text - Right */}
        <div className="lg:col-span-7 bg-white dark:bg-gray-800 p-6 md:p-8 rounded-3xl border border-gray-150 dark:border-gray-700 shadow-sm space-y-6">
          <div className="space-y-1 pb-3 border-b border-gray-100 dark:border-gray-750">
            <span className="text-[10px] font-black uppercase tracking-widest text-amber-500">In-depth Verdict</span>
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">
              Expert Lab Analysis & Buying Recommendations
            </h2>
          </div>
          <div className="prose dark:prose-invert max-w-none text-sm leading-relaxed text-gray-600 dark:text-gray-300 space-y-4 whitespace-pre-line">
            {product.longDescription}
          </div>
        </div>

      </div>

      {/* Frequently Asked Questions (FAQ) Section */}
      {faqList.length > 0 && (
        <div className="space-y-4">
          <div className="flex items-center gap-2 pb-2 border-b border-gray-150 dark:border-gray-750">
            <HelpCircle className="h-5 w-5 text-amber-500" />
            <h2 className="text-lg font-black text-gray-900 dark:text-white">Frequently Asked Questions (FAQ)</h2>
          </div>
          <div className="space-y-3">
            {faqList.map((faq, index) => {
              const isExpanded = expandedFaqIndex === index;
              return (
                <div 
                  key={index}
                  className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-150 dark:border-gray-700 shadow-sm overflow-hidden"
                >
                  <button
                    onClick={() => setExpandedFaqIndex(isExpanded ? null : index)}
                    className="w-full flex items-center justify-between p-4 text-left font-bold text-gray-900 dark:text-white hover:bg-gray-50 dark:hover:bg-gray-850 transition-colors text-xs md:text-sm"
                  >
                    <span className="flex items-center gap-2.5">
                      <span className="text-amber-500 font-mono text-sm font-black">Q{index + 1}.</span>
                      <span>{faq.question}</span>
                    </span>
                    {isExpanded ? (
                      <ChevronUp className="h-4 w-4 text-gray-400 shrink-0" />
                    ) : (
                      <ChevronDown className="h-4 w-4 text-gray-400 shrink-0" />
                    )}
                  </button>
                  {isExpanded && (
                    <div className="px-4 pb-4 pt-1 text-xs md:text-sm text-gray-650 dark:text-gray-300 border-t border-gray-100 dark:border-gray-750/50 leading-relaxed whitespace-pre-line">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* SEO Friendly Section: Search Preview & Raw Schema Code */}
      <div className="bg-gray-50 dark:bg-gray-900 border border-gray-150 dark:border-gray-800 rounded-3xl p-5 md:p-6 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-gray-200 dark:border-gray-800 pb-3">
          <div className="space-y-0.5">
            <h3 className="text-sm font-black text-gray-900 dark:text-white flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-indigo-500" />
              <span>SEO-Friendly Indexing Tools</span>
            </h3>
            <p className="text-[11px] text-gray-400">Validating Google search engine compatibility and Schema.org rich results snippet values.</p>
          </div>
          <button
            onClick={() => setShowSchemaCode(!showSchemaCode)}
            className="text-[11px] font-black text-indigo-500 dark:text-indigo-400 hover:text-indigo-600 flex items-center gap-1.5 self-start sm:self-center"
          >
            <Code className="h-3.5 w-3.5" />
            <span>{showSchemaCode ? 'Hide Schema Code' : 'View Raw Schema Code'}</span>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* Google Search Snippet Preview */}
          <div className="lg:col-span-6 space-y-2">
            <span className="text-[9px] font-mono font-black text-gray-400 dark:text-gray-500 uppercase tracking-widest block">Google Search Result Snippet Preview</span>
            <div className="bg-white dark:bg-gray-950 p-4 rounded-xl border border-gray-200 dark:border-gray-850 shadow-inner font-sans space-y-1 max-w-lg">
              <div className="flex items-center gap-1.5 text-xs text-gray-600 dark:text-gray-400">
                <span className="truncate">https://hindidealsreviews.com</span>
                <span>›</span>
                <span className="truncate">{product.category.toLowerCase().replace(/ & /g, '-')}</span>
              </div>
              <h4 className="text-sm font-semibold text-blue-800 dark:text-blue-400 hover:underline cursor-pointer font-sans leading-tight">
                {product.title} Complete Review: Specs, Pros, Cons & Deals - Hindi Deals Reviews
              </h4>
              <div className="flex items-center gap-1 text-[11px] text-amber-500">
                <span className="font-bold font-mono">Rating: {product.rating}</span>
                <span>•</span>
                <span>‎★‎★‎★‎★‎★</span>
                <span>•</span>
                <span className="text-gray-500 dark:text-gray-400 font-mono">{product.reviewCount} votes</span>
                <span>•</span>
                <span className="text-gray-500 dark:text-gray-400 font-mono">Price: ${product.price}</span>
              </div>
              <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed line-clamp-2">
                Read our honest review of the {product.title}. We dive into actual specifications, pros and cons, detailed features, competitor comparison matrices, and current Amazon price drops.
              </p>
            </div>
          </div>

          {/* Quick Technical SEO Details */}
          <div className="lg:col-span-6 space-y-3 text-xs">
            <span className="text-[9px] font-mono font-black text-gray-400 dark:text-gray-500 uppercase tracking-widest block">Microdata Schema Status</span>
            <div className="grid grid-cols-2 gap-3">
              <div className="p-3 bg-white dark:bg-gray-950 border border-gray-200 dark:border-gray-850 rounded-xl space-y-1">
                <span className="text-gray-400 text-[10px] block">Schema Type</span>
                <span className="font-bold text-gray-800 dark:text-gray-200">Schema.org/Product</span>
              </div>
              <div className="p-3 bg-white dark:bg-gray-950 border border-gray-200 dark:border-gray-850 rounded-xl space-y-1">
                <span className="text-gray-400 text-[10px] block">Rich Star Snippets</span>
                <span className="font-bold text-emerald-500 flex items-center gap-1">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  <span>Enabled (100%)</span>
                </span>
              </div>
            </div>
            <p className="text-[10px] text-gray-500 leading-relaxed">
              This webpage automatically injects valid <span className="font-mono bg-gray-200 dark:bg-gray-800 px-1 rounded">application/ld+json</span> rich metadata in the document header. This guarantees search engine crawlers (Googlebot, Bingbot) render active pricing and aggregate star ratings inside search results page metrics.
            </p>
          </div>

        </div>

        {/* Schema JSON Viewer Panel */}
        {showSchemaCode && (
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-[9px] font-mono font-black text-indigo-400 uppercase tracking-widest">Injected LD+JSON Payload</span>
              <button
                onClick={handleCopySchema}
                className="py-1 px-3 bg-gray-200 dark:bg-gray-800 hover:bg-gray-300 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-200 font-bold text-[10px] rounded flex items-center gap-1"
              >
                {copiedSchema ? <Check className="h-3 w-3 text-emerald-500" /> : <Copy className="h-3 w-3" />}
                <span>{copiedSchema ? 'Copied!' : 'Copy Schema'}</span>
              </button>
            </div>
            <pre className="bg-gray-950 text-emerald-400 p-4 rounded-xl text-[10px] overflow-x-auto max-h-[350px] font-mono border border-gray-800 scrollbar-thin">
              {JSON.stringify(generateProductSchema(product, imageList), null, 2)}
            </pre>
          </div>
        )}
      </div>

      {/* Large Call-To-Action (CTA) Banner */}
      <div className="bg-gradient-to-r from-gray-900 via-gray-950 to-gray-900 text-white rounded-3xl p-6 md:p-8 border border-gray-800 shadow-xl text-center relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8 opacity-5 transform translate-x-4 translate-y-[-10px] select-none pointer-events-none">
          <ShoppingBag className="h-44 w-44 text-amber-500" />
        </div>
        <div className="relative z-10 max-w-xl mx-auto space-y-4">
          <span className="text-[10px] font-mono font-bold tracking-widest text-amber-500 uppercase bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/20">
            Current Amazon Price Match
          </span>
          <h3 className="text-xl md:text-2xl font-black tracking-tight leading-tight">
            Ready to Upgrade? Lock In the Lowest Price Today
          </h3>
          <p className="text-xs text-gray-400 leading-relaxed">
            Clicking the link below redirects you directly to Amazon's secure catalog where you can access exclusive discount pricing, prime delivery benefits, and full manufacturer protections.
          </p>
          <div className="pt-2 flex flex-col sm:flex-row gap-4 justify-center items-center">
            <div className="flex items-baseline gap-1.5">
              <span className="text-[10px] text-gray-400 font-bold uppercase">Price:</span>
              <span className="text-2xl font-black text-amber-500">${product.price}</span>
            </div>
            <a
              href={getAffiliateUrl(product.affiliateUrl)}
              target="_blank"
              rel="noopener noreferrer nofollow"
              className="py-3 px-6 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-bold text-xs rounded-xl transition-all shadow-md shadow-amber-500/20 hover:shadow-lg flex items-center gap-1.5 hover:scale-101 active:scale-99"
            >
              <span>Secure This Deal on Amazon</span>
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>

      {/* Related Products Section */}
      {relatedProducts.length > 0 && (
        <div className="space-y-4 pt-4">
          <div className="flex items-center gap-2 pb-2 border-b border-gray-150 dark:border-gray-750">
            <Award className="h-5 w-5 text-amber-500" />
            <h2 className="text-lg font-black text-gray-900 dark:text-white">Related Product Reviews</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {relatedProducts.map((rp) => (
              <div 
                key={rp.id}
                onClick={() => onNavigate('product-review', rp.id)}
                className="bg-white dark:bg-gray-800 p-4 rounded-2xl border border-gray-150 dark:border-gray-700 hover:border-amber-500/50 dark:hover:border-amber-500/50 cursor-pointer flex items-center gap-4 transition-all group shadow-sm"
              >
                <img 
                  src={rp.image} 
                  alt={rp.title} 
                  className="w-16 h-16 rounded-xl object-cover shrink-0 border border-gray-150 dark:border-gray-750 group-hover:scale-102 transition-transform duration-200"
                  referrerPolicy="no-referrer"
                />
                <div className="min-w-0 flex-1 space-y-0.5">
                  <span className="text-[8px] font-mono font-bold text-amber-500 uppercase tracking-widest block">
                    {rp.category}
                  </span>
                  <h4 className="text-xs font-bold text-gray-800 dark:text-gray-200 line-clamp-2 leading-snug group-hover:text-amber-500 transition-colors">
                    {rp.title}
                  </h4>
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-black text-gray-900 dark:text-white">${rp.price}</span>
                    <span className="text-[10px] text-amber-500">★ {rp.rating}</span>
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 text-gray-400 group-hover:translate-x-1 group-hover:text-amber-500 transition-all shrink-0" />
              </div>
            ))}
          </div>
        </div>
      )}

    </article>
  );
}
