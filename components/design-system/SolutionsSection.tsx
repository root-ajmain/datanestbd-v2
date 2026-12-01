import React from 'react';
import Link from 'next/link';
import {
  ArrowUpRight,
  Briefcase,
  GraduationCap,
  Headphones,
  HeartPulse,
  Megaphone,
  Plane,
  ShoppingCart,
  Target,
  Building2,
  Users,
  type LucideIcon,
} from 'lucide-react';
import { Display } from './Heading';
import { Reveal } from './Reveal';
import { WhatsAppLink } from '@/components/analytics/WhatsAppLink';
import { siteConfig } from '@/content/site';
import { solutionIndustries, solutionTeams, type Solution } from '@/content/solutions';

const icons: Record<string, LucideIcon> = {
  marketing: Megaphone,
  sales: Target,
  support: Headphones,
  agencies: Briefcase,
  education: GraduationCap,
  healthcare: HeartPulse,
  ecommerce: ShoppingCart,
  overseas: Plane,
};

function whatsappHref(topic: string) {
  return `${siteConfig.contact.whatsappUrl}?text=${encodeURIComponent(
    `Hello DataNest BD, I'd like to know how the WhatsApp Business API works ${topic}.`
  )}`;
}

function GroupHeader({ icon: Icon, title, count }: { icon: LucideIcon; title: string; count: string }) {
  return (
    <div className="flex items-center gap-3 border-b border-[var(--ds-border)] px-5 py-4">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-12)] text-[var(--accent-hover)]">
        <Icon className="h-5 w-5" aria-hidden="true" />
      </span>
      <h3 className="flex-1 text-base font-bold text-[var(--ds-text-primary)] font-[family-name:var(--font-body)]">{title}</h3>
      <span className="shrink-0 rounded-full border border-[var(--ds-border)] px-2.5 py-1 text-[11px] font-semibold text-[var(--ds-text-muted)] font-[family-name:var(--font-body)]">
        {count}
      </span>
    </div>
  );
}

/** One solution as a WhatsApp link: icon, title, description, and an arrow that moves on hover. */
function SolutionLink({ item, topic, location }: { item: Solution; topic: string; location: string }) {
  const Icon = icons[item.id] ?? Users;
  const className =
    'ds-focus-ring group flex h-full items-start gap-3.5 rounded-xl p-3 transition-colors duration-200 hover:bg-[var(--brand-12)]';
  const content = (
    <>
      <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[var(--brand-12)] text-[var(--brand-hover)]">
        <Icon className="h-4 w-4" aria-hidden="true" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-sm font-bold text-[var(--ds-text-primary)] font-[family-name:var(--font-body)]">{item.title}</span>
        <span className="mt-1 block text-[13px] leading-relaxed text-[var(--ds-text-secondary)] font-[family-name:var(--font-body)]">
          {item.description}
        </span>
      </span>
      <ArrowUpRight
        className="mt-1 h-4 w-4 shrink-0 text-[var(--ds-text-muted)] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--brand-hover)]"
        aria-hidden="true"
      />
    </>
  );

  if (item.href) {
    return (
      <Link href={item.href} className={className}>
        {content}
      </Link>
    );
  }

  return (
    <WhatsAppLink
      location={location}
      href={whatsappHref(topic)}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
    >
      {content}
    </WhatsAppLink>
  );
}

/**
 * Who the WhatsApp API is for: teams on the left, industries on the right in
 * two columns (an odd last item spans both). Items with their own page link there; the rest open WhatsApp
 * with a message about that use case.
 */
export function SolutionsSection() {
  return (
    <section aria-label="Solutions" className="solutions-section">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <Display variant="eyebrow" className="text-[var(--brand-hover)]">
            Solutions
          </Display>
          <Display variant="h2" className="mt-3 max-w-2xl text-[var(--ds-text-primary)]">
            Built for your team and your industry.
          </Display>
        </div>
        <p className="max-w-xs text-sm leading-relaxed text-[var(--ds-text-secondary)] font-[family-name:var(--font-body)] lg:text-right">
          Pick what fits you and ask us on WhatsApp how it would work for your business.
        </p>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-12">
        <Reveal variant="scale" className="h-full lg:col-span-5">
          <div className="ds-card flex h-full flex-col rounded-2xl">
            <GroupHeader icon={Users} title="Teams" count={`${solutionTeams.length} teams`} />
            <ul className="flex-1 divide-y divide-[var(--ds-border)] px-2 py-2">
              {solutionTeams.map((item) => (
                <li key={item.id} className="py-1">
                  <SolutionLink
                    item={item}
                    topic={`for a ${item.id} team`}
                    location={`pricing-solutions-team-${item.id}`}
                  />
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <Reveal variant="scale" delay={0.08} className="h-full lg:col-span-7">
          <div className="ds-card flex h-full flex-col rounded-2xl">
            <GroupHeader icon={Building2} title="Industries" count={`${solutionIndustries.length} industries`} />
            <ul className="grid flex-1 grid-cols-1 gap-2 p-2 sm:grid-cols-2">
              {solutionIndustries.map((item, i) => (
                <li
                  key={item.id}
                  className={`rounded-xl border border-[var(--ds-border)] ${
                    solutionIndustries.length % 2 === 1 && i === solutionIndustries.length - 1 ? 'sm:col-span-2' : ''
                  }`}
                >
                  <SolutionLink
                    item={item}
                    topic={`for ${item.title.toLowerCase()}`}
                    location={`pricing-solutions-industry-${item.id}`}
                  />
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
