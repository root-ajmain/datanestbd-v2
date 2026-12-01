'use client';

import React, { useEffect, useState } from 'react';
import { Gift, MessageSquare, X } from 'lucide-react';
import { Modal } from '@/components/ui/Modal';
import { Badge } from './Badge';
import { WhatsAppLink } from '@/components/analytics/WhatsAppLink';
import { discountOffer, discountOfferTitle, discountOfferWhatsAppHref } from '@/content/discount-offer';
import { formatTk } from '@/content/pricing';

/** Reads/writes "already seen" without crashing when storage is blocked (private mode, strict settings). */
function hasSeenOffer(): boolean {
  try {
    return window.localStorage.getItem(discountOffer.storageKey) !== null;
  } catch {
    return false;
  }
}
function markOfferSeen() {
  try {
    window.localStorage.setItem(discountOffer.storageKey, new Date().toISOString());
  } catch {
    // Storage unavailable: the popup may show again on the next visit, which is acceptable.
  }
}

/**
 * Welcome-discount popup for the pricing page. Appears once per visitor,
 * a few seconds after landing, and routes the claim through WhatsApp.
 */
export function DiscountPopup() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (hasSeenOffer()) return;
    const timer = window.setTimeout(() => {
      setOpen(true);
      markOfferSeen();
    }, discountOffer.delaySeconds * 1000);
    return () => window.clearTimeout(timer);
  }, []);

  const close = () => setOpen(false);
  const amount = formatTk(discountOffer.amountTk);

  return (
    <Modal open={open} onClose={close} labelledBy="discount-popup-title">
      <div className="flex min-h-full items-center justify-center p-4">
        <div className="ds-root ds-card relative w-full max-w-md overflow-hidden rounded-3xl p-7 text-center sm:p-9">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 left-1/2 h-56 w-56 -translate-x-1/2 rounded-full blur-3xl"
            style={{ background: 'radial-gradient(circle, var(--brand-45), transparent 70%)' }}
          />
          <button
            type="button"
            onClick={close}
            aria-label="Close offer"
            className="ds-focus-ring absolute right-3 top-3 z-10 flex h-10 w-10 items-center justify-center rounded-full text-[var(--ds-text-muted)] transition-colors hover:text-[var(--ds-text-primary)]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>

          <div className="relative">
            <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--brand-12)] text-[var(--brand)]">
              <Gift className="h-7 w-7" aria-hidden="true" />
            </span>
            <div className="mt-4 flex justify-center">
              <Badge>Special offer</Badge>
            </div>
            <h2
              id="discount-popup-title"
              className="mt-4 text-2xl font-extrabold leading-tight text-[var(--ds-text-primary)] font-[family-name:var(--font-body)]"
            >
              {discountOfferTitle}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--ds-text-secondary)] font-[family-name:var(--font-body)]">
              Starter, Growth, Elite or Scale: pick any plan and get{' '}
              <span className="font-bold text-[var(--ds-text-primary)]">{amount} off</span>. Message us on WhatsApp to
              claim it, and we&apos;ll apply it when you sign up.
            </p>

            <WhatsAppLink
              location="pricing-discount-popup"
              href={discountOfferWhatsAppHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={close}
              className="ds-focus-ring ds-gradient-brand mt-7 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-transparent px-6 py-3 text-sm font-bold text-[var(--ds-text-on-brand)] shadow-[0_4px_20px_-6px_var(--brand-45)] font-[family-name:var(--font-body)]"
            >
              <MessageSquare className="h-4 w-4" aria-hidden="true" />
              Claim {amount} off on WhatsApp
            </WhatsAppLink>
            <button
              type="button"
              onClick={close}
              className="ds-focus-ring mt-3 min-h-11 w-full rounded-full text-sm font-semibold text-[var(--ds-text-muted)] transition-colors hover:text-[var(--ds-text-primary)] font-[family-name:var(--font-body)]"
            >
              Maybe later
            </button>
          </div>
        </div>
      </div>
    </Modal>
  );
}
