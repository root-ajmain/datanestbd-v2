import type { SolutionPageContent } from './types';
import { consultation, costFaq } from './shared';

export const supportPage: SolutionPageContent = {
  slug: 'support',
  navLabel: 'For Support',
  badge: 'DataNest BD for Support',
  whatsappMessage: `Hello DataNest BD, I want to run customer support on the WhatsApp Business API. ${consultation}`,
  heroPoints: [
    'A shared inbox, so no message is missed',
    'Number masking that protects customer privacy',
    'Chatbots that handle the common questions',
    'AI rewriting for clear, professional replies',
  ],
  heroMockup: {
    kind: 'chatScene',
    label: 'Support conversation',
    business: 'Your Support Team',
    status: 'Official WhatsApp Business',
    messages: [
      { from: 'out', text: 'Hi, it’s Farhana again. My internet package renews tomorrow, can I change it?' },
      { from: 'in', text: 'Welcome back, Farhana! You’re on the 20 Mbps package. Would you like to move to 40 Mbps from tomorrow?' },
      { from: 'out', text: 'Yes please, from tomorrow.' },
      { from: 'in', text: 'Done ✅ Your new package starts tomorrow at 12 AM. Anything else I can help with?' },
    ],
    chips: [
      { label: 'Customer history', value: '3 past chats' },
      { label: 'Resolved in', value: '2 minutes' },
    ],
  },

  cards: {
    eyebrow: 'Around the clock',
    title: 'Stay connected with customers on WhatsApp, day and night',
    body: 'Customers don’t wait for office hours. Their question lands in WhatsApp, and it gets an answer.',
    items: [
      { icon: 'share', title: 'Social media', description: 'Short wa.me links in your bio, posts and stories.' },
      { icon: 'qr', title: 'Packaging and print', description: 'WhatsApp QR codes on packaging, receipts, brochures and flyers.' },
      { icon: 'megaphone', title: 'Click-to-WhatsApp ads', description: 'Facebook and Instagram ads that open a chat in one tap.' },
      { icon: 'globe', title: 'Your website', description: 'A WhatsApp chat button on your help and contact pages.' },
    ],
    aside: {
      icon: 'inbox',
      title: 'Customer questions on WhatsApp',
      body: 'Each question goes to whoever can answer it fastest.',
      points: ['An AI agent for the frequent questions', 'Chatbots for specific requests', 'Your team for everything else'],
    },
  },

  toolkit: {
    eyebrow: 'Support toolkit',
    title: 'Support tools built for teams',
    body: 'Work together, automate the routine and keep customer data safe.',
    rows: [
      {
        id: 'shared-inbox',
        label: 'Shared inbox',
        title: 'Work together in one inbox',
        body: 'Your whole team sees each customer message as it arrives. Assign chats and tag teammates without forwarding anything.',
        points: [
          'Every customer message in one place',
          'Assign each chat to the right person',
          'Tag teammates without forwarding messages',
          'Read the full history before you reply',
        ],
        link: { label: 'See WhatsApp API plans', href: '/pricing' },
        mockup: {
          kind: 'sharedInbox',
          label: 'Shared inbox',
          agents: ['Rumana', 'Sabbir', 'Mitu'],
          chats: [
            { name: 'Farhana Islam', preview: 'My order arrived damaged, what should I do?', tag: 'Complaint', time: '1m' },
            { name: 'Kamal Uddin', preview: 'How do I reset my account password?', tag: 'Account', time: '6m' },
            { name: 'Nusrat Jahan', preview: 'Can I change my delivery address?', tag: 'Delivery', time: '14m' },
          ],
        },
      },
      {
        id: 'number-masking',
        label: 'Number masking',
        title: 'Keep customer numbers hidden from your team',
        body: 'Masking hides customers’ real phone numbers from agents, so conversations stay inside your company’s own system.',
        points: [
          'Agents cannot view or save customer numbers',
          'No direct contact outside your system',
          'Sensitive data protected at every step',
          'You control who talks to your customers',
        ],
        mockup: {
          kind: 'numberMasking',
          label: 'Number masking',
          customer: 'Kamal Uddin',
          number: '+880 1712-345678',
          masked: '+880 17••-••••78',
          messages: [
            { from: 'in', text: 'I can’t log in to my account since this morning.' },
            { from: 'out', text: 'Sorry about that, Kamal. I’ve sent a reset link to your registered email. Could you try it now?' },
            { from: 'in', text: 'It worked, thank you!' },
          ],
        },
      },
      {
        id: 'chatbot',
        label: 'AI chatbot',
        title: 'Answer the common questions 24/7',
        body: 'Chatbots answer frequent questions at once, leaving your team time for the complex issues.',
        points: [
          'Instant replies to frequent questions',
          'Less volume from repeat questions',
          'Bots shaped to your own support needs',
          'Available to your customers 24/7',
        ],
        link: { label: 'See AI automation', href: '/services/ai-automation' },
        mockup: {
          kind: 'quickReplyBot',
          label: 'Support chatbot',
          business: 'Help Desk',
          status: 'Replies instantly · 24/7',
          greeting: 'Hi 👋 I’m the help desk assistant. What do you need help with?',
          answers: [
            { question: 'Track my order', answer: 'Please send your order number (for example DN-20451) and I’ll check it right away.' },
            { question: 'Return a product', answer: 'You can return unused items within 7 days. Shall I start a return request for you?' },
            { question: 'Talk to a person', answer: 'Sure! I’ve passed you to our support team. Someone will reply within a few minutes.' },
          ],
        },
      },
      {
        id: 'ai-rewrite',
        label: 'AI rewriting',
        title: 'Make every reply clear and on brand',
        body: 'Type a quick draft, and AI rewrites it so it reads clearly and professionally before you send it.',
        points: [
          'Clear, professional replies in one click',
          'One brand voice across every message',
          'Less time spent drafting',
          'Better communication with every customer',
        ],
        mockup: {
          kind: 'aiRewrite',
          label: 'AI rewriting',
          draft: 'sorry ur parcel late, courier problem. will come tmrw maybe',
          rewritten:
            'Sorry for the delay, Nusrat. There was a hold-up with our courier partner, and your parcel is now scheduled to reach you tomorrow. We’ll message you as soon as it’s out for delivery.',
        },
      },
      {
        id: 'ai-training',
        label: 'AI training',
        title: 'Teach the AI your business',
        body: 'Train the AI on your website, PDFs and FAQs, so it understands what customers mean and answers the way your team would.',
        points: [
          'AI that understands your support context',
          'Sharper intent detection for precise replies',
          'More support tasks handled automatically',
          'Add new material as your business changes',
        ],
        link: { label: 'See AI automation', href: '/services/ai-automation' },
        mockup: {
          kind: 'aiTraining',
          label: 'AI training',
          sources: [
            { icon: 'globe', label: 'Website', detail: 'yourbusiness.com', weight: 30 },
            { icon: 'file', label: 'Return policy PDF', detail: 'returns-policy.pdf', weight: 35 },
            { icon: 'book', label: 'FAQ list', detail: '48 questions and answers', weight: 25 },
            { icon: 'message', label: 'Past chats', detail: 'Resolved conversations', weight: 15 },
          ],
          question: 'Can I return a shirt if the size doesn’t fit?',
          answer: 'Yes! Unworn items can be exchanged for another size within 7 days. Just reply “Exchange” and we’ll arrange a pickup.',
        },
      },
    ],
  },

  bandTitle: 'Ready to support customers on WhatsApp?',
  whyTitle: 'A local team behind your WhatsApp support',
  more: {
    title: 'More you can do with DataNest BD for Support',
    items: [
      { icon: 'users', title: 'Multiple agents', description: 'Add your team and answer side by side.' },
      { icon: 'route', title: 'Smart agent routing', description: 'Each chat goes to the right agent by itself.' },
      { icon: 'sparkles', title: 'AI intent detection', description: 'See what a customer needs before you reply.' },
      { icon: 'mask', title: 'Number masking', description: 'Private numbers stay private.' },
      { icon: 'eye', title: 'Customer overview', description: 'Every past conversation with a customer in one view.' },
      { icon: 'clipboard', title: 'Ticket tracking', description: 'Follow each request through to its close.' },
    ],
  },

  faqTitle: 'Questions support teams ask us',
  faqs: [
    {
      q: 'How does this improve our customer support on WhatsApp?',
      a: 'Every chat sits in a shared inbox, chatbots and an AI agent answer the common questions at once, and number masking protects customer data. Your team replies faster, with less effort.',
    },
    {
      q: 'What is a shared inbox, and why does our support team need one?',
      a: 'It lets the whole team see and manage every chat on your business number in one place. Nothing is missed, every chat has a clear owner, and customers get answers faster.',
    },
    {
      q: 'How does number masking protect our customers’ privacy?',
      a: 'It hides customers’ real phone numbers from support agents, so agents can’t save numbers or contact customers outside your system. Admins can still see full numbers when needed.',
    },
    {
      q: 'Can the chatbot handle complex questions?',
      a: 'The chatbot handles common questions and routine tasks. Anything complex is handed to a person on your team, who continues the same conversation with the full history in front of them.',
    },
    {
      q: 'How is the AI trained on our business?',
      a: 'We help you add your own material, such as your website, PDFs and FAQ list. The AI learns from it, so it recognises what customers mean and gives answers that match your policies.',
    },
    costFaq,
  ],
  closing: 'Tell us how your support team works today, and we’ll show you how WhatsApp would fit, in a free online consultation.',
};
