import { siteConfig } from './site';

export interface BillingCycle {
  id: string;
  months: number;
  label: string;
  shortLabel: string;
  discountPct: number;
}

// 5% at 3 months, 10% at 6 months, 15% at 12 months.
export const billingCycles: BillingCycle[] = [
  { id: 'monthly', months: 1, label: 'Monthly', shortLabel: '1 mo', discountPct: 0 },
  { id: 'quarterly', months: 3, label: '3 Months', shortLabel: '3 mo', discountPct: 5 },
  { id: 'biannual', months: 6, label: '6 Months', shortLabel: '6 mo', discountPct: 10 },
  { id: 'annual', months: 12, label: '12 Months', shortLabel: '12 mo', discountPct: 15 },
];

export interface PricingTier {
  id: string;
  name: string;
  monthlyPriceTk: number;
  setupFeeTk: number;
  tagline: string;
  idealFor: string;
  badge?: string;
  highlighted?: boolean;
  ctaText: string;
  /** Content of the "View Details" popup. Null until the package's details are written. */
  details: PackageDetails | null;
}

export interface PackageDetails {
  /** Headline allowances, e.g. { value: '5,000', label: 'active contacts a month' }. */
  limits: { value: string; label: string }[];
  channels: { name: string; included: boolean }[];
  /** Short line under the channel list, e.g. "One chatbot and one inbox for all four." */
  channelsNote?: string;
  /**
   * id of the lower plan this one builds on. When set, featureGroups lists only
   * what's new, and the lower plan's features are shown underneath automatically.
   */
  buildsOnPlanId?: string;
  /** A single pricing perk called out above everything else, e.g. "0% markup on Meta's fees". */
  highlight?: string;
  /** Included features, grouped by job so the list scans like a spec sheet. */
  featureGroups: { title: string; items: string[] }[];
}

const allChannels: PackageDetails['channels'] = [
  { name: 'WhatsApp', included: true },
  { name: 'Instagram', included: true },
  { name: 'Facebook', included: true },
  { name: 'Website', included: true },
];
const allChannelsNote = 'One chatbot and one inbox for all four.';

/** Elite and Scale add the same features on top of Growth; they differ only in limits. */
const multiLineFeatureGroups: PackageDetails['featureGroups'] = [
  {
    title: 'Multi-number & routing',
    items: ['Multiple WhatsApp lines', 'Department-based routing', 'Agent number mapping'],
  },
  {
    title: 'Account & support',
    items: ['Dedicated account manager', 'Priority support'],
  },
];

export const pricingTiers: PricingTier[] = [
  {
    id: 'starter',
    name: 'Starter',
    monthlyPriceTk: 4500,
    setupFeeTk: 500,
    tagline: 'Official WhatsApp API, ready to run.',
    idealFor: 'New businesses moving from an unofficial WhatsApp tool to the official Meta Cloud API.',
    ctaText: 'Get Started',
    details: {
      limits: [
        { value: '1', label: 'WhatsApp number' },
        { value: '2', label: 'team members' },
        { value: '5,000', label: 'active contacts a month' },
        { value: '2,000', label: 'AI credits a month' },
      ],
      channels: [
        { name: 'WhatsApp', included: true },
        { name: 'Instagram', included: false },
        { name: 'Facebook', included: false },
        { name: 'Website', included: false },
      ],
      channelsNote: 'Instagram, Facebook and website chat come with Growth.',
      highlight: "0% markup on Meta's fees",
      featureGroups: [
        {
          title: 'Messaging & campaigns',
          items: ['Bulk WhatsApp messaging', 'SMS broadcasting', 'Message template management', 'Campaign reporting'],
        },
        {
          title: 'Inbox & contacts',
          items: ['Shared inbox for every agent', 'Unlimited stored contacts', 'Number coexistence', 'WhatsApp chat widget'],
        },
        {
          title: 'Automation & AI',
          items: ['WhatsApp AI agent', 'Drag and drop chatbot builder', 'Automated follow-up bot', 'User input collection bot'],
        },
        {
          title: 'Integrations',
          items: ['Shopify and WooCommerce', 'Google Sheets', 'Zapier, Make, Pabbly and n8n', 'Developer API', 'Outgoing webhooks'],
        },
      ],
    },
  },
  {
    id: 'growth',
    name: 'Growth',
    monthlyPriceTk: 8500,
    setupFeeTk: 500,
    tagline: 'More seats, more automation, more reach.',
    idealFor: 'Growing teams that need a bigger shared inbox and broadcast campaigns.',
    badge: 'Most Popular',
    highlighted: true,
    ctaText: 'Get Started',
    details: {
      limits: [
        { value: '1', label: 'WhatsApp number' },
        { value: '5', label: 'team members' },
        { value: '15,000', label: 'active contacts a month' },
        { value: '6,000', label: 'AI credits a month' },
      ],
      channels: allChannels,
      channelsNote: allChannelsNote,
      highlight: "0% markup on Meta's fees",
      buildsOnPlanId: 'starter',
      featureGroups: [
        {
          title: 'Messaging & campaigns',
          items: ['High speed broadcasting', 'Click to WhatsApp ads', 'Incoming chat translation'],
        },
        {
          title: 'Team & inbox control',
          items: ['Roles and permissions', 'Automatic agent routing', 'Manager monitoring', 'Phone number masking'],
        },
        {
          title: 'Automation & AI',
          items: ['AI intent detection', 'HTTP API calls in chatbots', 'Native WhatsApp forms', 'Appointment booking'],
        },
        {
          title: 'Commerce, branding & support',
          items: ['WhatsApp product catalog', 'Custom webhook listener', 'White-label chat widget, no third-party branding', 'On-call support'],
        },
      ],
    },
  },
  {
    id: 'elite',
    name: 'Elite',
    monthlyPriceTk: 20500,
    setupFeeTk: 700,
    tagline: 'High-volume messaging with priority support.',
    idealFor: 'High-volume e-commerce, education platforms and agencies running broadcast campaigns.',
    ctaText: 'Get Started',
    details: {
      limits: [
        { value: '5', label: 'WhatsApp numbers' },
        { value: '10', label: 'team members' },
        { value: '50,000', label: 'active contacts a month' },
        { value: '16,000', label: 'AI credits a month' },
      ],
      channels: allChannels,
      channelsNote: allChannelsNote,
      highlight: "0% markup on Meta's fees",
      buildsOnPlanId: 'growth',
      featureGroups: multiLineFeatureGroups,
    },
  },
  {
    id: 'scale',
    name: 'Scale',
    monthlyPriceTk: 27500,
    setupFeeTk: 700,
    tagline: 'Maximum throughput for enterprise operations.',
    idealFor: 'Enterprise operations needing maximum agent capacity and dedicated consulting time.',
    ctaText: 'Get Started',
    details: {
      limits: [
        { value: '10', label: 'WhatsApp numbers' },
        { value: '50', label: 'team members' },
        { value: '100,000', label: 'active contacts a month' },
        { value: '22,000', label: 'AI credits a month' },
      ],
      channels: allChannels,
      channelsNote: allChannelsNote,
      highlight: "0% markup on Meta's fees",
      buildsOnPlanId: 'growth',
      featureGroups: multiLineFeatureGroups,
    },
  },
];

/** Shown as a single shared showcase — every tier above includes all of this. */
export const includedInEveryPlan: { title: string; description: string }[] = [
  {
    title: 'Local Support',
    description: 'A Dhaka-based team that answers in your timezone.',
  },
  {
    title: 'Repeat System Training',
    description: 'Training sessions provided multiple times so your team runs the platform seamlessly.',
  },
  {
    title: 'Free Technical Support',
    description: 'Technical support is included — never a separate line item.',
  },
  {
    title: 'One-to-One WhatsApp Group',
    description: 'A maintained WhatsApp group for direct, one-to-one support.',
  },
  {
    title: 'Instant Stuck-Point Fixes',
    description: 'Simple blockers get solved instantly, not queued.',
  },
  {
    title: '3 Automatic Chatbots',
    description: 'Three automatic chatbot setups, built to your requirements.',
  },
  {
    title: 'Monthly Growth Consultancy',
    description: 'A one-to-one business development consultancy call, held virtually every month.',
  },
];

export interface PlatformFeature {
  title: string;
  description: string;
}

export interface PlatformFeatureGroup {
  id: string;
  title: string;
  features: PlatformFeature[];
  /** Shown as a full-width card under the columns, with its features in a grid. */
  wide?: boolean;
}

/** What the WhatsApp Official API platform can actually do, grouped by job. */
export const platformFeatureGroups: PlatformFeatureGroup[] = [
  {
    id: 'messaging',
    title: 'Messaging',
    features: [
      { title: 'Bulk WhatsApp Broadcast', description: 'Reach your whole list in one send.' },
      { title: 'Click to WhatsApp Ads', description: 'Ads that open a WhatsApp conversation.' },
      { title: 'Omnichannel Inbox', description: 'WhatsApp, Instagram and Facebook in one inbox.' },
      { title: 'Shared Inbox', description: 'One inbox for the whole team.' },
    ],
  },
  {
    id: 'automation',
    title: 'Automation',
    features: [
      { title: 'WhatsApp Chatbot', description: 'Automate replies around the clock.' },
      { title: 'AI Agent', description: 'An AI agent that knows your business.' },
      { title: 'Appointment Booking', description: 'Let customers book on WhatsApp.' },
    ],
  },
  {
    id: 'commerce',
    title: 'Commerce',
    features: [
      { title: 'WhatsApp Catalog', description: 'Show your products inside WhatsApp.' },
      { title: 'WhatsApp Payments', description: 'Take payments inside the chat.' },
      { title: 'WhatsApp Forms', description: 'Collect answers with forms in the chat.' },
    ],
  },
  {
    id: 'integrations',
    title: 'Integrations',
    wide: true,
    features: [
      // Row 1: no-code automation. Row 2: data and developer tools. Row 3: stores.
      { title: 'Zapier', description: 'Connect thousands of apps.' },
      { title: 'Make', description: 'Build visual workflows.' },
      { title: 'Pabbly', description: 'Automate data between apps.' },
      { title: 'n8n', description: 'Workflows you host yourself.' },
      { title: 'Google Sheets', description: 'Sync contacts with a sheet.' },
      { title: 'API', description: 'Connect your own applications.' },
      { title: 'Shopify', description: "Automate your store's messages." },
      { title: 'WooCommerce', description: 'Order updates and cart recovery.' },
      { title: 'WhatsApp Commerce', description: 'Sell inside the conversation.' },
    ],
  },
];

export function getDiscountedMonthlyTk(monthlyPriceTk: number, discountPct: number): number {
  return Math.round(monthlyPriceTk * (1 - discountPct / 100));
}

export function formatTk(amount: number): string {
  return `৳${amount.toLocaleString('en-US')}`;
}

/** WhatsApp chat link with a prefilled "I want this plan" message. */
export function planWhatsAppHref(tier: PricingTier, cycleLabel: string, monthlyTk: number): string {
  const text = encodeURIComponent(
    `Hello DataNest BD, I want to get started with the ${tier.name} WhatsApp API plan (${cycleLabel}, ${formatTk(monthlyTk)}/mo + ${formatTk(tier.setupFeeTk)} one-time setup). Please schedule an online consultation via Google Meet/Zoom.`
  );
  return `${siteConfig.contact.whatsappUrl}?text=${text}`;
}
