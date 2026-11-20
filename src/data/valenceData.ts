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

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  deliverableNote: string;
}

export const MASCOT_HERO_IMAGE = '/src/assets/images/valence_cat_mascot_hero_1795075771973.jpg';
export const MASCOT_PRESENTER_IMAGE = '/src/assets/images/valence_cat_presenter_standing_1795086561389.jpg';
export const MASCOT_CENTERED_PRESENTER_IMAGE = '/src/assets/images/valence_cat_centered_smiling_1795101333631.jpg';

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

export const PROCESS_STEPS_DATA: ProcessStep[] = [
  {
    number: '01',
    title: 'Discover',
    description: 'Understand the business and requirements.',
    deliverableNote: 'We map your core objectives, target audience, required features, and content structure before writing a line of code.',
  },
  {
    number: '02',
    title: 'Design',
    description: 'Create the visual experience and interface.',
    deliverableNote: 'We craft clean layouts, bold typographic hierarchy, interactive prototypes, and responsive screen designs aligned with your brand.',
  },
  {
    number: '03',
    title: 'Develop',
    description: 'Build the website or digital solution.',
    deliverableNote: 'We engineer fast, accessible, and maintainable frontend interfaces or custom systems tested across desktop and mobile devices.',
  },
  {
    number: '04',
    title: 'Launch',
    description: 'Test, optimise and publish the final product.',
    deliverableNote: 'We perform final quality assurance, responsiveness checks, and performance optimisation to take your digital presence live.',
  },
];
