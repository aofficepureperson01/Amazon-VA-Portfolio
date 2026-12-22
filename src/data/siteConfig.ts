/**
 * Central editable configuration for Kawsar Sordar's portfolio.
 * Update your future Upwork profile link, booking link, verified client stats,
 * testimonials, and media paths here — zero fake values anywhere.
 */

export const SITE_CONFIG = {
  brandName: 'Kawsar Sordar',
  monogram: 'KS',
  roleTitle: 'Amazon Virtual Assistant | Daily Brand Support',
  seoTitle: 'Kawsar Sordar | Amazon Virtual Assistant & Daily Brand Support',
  location: 'Yanbu, Saudi Arabia',
  locationConfirmed: true,
  // No direct contact info displayed (no email, WhatsApp, or phone — Upwork/Fiverr only).
  bookingUrl: null as string | null,
  upworkProfileUrl: null as string | null, // Add your real Upwork URL once active
  fiverrProfileUrl: null as string | null, // Add your real Fiverr URL once active
  linkedinUrl: null as string | null,
  heroVideoLoop: true,
};

/**
 * Editable portfolio stats strip (below Hero).
 * Real data is filled; future client numbers remain cleanly blank until earned.
 */
export interface StatItem {
  id: string;
  numericTarget: number | null;
  suffix: string;
  displayPlaceholder: string;
  label: string;
  note: string;
}

export const PORTFOLIO_STATS: StatItem[] = [
  {
    id: 'brand-ownership',
    numericTarget: 1,
    suffix: '+',
    displayPlaceholder: '1+',
    label: 'Year Brand Ownership',
    note: 'PURE PERSON private label',
  },
  {
    id: 'daily-tasks',
    numericTarget: 6,
    suffix: '',
    displayPlaceholder: '6',
    label: 'Daily Support Checks',
    note: 'Including Google Sheet updates',
  },
  {
    id: 'client-projects',
    numericTarget: null,
    suffix: '+',
    displayPlaceholder: '—',
    label: 'Client Projects Completed',
    note: 'Slot reserved for client work',
  },
  {
    id: 'happy-clients',
    numericTarget: null,
    suffix: '+',
    displayPlaceholder: '—',
    label: 'Client Reviews',
    note: 'Slot reserved for verified feedback',
  },
];

/**
 * Editable Testimonials Carousel slots.
 * Left honestly empty until real client feedback is earned.
 */
export interface TestimonialSlot {
  id: string;
  slotLabel: string;
  category: string;
  quote: string | null;
  clientName: string | null;
  clientRole: string | null;
}

export const TESTIMONIAL_SLOTS: TestimonialSlot[] = [
  {
    id: 't-1',
    slotLabel: 'Client Feedback Slot 01',
    category: 'Daily Brand Support',
    quote: null,
    clientName: null,
    clientRole: null,
  },
  {
    id: 't-2',
    slotLabel: 'Client Feedback Slot 02',
    category: 'Listing Optimization',
    quote: null,
    clientName: null,
    clientRole: null,
  },
  {
    id: 't-3',
    slotLabel: 'Client Feedback Slot 03',
    category: 'A+ Content & Storefront',
    quote: null,
    clientName: null,
    clientRole: null,
  },
];

/**
 * Prefix public/ asset paths with Vite's configured base URL so every image,
 * poster, and video loads reliably on AI Studio, Vercel/Netlify, and GitHub Pages subpaths.
 */
export const withBase = (assetPath: string): string => {
  const base = import.meta.env.BASE_URL || '/';
  return `${base.endsWith('/') ? base : `${base}/`}${assetPath.replace(/^\/+/, '')}`;
};

/**
 * Local asset paths referencing uploaded files and /public directories.
 */
export const MEDIA_ASSETS = {
  // Image 4 — global fixed background across the entire website
  globalBg: withBase(
    '/assets/aistudio/gradient-geometric-shapes-dark-background_52683-33646_9b4e3f4f.jpg',
  ),
  profilePortrait: withBase('/assets/aistudio/IMG_20260905_202341_029bfd1b.png'),
  aboutPortrait: withBase('/assets/aistudio/IMG_2047_b52a1831.JPG'),
  heroIntroVideo: withBase('/videos/hero/kawsar-hero-intro.mp4'),
  // Video 3 — A-to-Z Brand Support Framework animated overview
  servicesTaskVideo: withBase('/videos/services/amazon-va-tasks.mp4'),
  servicesTaskPoster: withBase('/images/services/amazon-va-tasks-poster.jpg'),
  aplusVideo: withBase('/videos/aplus/pure-person-aplus.mp4'),
  aplusPoster: withBase('/images/aplus/aplus-poster.jpg'),
  storefrontVideo: withBase('/videos/storefront/pure-person-storefront.mp4'),
  storefrontPoster: withBase('/images/storefront/storefront-poster.jpg'),
  maadenIdCard: withBase('/assets/aistudio/IMG_1723_edit_117348502653671_ab3a195e.jpg'),
  wprDutiesCard: withBase('/assets/aistudio/file_00000000c5708210bb7370923388200d_c9adedaf.png'),
};
