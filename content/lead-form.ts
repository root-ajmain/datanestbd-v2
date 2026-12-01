import { pricingTiers } from './pricing';

/**
 * Options for the inquiry form (components/forms/LeadForm.tsx), used on the
 * homepage, the contact page and the service and project pages.
 * Every choice is a dropdown with short labels, so visitors aren't faced with
 * long lists of radio buttons.
 */

export interface LeadFormOption {
  value: string;
  label: string;
  description?: string;
}

/** What the visitor needs. Values are the service ids stored with the lead. */
export const leadServiceOptions: LeadFormOption[] = [
  { value: 'whatsapp-api', label: 'WhatsApp Business API', description: 'Official API, chatbot, broadcasts and a team inbox' },
  { value: 'web-development', label: 'Website or web app', description: 'A new site or a rebuild that brings in customers' },
  { value: 'landing-pages', label: 'Landing page', description: 'One page for an ad campaign or a launch' },
  { value: 'saas-development', label: 'SaaS product', description: 'A full software product, from idea to launch' },
  { value: 'ai-automation', label: 'AI agent & automation', description: 'Automate replies, data entry and workflows' },
  { value: 'digital-marketing', label: 'Facebook & Google Ads', description: 'Campaigns set up and managed for results' },
  { value: 'marketing-motion-videos', label: 'Marketing motion video', description: 'Short animated videos for ads and social media' },
  { value: 'meta-ecosystem', label: 'Facebook setup & verification', description: 'Business Manager, Page and verification help' },
  { value: 'consultation', label: 'Not sure yet', description: 'Tell us the problem and we’ll suggest a solution' },
];

export const NO_PLAN = 'help-me-choose';

/** WhatsApp API plans, shown only when the WhatsApp API is selected. */
export const leadPlanOptions: LeadFormOption[] = [
  { value: NO_PLAN, label: 'Help me choose', description: 'We’ll recommend a plan after a short chat' },
  ...pricingTiers.map((tier) => ({
    value: tier.id,
    label: `${tier.name} · ৳${tier.monthlyPriceTk.toLocaleString('en-US')}/month`,
    description: tier.tagline,
  })),
];

export const leadBusinessOptions: LeadFormOption[] = [
  { value: 'E-commerce', label: 'E-commerce or online shop' },
  { value: 'Overseas & manpower', label: 'Overseas & manpower agency' },
  { value: 'Travel & tourism', label: 'Travel & tourism' },
  { value: 'Education', label: 'Education or training' },
  { value: 'Healthcare', label: 'Healthcare' },
  { value: 'Marketing agency', label: 'Marketing agency' },
  { value: 'Manufacturing & export', label: 'Manufacturing & export' },
  { value: 'Real estate', label: 'Real estate' },
  { value: 'Professional services', label: 'Professional services' },
  { value: 'Other', label: 'Something else' },
];

export const leadFollowUpOptions: LeadFormOption[] = [
  { value: 'whatsapp', label: 'WhatsApp chat', description: 'We reply on the number you gave us' },
  { value: 'google-meet', label: 'Google Meet video call', description: 'We’ll send a meeting link on WhatsApp' },
  { value: 'zoom', label: 'Zoom video call', description: 'We’ll send a meeting link on WhatsApp' },
  { value: 'phone', label: 'Phone call', description: 'We call you at a time that suits you' },
];

/** Older links use plan ids such as "whatsapp-starter"; service links use old ids. */
export function normalizeLeadSelection(serviceId?: string, planId?: string) {
  const alias: Record<string, string> = { 'web-engineering': 'web-development', 'ai-agent': 'ai-automation' };
  let service = serviceId ? alias[serviceId] ?? serviceId : 'whatsapp-api';
  let plan = planId?.replace(/^whatsapp-/, '');
  const planFromService = service.match(/^whatsapp-(starter|growth|elite|scale)$/);
  if (planFromService) {
    service = 'whatsapp-api';
    plan = plan ?? planFromService[1];
  }
  if (!leadServiceOptions.some((o) => o.value === service)) service = 'whatsapp-api';
  if (!plan || !leadPlanOptions.some((o) => o.value === plan)) plan = NO_PLAN;
  return { service, plan };
}
