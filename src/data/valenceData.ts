export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  summary: string;
  deliverables: string[];
  architectureHighlights: string[];
  idealFor: string;
  iconName: 'globe' | 'cpu' | 'shopping-bag' | 'user-check' | 'search';
}

export interface ValueItem {
  id: string;
  number: string;
  title: string;
  description: string;
  iconName: 'sparkles' | 'smartphone' | 'briefcase' | 'layout' | 'code' | 'globe-2';
}

export interface ProjectDemoItem {
  id: string;
  title: string;
  category: 'Business Website' | 'E-commerce Website' | 'ERP Dashboard' | 'Personal Portfolio';
  serviceId: string;
  label: string;
  summary: string;
  keyModules: string[];
  architectureStack: string;
  imagePath: string;
  interactiveSpecs: {
    layoutSystem: string;
    primaryFlow: string;
    responsiveTarget: string;
  };
}

export type LiveProjectFilterGroup =
  | 'All Work'
  | 'E-Commerce'
  | 'Business & Advisory'
  | 'Architecture & Realty'
  | 'Creative & Culture';

export interface LiveProjectItem {
  id:
    | 'akritistudio'
    | 'herbunic'
    | 'inknsouls'
    | 'magicmoments'
    | 'skumarrealty'
    | 'rudrakshvedhastudio'
    | 'leapx'
    | 'primelabuae'
    | 'artiquedesign';
  number: string;
  name: string;
  displayUrl: string;
  href: string;
  category: string;
  filterGroup: Exclude<LiveProjectFilterGroup, 'All Work'>;
  serviceId: string;
  imagePath: string;
  tagline: string;
  description: string;
  highlights: readonly string[];
}

export const MASCOT_HERO_IMAGE = '/assets/aistudio/image_f4c27848.png';
export const MASCOT_CENTERED_PRESENTER_IMAGE = '/assets/aistudio/image_7fbc0f6d.png';
export const MASCOT_WALKING_INTRO_IMAGE = '/assets/aistudio/image_c0b07820.png';

export const VALENCE_INSTAGRAM_DM_URL = 'https://ig.me/m/valence.lab';
export const VALENCE_INSTAGRAM_URL = 'https://www.instagram.com/valence.lab?knvt=M3I2OGgyYXRjenpv';
export const VALENCE_LINKEDIN_URL = 'https://www.linkedin.com/company/valence-lab';

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'business-websites',
    number: '01',
    title: 'Business Websites',
    shortTitle: 'Business Websites',
    summary:
      'High-impact corporate websites and conversion-focused landing pages engineered to communicate authority and turn visitors into inquiries.',
    deliverables: [
      'Professional company websites',
      'Landing pages',
      'Business profile websites',
      'Responsive website design',
    ],
    architectureHighlights: [
      'Structured narrative flow with fast initial paint',
      'SEO-ready semantic HTML5 architecture & clean metadata',
      'Cross-device responsive layout from mobile to 4K displays',
    ],
    idealFor: 'Growing companies, consultancies, agencies, and service organizations establishing a flagship web presence.',
    iconName: 'globe',
  },
  {
    id: 'customised-erp',
    number: '02',
    title: 'Customised ERP',
    shortTitle: 'Customised ERP',
    summary:
      'Tailored operational interfaces and administrative systems built around your exact business workflows rather than rigid off-the-shelf templates.',
    deliverables: [
      'Custom business management systems',
      'Administrative dashboards',
      'Workflow management solutions',
      'Business process automation',
    ],
    architectureHighlights: [
      'Role-oriented administrative consoles & task pipelines',
      'Real-time operational tables with clean data filtering',
      'Automated routine checkpoints to reduce manual entry',
    ],
    idealFor: 'Operations teams and organisations ready to centralise internal workflows, resource planning, and reporting.',
    iconName: 'cpu',
  },
  {
    id: 'ecommerce',
    number: '03',
    title: 'E-commerce',
    shortTitle: 'E-commerce',
    summary:
      'Modern digital storefronts designed for effortless product discovery, intuitive catalogue management, and frictionless checkout journeys.',
    deliverables: [
      'Online shopping websites',
      'Product management interfaces',
      'Shopping cart and checkout interfaces',
      'Modern online store experiences',
    ],
    architectureHighlights: [
      'Editorial product grids with instant variant & category filtering',
      'Slide-over cart drawer and streamlined multi-step checkout UI',
      'Mobile-first thumb-zone navigation for shoppers on the go',
    ],
    idealFor: 'Retail brands, direct-to-consumer launches, and specialty stores bringing their catalogue online.',
    iconName: 'shopping-bag',
  },
  {
    id: 'portfolios',
    number: '04',
    title: 'Portfolios',
    shortTitle: 'Portfolios',
    summary:
      'Distinctive personal websites and creative showcases that present your work, credentials, and identity with clarity and memorable craft.',
    deliverables: [
      'Personal portfolio websites',
      'Professional profile websites',
      'Developer portfolios',
      'Creative portfolio experiences',
    ],
    architectureHighlights: [
      'Bespoke typographic hierarchy & interactive case study layouts',
      'Smooth project filtering and distraction-free media inspection',
      'Direct inquiry and resume/credential presentation blocks',
    ],
    idealFor: 'Founders, developers, designers, architects, and independent professionals showcasing signature work.',
    iconName: 'user-check',
  },
  {
    id: 'seo-services',
    number: '05',
    title: 'SEO Services',
    shortTitle: 'SEO Services',
    summary:
      'Data-driven search engine optimisation engineered to boost organic rankings, improve Core Web Vitals, and connect high-intent customers with your brand.',
    deliverables: [
      'Technical SEO audits & fixes',
      'On-page & schema markup optimisation',
      'Keyword & search intent strategy',
      'Core Web Vitals & speed tuning',
    ],
    architectureHighlights: [
      'Structured JSON-LD schema, clean sitemaps & crawlable architecture',
      'Search-intent content structuring & metadata optimisation',
      'Continuous ranking visibility, local SEO & performance reporting',
    ],
    idealFor: 'Businesses, storefronts, and growing brands ready to capture consistent organic search traffic and qualified leads.',
    iconName: 'search',
  },
];

export const WHY_CHOOSE_US_DATA: ValueItem[] = [
  {
    id: 'modern-creative-design',
    number: '01',
    title: 'Modern & Creative Design',
    description:
      'Bold typography, intentional whitespace, and memorable visual direction that refuses to look like a generic template.',
    iconName: 'sparkles',
  },
  {
    id: 'mobile-friendly-experiences',
    number: '02',
    title: 'Mobile-Friendly Experiences',
    description:
      'Fluid layouts engineered for phones, tablets, laptops, and desktop monitors with accessible touch targets and zero overflow.',
    iconName: 'smartphone',
  },
  {
    id: 'business-focused-solutions',
    number: '03',
    title: 'Business-Focused Solutions',
    description:
      'Every section, call-to-action, and workflow is structured to help customers understand your value and take action.',
    iconName: 'briefcase',
  },
  {
    id: 'user-friendly-interfaces',
    number: '04',
    title: 'User-Friendly Interfaces',
    description:
      'Clear navigation, intuitive visual hierarchy, and fast interactions so visitors find what they need without friction.',
    iconName: 'layout',
  },
  {
    id: 'custom-development',
    number: '05',
    title: 'Custom Development',
    description:
      'Clean, maintainable frontend and system architecture tailored specifically to your brand and operational requirements.',
    iconName: 'code',
  },
  {
    id: 'professional-digital-presence',
    number: '06',
    title: 'Professional Digital Presence',
    description:
      'A cohesive online identity that builds immediate credibility the moment someone searches for your name or business.',
    iconName: 'globe-2',
  },
];

export const LIVE_PROJECT_FILTER_GROUPS: readonly LiveProjectFilterGroup[] = [
  'All Work',
  'E-Commerce',
  'Business & Advisory',
  'Architecture & Realty',
  'Creative & Culture',
] as const;

export const LIVE_PROJECTS_DATA: readonly LiveProjectItem[] = [
  {
    id: 'akritistudio',
    number: '01',
    name: 'Akriti Studio',
    displayUrl: 'www.akritistudio.com',
    href: 'https://www.akritistudio.com',
    category: 'Art & Online Courses',
    filterGroup: 'Creative & Culture',
    serviceId: 'business-websites',
    imagePath: '/assets/aistudio/Screenshot_2026-11-29_120544_a822de81.png',
    tagline: 'Be an Artist — Online Drawing Classes',
    description:
      'Vibrant course showcase built for an online drawing studio, pairing expressive brush-stroke artwork with clear course discovery and instant WhatsApp enrollment.',
    highlights: [
      'Expressive artist-first hero with custom brush visuals',
      'Streamlined course browsing and inquiry actions',
      'Direct WhatsApp student enrollment handoff',
    ],
  },
  {
    id: 'herbunic',
    number: '02',
    name: 'Herbunic',
    displayUrl: 'www.herbunic.com',
    href: 'https://www.herbunic.com',
    category: 'Botanical E-Commerce',
    filterGroup: 'E-Commerce',
    serviceId: 'ecommerce',
    imagePath: '/assets/aistudio/Screenshot_2026-11-29_120604_e3b4c313.png',
    tagline: 'Pure Herbal Hair Care Storefront',
    description:
      'Direct-to-consumer e-commerce storefront for botanical hair care formulations, pairing warm editorial product storytelling with fast mobile checkout.',
    highlights: [
      'Flagship product showcase with prepaid shipping offers',
      'Mobile-first shopping cart and customer accounts',
      'Clean typography balanced with natural tones',
    ],
  },
  {
    id: 'inknsouls',
    number: '03',
    name: 'Ink N Souls',
    displayUrl: 'www.inknsouls.com',
    href: 'https://www.inknsouls.com',
    category: 'Art & Poetry Community',
    filterGroup: 'Creative & Culture',
    serviceId: 'portfolios',
    imagePath: '/assets/aistudio/Screenshot_2026-11-29_120628_5289b8b8.png',
    tagline: 'Your Art. Our Collective Heartbeat.',
    description:
      'Collaborative art and poetry platform designed as a warm, gallery-inspired home where creators publish, search, and share words and visual artwork.',
    highlights: [
      'Atmospheric gallery hero with editorial serif typography',
      'Integrated artwork search and poetry archive navigation',
      'Member login and creator registration workflow',
    ],
  },
  {
    id: 'magicmoments',
    number: '04',
    name: 'Magic Moments',
    displayUrl: 'www.magicmoments.co',
    href: 'https://www.magicmoments.co',
    category: 'Event Management',
    filterGroup: 'Business & Advisory',
    serviceId: 'business-websites',
    imagePath: '/assets/aistudio/Screenshot_2026-11-29_120645_10f98711.png',
    tagline: 'Events That Deliver Unforgettable Moments',
    description:
      'Bold visual flagship for an experiential event management agency, putting live installations, brand activations, and project galleries front and center.',
    highlights: [
      'Full-bleed event photography with high-impact typography',
      'Structured services and past activations showcase',
      'Direct inquiry pathways for brand and mall events',
    ],
  },
  {
    id: 'skumarrealty',
    number: '05',
    name: 'SKumar Realty',
    displayUrl: 'www.skumarrealty.in',
    href: 'https://www.skumarrealty.in',
    category: 'Real Estate Advisory',
    filterGroup: 'Architecture & Realty',
    serviceId: 'business-websites',
    imagePath: '/assets/aistudio/Screenshot_2026-11-29_120702_dbb30734.png',
    tagline: 'Guiding You Through Every Square Foot',
    description:
      'Refined real estate advisory flagship helping buyers, sellers, and builders navigate property transactions with clarity and confidence.',
    highlights: [
      'Dual audience journeys tailored for Buyers and Builders',
      'Architectural photography with calm editorial contrast',
      'Curated advisory services and property gallery',
    ],
  },
  {
    id: 'rudrakshvedhastudio',
    number: '06',
    name: 'Rudraksh Vedha Studio',
    displayUrl: 'www.rudrakshvedhastudio.com',
    href: 'https://www.rudrakshvedhastudio.com',
    category: 'Spiritual E-Commerce',
    filterGroup: 'E-Commerce',
    serviceId: 'ecommerce',
    imagePath: '/assets/aistudio/Screenshot_2026-11-29_120513_b78a8c35.png',
    tagline: 'Sacred Malas, Bracelets & Fragrances',
    description:
      'Atmospheric online store for spiritual wearables and fragrances, highlighting authentic craftsmanship with studio product photography and global order chat.',
    highlights: [
      'Category browsing across Malas, Pendants, and Bracelets',
      'High-contrast dark studio photography showcase',
      'Dedicated international order chat assistance',
    ],
  },
  {
    id: 'leapx',
    number: '07',
    name: 'LeapX Studio',
    displayUrl: 'www.leapx.studio',
    href: 'https://www.leapx.studio',
    category: 'Growth & Digital Agency',
    filterGroup: 'Business & Advisory',
    serviceId: 'business-websites',
    imagePath: '/assets/aistudio/Screenshot_2026-11-29_120739_73f2c263.png',
    tagline: 'Design for Experience and Real Revenue',
    description:
      'High-impact digital studio site engineered around bold kinetic typography, 3D visual accents, and conversion-focused lead systems.',
    highlights: [
      'Kinetic hero typography paired with 3D visual elements',
      'Clear revenue-focused positioning and direct CTAs',
      'Instant Instagram and WhatsApp lead handoff',
    ],
  },
  {
    id: 'primelabuae',
    number: '08',
    name: 'Prime Lab UAE',
    displayUrl: 'www.primelabuae.me',
    href: 'https://www.primelabuae.me',
    category: 'Engineering & Testing',
    filterGroup: 'Business & Advisory',
    serviceId: 'business-websites',
    imagePath: '/assets/aistudio/Screenshot_2026-11-29_120757_55432600.png',
    tagline: 'Permits, Lab Testing & Surveys Across Dubai',
    description:
      'Authoritative B2B corporate platform for a Dubai & UAE engineering consultancy serving contractors, consultants, and asset owners.',
    highlights: [
      'Dubai skyline hero signaling regional technical authority',
      'Structured navigation for permits, lab testing, and surveys',
      'High-contrast corporate identity with instant inquiry CTA',
    ],
  },
  {
    id: 'artiquedesign',
    number: '09',
    name: 'Artique Design',
    displayUrl: 'www.artiquedesign.in',
    href: 'https://www.artiquedesign.in',
    category: 'Architecture & Restoration',
    filterGroup: 'Architecture & Realty',
    serviceId: 'portfolios',
    imagePath: '/assets/aistudio/Screenshot_2026-11-29_120818_24dada37.png',
    tagline: 'Architectural Consultancy for Restoration & Reuse',
    description:
      'Minimal architectural portfolio presenting contemporary residences, restoration work, and adaptive reuse projects framed with floating glass navigation.',
    highlights: [
      'Full-viewport architectural photography showcase',
      'Floating translucent header with Swiss typography',
      'Curated project portfolio and consultation workflow',
    ],
  },
] as const;

export const PROJECT_CATEGORIES = [
  'All Categories',
  'Business Website',
  'ERP Dashboard',
  'E-commerce Website',
  'Personal Portfolio',
] as const;

export type ProjectCategoryFilter = (typeof PROJECT_CATEGORIES)[number];

export const DEMO_PROJECTS_DATA: ProjectDemoItem[] = [
  {
    id: 'demo-business-web',
    title: 'Corporate Flagship & Lead Portal',
    category: 'Business Website',
    serviceId: 'business-websites',
    label: 'VALENCE LAB Demonstration Project',
    summary:
      'A reference business website architecture demonstrating bold editorial positioning, service matrix breakdown, and direct consultation scheduling.',
    keyModules: [
      'Responsive hero & value proposition layout',
      'Interactive capability & service explorer',
      'Direct inquiry capture with validation',
    ],
    architectureStack: 'Semantic HTML5 · Modular CSS Grid · Responsive UI System',
    imagePath: '/src/assets/images/demo_business_website_1795075773786.jpg',
    interactiveSpecs: {
      layoutSystem: '12-Column Asymmetric Editorial Grid',
      primaryFlow: 'Service Discovery → Proof Review → Consultation Brief',
      responsiveTarget: 'Desktop 1440px · Tablet 768px · Mobile 390px',
    },
  },
  {
    id: 'demo-erp-console',
    title: 'Operations & Workflow ERP Console',
    category: 'ERP Dashboard',
    serviceId: 'customised-erp',
    label: 'VALENCE LAB Demonstration Project',
    summary:
      'A custom administrative dashboard concept showcasing multi-stage project workflow pipelines, team resource allocation tables, and operational status tracking.',
    keyModules: [
      'Visual stage-gate workflow pipeline tracker',
      'Resource allocation & utilisation table',
      'Administrative quick-action control bar',
    ],
    architectureStack: 'Custom Dashboard Interface · Tabular Data Grid · State Pipeline',
    imagePath: '/src/assets/images/demo_erp_dashboard_1795075772872.jpg',
    interactiveSpecs: {
      layoutSystem: 'Persistent Sidebar + Multi-Panel Workspace Canvas',
      primaryFlow: 'Pipeline Overview → Resource Allocation → Task Dispatch',
      responsiveTarget: 'Widescreen Operations Monitor & Tablet Field View',
    },
  },
  {
    id: 'demo-ecommerce-store',
    title: 'Curated Retail Storefront & Cart UI',
    category: 'E-commerce Website',
    serviceId: 'ecommerce',
    label: 'VALENCE LAB Demonstration Project',
    summary:
      'An online shopping experience concept featuring minimalist product cards, instant slide-over shopping bag management, and a streamlined checkout interface.',
    keyModules: [
      'Filterable product catalogue showcase',
      'Live shopping bag drawer with quantity controls',
      'Frictionless checkout summary interface',
    ],
    architectureStack: 'Storefront UI · Interactive Cart State · Mobile-Ready Commerce',
    imagePath: '/src/assets/images/demo_ecommerce_store_1795075773481.jpg',
    interactiveSpecs: {
      layoutSystem: '4-Column Product Grid + Slide-Over Cart Drawer',
      primaryFlow: 'Catalogue Browse → Quick Add to Bag → Checkout Review',
      responsiveTarget: 'Mobile First Thumb-Zone + Desktop Editorial Showcase',
    },
  },
  {
    id: 'demo-personal-portfolio',
    title: 'Creative Director & Developer Portfolio',
    category: 'Personal Portfolio',
    serviceId: 'portfolios',
    label: 'VALENCE LAB Demonstration Project',
    summary:
      'A high-contrast personal portfolio concept engineered for independent developers and creatives to present case studies, technical skills, and direct availability.',
    keyModules: [
      'Oversized kinetic typographic identity header',
      'Indexed case study showcase cards',
      'Direct project commission contact drawer',
    ],
    architectureStack: 'Editorial Typography · Case Study Showcase · Smooth Motion',
    imagePath: '/src/assets/images/demo_creative_portfolio_1795075773200.jpg',
    interactiveSpecs: {
      layoutSystem: 'Typographic Poster Header + 3-Column Work Index',
      primaryFlow: 'Identity Statement → Selected Work Inspection → Direct Contact',
      responsiveTarget: 'Adaptive Fluid Typography Across All Viewports',
    },
  },
];
