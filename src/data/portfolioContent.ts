import {withBase} from './siteConfig';

export const PROFILE = {
  fullName: 'Kawsar Sordar',
  brandWordmark: 'Kawsar Sordar',
  portraitUrl: withBase('/assets/aistudio/IMG_20260905_202341_029bfd1b.png'),
  title: 'Amazon Virtual Assistant',
  subtitle: 'Daily Brand Support',
  taglinePrefix: 'Build Listings That',
  taglineHighlight: 'Make Buying Easier.',
  brand: 'PURE PERSON',
  summary:
    'Daily check of Seller Central, customer messages, reviews, PPC spend, and listings - so you focus on your products.',
  honestDisclosure:
    'More than one year of practical hands-on experience managing my own PURE PERSON Amazon private label brand. Not presented as prior paid client VA work.',
  locationPlaceholder: 'Yanbu, Saudi Arabia',
  nationality: 'Bangladesh',
  upworkPlaceholder: 'To be added once Upwork profile is active',
  languages: [
    'Bengali (read, write, speak)',
    'English (read, write, speak)',
    'Hindi (speaking)',
    'Arabic (communication)',
  ],
  aboutHighlights: [
    {
      title: 'Google Sheet Updates',
      detail: 'Daily progress logged in one shared sheet — no spammy calls or messages.',
    },
    {
      title: 'Brand Owner Mindset',
      detail: 'Hands-on care learned directly from running my own PURE PERSON brand.',
    },
    {
      title: 'Early Issue Flagging',
      detail: 'Unusual stock, health, or ad changes are flagged early for your approval.',
    },
    {
      title: 'Direct Communication',
      detail: 'Clear, honest updates with zero account-manager layers or guesswork.',
    },
  ],
  background: [
    {
      index: '01',
      label: 'PURE PERSON Brand Owner',
      duration: '1+ year',
      detail:
        'Hands-on Amazon private label ownership covering keyword research, listings, image planning, A+ Content, and daily account checks.',
    },
    {
      index: '02',
      label: 'Hospitality Experience',
      duration: '5 years',
      detail:
        'Transferable background in customer service, clear communication, service quality, and day-to-day operational responsibility.',
    },
    {
      index: '03',
      label: 'Work Permit Receiver',
      duration: '2 years',
      detail:
        'Transferable experience in coordination, documentation, and operational responsibility (exact duties pending confirmation).',
    },
    {
      index: '04',
      label: 'Education',
      duration: '2018',
      detail: 'Higher Secondary Certificate (HSC), Business Studies — Dhaka Tejgaon College.',
    },
  ],
};

/**
 * Cycling specialties inside the Hero (matching Video 1's dynamic role pill)
 */
export const CYCLING_ROLES = [
  'Listing Optimization',
  'Daily Brand Support',
  'Keyword Research',
  'Review & Feedback Check',
  'Google Sheet Daily Report',
  'Inventory & PPC Checks',
  'Customer Message Care',
];

export interface ServiceItem {
  code: string;
  index: string;
  title: string;
  summary: string;
  items: string[];
}

export const SERVICES: ServiceItem[] = [
  {
    code: 'A',
    index: '01',
    title: 'Keyword Research',
    summary:
      'Organized, relevant search terms built around how real Amazon shoppers search for your product.',
    items: [
      'Relevant keyword identification & grouping',
      'Primary & secondary search term mapping',
      'Competitor relevance check & placement plan',
    ],
  },
  {
    code: 'B',
    index: '02',
    title: 'Listing Optimization',
    summary:
      'Structured, scannable Amazon listings crafted for clarity, keyword balance, and buyer confidence.',
    items: [
      'SEO-ready title & five benefit-led bullets',
      'Clean product description & backend terms',
      'Consistency review against real product specs',
    ],
  },
  {
    code: 'C',
    index: '03',
    title: 'Review & Feedback Check',
    summary:
      'Daily check of customer reviews and seller feedback, with unusual issues flagged early for your attention.',
    items: [
      'Daily review & rating monitoring',
      'Seller feedback checks & tracking',
      'Early alerts for negative or urgent feedback',
    ],
  },
  {
    code: 'D',
    index: '04',
    title: 'Google Sheet Daily Report',
    summary:
      'Clear daily work updates logged in one shared Google Sheet so you always know what was checked and completed.',
    items: [
      'Daily task checklist & status updates',
      'Shared Google Sheet access with zero clutter',
      'Pending approvals flagged cleanly in one place',
    ],
  },
  {
    code: 'E',
    index: '05',
    title: 'Daily Seller Central Support',
    summary:
      'Steady daily monitoring, inventory checks, and shared Google Sheet reporting so you stay in control.',
    items: [
      'Account health, policy & dashboard checks',
      'FBA stock, shipments & PPC spend monitoring',
      'Daily progress logged in a shared Google Sheet',
    ],
  },
  {
    code: 'F',
    index: '06',
    title: 'Customer, Order & Review Care',
    summary:
      'Respectful, timely buyer communication alongside routine order processing and review tracking.',
    items: [
      'Prompt, polite buyer message replies',
      'Order processing & delivery issue monitoring',
      'Customer review tracking & early issue alerts',
    ],
  },
];

export const TOOLS_LIST = [
  {name: 'Amazon Seller Central', note: 'Daily Operations'},
  {name: 'Google Sheets', note: 'Progress Reporting'},
  {name: 'Review & Feedback Check', note: 'Daily Monitoring'},
  {name: 'Brand Store Builder', note: 'Storefront Layout'},
  {name: 'PPC Campaign Manager', note: 'Ad Spend Checks'},
  {name: 'FBA Inventory Monitor', note: 'Stock & Shipments'},
  {name: 'Keyword Research Workflow', note: 'Search Term Maps'},
  {name: 'Listing Quality Review', note: 'SEO & Specs Check'},
  {name: 'Buyer Messaging Desk', note: 'Customer Support'},
  {name: 'Order & Review Tracker', note: 'Feedback Alerts'},
  {name: 'Image Brief Planning', note: 'Visual Strategy'},
  {name: 'More Tools Soon', note: 'Updated as added'},
];

export const MARQUEE_ITEMS = [
  'Keyword Research',
  'Listing Optimization',
  'Review & Feedback Check',
  'Google Sheet Daily Report',
  'Brand Storefront',
  'Customer Service',
  'Inventory Management',
  'Order Processing',
  'Amazon Advertising Checks',
  'Customer Reviews',
  'Google Sheet Updates',
];

export const TUMBLER_LISTING = {
  title: 'PURE PERSON 20oz Insulated Tumbler with Handle and Straw – Lite Pink, Leakproof, Cold 24H',
  titleAnatomy: [
    {part: 'PURE PERSON', role: 'Brand first'},
    {part: '20oz Insulated Tumbler with Handle and Straw', role: 'Main search phrase'},
    {part: 'Lite Pink', role: 'Variation'},
    {part: 'Leakproof, Cold 24H', role: 'Key product benefits'},
  ],
  bullets: [
    {
      lead: 'LEAKPROOF FOR EVERYDAY CARRY',
      body: 'Secure lid and soft silicone spout for worry-free carrying.',
    },
    {
      lead: 'COLD FOR 24 HOURS',
      body: 'Double-wall vacuum insulated stainless steel keeps drinks cold longer.',
    },
    {
      lead: 'EASY, COMFORTABLE SIPPING',
      body: 'Flip straw with a soft silicone spout.',
    },
    {
      lead: 'CARRY IT YOUR WAY',
      body: 'Built-in handle and a cup-holder friendly 20oz size.',
    },
    {
      lead: 'EASY TO CLEAN, EASY TO CHOOSE',
      body: 'Simple to rinse, in Lite Pink and Sky Blue.',
    },
  ],
  specNote: 'Final wording is always checked against the real product specifications.',
  backendSearchTerms: [
    'insulated tumbler with straw',
    '20oz tumbler with handle',
    'leakproof travel tumbler',
  ],
  aplusModules: [
    {
      title: 'Brand Story',
      description: 'Consistent PURE PERSON brand positioning across parent and child variations.',
    },
    {
      title: 'Key Features',
      description: 'Mobile-readable highlight slides covering spout, handle, insulation, and sizing.',
    },
    {
      title: 'Brand Comparison',
      description: 'Side-by-side comparison linking Lite Pink and Sky Blue in one variation setup.',
    },
  ],
  aplusNote:
    'Built as an 8-slide A+ carousel with mobile-readable text in matching Lite Pink and Sky Blue versions, configured as one parent/child variation.',
  checklist: [
    {id: 'clarity', label: 'Clarity', question: 'Is the product clear from the title?'},
    {id: 'visual', label: 'Visual Appeal', question: 'Do images show the benefits?'},
    {id: 'scan', label: 'Scan-ability', question: 'Can key benefits be found quickly?'},
    {id: 'consistency', label: 'Consistency', question: 'Do title, bullets, images and description tell one story?'},
    {id: 'relevance', label: 'Relevance', question: 'Are keywords accurate?'},
    {id: 'trust', label: 'Trust', question: 'Are claims and specifications accurate?'},
  ],
};

export type PortfolioCategory = 'All' | 'Products' | 'Lifestyle' | 'Infographics';

export interface GallerySlot {
  id: string;
  step: string;
  title: string;
  category: Exclude<PortfolioCategory, 'All'>;
  ratio: '1:1' | '4:3' | '16:9';
  caption: string;
  imageUrl?: string | null;
}

export const PORTFOLIO_SLOTS: GallerySlot[] = [
  {
    id: 'sky-blue',
    step: 'Step 3',
    title: 'Sky Blue 20oz Tumbler — Main Image',
    category: 'Products',
    ratio: '1:1',
    caption: 'Real PURE PERSON studio main image on pure white background.',
    imageUrl: withBase(
      '/assets/aistudio/01-PurePerson-SkyBlue-Main-Hero-Amazon-FFFFFF-2000x2000_99e4bd4b.jpg',
    ),
  },
  {
    id: 'blush-pink',
    step: 'Step 4',
    title: 'Lite Pink 20oz Tumbler — Main Image',
    category: 'Products',
    ratio: '1:1',
    caption: 'Matching variation main image linked in parent/child listing.',
    imageUrl: withBase(
      '/assets/aistudio/01-PurePerson-BlushPink-Main-Hero-Amazon-FFFFFF-2000x2000_0dac0371.jpg',
    ),
  },
  {
    id: 'packaging',
    step: 'Step 5',
    title: 'Packaging & Combined Variations',
    category: 'Products',
    ratio: '4:3',
    caption: 'Lite Pink and Sky Blue 20oz tumblers presented alongside the black retail packaging box.',
    imageUrl: withBase('/assets/aistudio/PurePerson_A__mobile_01_600x450_881f908c.png'),
  },
  {
    id: 'lifestyle-1',
    step: 'Step 6',
    title: 'Everyday Carry Lifestyle Scenes',
    category: 'Lifestyle',
    ratio: '1:1',
    caption: 'Four everyday Lite Pink scenes: Car Cup Holder Fit, Office & Desk Ready, Gym & Yoga Hydration, and Flight & Travel Ready.',
    imageUrl: withBase(
      '/assets/aistudio/06-PurePerson-BlushPink-Four-Everyday-Scenes-Grid-2000x2000_490870bc.jpg',
    ),
  },
  {
    id: 'lifestyle-2',
    step: 'Step 6',
    title: 'Morning Drive Lifestyle Photo',
    category: 'Lifestyle',
    ratio: '1:1',
    caption: 'Sky Blue 20oz commuter tumbler — Built for Every Morning Drive with cup-holder friendly base, sweat-proof finish, and top carry loop.',
    imageUrl: withBase(
      '/assets/aistudio/02-PurePerson-SkyBlue-Car-Morning-Lifestyle-2000x2000_bbd5e332.jpg',
    ),
  },
  {
    id: 'infographic-features',
    step: 'Step 7',
    title: '20oz Feature & Size Infographic',
    category: 'Infographics',
    ratio: '1:1',
    caption: 'Precision sizing & thermal specs: 7.4 in height, 3.5 in lid, 3.05 in base, 20 oz / 591 ml capacity, double-wall 18/8 steel, leak-proof flip-straw, and BPA-free matte coat.',
    imageUrl: withBase('/assets/aistudio/IMG_20261219_200407_8416ac41.jpg'),
  },
  {
    id: 'infographic-howto',
    step: 'Step 7',
    title: '5 Key Benefits & What You Get',
    category: 'Infographics',
    ratio: '1:1',
    caption: 'Lite Pink edition highlighting 5 benefits (compact 20oz fit, leak-proof flip-straw lid, carry handle, sweat-proof insulation, matte finish) plus included tumbler set details.',
    imageUrl: withBase(
      '/assets/aistudio/04-PurePerson-BlushPink-Why-Buy-Our-Product-5-Key-Benefits-2000x2000_92ecad89.jpg',
    ),
  },
];

export const DAILY_CHECKLIST = [
  {
    index: '01',
    title: 'Seller Central Care',
    detail: 'Review the dashboard, notifications, and open items; flag what needs the owner’s attention.',
  },
  {
    index: '02',
    title: 'Customer Messages',
    detail: 'Check buyer messages and reply politely and on time.',
  },
  {
    index: '03',
    title: 'FBA Inventory',
    detail: 'Watch stock levels and shipments so the product stays available.',
  },
  {
    index: '04',
    title: 'Account Health',
    detail: 'Monitor account health and policy or listing alerts.',
  },
  {
    index: '05',
    title: 'PPC Check',
    detail: 'Review ad spend and campaign performance and flag changes for owner approval.',
  },
  {
    index: '06',
    title: 'Google Sheet Updates',
    detail:
      'Daily progress is updated in a shared Google Sheet — no unnecessary messages or calls. Chat is used only for urgent or important updates.',
  },
];

export const A_TO_Z_FRAMEWORK = [
  {stage: 'START', detail: 'Keyword research and search term organization.'},
  {stage: 'BUILD', detail: 'Title, benefit-led bullets, description, and backend search terms.'},
  {stage: 'CHECK', detail: 'Daily review checks, feedback alerts, and Google Sheet progress reports.'},
  {stage: 'KEEP', detail: 'Daily account care, customer messages, inventory, and PPC checks.'},
];

export const WORKFLOW = [
  {index: '01', step: 'Understand', detail: 'Clarify product specs, brand voice, and target shopper.'},
  {index: '02', step: 'Organize', detail: 'Map search terms, core benefits, and visual sequence.'},
  {index: '03', step: 'Execute', detail: 'Build listing copy, visuals plan, A+ layout, and sheet logs.'},
  {index: '04', step: 'Review', detail: 'Verify clarity, specs accuracy, and flag owner approvals.'},
];
