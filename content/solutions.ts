/** "Solutions" on the pricing page: who the WhatsApp API is for, by team and by industry. */

export interface Solution {
  id: string;
  title: string;
  description: string;
  /** Internal page with the full solution. Without one, the item opens WhatsApp instead. */
  href?: string;
}

export const solutionTeams: Solution[] = [
  { id: 'marketing', title: 'For Marketing', description: 'Launch campaigns and reach your audience.', href: '/solutions/marketing' },
  { id: 'sales', title: 'For Sales', description: 'Track and close more WhatsApp leads.', href: '/solutions/sales' },
  { id: 'support', title: 'For Support', description: 'Answer customers and solve questions quickly.', href: '/solutions/support' },
];

export const solutionIndustries: Solution[] = [
  { id: 'agencies', title: 'Marketing agencies', description: 'Run WhatsApp for every client.', href: '/solutions/agencies' },
  { id: 'education', title: 'Education', description: 'Admissions, reminders and updates.', href: '/solutions/education' },
  { id: 'healthcare', title: 'Healthcare', description: 'Bookings and patient follow-ups.', href: '/solutions/healthcare' },
  { id: 'ecommerce', title: 'E-commerce', description: 'Recover carts and confirm orders.', href: '/solutions/ecommerce' },
  { id: 'overseas', title: 'Overseas & manpower', description: 'Job circulars, documents and visa updates.', href: '/solutions/overseas' },
];
