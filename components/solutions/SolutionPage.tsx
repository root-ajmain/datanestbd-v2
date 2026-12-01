import React from 'react';
import Link from 'next/link';
import { ArrowRight, BadgeCheck, Check, MessageSquare } from 'lucide-react';
import { getPageContent } from '@/lib/page-metadata';
import { AppShell } from '@/components/shell/AppShell';
import { Display } from '@/components/design-system/Heading';
import { Badge } from '@/components/design-system/Badge';
import { Reveal } from '@/components/design-system/Reveal';
import { IncludedShowcase } from '@/components/design-system/IncludedShowcase';
import { WhatsAppLink } from '@/components/analytics/WhatsAppLink';
import { TrackViewContent } from '@/components/analytics/TrackViewContent';
import { siteConfig } from '@/content/site';
import { formatTk, pricingTiers } from '@/content/pricing';
import type { SolutionPageContent } from '@/content/solution-pages/types';
import { solutionIcons } from './icons';
import { SolutionMockup } from './Mockups';

const trustPoints = ['Official WhatsApp Business API', 'WhatChimp Silver Agency Partner', "0% markup on Meta's fees"];
export const lowestPlanPrice = formatTk(Math.min(...pricingTiers.map((t) => t.monthlyPriceTk)));

const body = 'font-[family-name:var(--font-body)]';

function CheckList({ items, className = '' }: { items: string[]; className?: string }) {
  return (
    <ul className={`space-y-2.5 ${className}`}>
      {items.map((item) => (
        <li key={item} className={`flex items-start gap-2.5 text-sm leading-relaxed text-[var(--ds-text-secondary)] ${body}`}>
          <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
          {item}
        </li>
      ))}
    </ul>
  );
}

function SectionIntro({ eyebrow, title, text, center = false }: { eyebrow: string; title: string; text?: string; center?: boolean }) {
  return (
    <div className={center ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}>
      <Display variant="eyebrow" className="text-[var(--brand-hover)]">
        {eyebrow}
      </Display>
      <Display variant="h2" className="mt-3 text-[var(--ds-text-primary)]">
        {title}
      </Display>
      {text && <p className={`mt-3 text-base leading-relaxed text-[var(--ds-text-secondary)] ${body}`}>{text}</p>}
    </div>
  );
}

function SecondaryCta({ href, label }: { href: string; label: string }) {
  return (
    <Link
      href={href}
      className={`ds-focus-ring inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-[var(--ds-border-strong)] px-6 py-3 text-sm font-semibold text-[var(--ds-text-primary)] transition-colors hover:border-[var(--brand-65)] hover:bg-[var(--brand-12)] ${body}`}
    >
      {label}
      <ArrowRight className="h-4 w-4" aria-hidden="true" />
    </Link>
  );
}

function PrimaryCta({ href, location }: { href: string; location: string }) {
  return (
    <WhatsAppLink
      location={location}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`ds-focus-ring ds-gradient-brand inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-transparent px-6 py-3 text-sm font-bold text-[var(--ds-text-on-brand)] shadow-[0_4px_20px_-6px_var(--brand-45)] ${body}`}
    >
      <MessageSquare className="h-4 w-4" aria-hidden="true" />
      Talk to us on WhatsApp
    </WhatsAppLink>
  );
}

const cardCols: Record<number, string> = {
  4: 'sm:grid-cols-2',
  6: 'sm:grid-cols-2 lg:grid-cols-3',
  8: 'sm:grid-cols-2 lg:grid-cols-4',
};

/**
 * Layout shared by every /solutions/<slug> page: hero, use-case cards, optional
 * process, feature rows with interactive mockups, CTA band, optional spotlight,
 * more features, why DataNest BD, FAQ and a closing CTA.
 */
export function SolutionPage({ content }: { content: SolutionPageContent }) {
  const path = `/solutions/${content.slug}`;
  const seo = getPageContent(path);
  const loc = `solutions-${content.slug}`;
  const whatsappHref = `${siteConfig.contact.whatsappUrl}?text=${encodeURIComponent(content.whatsappMessage)}`;

  const { cards, process, toolkit, spotlight } = content;

  return (
    <AppShell>
      <TrackViewContent contentName={`WhatsApp ${content.navLabel.toLowerCase()}`} />
      <div className="ds-root space-y-24 py-6">
        {/* Hero. A div, not a section: the site styles a page's first <section> as a text hero, which would resize the mockup's text. */}
        <div className="solution-hero grid items-center gap-10 pt-6 lg:grid-cols-[1fr_1.05fr]">
          <div>
            <Badge>{content.badge}</Badge>
            <Display variant="h1" className="solution-hero-title mt-5 text-[var(--ds-text-primary)]">
              {seo.heading}
            </Display>
            <p className={`mt-5 max-w-xl text-lg leading-relaxed text-[var(--ds-text-secondary)] ${body}`}>{seo.introduction}</p>
            <CheckList items={content.heroPoints} className="mt-6" />
            <div className="mt-8 flex flex-wrap gap-3">
              <PrimaryCta href={whatsappHref} location={`${loc}-hero`} />
              <SecondaryCta href="/pricing" label="See pricing" />
            </div>
            <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2">
              {trustPoints.map((t) => (
                <li key={t} className={`flex items-center gap-1.5 text-xs font-semibold text-[var(--ds-text-muted)] ${body}`}>
                  <BadgeCheck className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <Reveal variant="scale">
            <SolutionMockup spec={content.heroMockup} />
          </Reveal>
        </div>

        {/* Use cases / channels */}
        <section>
          <SectionIntro center={!cards.aside} eyebrow={cards.eyebrow} title={cards.title} text={cards.body} />
          {cards.aside ? (
            <div className="mt-10 grid gap-5 lg:grid-cols-[1fr_0.9fr]">
              <CardGrid items={cards.items} cols="sm:grid-cols-2" />
              <AsideCard aside={cards.aside} />
            </div>
          ) : (
            <div className="mt-10">
              <CardGrid items={cards.items} cols={cardCols[cards.items.length] ?? 'sm:grid-cols-2 lg:grid-cols-3'} />
            </div>
          )}
        </section>

        {/* Process */}
        {process && (
          <section>
            <SectionIntro center eyebrow={process.eyebrow} title={process.title} text={process.body} />
            <div className={`mt-10 grid gap-5 ${process.callout ? 'lg:grid-cols-[1.6fr_0.9fr]' : ''}`}>
              <ol className="grid gap-4 sm:grid-cols-2">
                {process.steps.map((s, i) => (
                  <li key={s.title} className="ds-card rounded-2xl p-5">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--brand-12)] text-sm font-extrabold text-[var(--brand-hover)]">
                      {i + 1}
                    </span>
                    <h3 className={`mt-4 text-base font-bold text-[var(--ds-text-primary)] ${body}`}>{s.title}</h3>
                    <p className={`mt-1.5 text-sm leading-relaxed text-[var(--ds-text-secondary)] ${body}`}>{s.description}</p>
                  </li>
                ))}
              </ol>
              {process.callout && (
                <div className="ds-card flex flex-col justify-center rounded-2xl border-[var(--brand-35)] p-6 sm:p-8">
                  <h3 className={`text-xl font-bold text-[var(--ds-text-primary)] ${body}`}>{process.callout.title}</h3>
                  <CheckList items={process.callout.points} className="mt-5" />
                </div>
              )}
            </div>
          </section>
        )}

        {/* Feature rows */}
        <section>
          <SectionIntro center eyebrow={toolkit.eyebrow} title={toolkit.title} text={toolkit.body} />
          <div className="mt-14 space-y-20">
            {toolkit.rows.map((row, idx) => {
              const imageFirst = idx % 2 === 1;
              return (
                <div key={row.id} id={row.id} className="grid scroll-mt-28 items-center gap-10 lg:grid-cols-2 lg:gap-14">
                  <div className={imageFirst ? 'lg:order-2' : ''}>
                    <span className={`inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[var(--accent-hover)] ${body}`}>
                      <span className="flex h-6 w-6 items-center justify-center rounded-full border border-[var(--ds-border-strong)] text-[11px] text-[var(--ds-text-secondary)]">
                        {idx + 1}
                      </span>
                      {row.label}
                    </span>
                    <h3 className={`mt-4 text-2xl font-bold leading-tight text-[var(--ds-text-primary)] sm:text-3xl ${body}`}>{row.title}</h3>
                    <p className={`mt-3 text-base leading-relaxed text-[var(--ds-text-secondary)] ${body}`}>{row.body}</p>
                    <CheckList items={row.points} className="mt-5" />
                    {row.link && (
                      <Link
                        href={row.link.href}
                        className={`ds-focus-ring mt-6 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[var(--brand-hover)] transition-colors hover:text-[var(--accent-hover)] ${body}`}
                      >
                        {row.link.label}
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    )}
                  </div>
                  <Reveal variant="scale" className={imageFirst ? 'lg:order-1' : ''}>
                    <SolutionMockup spec={row.mockup} />
                  </Reveal>
                </div>
              );
            })}
          </div>
        </section>

        {/* CTA band */}
        <section className="ds-gradient-brand flex flex-col items-center justify-between gap-6 rounded-3xl p-8 text-center sm:p-10 lg:flex-row lg:text-left">
          <div>
            <p className={`text-2xl font-bold text-white ${body}`}>{content.bandTitle}</p>
            <ul className="mt-3 flex flex-wrap justify-center gap-x-5 gap-y-2 lg:justify-start">
              {trustPoints.map((t) => (
                <li key={t} className={`flex items-center gap-1.5 text-sm font-semibold text-white ${body}`}>
                  <Check className="h-4 w-4" aria-hidden="true" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <WhatsAppLink
            location={`${loc}-band`}
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className={`ds-focus-ring inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-[var(--brand)] transition-colors hover:bg-white/90 ${body}`}
          >
            <MessageSquare className="h-4 w-4" aria-hidden="true" />
            Book a free consultation
          </WhatsAppLink>
        </section>

        {/* Spotlight */}
        {spotlight && (
          <section className="grid items-center gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
            <div>
              <SectionIntro eyebrow={spotlight.eyebrow} title={spotlight.title} text={spotlight.body} />
              <dl className="mt-6 space-y-4">
                {spotlight.metrics.map((m) => (
                  <div key={m.term} className="border-l-2 border-[var(--brand-65)] pl-4">
                    <dt className={`text-sm font-bold text-[var(--ds-text-primary)] ${body}`}>{m.term}</dt>
                    <dd className={`mt-0.5 text-sm text-[var(--ds-text-secondary)] ${body}`}>{m.description}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <Reveal variant="scale">
              <SolutionMockup spec={spotlight.mockup} />
            </Reveal>
          </section>
        )}

        {/* More you can do */}
        <section>
          <SectionIntro eyebrow="And more" title={content.more.title} />
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {content.more.items.map((f) => {
              const Icon = solutionIcons[f.icon];
              return (
                <li key={f.title} className="ds-card flex items-start gap-3 rounded-2xl p-5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[var(--brand-12)] text-[var(--brand-hover)]">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className={`text-sm font-bold text-[var(--ds-text-primary)] ${body}`}>{f.title}</h3>
                    <p className={`mt-1 text-sm leading-relaxed text-[var(--ds-text-secondary)] ${body}`}>{f.description}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </section>

        {/* Why DataNest BD */}
        <Reveal>
          <IncludedShowcase eyebrow="Why DataNest BD" title={content.whyTitle} />
        </Reveal>

        {/* FAQ */}
        <section className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <SectionIntro eyebrow="FAQ" title={content.faqTitle} />
            <p className={`mt-4 text-sm leading-relaxed text-[var(--ds-text-secondary)] ${body}`}>
              Can&apos;t find your answer?{' '}
              <WhatsAppLink
                location={`${loc}-faq`}
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[var(--brand-hover)] underline-offset-4 hover:underline"
              >
                Ask us on WhatsApp
              </WhatsAppLink>
              .
            </p>
          </div>
          <div className="space-y-3">
            {content.faqs.map((f) => (
              <details key={f.q} className="ds-card group rounded-2xl">
                <summary
                  className={`ds-focus-ring flex cursor-pointer list-none items-center justify-between gap-4 rounded-2xl p-5 text-sm font-bold text-[var(--ds-text-primary)] [&::-webkit-details-marker]:hidden ${body}`}
                >
                  {f.q}
                  <span
                    className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[var(--ds-border)] text-[var(--ds-text-muted)] transition-transform group-open:rotate-45"
                    aria-hidden="true"
                  >
                    +
                  </span>
                </summary>
                <p className={`px-5 pb-5 text-sm leading-relaxed text-[var(--ds-text-secondary)] ${body}`}>{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* Final CTA */}
        <section className="ds-glass relative overflow-hidden rounded-3xl p-8 text-center sm:p-14">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"
            style={{ background: 'radial-gradient(circle, var(--brand-45), transparent 70%)' }}
          />
          <div className="relative">
            <Display variant="eyebrow" className="text-[var(--brand-hover)]">
              Start today
            </Display>
            <Display variant="h2" className="mx-auto mt-3 max-w-2xl text-[var(--ds-text-primary)]">
              Your customers are on WhatsApp. Are you?
            </Display>
            <p className={`mx-auto mt-4 max-w-xl text-base leading-relaxed text-[var(--ds-text-secondary)] ${body}`}>{content.closing}</p>
            <ul className="mt-6 flex flex-wrap justify-center gap-x-5 gap-y-2">
              {trustPoints.map((t) => (
                <li key={t} className={`flex items-center gap-1.5 text-sm font-semibold text-[var(--ds-text-secondary)] ${body}`}>
                  <BadgeCheck className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                  {t}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <PrimaryCta href={whatsappHref} location={`${loc}-final`} />
              <SecondaryCta href="/pricing" label={`Plans from ${lowestPlanPrice}/month`} />
            </div>
          </div>
        </section>
      </div>
    </AppShell>
  );
}

function CardGrid({ items, cols }: { items: SolutionPageContent['cards']['items']; cols: string }) {
  return (
    <ul className={`grid gap-4 ${cols}`}>
      {items.map((item) => {
        const Icon = solutionIcons[item.icon];
        return (
          <li key={item.title} className="ds-card rounded-2xl p-5">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--brand-12)] text-[var(--brand-hover)]">
              <Icon className="h-5 w-5" aria-hidden="true" />
            </span>
            <h3 className={`mt-4 text-base font-bold text-[var(--ds-text-primary)] ${body}`}>{item.title}</h3>
            <p className={`mt-1.5 text-sm leading-relaxed text-[var(--ds-text-secondary)] ${body}`}>{item.description}</p>
          </li>
        );
      })}
    </ul>
  );
}

function AsideCard({ aside }: { aside: NonNullable<SolutionPageContent['cards']['aside']> }) {
  const Icon = solutionIcons[aside.icon];
  return (
    <div className="ds-card flex flex-col justify-center rounded-2xl border-[var(--brand-35)] p-6 sm:p-8">
      <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#25d366]/15 text-[#25d366]">
        <Icon className="h-6 w-6" aria-hidden="true" />
      </span>
      <h3 className={`mt-5 text-xl font-bold text-[var(--ds-text-primary)] ${body}`}>{aside.title}</h3>
      <p className={`mt-2 text-sm leading-relaxed text-[var(--ds-text-secondary)] ${body}`}>{aside.body}</p>
      <CheckList items={aside.points} className="mt-5" />
    </div>
  );
}
