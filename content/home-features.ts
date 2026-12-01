/**
 * "More features" section on the homepage: the WhatsApp Business API platform
 * DataNest BD sets up, in four groups. Adapted from WhatChimp's feature list;
 * unsourced claims (such as "+25% engagement") were left out.
 */

export type HomeFeatureIcon =
  | 'zap' | 'drip' | 'segment' | 'chart'
  | 'bot' | 'input' | 'form' | 'calendar'
  | 'phones' | 'route' | 'mask' | 'fields'
  | 'shopify' | 'woo' | 'api' | 'webhook';

export interface HomeFeatureGroup {
  id: string;
  title: string;
  icon: 'megaphone' | 'bot' | 'inbox' | 'plug';
  features: { icon: HomeFeatureIcon; title: string; description: string }[];
}

export const homeFeatures = {
  eyebrow: 'Platform features',
  title: 'Smarter WhatsApp marketing,\nmade simple.',
  intro: 'Turn WhatsApp into your growth engine with AI replies, automation and clear reports, set up and supported by our Dhaka team.',
  groups: [
    {
      id: 'reach',
      title: 'Reach more customers',
      icon: 'megaphone',
      features: [
        { icon: 'zap', title: 'High-speed broadcasting', description: 'Send campaigns at the highest speed the official WhatsApp Business API allows.' },
        { icon: 'drip', title: 'Drip messaging', description: 'Nurture leads with a series of automatic messages at the intervals you choose.' },
        { icon: 'segment', title: 'Customer segments', description: 'Send each message only to the people it is meant for, by tag, city or purchase.' },
        { icon: 'chart', title: 'Campaign analytics', description: 'Up-to-the-minute delivery, read and click numbers, so you decide with facts.' },
      ],
    },
    {
      id: 'automate',
      title: 'Automate the conversation',
      icon: 'bot',
      features: [
        { icon: 'bot', title: 'AI agent', description: 'Trained on your website, PDFs and FAQs, so it answers enquiries for you.' },
        { icon: 'input', title: 'Step-by-step questions', description: 'Collect customer details one question at a time inside the chat.' },
        { icon: 'form', title: 'WhatsApp forms', description: 'Native forms that open inside WhatsApp, with no outside website.' },
        { icon: 'calendar', title: 'Appointment booking', description: 'Customers pick a slot and book right inside WhatsApp.' },
      ],
    },
    {
      id: 'team',
      title: 'Run one team inbox',
      icon: 'inbox',
      features: [
        { icon: 'phones', title: 'Number coexistence', description: 'Keep using the WhatsApp Business app on your phone while the same number runs on the API.' },
        { icon: 'route', title: 'Automatic agent routing', description: 'Each chat goes to the right person, by department or by rules you set.' },
        { icon: 'mask', title: 'Phone number masking', description: 'Hide customers’ numbers from your support agents.' },
        { icon: 'fields', title: 'Custom fields', description: 'Store more than a name and number, with fields you create yourself.' },
      ],
    },
    {
      id: 'connect',
      title: 'Connect your tools',
      icon: 'plug',
      features: [
        { icon: 'shopify', title: 'Shopify', description: 'Abandoned cart, order confirmation and delivery messages from your Shopify store.' },
        { icon: 'woo', title: 'WooCommerce', description: 'The same automatic store messages for your WooCommerce site.' },
        { icon: 'api', title: 'Developer API', description: 'Send messages and manage contacts from your own software.' },
        { icon: 'webhook', title: 'Custom webhooks', description: 'Receive JSON from any app or system and trigger a WhatsApp message.' },
      ],
    },
  ] satisfies HomeFeatureGroup[],
  cta: {
    label: 'Contact sales',
    whatsappMessage:
      'Hello DataNest BD, I want to talk to sales about the WhatsApp Business API platform. Please schedule an online consultation via Google Meet/Zoom.',
    trustPoints: ['0% markup on Meta’s fees', 'Official WhatsApp Business API', 'WhatChimp Silver Agency Partner'],
  },
};

export const homeFeatureCount = homeFeatures.groups.reduce((n, g) => n + g.features.length, 0);
