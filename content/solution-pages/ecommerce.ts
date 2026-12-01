import type { SolutionPageContent } from './types';
import { consultation, costFaq } from './shared';

export const ecommercePage: SolutionPageContent = {
  slug: 'ecommerce',
  navLabel: 'E-commerce',
  badge: 'DataNest BD for E-commerce',
  whatsappMessage: `Hello DataNest BD, I want to use the WhatsApp Business API for my online store. ${consultation}`,
  heroPoints: [
    'Product promotions that bring shoppers back',
    'Abandoned cart reminders',
    'Order and delivery updates, sent automatically',
    'Support that answers 24/7',
  ],
  heroMockup: {
    kind: 'chatScene',
    label: 'Order status',
    business: 'Urban Threads BD',
    status: 'Official WhatsApp Business',
    messages: [
      { from: 'out', text: 'Where is my order?' },
      { from: 'in', text: 'Your order #UT-1043 has been shipped 🚚 It will reach you in Mirpur within 2 days.' },
      { from: 'out', text: 'Perfect, thank you!' },
    ],
    chips: [
      { label: 'Order status', value: 'On its way' },
      { label: 'Answered by', value: 'Chatbot, instantly' },
    ],
  },

  cards: {
    eyebrow: 'What stores use it for',
    title: 'WhatsApp solutions for e-commerce businesses',
    body: 'Every message between the first visit and the next order.',
    items: [
      { icon: 'megaphone', title: 'Product promotions', description: 'Promote new arrivals and offers with targeted messages that bring shoppers back.' },
      { icon: 'package', title: 'Order confirmation', description: 'Confirm every order, including cash on delivery, before it ships.' },
      { icon: 'cart', title: 'Abandoned cart recovery', description: 'A friendly reminder about the items a shopper left behind.' },
      { icon: 'bot', title: 'Customer support', description: 'A chatbot answers common questions 24/7 and hands off to a person when needed.' },
      { icon: 'star', title: 'Feedback and reviews', description: 'Ask for feedback and product reviews after delivery.' },
      { icon: 'truck', title: 'Delivery updates', description: 'Shipped, out for delivery and delivered, sent automatically.' },
      { icon: 'gift', title: 'Seasonal campaigns', description: 'Eid, Pohela Boishakh and 11.11 campaigns to the right customers.' },
      { icon: 'bell', title: 'Restock alerts', description: 'Tell customers when an out-of-stock item is back.' },
    ],
  },

  toolkit: {
    eyebrow: 'Store toolkit',
    title: 'Store communication that sells',
    body: 'Bring shoppers in, recover lost carts and keep customers informed once they order.',
    rows: [
      {
        id: 'promotions',
        label: 'Product promotions',
        title: 'Bring shoppers back to your store',
        body: 'Show your latest products and offers inside WhatsApp, so customers browse, add to cart and order without leaving the chat.',
        points: [
          'More traffic and sales from direct promotions',
          'Personal offers that bring customers back',
          'Your catalog one tap away in the chat',
        ],
        link: { label: 'See the WhatsApp API service', href: '/services/whatsapp-api' },
        mockup: {
          kind: 'catalog',
          label: 'Catalog in chat',
          business: 'Urban Threads BD',
          products: [
            { name: 'Cotton panjabi', price: 1850, swatch: 'linear-gradient(135deg,#2f8fff,#78e6bb)' },
            { name: 'Printed kurti', price: 1450, swatch: 'linear-gradient(135deg,#e0457b,#ff8a3d)' },
            { name: 'Leather sandal', price: 2200, swatch: 'linear-gradient(135deg,#8b5e3c,#d6a56b)' },
          ],
        },
      },
      {
        id: 'cart-recovery',
        label: 'Abandoned cart recovery',
        title: 'Win back the carts shoppers leave behind',
        body: 'When a shopper leaves items in the cart, a reminder goes out on WhatsApp, where it is far more likely to be seen than an email.',
        points: [
          'Reminders sent automatically from Shopify or WooCommerce',
          'Choose when the reminder goes out',
          'Add a small offer to close the sale',
        ],
        link: { label: 'See integrations', href: '/pricing' },
        mockup: {
          kind: 'followUp',
          label: 'Cart reminder',
          contact: 'Nabila Rahman',
          lastMessage: 'Added to cart: Printed kurti (M) · ৳1,450',
          delays: [
            { label: '1 hour', message: 'Hi Nabila, your printed kurti is still in your cart 🛍️ Complete your order here: urbanthreads.com/cart' },
            { label: '1 day', message: 'Hi Nabila, only 3 left in size M! Your cart is saved: urbanthreads.com/cart' },
            { label: '3 days', message: 'Hi Nabila, here’s free delivery inside Dhaka on your saved cart, valid until tonight 🎁' },
          ],
        },
      },
      {
        id: 'order-updates',
        label: 'Order confirmation and updates',
        title: 'Keep every order in view',
        body: 'Automatic WhatsApp messages follow each order from confirmation to delivery, so customers always know where it is.',
        points: [
          'Real-time updates on order status',
          'Fewer “where is my order” questions for your team',
          'Cash-on-delivery orders confirmed before they ship',
        ],
        mockup: {
          kind: 'stepper',
          label: 'Order updates',
          steps: [
            { icon: 'package', title: 'Order confirmed', detail: 'The customer confirms the cash-on-delivery order with one tap.' },
            { icon: 'clipboard', title: 'Packed', detail: 'A message says the order is packed and ready for the courier.' },
            { icon: 'truck', title: 'Shipped', detail: 'The courier name and tracking link are shared in the chat.' },
            { icon: 'star', title: 'Delivered', detail: 'A thank-you message with a request for a quick review.' },
          ],
        },
      },
    ],
  },

  bandTitle: 'Ready to sell more on WhatsApp?',
  whyTitle: 'A local team behind your store’s WhatsApp',
  more: {
    title: 'More you can do with DataNest BD for e-commerce',
    items: [
      { icon: 'package', title: 'WhatsApp catalog', description: 'Your products inside the conversation.' },
      { icon: 'wallet', title: 'Payment links', description: 'Send a payment link where the order is placed.' },
      { icon: 'megaphone', title: 'Click-to-WhatsApp ads', description: 'Ads that open a chat with your store.' },
      { icon: 'brain', title: 'AI agent', description: 'An AI that knows your products and policies.' },
      { icon: 'send', title: 'Bulk broadcasting', description: 'Launches and offers to your whole list.' },
      { icon: 'link', title: 'Shopify and WooCommerce', description: 'Orders and carts synced with your store.' },
    ],
  },

  faqTitle: 'Questions online stores ask us',
  faqs: [
    {
      q: 'Does it work with Shopify and WooCommerce?',
      a: 'Yes. Orders, carts and customers sync from Shopify or WooCommerce, so confirmations, delivery updates and cart reminders go out automatically.',
    },
    {
      q: 'Can we confirm cash-on-delivery orders on WhatsApp?',
      a: 'Yes. A message with “Confirm” and “Cancel” buttons goes out after each COD order, so you only ship orders the customer has confirmed.',
    },
    {
      q: 'Can customers order from inside WhatsApp?',
      a: 'Yes. Your WhatsApp catalog lets customers browse products, add them to a cart and send the order in the chat.',
    },
    {
      q: 'Can we send offers to all our customers?',
      a: 'Yes, to customers who opted in. Bulk broadcasts go out as Meta-approved templates, and you can target segments such as repeat buyers or one city.',
    },
    costFaq,
  ],
  closing: 'Tell us about your store, and we’ll show you how WhatsApp would fit, in a free online consultation.',
};
