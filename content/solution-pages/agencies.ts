import type { SolutionPageContent } from './types';
import { consultation, costFaq } from './shared';

export const agenciesPage: SolutionPageContent = {
  slug: 'agencies',
  navLabel: 'Marketing agencies',
  badge: 'DataNest BD for Marketing Agencies',
  whatsappMessage: `Hello DataNest BD, we are a marketing agency and want to run WhatsApp for our clients. ${consultation}`,
  heroPoints: [
    'Campaigns that go out on time, for every client',
    'Leads captured and nurtured in the chat',
    'Follow-ups that run by themselves',
    'Results you can share with the client',
  ],
  heroMockup: {
    kind: 'chatScene',
    label: 'Agency and client',
    business: 'Creative Campaigns',
    status: 'Official WhatsApp Business',
    messages: [
      { from: 'in', text: 'Hi Sadia! Your Eid WhatsApp promotion went out this morning to 6,400 customers.' },
      { from: 'out', text: 'Great. Do you have any numbers you can share?' },
      { from: 'in', text: 'Yes, the campaign report is on its way to you now 📊' },
    ],
    chips: [
      { label: 'Campaign report', value: 'Shared with the client' },
      { label: 'Follow-up', value: 'Scheduled for Thursday' },
    ],
  },

  cards: {
    eyebrow: 'What agencies use it for',
    title: 'WhatsApp solutions for marketing agencies',
    body: 'Eight jobs an agency does every week, handled in WhatsApp.',
    items: [
      { icon: 'megaphone', title: 'Campaign management', description: 'Coordinate client campaigns with WhatsApp messages that go out on time.' },
      { icon: 'target', title: 'Lead generation', description: 'Collect and nurture leads with personal messages that turn prospects into customers.' },
      { icon: 'chart', title: 'Client reporting', description: 'Share campaign results with clients and keep them in the loop.' },
      { icon: 'refresh', title: 'Automated follow-ups', description: 'Follow up with leads and clients automatically, so nothing slips.' },
      { icon: 'calendar', title: 'Event promotions', description: 'Promote webinars, workshops and launches straight to the client’s audience.' },
      { icon: 'gift', title: 'Client onboarding', description: 'Welcome new clients with messages that carry everything they need.' },
      { icon: 'filter', title: 'Segmented messaging', description: 'Reach each audience segment with messages that matter to them.' },
      { icon: 'link', title: 'CRM integration', description: 'Connect WhatsApp to your CRM so every activity is tracked in one place.' },
    ],
  },

  toolkit: {
    eyebrow: 'Agency toolkit',
    title: 'Stronger campaigns and closer client relationships',
    body: 'Three places an agency feels the difference first.',
    rows: [
      {
        id: 'campaigns',
        label: 'Campaign management',
        title: 'Deliver every campaign on time',
        body: 'Plan, schedule and send each client’s WhatsApp campaigns on the official API, so every message lands on schedule and reaches as far as possible.',
        points: [
          'Campaign messages delivered on schedule',
          'Repeat tasks automated, leaving time for creative strategy',
          'One place to run campaigns for every client',
        ],
        link: { label: 'See WhatsApp API plans', href: '/pricing' },
        mockup: {
          kind: 'clientSwitcher',
          label: 'Campaigns by client',
          clients: [
            {
              name: 'Fashion boutique',
              campaign: 'Eid collection launch · 6,400 contacts',
              schedule: 'Thu, 7:30 PM',
              stats: [
                { label: 'Read', value: '71%' },
                { label: 'Clicks', value: '1,180' },
                { label: 'Orders', value: '212' },
              ],
            },
            {
              name: 'Dhaka restaurant',
              campaign: 'Weekend iftar menu · 2,150 contacts',
              schedule: 'Fri, 3:00 PM',
              stats: [
                { label: 'Read', value: '78%' },
                { label: 'Clicks', value: '540' },
                { label: 'Bookings', value: '96' },
              ],
            },
            {
              name: 'Coaching centre',
              campaign: 'HSC batch admission · 3,800 contacts',
              schedule: 'Sat, 10:00 AM',
              stats: [
                { label: 'Read', value: '66%' },
                { label: 'Clicks', value: '820' },
                { label: 'Sign-ups', value: '134' },
              ],
            },
          ],
        },
      },
      {
        id: 'lead-generation',
        label: 'Lead generation',
        title: 'Turn prospects into clients',
        body: 'Collect leads from Click-to-WhatsApp ads and nurture them with timely, personal messages, so more of them become paying customers.',
        points: [
          'Tailored messages that lift lead conversion',
          'Timely replies while the prospect is still interested',
          'Every lead captured in the conversation',
        ],
        link: { label: 'See our ads service', href: '/services/digital-marketing' },
        mockup: {
          kind: 'stepper',
          label: 'Lead journey',
          steps: [
            { icon: 'megaphone', title: 'Sees the ad', detail: 'A client’s Facebook or Instagram ad with a “Send message” button.' },
            { icon: 'message', title: 'Opens a chat', detail: 'WhatsApp opens with a pre-filled message, so they just tap send.' },
            { icon: 'filter', title: 'Gets qualified', detail: 'A chatbot asks two quick questions and tags the lead for the client.' },
            { icon: 'users', title: 'Handed to sales', detail: 'The qualified lead is passed to the client’s team with the full chat.' },
          ],
        },
      },
      {
        id: 'reporting',
        label: 'Client reporting',
        title: 'Show clients exactly what their campaigns did',
        body: 'Delivery, read and click numbers for every broadcast, ready to share with the client, so the value of your work is easy to see.',
        points: [
          'Sent, delivered, read and clicked for every campaign',
          'Compare campaigns across months',
          'Export numbers for your monthly client report',
        ],
        mockup: {
          kind: 'analytics',
          label: 'Client report',
          title: 'Campaign report · Last 30 days',
          tabs: [
            {
              label: 'Broadcasts',
              stats: [
                { label: 'Delivered', value: '18,240' },
                { label: 'Read rate', value: '72%' },
                { label: 'Clicks', value: '3,410' },
              ],
              columns: ['Delivered', 'Read', 'Clicked'],
              rows: [
                { name: 'Eid launch', status: 'Completed', values: [6280, 4460, 1180] },
                { name: 'Flash sale', status: 'Completed', values: [5960, 4170, 1290] },
                { name: 'New arrivals', status: 'Completed', values: [6000, 4500, 940] },
              ],
            },
            {
              label: 'Click-to-WhatsApp ads',
              stats: [
                { label: 'Chats started', value: '1,920' },
                { label: 'Qualified', value: '640' },
                { label: 'Cost per chat', value: '৳14' },
              ],
              columns: ['Chats', 'Qualified', 'Sales'],
              rows: [
                { name: 'Eid carousel', status: 'Active', values: [880, 310, 96] },
                { name: 'Video ad', status: 'Active', values: [640, 200, 58] },
                { name: 'Retargeting', status: 'Paused', values: [400, 130, 41] },
              ],
            },
          ],
        },
      },
    ],
  },

  bandTitle: 'Ready to run WhatsApp for your clients?',
  whyTitle: 'A local partner behind your agency',
  more: {
    title: 'More you can do with DataNest BD for agencies',
    items: [
      { icon: 'send', title: 'Bulk broadcasting', description: 'One message to a whole list, or to a segment.' },
      { icon: 'bot', title: 'WhatsApp chatbot', description: 'Answer and qualify leads around the clock.' },
      { icon: 'inbox', title: 'Shared inbox', description: 'Your whole team in one WhatsApp inbox.' },
      { icon: 'clipboard', title: 'WhatsApp forms', description: 'Collect lead details without leaving the chat.' },
      { icon: 'link', title: 'Integrations', description: 'Connect your CRM, Google Sheets and automation tools.' },
      { icon: 'briefcase', title: 'Setup for each client', description: 'We verify and set up each client’s business number on the official API.' },
    ],
  },

  faqTitle: 'Questions agencies ask us',
  faqs: [
    {
      q: 'Can we run WhatsApp for several clients?',
      a: 'Yes. Each client gets their own verified WhatsApp Business number on the official API, so their campaigns, contacts and reports stay separate. Talk to us about how many clients you plan to manage, and we’ll suggest the right setup.',
    },
    {
      q: 'Who owns the WhatsApp number and the contacts?',
      a: 'The client does. The number is registered to the client’s own Meta Business account, so their contacts and conversation history stay with them, even if they change agencies.',
    },
    {
      q: 'Can we send bulk campaigns without getting the number banned?',
      a: 'Campaigns go out on the official WhatsApp Business API as Meta-approved templates, sent to people who opted in. That is the safe way to message at scale. We guide your team on opt-ins and template rules during onboarding.',
    },
    {
      q: 'Can we show clients their campaign results?',
      a: 'Yes. Every broadcast shows sent, delivered, read and clicked numbers, which you can export and add to your client reports.',
    },
    costFaq,
  ],
  closing: 'Tell us about your agency and your clients, and we’ll show you how to add WhatsApp to your services, in a free online consultation.',
};
