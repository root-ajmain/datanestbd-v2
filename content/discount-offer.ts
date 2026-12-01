import { formatTk } from './pricing';
import { siteConfig } from './site';

/** The welcome discount offered in the pricing-page popup. */
export const discountOffer = {
  amountTk: 500,
  /** Seconds after landing on the pricing page before the popup appears. */
  delaySeconds: 6,
  /** Bump this when the offer changes, so visitors who dismissed the old one see the new one. */
  storageKey: 'dnbd-discount-offer-500-v1',
};

export const discountOfferTitle = `${formatTk(discountOffer.amountTk)} off any WhatsApp API plan`;

export const discountOfferWhatsAppHref = `${siteConfig.contact.whatsappUrl}?text=${encodeURIComponent(
  `Hello DataNest BD, I'd like to claim the ${formatTk(discountOffer.amountTk)} discount on a WhatsApp API plan. Please help me choose the right package.`
)}`;
