'use client';

import React, { useState } from 'react';
import { Check, X } from 'lucide-react';
import { Button } from './Button';
import { Modal } from '@/components/ui/Modal';
import { Badge } from './Badge';
import {
  billingCycles,
  pricingTiers,
  getDiscountedMonthlyTk,
  formatTk,
  planWhatsAppHref,
  type PricingTier,
  type PackageDetails as PackageDetailsData,
} from '@/content/pricing';

type PackageFeatureGroup = PackageDetailsData['featureGroups'][number];
import { trackWhatsAppClick } from '@/lib/analytics';

const waHref = planWhatsAppHref;

export function PricingGrid() {
  const [cycleId, setCycleId] = useState(billingCycles[0].id);
  const cycle = billingCycles.find((c) => c.id === cycleId) ?? billingCycles[0];
  const [detailsTierId, setDetailsTierId] = useState<string | null>(null);
  const detailsTier = pricingTiers.find((t) => t.id === detailsTierId) ?? null;

  return (
    <div>
      {/* Billing cycle toggle — a fixed set of precomputed prices, not a configurator. */}
      <div
        role="tablist"
        aria-label="Billing cycle"
        className="ds-glass mx-auto mb-10 flex w-full max-w-md items-center gap-1 rounded-full p-1"
      >
        {billingCycles.map((c) => (
          <button
            key={c.id}
            role="tab"
            type="button"
            aria-selected={c.id === cycleId}
            onClick={() => setCycleId(c.id)}
            className={`ds-focus-ring relative flex-1 rounded-full px-2 py-2.5 text-xs font-semibold transition-colors duration-200 font-[family-name:var(--font-body)] sm:text-sm ${
              c.id === cycleId
                ? 'bg-[var(--brand)] text-[var(--ds-text-on-brand)]'
                : 'text-[var(--ds-text-secondary)] hover:text-[var(--ds-text-primary)]'
            }`}
          >
            {c.label}
            {c.discountPct > 0 && (
              <span
                className={`ml-1.5 rounded-full px-1.5 py-0.5 text-[10px] font-bold ${
                  c.id === cycleId ? 'bg-white/20' : 'bg-[var(--brand-12)] text-[var(--brand-hover)]'
                }`}
              >
                -{c.discountPct}%
              </span>
            )}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {pricingTiers.map((tier) => {
          const discountedMonthly = getDiscountedMonthlyTk(tier.monthlyPriceTk, cycle.discountPct);
          const totalForCycle = discountedMonthly * cycle.months;
          const href = waHref(tier, cycle.label, discountedMonthly);

          return (
            <div
              key={tier.id}
              className={`ds-card relative flex flex-col rounded-2xl p-6 transition-transform duration-300 ${
                tier.highlighted
                  ? 'border-[var(--brand-65)] shadow-[0_0_0_1px_var(--brand-12),0_24px_48px_-20px_var(--brand-45)] lg:-translate-y-2'
                  : ''
              }`}
            >
              {tier.highlighted && (
                // Decorative only — no text sits on this strip, so the full
                // neon sweep (including the light aqua) is safe to use here.
                <div
                  aria-hidden="true"
                  className="absolute inset-x-6 top-0 h-[3px] -translate-y-px animate-[ds-gradient-flow-x_4s_ease-in-out_infinite] rounded-full bg-[length:200%_auto]"
                  style={{ backgroundImage: 'linear-gradient(90deg, var(--brand-hover), var(--accent), var(--brand-hover))' }}
                />
              )}

              <div className="flex items-center justify-between gap-2">
                <h3 className="text-lg font-bold text-[var(--ds-text-primary)] font-[family-name:var(--font-body)]">
                  {tier.name}
                </h3>
                {tier.badge && <Badge>{tier.badge}</Badge>}
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-[var(--ds-text-secondary)] font-[family-name:var(--font-body)]">
                {tier.tagline}
              </p>

              <div className="mt-5 flex items-baseline gap-1.5">
                <span className="text-3xl font-extrabold text-[var(--ds-text-primary)] font-[family-name:var(--font-body)]">
                  {formatTk(discountedMonthly)}
                </span>
                <span className="text-xs font-semibold text-[var(--ds-text-muted)] font-[family-name:var(--font-body)]">
                  / month
                </span>
              </div>
              {cycle.discountPct > 0 ? (
                <p className="mt-1 text-xs text-[var(--ds-text-muted)] font-[family-name:var(--font-body)]">
                  <span className="line-through">{formatTk(tier.monthlyPriceTk)}</span>
                  {' · '}
                  {formatTk(totalForCycle)} billed every {cycle.months} months
                </p>
              ) : (
                <p className="mt-1 text-xs text-[var(--ds-text-muted)] font-[family-name:var(--font-body)]">
                  Billed monthly
                </p>
              )}
              <p className="mt-1 text-[11px] font-semibold text-[var(--brand-hover)] font-[family-name:var(--font-body)]">
                {formatTk(tier.setupFeeTk)} one-time setup
              </p>

              <p className="mt-4 flex-1 text-xs leading-relaxed text-[var(--ds-text-secondary)] font-[family-name:var(--font-body)]">
                {tier.idealFor}
              </p>

              <div className="mt-6 flex flex-col gap-2.5">
                <Button
                  variant="secondary"
                  className="w-full"
                  aria-haspopup="dialog"
                  onClick={() => setDetailsTierId(tier.id)}
                >
                  View Details
                </Button>
                <Button
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackWhatsAppClick(`pricing-${tier.id}`)}
                  variant={tier.highlighted ? 'primary' : 'secondary'}
                  className="w-full"
                >
                  {tier.ctaText}
                </Button>
              </div>
            </div>
          );
        })}
      </div>

      <Modal open={detailsTier !== null} onClose={() => setDetailsTierId(null)} labelledBy="pricing-details-title">
        {detailsTier && (
          <PackageDetails
            tier={detailsTier}
            cycleLabel={cycle.label}
            discountedMonthly={getDiscountedMonthlyTk(detailsTier.monthlyPriceTk, cycle.discountPct)}
            onClose={() => setDetailsTierId(null)}
          />
        )}
      </Modal>
    </div>
  );
}


function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--ds-text-muted)] font-[family-name:var(--font-body)]">
      {children}
    </h3>
  );
}

function FeatureGroups({ groups, compact = false }: { groups: PackageFeatureGroup[]; compact?: boolean }) {
  return (
    <div className={`mt-3 grid sm:grid-cols-2 ${compact ? 'gap-x-8 gap-y-4' : 'gap-x-8 gap-y-6'}`}>
      {groups.map((group) => (
        <div key={group.title}>
          <h4
            className={`border-b border-[var(--ds-border)] font-bold font-[family-name:var(--font-body)] ${
              compact ? 'pb-1.5 text-xs text-[var(--ds-text-secondary)]' : 'pb-2 text-sm text-[var(--ds-text-primary)]'
            }`}
          >
            {group.title}
          </h4>
          <ul className={compact ? 'mt-2 space-y-1.5' : 'mt-3 space-y-2'}>
            {group.items.map((item) => (
              <li
                key={item}
                className={`flex items-start gap-2.5 leading-snug font-[family-name:var(--font-body)] ${
                  compact ? 'text-xs text-[var(--ds-text-muted)]' : 'text-sm text-[var(--ds-text-secondary)]'
                }`}
              >
                <Check
                  className={`mt-0.5 shrink-0 text-[var(--brand)] ${compact ? 'h-3.5 w-3.5' : 'h-4 w-4'}`}
                  aria-hidden="true"
                />
                {item}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

function PackageDetails({
  tier,
  cycleLabel,
  discountedMonthly,
  onClose,
}: {
  tier: PricingTier;
  cycleLabel: string;
  discountedMonthly: number;
  onClose: () => void;
}) {
  const details = tier.details;
  // Every lower plan this one builds on, nearest first (Elite → Growth → Starter).
  const inheritedPlans: PricingTier[] = [];
  for (
    let id = details?.buildsOnPlanId;
    id && !inheritedPlans.some((p) => p.id === id);
    id = inheritedPlans[inheritedPlans.length - 1].details?.buildsOnPlanId
  ) {
    const plan = pricingTiers.find((t) => t.id === id);
    if (!plan) break;
    inheritedPlans.push(plan);
  }
  const basePlan = inheritedPlans[0] ?? null;

  return (
    <div className="flex min-h-full items-center justify-center p-3 sm:p-6">
      <div className="ds-root ds-card relative w-full max-w-3xl rounded-2xl">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close package details"
          className="ds-focus-ring absolute right-3 top-3 z-10 flex h-10 w-10 items-center justify-center rounded-full text-[var(--ds-text-muted)] transition-colors hover:text-[var(--ds-text-primary)]"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>

        {/* Header: plan identity on the left, price on the right. */}
        <header className="flex flex-col gap-5 border-b border-[var(--ds-border)] p-6 pr-14 sm:flex-row sm:items-end sm:justify-between sm:p-8 sm:pr-16">
          <div>
            <div className="flex items-center gap-2">
              <h2
                id="pricing-details-title"
                className="text-2xl font-bold text-[var(--ds-text-primary)] font-[family-name:var(--font-body)]"
              >
                {tier.name}
              </h2>
              {tier.badge && <Badge>{tier.badge}</Badge>}
            </div>
            <p className="mt-1.5 max-w-sm text-sm leading-relaxed text-[var(--ds-text-secondary)] font-[family-name:var(--font-body)]">
              {tier.idealFor}
            </p>
          </div>
          <div className="shrink-0 sm:text-right">
            <div className="flex items-baseline gap-1.5 sm:justify-end">
              <span className="text-3xl font-extrabold text-[var(--ds-text-primary)] font-[family-name:var(--font-body)]">
                {formatTk(discountedMonthly)}
              </span>
              <span className="text-xs font-semibold text-[var(--ds-text-muted)] font-[family-name:var(--font-body)]">
                / month
              </span>
            </div>
            <p className="mt-1 text-xs text-[var(--ds-text-muted)] font-[family-name:var(--font-body)]">
              {cycleLabel} billing ·{' '}
              <span className="font-semibold text-[var(--brand-hover)]">{formatTk(tier.setupFeeTk)} one-time setup</span>
            </p>
          </div>
        </header>

        {details ? (
          <div className="space-y-7 p-6 sm:p-8">
            {details.highlight && (
              <p className="flex items-center gap-2.5 rounded-xl border border-[var(--brand-65)] bg-[var(--brand-12)] px-4 py-3 text-sm font-semibold text-[var(--ds-text-primary)] font-[family-name:var(--font-body)]">
                <Check className="h-4 w-4 shrink-0 text-[var(--brand)]" aria-hidden="true" />
                {details.highlight}
              </p>
            )}

            <section aria-labelledby="pricing-details-limits">
              <SectionHeading>
                <span id="pricing-details-limits">Plan limits</span>
              </SectionHeading>
              <dl className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {details.limits.map((limit) => (
                  <div key={limit.label} className="ds-glass flex flex-col-reverse rounded-xl px-4 py-3">
                    <dt className="text-xs leading-snug text-[var(--ds-text-secondary)] font-[family-name:var(--font-body)]">
                      {limit.label}
                    </dt>
                    <dd className="text-xl font-extrabold text-[var(--ds-text-primary)] font-[family-name:var(--font-body)]">
                      {limit.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </section>

            <section aria-labelledby="pricing-details-channels">
              <SectionHeading>
                <span id="pricing-details-channels">Channels</span>
              </SectionHeading>
              <ul className="mt-3 flex flex-wrap gap-2">
                {details.channels.map((channel) => (
                  <li
                    key={channel.name}
                    className={`flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold font-[family-name:var(--font-body)] ${
                      channel.included
                        ? 'border-[var(--brand-65)] text-[var(--ds-text-primary)]'
                        : 'border-[var(--ds-border)] text-[var(--ds-text-muted)]'
                    }`}
                  >
                    {channel.included ? (
                      <Check className="h-3.5 w-3.5 shrink-0 text-[var(--brand)]" aria-hidden="true" />
                    ) : (
                      <X className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    )}
                    {channel.name}
                    {!channel.included && <span className="sr-only">, not in this plan</span>}
                  </li>
                ))}
              </ul>
              {details.channelsNote && (
                <p className="mt-2.5 text-xs text-[var(--ds-text-muted)] font-[family-name:var(--font-body)]">
                  {details.channelsNote}
                </p>
              )}
            </section>

            <section aria-labelledby="pricing-details-features">
              <SectionHeading>
                <span id="pricing-details-features">
                  {basePlan ? `Everything in ${basePlan.name}, plus` : 'What’s included'}
                </span>
              </SectionHeading>
              <FeatureGroups groups={details.featureGroups} />
            </section>

            {inheritedPlans.length > 0 && (
              <div className="space-y-6 rounded-xl border border-[var(--ds-border)] p-5">
                {inheritedPlans.map(
                  (plan) =>
                    plan.details && (
                      <section key={plan.id} aria-labelledby={`pricing-details-from-${plan.id}`}>
                        <SectionHeading>
                          <span id={`pricing-details-from-${plan.id}`}>Also included from {plan.name}</span>
                        </SectionHeading>
                        <FeatureGroups groups={plan.details.featureGroups} compact />
                      </section>
                    )
                )}
              </div>
            )}
          </div>
        ) : (
          <p className="p-6 text-sm leading-relaxed text-[var(--ds-text-secondary)] sm:p-8 font-[family-name:var(--font-body)]">
            {tier.tagline}
          </p>
        )}

        <footer className="flex flex-col-reverse gap-3 border-t border-[var(--ds-border)] p-6 sm:flex-row sm:items-center sm:justify-end sm:p-8">
          <Button variant="ghost" onClick={onClose} className="w-full sm:w-auto">
            Close
          </Button>
          <Button
            href={waHref(tier, cycleLabel, discountedMonthly)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackWhatsAppClick(`pricing-details-${tier.id}`)}
            className="w-full sm:w-auto"
          >
            {tier.ctaText}
          </Button>
        </footer>
      </div>
    </div>
  );
}
