import type { SolutionPageContent } from './types';
import { consultation, costFaq } from './shared';

export const salesPage: SolutionPageContent = {
  slug: 'sales',
  navLabel: 'For Sales',
  badge: 'DataNest BD for Sales',
  whatsappMessage: `Hello DataNest BD, I want to manage our sales leads on the WhatsApp Business API. ${consultation}`,
  heroPoints: [
    'One shared inbox for every sales conversation',
    'Automatic follow-ups, so no lead is left behind',
    'AI that reads intent, from a first question to ready to buy',
    'Every sales chat organised and tracked',
  ],
  heroMockup: {
    kind: 'chatScene',
    label: 'New lead from an ad',
    business: 'Rafiq Hasan',
    status: 'New lead · Click-to-WhatsApp ad',
    messages: [
      { from: 'in', text: 'Can you help me automate my business?' },
      { from: 'out', text: 'Happy to help. What would you like to automate first?' },
      { from: 'in', text: 'Follow-ups. We want to start this month.' },
    ],
    chips: [
      { label: 'AI intent', value: 'Ready to buy' },
      { label: 'Assigned to', value: 'Sales team' },
      { label: 'Follow-up', value: 'Scheduled in 3 hours' },
    ],
  },

  cards: {
    eyebrow: 'Where leads come from',
    title: 'Every lead lands in the same WhatsApp inbox',
    body: 'Ads, QR codes, your website and social posts each start a WhatsApp chat, and your sales team picks it up in one place.',
    items: [
      { icon: 'megaphone', title: 'Click-to-WhatsApp ads', description: 'Facebook and Instagram ads that open a chat with your sales team in one tap.' },
      { icon: 'globe', title: 'Your website', description: 'A WhatsApp button on pricing and product pages, where buying intent is highest.' },
      { icon: 'qr', title: 'QR codes', description: 'On brochures, shop counters, trade-fair stands and business cards.' },
      { icon: 'share', title: 'Social media', description: 'wa.me links in your bio, posts and stories.' },
    ],
    aside: {
      icon: 'inbox',
      title: 'No lead slips through the cracks',
      body: 'Whoever is on shift sees the new chat at once, and every reply is visible to the whole team.',
      points: ['No missed leads', 'No duplicate replies', 'The full history before you reply'],
    },
  },

  process: {
    eyebrow: 'From first message to booked call',
    title: 'Manage WhatsApp leads without missing a message',
    body: 'A shared inbox, automatic follow-ups and AI intent detection work together, so your team replies faster and closes more.',
    steps: [
      { title: 'A lead writes in', description: 'From an ad, a QR code or your website, straight into the shared inbox.' },
      { title: 'AI reads the intent', description: 'A question, a concern or a buying signal is spotted in the chat.' },
      { title: 'The right rep picks it up', description: 'Assign the chat, add a note and keep the full history in one place.' },
      { title: 'Follow-up runs by itself', description: 'Timed messages keep the lead warm until they are ready to buy.' },
    ],
    callout: {
      title: 'An appointment booked inside WhatsApp',
      points: ['No missed leads', 'No duplicate replies', 'Reminders that cut no-shows'],
    },
  },

  toolkit: {
    eyebrow: 'Sales toolkit',
    title: 'Built for the way a sales team works',
    body: 'Four tools that carry a lead from the first message to a booked call.',
    rows: [
      {
        id: 'shared-inbox',
        label: 'Shared inbox',
        title: 'See every WhatsApp lead and reply as a team',
        body: 'Every lead lands in one shared inbox. Nothing is lost, chats are assigned to the right rep and progress is tracked.',
        points: [
          'Every message visible to the whole team',
          'Assign chats and share the conversation history',
          'No missed leads and no duplicate replies',
          'Internal notes and labels for teamwork',
        ],
        link: { label: 'See WhatsApp API plans', href: '/pricing' },
        mockup: {
          kind: 'sharedInbox',
          label: 'Shared inbox',
          agents: ['Nadia', 'Arif', 'Sumaiya'],
          chats: [
            { name: 'Rafiq Hasan', preview: 'What does the yearly package include?', tag: 'Pricing', time: '2m' },
            { name: 'Tania Akter', preview: 'Can I get a quote for 50 units?', tag: 'Bulk order', time: '9m' },
            { name: 'Imran Hossain', preview: 'Is installation included in Chattogram?', tag: 'Question', time: '21m' },
          ],
        },
      },
      {
        id: 'follow-up',
        label: 'Automated follow-up',
        title: 'Give every lead a timely follow-up',
        body: 'Follow-ups go out when a lead does something, or after a delay you choose, without anyone on your team having to remember.',
        points: [
          'Schedule follow-ups for any stage of the funnel',
          'Personalise messages by what the customer did',
          'Take repeat follow-up tasks off your team',
          'Keep leads warm until they are ready to buy',
        ],
        mockup: {
          kind: 'followUp',
          label: 'Automatic follow-up',
          contact: 'Tania Akter',
          lastMessage: 'Here is the quote for 50 units: ৳1,85,000 including delivery. Shall I reserve the stock?',
          delays: [
            { label: '3 hours', message: 'Hi Tania, just checking you received the quote. Happy to answer any questions 🙂' },
            { label: '1 day', message: 'Hi Tania, the 50 units are still reserved for you until tomorrow evening. Shall I confirm the order?' },
            { label: '3 days', message: 'Hi Tania, we have a 5% discount for orders confirmed this week. Want me to apply it to your quote?' },
          ],
        },
      },
      {
        id: 'intent',
        label: 'AI intent detection',
        title: 'Let AI show you what each customer wants',
        body: 'AI reads each conversation for questions, concerns and buying signals, so your team works the high-value leads first.',
        points: [
          'Spot buying interest and specific needs',
          'Prioritise conversations by intent',
          'Work the hottest leads first',
          'Reply with the right information, sooner',
        ],
        link: { label: 'See AI automation', href: '/services/ai-automation' },
        mockup: {
          kind: 'intentBoard',
          label: 'AI intent detection',
          intents: [
            { id: 'buy', label: 'Ready to buy', tone: 'hot' },
            { id: 'price', label: 'Asking price', tone: 'warm' },
            { id: 'info', label: 'Just browsing', tone: 'cool' },
          ],
          chats: [
            { name: 'Imran Hossain', message: 'Just looking at options for now, thanks.', intent: 'info' },
            { name: 'Rafiq Hasan', message: 'Please send the invoice, we want to start this month.', intent: 'buy' },
            { name: 'Tania Akter', message: 'What is the price difference between the two plans?', intent: 'price' },
            { name: 'Mehedi Rahman', message: 'Can someone call me today to close this?', intent: 'buy' },
          ],
        },
      },
      {
        id: 'appointments',
        label: 'Appointments in WhatsApp',
        title: 'Let customers book and manage appointments in the chat',
        body: 'Prospects see open slots and book inside WhatsApp. Confirmations and reminders go out by themselves, and rescheduling takes one tap.',
        points: [
          'Customers pick a time slot inside the chat',
          'Automatic confirmations and reminders',
          'Easy rescheduling and cancelling',
          'Hand over from the chatbot to a live agent at any time',
        ],
        mockup: {
          kind: 'slotPicker',
          label: 'Appointment booking',
          business: 'Your Sales Team',
          prompt: 'Great! When would you like a 20-minute call with our sales team?',
          days: [
            { day: 'Sun', slots: ['10:00 AM', '12:30 PM', '4:00 PM'] },
            { day: 'Mon', slots: ['11:00 AM', '3:00 PM', '6:00 PM'] },
            { day: 'Tue', slots: ['9:30 AM', '2:00 PM', '5:30 PM'] },
          ],
          confirm: 'You’re booked for {day} at {slot} ✅ We’ll send a reminder an hour before.',
        },
      },
    ],
  },

  spotlight: {
    eyebrow: 'Integrations',
    title: 'Connect WhatsApp to the tools your sales team uses',
    body: 'New leads and updates flow into your CRM, Google Sheets or your own system, so nobody copies data by hand.',
    metrics: [
      { term: 'Google Sheets', description: 'Every new lead added as a row, with its source and tags.' },
      { term: 'Zapier, Make, Pabbly and n8n', description: 'Push leads into the CRM you already use.' },
      { term: 'Developer API', description: 'Connect your own software when you need something custom.' },
    ],
    mockup: {
      kind: 'stepper',
      label: 'Lead sync',
      steps: [
        { icon: 'message', title: 'Lead writes in', detail: 'A new WhatsApp chat starts from your ad or website.' },
        { icon: 'sparkles', title: 'Tagged by AI', detail: 'The lead is tagged with its source and what they asked for.' },
        { icon: 'file', title: 'Added to Sheets', detail: 'A new row appears in your Google Sheet with name, number and tags.' },
        { icon: 'link', title: 'Synced to CRM', detail: 'Zapier, Make or n8n creates the deal in your CRM and notifies the rep.' },
      ],
    },
  },

  bandTitle: 'Ready to sell on WhatsApp?',
  whyTitle: 'A local team behind your WhatsApp sales',
  more: {
    title: 'More you can do with DataNest BD for Sales',
    items: [
      { icon: 'refresh', title: 'Automated follow-up', description: 'A sequence that never forgets a lead.' },
      { icon: 'sparkles', title: 'AI intent detection', description: 'Know which leads to answer first.' },
      { icon: 'mask', title: 'Number masking', description: 'Customer numbers stay hidden from agents.' },
      { icon: 'package', title: 'Catalog in the chat', description: 'Show your products inside the conversation.' },
      { icon: 'clipboard', title: 'WhatsApp forms', description: 'Collect lead details without leaving WhatsApp.' },
      { icon: 'wallet', title: 'Payment links', description: 'Send a payment link where the order is agreed.' },
    ],
  },

  faqTitle: 'Questions sales teams ask us',
  faqs: [
    {
      q: 'What is a shared inbox for a sales team?',
      a: 'One place where your whole team sees and answers every WhatsApp message from your business number. Each chat can be assigned to a rep, so leads are never missed and two people never reply to the same customer.',
    },
    {
      q: 'How does automated follow-up work?',
      a: 'You choose when a follow-up should go out: after a lead does something, such as asking for a price, or after a set delay with no reply. The message sends by itself, so warm leads don’t go cold.',
    },
    {
      q: 'What does AI intent detection do?',
      a: 'It reads each conversation and picks out questions, concerns and buying signals, then labels the chat. Your team can sort by intent and answer the leads closest to buying first.',
    },
    {
      q: 'Can several sales reps use it at the same time?',
      a: 'Yes. Your whole team works in the shared inbox at once, each with their own login, and every lead is clearly assigned. The number of team members depends on your plan.',
    },
    {
      q: 'Is it suitable for small and large sales teams?',
      a: 'Yes. A two-person team can start on the Starter plan, and larger teams can move up to Growth, Elite or Scale for more agents, contacts and automation as they grow.',
    },
    costFaq,
  ],
  closing: 'Tell us how your sales team works today, and we’ll show you how WhatsApp would fit, in a free online consultation.',
};
