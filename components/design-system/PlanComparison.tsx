import React from 'react';
import { Check, Minus } from 'lucide-react';
import { Display } from './Heading';
import { Badge } from './Badge';
import { WhatsAppLink } from '@/components/analytics/WhatsAppLink';
import { formatTk, planWhatsAppHref, pricingTiers, billingCycles } from '@/content/pricing';
import { comparisonGroups, type ComparisonCell, type PlanId } from '@/content/plan-comparison';

const monthly = billingCycles[0];
const plans = pricingTiers.filter((t): t is (typeof pricingTiers)[number] & { id: PlanId } =>
  ['starter', 'growth', 'elite', 'scale'].includes(t.id)
);

function Cell({ value }: { value: ComparisonCell }) {
  if (value === true) {
    return (
      <>
        <Check className="mx-auto h-4 w-4 text-[var(--brand)]" aria-hidden="true" />
        <span className="sr-only">Included</span>
      </>
    );
  }
  if (value === false) {
    return (
      <>
        <Minus className="mx-auto h-4 w-4 text-[var(--ds-text-muted)] opacity-60" aria-hidden="true" />
        <span className="sr-only">Not included</span>
      </>
    );
  }
  return <span className="font-semibold text-[var(--ds-text-primary)]">{value}</span>;
}

/** Highlighted plan's column gets a faint brand tint all the way down. */
const colTint = (highlighted?: boolean) => (highlighted ? 'bg-[var(--brand-12)]' : '');

export function PlanComparison() {
  return (
    <section aria-label="Compare plans: every feature, plan by plan" className="space-y-6">
      <div className="text-center">
        <Display variant="eyebrow" className="text-[var(--brand-hover)]">
          Compare plans
        </Display>
        <Display variant="h2" className="mx-auto mt-3 max-w-2xl text-[var(--ds-text-primary)]">
          Every feature, plan by plan
        </Display>
        <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[var(--ds-text-secondary)] font-[family-name:var(--font-body)]">
          Monthly prices shown. Save up to 15% with 3, 6 or 12 month billing.
        </p>
      </div>

      <div className="ds-card overflow-x-auto rounded-2xl">
        <table className="w-full min-w-[720px] border-collapse text-sm font-[family-name:var(--font-body)]">
          <caption className="sr-only">Plan comparison</caption>
          <colgroup>
            <col className="w-[34%]" />
            {plans.map((p) => (
              <col key={p.id} className="w-[16.5%]" />
            ))}
          </colgroup>

          <thead>
            <tr className="border-b border-[var(--ds-border-strong)]">
              <th scope="col" className="sticky left-0 z-10 bg-[var(--surface-1)] p-4 text-left align-bottom">
                <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--ds-text-muted)]">Feature</span>
              </th>
              {plans.map((plan) => (
                <th key={plan.id} scope="col" className={`p-4 text-center align-bottom ${colTint(plan.highlighted)}`}>
                  {plan.badge && (
                    <div className="mb-2 flex justify-center">
                      <Badge>{plan.badge}</Badge>
                    </div>
                  )}
                  <span className="block text-base font-bold text-[var(--ds-text-primary)]">{plan.name}</span>
                  <span className="mt-1 block text-lg font-extrabold text-[var(--ds-text-primary)]">
                    {formatTk(plan.monthlyPriceTk)}
                    <span className="text-xs font-semibold text-[var(--ds-text-muted)]"> / mo</span>
                  </span>
                  <span className="mt-0.5 block text-[11px] font-semibold text-[var(--brand-hover)]">
                    + {formatTk(plan.setupFeeTk)} setup
                  </span>
                </th>
              ))}
            </tr>
          </thead>

          {comparisonGroups.map((group) => (
            <tbody key={group.title}>
              <tr>
                <th
                  scope="colgroup"
                  colSpan={plans.length + 1}
                  className="border-b border-[var(--ds-border)] bg-white/[0.03] px-4 pb-2.5 pt-6 text-left text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--brand-hover)]"
                >
                  {group.title}
                </th>
              </tr>
              {group.rows.map((row) => (
                <tr key={row.feature} className="border-b border-[var(--ds-border)] last:border-0">
                  <th
                    scope="row"
                    className="sticky left-0 z-10 bg-[var(--surface-1)] px-4 py-3 text-left font-medium text-[var(--ds-text-secondary)]"
                  >
                    {row.feature}
                  </th>
                  {plans.map((plan) => (
                    <td key={plan.id} className={`px-4 py-3 text-center ${colTint(plan.highlighted)}`}>
                      <Cell value={row.values[plan.id]} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          ))}

          <tfoot>
            <tr className="border-t border-[var(--ds-border-strong)]">
              <td className="sticky left-0 z-10 bg-[var(--surface-1)] p-4" />
              {plans.map((plan) => (
                <td key={plan.id} className={`p-4 text-center ${colTint(plan.highlighted)}`}>
                  <WhatsAppLink
                    location={`pricing-compare-${plan.id}`}
                    href={planWhatsAppHref(plan, monthly.label, plan.monthlyPriceTk)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`ds-focus-ring inline-flex min-h-11 w-full items-center justify-center rounded-full px-4 py-2.5 text-sm font-semibold whitespace-nowrap transition-colors ${
                      plan.highlighted
                        ? 'ds-gradient-brand border border-transparent text-[var(--ds-text-on-brand)]'
                        : 'border border-[var(--ds-border-strong)] text-[var(--ds-text-primary)] hover:border-[var(--brand-65)] hover:bg-[var(--brand-12)]'
                    }`}
                  >
                    Get {plan.name}
                  </WhatsAppLink>
                </td>
              ))}
            </tr>
          </tfoot>
        </table>
      </div>
    </section>
  );
}
