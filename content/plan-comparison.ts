import { includedInEveryPlan } from './pricing';

/**
 * Full feature-by-feature comparison of the four DataNest BD WhatsApp API plans.
 * Cell values: true = included, false = not included, string = a specific allowance.
 * Keep in sync with each plan's `details` in content/pricing.ts.
 */

export type PlanId = 'starter' | 'growth' | 'elite' | 'scale';
export type ComparisonCell = boolean | string;

export interface ComparisonRow {
  feature: string;
  values: Record<PlanId, ComparisonCell>;
}

export interface ComparisonGroup {
  title: string;
  rows: ComparisonRow[];
}

const all = (v: ComparisonCell): Record<PlanId, ComparisonCell> => ({ starter: v, growth: v, elite: v, scale: v });
/** Not in Starter; included from Growth up. */
const fromGrowth: Record<PlanId, ComparisonCell> = { starter: false, growth: true, elite: true, scale: true };
/** Only in Elite and Scale. */
const fromElite: Record<PlanId, ComparisonCell> = { starter: false, growth: false, elite: true, scale: true };

export const comparisonGroups: ComparisonGroup[] = [
  {
    title: 'Plan limits',
    rows: [
      { feature: 'WhatsApp numbers', values: { starter: '1', growth: '1', elite: '5', scale: '10' } },
      { feature: 'Team members', values: { starter: '2', growth: '5', elite: '10', scale: '50' } },
      {
        feature: 'Active contacts a month',
        values: { starter: '5,000', growth: '15,000', elite: '50,000', scale: '100,000' },
      },
      {
        feature: 'AI credits a month',
        values: { starter: '2,000', growth: '6,000', elite: '16,000', scale: '22,000' },
      },
      { feature: 'Message credits', values: all('Unlimited') },
      { feature: 'Chatbot sessions', values: all('Unlimited') },
    ],
  },
  {
    title: "Meta's fees",
    rows: [{ feature: "0% markup on Meta's fees", values: all(true) }],
  },
  {
    title: 'Channels',
    rows: [
      { feature: 'WhatsApp', values: all(true) },
      { feature: 'Instagram and Facebook', values: fromGrowth },
      { feature: 'Website chat', values: fromGrowth },
    ],
  },
  {
    title: 'Broadcasting',
    rows: [
      { feature: 'Bulk WhatsApp messaging', values: all(true) },
      { feature: 'Campaign reporting', values: all(true) },
      { feature: 'Message template management', values: all(true) },
      { feature: 'SMS broadcasting', values: all(true) },
      { feature: 'High speed broadcasting', values: fromGrowth },
      { feature: 'Click to WhatsApp ads', values: fromGrowth },
    ],
  },
  {
    title: 'Inbox and team',
    rows: [
      { feature: 'Unlimited stored contacts', values: all(true) },
      { feature: 'Shared inbox for every agent', values: all(true) },
      { feature: 'Number coexistence', values: all(true) },
      { feature: 'WhatsApp chat widget', values: all(true) },
      { feature: 'Roles and permissions', values: fromGrowth },
      { feature: 'Automatic agent routing', values: fromGrowth },
      { feature: 'Manager monitoring', values: fromGrowth },
      { feature: 'Phone number masking', values: fromGrowth },
      { feature: 'Incoming chat translation', values: fromGrowth },
      { feature: 'Multiple WhatsApp lines', values: fromElite },
      { feature: 'Department-based routing', values: fromElite },
      { feature: 'Agent number mapping', values: fromElite },
    ],
  },
  {
    title: 'Chatbots and AI',
    rows: [
      { feature: 'Drag and drop chatbot builder', values: all(true) },
      { feature: 'WhatsApp AI agent', values: all(true) },
      { feature: 'Automated follow-up bot', values: all(true) },
      { feature: 'User input collection bot', values: all(true) },
      { feature: 'AI intent detection', values: fromGrowth },
      { feature: 'HTTP API calls in chatbots', values: fromGrowth },
      { feature: 'Native WhatsApp forms', values: fromGrowth },
      { feature: 'Appointment booking', values: fromGrowth },
      { feature: 'WhatsApp product catalog', values: fromGrowth },
    ],
  },
  {
    title: 'Integrations',
    rows: [
      { feature: 'Google Sheets', values: all(true) },
      { feature: 'Developer API', values: all(true) },
      { feature: 'Outgoing webhooks', values: all(true) },
      { feature: 'Zapier, Make, Pabbly and n8n', values: all(true) },
      { feature: 'Shopify and WooCommerce', values: all(true) },
      { feature: 'Custom webhook listener', values: fromGrowth },
    ],
  },
  {
    title: 'Support and branding',
    rows: [
      { feature: 'White-label chat widget, no third-party branding', values: fromGrowth },
      { feature: 'On-call support', values: fromGrowth },
      { feature: 'Priority support', values: fromElite },
      { feature: 'Dedicated account manager', values: fromElite },
    ],
  },
  {
    // DataNest BD's own service layer, the same list as the "Included With Every Plan" section.
    title: 'DataNest BD service',
    rows: includedInEveryPlan.map((item) => ({ feature: item.title, values: all(true) })),
  },
];
