import { formatTk, pricingTiers } from '@/content/pricing';

/** Lowest monthly plan price, e.g. "৳4,500", read from the pricing data so it never goes stale. */
export const startingPrice = formatTk(Math.min(...pricingTiers.map((t) => t.monthlyPriceTk)));

/** The cost question every solution page answers the same way. */
export const costFaq = {
  q: 'How much does it cost?',
  a: `Plans start at ${startingPrice} a month plus a one-time setup fee, with discounts when you pay for 3, 6 or 12 months upfront. Meta’s per-message fees are paid directly to Meta, and we add 0% markup on them.`,
};

/** Consultation wording shared by every pre-filled WhatsApp message. */
export const consultation = 'Please schedule an online consultation via Google Meet/Zoom.';
