export interface HostedSite {
  id: string;
  domain: string;
  href: string;
  name: string;
  category: string;
  /** One-line headline taken from the live homepage. */
  tagline: string;
  description: string;
  /** What the homepage does for the business, in three short points. */
  highlights: string[];
  status: 'Custom domain';
  accent: 'blue' | 'orange' | 'mint' | 'violet' | 'gold' | 'green';
  /** Tall homepage captures: 960px wide desktop and 390px wide mobile. */
  screenshots: { desktop: string; mobile: string };
}

/**
 * Live DataNest BD projects on custom domains, in display order.
 * Screenshots are homepage captures taken on 2 December 2026; re-capture them
 * when a site's homepage changes.
 */
export const hostedSites: HostedSite[] = [
  {
    id: 'fabacs-texyarn',
    domain: 'fabacs-texyarn.com',
    href: 'https://fabacs-texyarn.com',
    name: 'Fabacs Tex & Yarn',
    category: 'Textile & yarn supplier',
    tagline: 'Precision in every thread.',
    description:
      'A B2B website for a Bangladesh-based supplier of fabrics, accessories and yarn, built to win the trust of international garment buyers.',
    highlights: ['Product catalogue for fabrics, trims and yarn', 'Certifications and compliance up front', 'Quote requests from global buyers'],
    status: 'Custom domain',
    accent: 'mint',
    screenshots: { desktop: '/images/portfolio/fabacs-texyarn-desktop.webp', mobile: '/images/portfolio/fabacs-texyarn-mobile.webp' },
  },
  {
    id: 'cvfelow',
    domain: 'cvfelow.com',
    href: 'https://cvfelow.com',
    name: 'CV Felow',
    category: 'European visa agency',
    tagline: 'European visa guidance for your next chapter.',
    description:
      'A bold, editorial website for a European visa processing agency, guiding job seekers from the first eligibility check to a contract abroad.',
    highlights: ['Destination explorer for European countries', 'Jobs by sector: restaurants, trades, healthcare', 'Assessment and job application flow'],
    status: 'Custom domain',
    accent: 'orange',
    screenshots: { desktop: '/images/portfolio/cvfelow-desktop.webp', mobile: '/images/portfolio/cvfelow-mobile.webp' },
  },
  {
    id: 'luminous-lifestyle',
    domain: 'luminouslifestylebd.com',
    href: 'https://luminouslifestylebd.com',
    name: 'Luminous Lifestyle',
    category: 'Menswear e-commerce',
    tagline: 'Light on every thread.',
    description:
      'A premium menswear store for export-surplus clothing, with cash on delivery nationwide and 48-hour delivery across Dhaka.',
    highlights: ['Shop by category and by brand', 'Cash-on-delivery ordering', 'Light and dark themes'],
    status: 'Custom domain',
    accent: 'violet',
    screenshots: { desktop: '/images/portfolio/luminous-lifestyle-desktop.webp', mobile: '/images/portfolio/luminous-lifestyle-mobile.webp' },
  },
  {
    id: 'omnikini',
    domain: 'omnikini.com',
    href: 'https://omnikini.com',
    name: 'OmniKini',
    category: 'Multi-category e-commerce',
    tagline: 'Shop the future of retail.',
    description:
      'An online marketplace for electronics, fashion, skincare and home products, with flash sales and local payment options.',
    highlights: ['Category browsing and product search', 'Flash sales and new arrivals', 'bKash, Nagad and cash on delivery'],
    status: 'Custom domain',
    accent: 'gold',
    screenshots: { desktop: '/images/portfolio/omnikini-desktop.webp', mobile: '/images/portfolio/omnikini-mobile.webp' },
  },
  {
    id: 'city-overseas',
    domain: 'cityoverseasbd.com',
    href: 'https://cityoverseasbd.com',
    name: 'City Overseas',
    category: 'Travel & manpower agency',
    tagline: 'Your trusted gateway to global careers and world travel.',
    description:
      'A Dhaka travel and overseas employment agency website covering job visas, visa processing, air tickets, Hajj and Umrah packages.',
    highlights: ['Live overseas job demand listings', 'Bangla and English service pages', 'Quick inquiry sent straight to WhatsApp'],
    status: 'Custom domain',
    accent: 'blue',
    screenshots: { desktop: '/images/portfolio/city-overseas-desktop.webp', mobile: '/images/portfolio/city-overseas-mobile.webp' },
  },
  {
    id: 'heaven-hotel',
    domain: 'heavenhotelreservation.com',
    href: 'https://heavenhotelreservation.com',
    name: 'Heaven Hotel Reservation',
    category: 'Hajj & Umrah hotels',
    tagline: 'Your trusted hospitality partner for Hajj and Umrah.',
    description:
      'A booking website for premium and economy hotels in Makkah and Madinah, close to Masjid al-Haram and Masjid an-Nabawi.',
    highlights: ['Hotel listings for Makkah and Madinah', 'Suites and gallery for each hotel', 'WhatsApp-ready reservations'],
    status: 'Custom domain',
    accent: 'green',
    screenshots: { desktop: '/images/portfolio/heaven-hotel-desktop.webp', mobile: '/images/portfolio/heaven-hotel-mobile.webp' },
  },
  {
    id: 'ns-hair-oil',
    domain: 'nshairoil.com',
    href: 'https://nshairoil.com',
    name: 'NS Hair Oil',
    category: 'Single-product store',
    tagline: 'Stronger roots. Fuller, healthier hair.',
    description:
      'A clean, single-product store for a natural herbal hair oil, with ordering, how-to-use steps and clear delivery and return terms.',
    highlights: ['Order now with cash on delivery', 'How-to-use steps and ingredients', 'Delivery charges and returns shown upfront'],
    status: 'Custom domain',
    accent: 'green',
    screenshots: { desktop: '/images/portfolio/ns-hair-oil-desktop.webp', mobile: '/images/portfolio/ns-hair-oil-mobile.webp' },
  },
];
