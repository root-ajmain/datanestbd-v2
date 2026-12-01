/**
 * Meta's per-message WhatsApp rates and the competitor markups we compare against.
 * Rates are Meta's list rates, stored in US dollars per delivered message.
 */

export const metaRatesEffectiveDate = '1 October 2026';

export type MessageType = 'marketing' | 'utility' | 'service' | 'authentication';

export const messageTypes: { id: MessageType; label: string }[] = [
  { id: 'marketing', label: 'Marketing' },
  { id: 'utility', label: 'Utility' },
  { id: 'service', label: 'Service' },
  { id: 'authentication', label: 'Authentication' },
];

export interface CountryRates {
  id: string;
  name: string;
  currency: 'USD';
  ratePerMessageUsd: Record<MessageType, number>;
}

export const countryRates: CountryRates[] = [
  {
    id: 'bd',
    name: 'Bangladesh',
    currency: 'USD',
    ratePerMessageUsd: {
      marketing: 0.0732,
      utility: 0.0037,
      service: 0.0037,
      authentication: 0.0037,
    },
  },
];

export interface Competitor {
  id: string;
  name: string;
  markupPct: number;
}

export const competitors: Competitor[] = [{ id: 'wati', name: 'Wati', markupPct: 20 }];

export const messageVolume = { min: 1000, max: 100000, step: 1000, default: 10000 };

export const metaFeePromises: { title: string; description: string }[] = [
  {
    title: '0% markup',
    description: 'You pay Meta’s official rate and not a cent more.',
  },
  {
    title: 'Paid directly to Meta',
    description: 'Message charges are billed by Meta, not through us.',
  },
  {
    title: 'No sending limits from us',
    description: 'Every plan includes unlimited message credits.',
  },
];

/** Cost in US dollars, rounded to the cent. */
export function messageCostUsd(ratePerMessageUsd: number, messages: number, markupPct: number): number {
  return Math.round(ratePerMessageUsd * messages * (1 + markupPct / 100) * 100) / 100;
}

export function formatUsd(amount: number): string {
  return amount.toLocaleString('en-US', { style: 'currency', currency: 'USD' });
}
