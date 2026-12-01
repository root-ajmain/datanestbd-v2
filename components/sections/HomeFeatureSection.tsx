import React from 'react';
import {
  BadgeCheck,
  BarChart3,
  Bot,
  CalendarCheck,
  Code2,
  Droplets,
  EyeOff,
  FileText,
  Inbox,
  ListChecks,
  Megaphone,
  MessageSquare,
  Plug,
  Route,
  ShoppingBag,
  Smartphone,
  SlidersHorizontal,
  Store,
  Users,
  Webhook,
  Zap,
  type LucideIcon,
} from 'lucide-react';
import { WhatsAppLink } from '@/components/analytics/WhatsAppLink';
import { Reveal } from '@/components/design-system/Reveal';
import { siteConfig } from '@/content/site';
import { homeFeatureCount, homeFeatures, type HomeFeatureGroup, type HomeFeatureIcon } from '@/content/home-features';

const groupIcons: Record<HomeFeatureGroup['icon'], LucideIcon> = {
  megaphone: Megaphone,
  bot: Bot,
  inbox: Inbox,
  plug: Plug,
};

const featureIcons: Record<HomeFeatureIcon, LucideIcon> = {
  zap: Zap,
  drip: Droplets,
  segment: Users,
  chart: BarChart3,
  bot: Bot,
  input: ListChecks,
  form: FileText,
  calendar: CalendarCheck,
  phones: Smartphone,
  route: Route,
  mask: EyeOff,
  fields: SlidersHorizontal,
  shopify: ShoppingBag,
  woo: Store,
  api: Code2,
  webhook: Webhook,
};

const body = 'font-[family-name:var(--font-body)]';

/** Homepage: the WhatsApp platform's features in four groups, with a Contact sales CTA. */
export function HomeFeatureSection() {
  const { eyebrow, title, intro, groups, cta } = homeFeatures;
  const href = `${siteConfig.contact.whatsappUrl}?text=${encodeURIComponent(cta.whatsappMessage)}`;
  const [line1, line2] = title.split('\n');

  return (
    <section className="home-features-section" id="features" aria-labelledby="home-features-title">
      <div className="section-intro">
        <div>
          <span className="eyebrow">
            {eyebrow} · {homeFeatureCount} features
          </span>
          <h2 id="home-features-title">
            {line1}
            <br />
            {line2}
          </h2>
        </div>
        <p>{intro}</p>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {groups.map((group, gi) => {
          const GroupIcon = groupIcons[group.icon];
          return (
            <Reveal key={group.id} variant="scale" delay={Math.min(gi, 3) * 0.06} className="h-full">
              <article className="ds-card flex h-full flex-col rounded-3xl">
                <div className="flex items-center gap-3 border-b border-[var(--ds-border)] px-6 py-5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-12)] text-[var(--accent-hover)]">
                    <GroupIcon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className={`flex-1 text-lg font-bold text-[var(--ds-text-primary)] ${body}`}>{group.title}</h3>
                  <span
                    className={`shrink-0 rounded-full border border-[var(--ds-border)] px-2.5 py-1 text-[11px] font-semibold text-[var(--ds-text-muted)] ${body}`}
                  >
                    {group.features.length} features
                  </span>
                </div>
                <ul className="grid flex-1 gap-1 p-3 sm:grid-cols-2">
                  {group.features.map((f) => {
                    const Icon = featureIcons[f.icon];
                    return (
                      <li key={f.title} className="flex items-start gap-3 rounded-2xl p-3 transition-colors hover:bg-[var(--brand-12)]">
                        <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[var(--brand-12)] text-[var(--brand-hover)]">
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <span className="min-w-0">
                          <span className={`block text-sm font-bold text-[var(--ds-text-primary)] ${body}`}>{f.title}</span>
                          <span className={`mt-1 block text-[13px] leading-relaxed text-[var(--ds-text-secondary)] ${body}`}>
                            {f.description}
                          </span>
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </article>
            </Reveal>
          );
        })}
      </div>

      <div className="ds-glass mt-6 flex flex-col items-center justify-between gap-5 rounded-3xl p-6 text-center sm:p-8 lg:flex-row lg:text-left">
        <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2 lg:justify-start">
          {cta.trustPoints.map((t) => (
            <li key={t} className={`flex items-center gap-1.5 text-sm font-semibold text-[var(--ds-text-secondary)] ${body}`}>
              <BadgeCheck className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
              {t}
            </li>
          ))}
        </ul>
        <WhatsAppLink
          location="home-features-contact-sales"
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={`ds-focus-ring ds-gradient-brand inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-full border border-transparent px-7 py-3 text-sm font-bold text-[var(--ds-text-on-brand)] shadow-[0_4px_20px_-6px_var(--brand-45)] ${body}`}
        >
          <MessageSquare className="h-4 w-4" aria-hidden="true" />
          {cta.label}
        </WhatsAppLink>
      </div>
    </section>
  );
}
