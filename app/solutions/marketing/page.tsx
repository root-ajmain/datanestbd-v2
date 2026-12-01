import React from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  BadgeCheck,
  Check,
  Globe,
  Inbox,
  Megaphone,
  MessageSquare,
  Package,
  QrCode,
  Share2,
  type LucideIcon,
} from 'lucide-react';
import { getPageContent, getPageMetadata } from '@/lib/page-metadata';
import { getSolutionJsonLd, jsonLdString } from '@/lib/seo';
import { AppShell } from '@/components/shell/AppShell';
import { Display } from '@/components/design-system/Heading';
import { Badge } from '@/components/design-system/Badge';
import { Reveal } from '@/components/design-system/Reveal';
import { IncludedShowcase } from '@/components/design-system/IncludedShowcase';
import { WhatsAppLink } from '@/components/analytics/WhatsAppLink';
import { TrackViewContent } from '@/components/analytics/TrackViewContent';
import {
  AnalyticsMockup,
  BroadcastMockup,
  CatalogMockup,
  ChatbotMockup,
  HeroAdToChat,
  LeadJourneyMockup,
  WorkflowMockup,
} from '@/components/solutions/MarketingMockups';
import { siteConfig } from '@/content/site';
import { formatTk, pricingTiers } from '@/content/pricing';

const PATH = '/solutions/marketing';
const pageContent = getPageContent(PATH);
export const metadata = getPageMetadata(PATH);

const whatsappHref = `${siteConfig.contact.whatsappUrl}?text=${encodeURIComponent(
  'Hello DataNest BD, I want to use the WhatsApp Business API for marketing. Please schedule an online consultation via Google Meet/Zoom.'
)}`;
const lowestPrice = formatTk(Math.min(...pricingTiers.map((t) => t.monthlyPriceTk)));

const heroPoints = [
  'Bulk broadcasts that reach your whole list',
  'AI chatbots that answer customer questions instantly',
  'Your product catalog, right inside the chat',
  'One shared inbox for the whole team',
];

const trustPoints = ['Official WhatsApp Business API', 'WhatChimp Silver Agency Partner', "0% markup on Meta's fees"];

const channels: { icon: LucideIcon; title: string; description: string }[] = [
  { icon: Share2, title: 'Social media', description: 'Short wa.me links in your bio, posts and stories start a chat in one tap.' },
  { icon: QrCode, title: 'Packaging and print', description: 'WhatsApp QR codes on packaging, brochures, flyers and shop counters.' },
  { icon: Megaphone, title: 'Click-to-WhatsApp ads', description: 'Facebook and Instagram ads that open a WhatsApp chat instead of a form.' },
  { icon: Globe, title: 'Your website', description: 'A WhatsApp chat button that turns website visitors into conversations.' },
];

interface FeatureRow {
  id: string;
  label: string;
  title: string;
  body: string;
  points: string[];
  link: { label: string; href: string };
  Mockup: React.ComponentType;
}

const featureRows: FeatureRow[] = [
  {
    id: 'broadcasts',
    label: 'Bulk broadcasts',
    title: 'Reach thousands with personalised messages',
    body: 'Send Meta-approved templates to the exact segment you choose, at the time your customers are most likely to read them.',
    points: [
      'Send tailored messages to segmented lists',
      'Schedule campaigns for the best time for your audience',
      'Add images and buttons to lift clicks',
      'Track delivery and engagement for every campaign',
    ],
    link: { label: 'See WhatsApp API plans', href: '/pricing' },
    Mockup: BroadcastMockup,
  },
  {
    id: 'ctwa',
    label: 'Click-to-WhatsApp ads',
    title: 'Bring quality leads straight to your inbox',
    body: 'Run Facebook and Instagram ads that open a WhatsApp conversation in one click, so leads land in your inbox instead of a form nobody fills in.',
    points: [
      'Start every chat with a pre-filled first message',
      'Grow your WhatsApp audience with proper opt-ins',
      'Segment leads by the ad they came from',
      'Retarget the people who showed interest',
    ],
    link: { label: 'See our ads service', href: '/services/digital-marketing' },
    Mockup: LeadJourneyMockup,
  },
  {
    id: 'chatbot',
    label: 'AI chatbot',
    title: 'Automate conversations and qualify leads',
    body: 'A chatbot answers common questions, qualifies prospects and hands anything complex to your team, around the clock.',
    points: [
      'Instant answers to common questions',
      'Qualify leads before a person steps in',
      'Shape each flow around your campaign',
      'Stay available 24/7 without a bigger team',
    ],
    link: { label: 'See AI automation', href: '/services/ai-automation' },
    Mockup: ChatbotMockup,
  },
  {
    id: 'workflows',
    label: 'Custom workflows',
    title: 'Put your campaigns on autopilot',
    body: 'Build a journey once and let it run: follow-ups, reminders and hand-overs trigger by themselves based on what each customer does.',
    points: [
      'Trigger messages from customer actions or milestones',
      'Connect your CRM, store and Google Sheets so data moves by itself',
      'Personalise each journey without manual work',
      'See how every workflow performs',
    ],
    link: { label: 'See integrations', href: '/pricing' },
    Mockup: WorkflowMockup,
  },
  {
    id: 'catalog',
    label: 'WhatsApp catalog',
    title: 'Show your products inside WhatsApp',
    body: 'Put your catalog in the chat, so customers browse, ask questions and order without leaving WhatsApp.',
    points: [
      'Product details, images and prices in the chat',
      'Add to cart and order in the conversation',
      'Sync with your store so details stay current',
      'A shorter path from interest to order',
    ],
    link: { label: 'See the WhatsApp API service', href: '/services/whatsapp-api' },
    Mockup: CatalogMockup,
  },
];

const metrics = [
  { term: 'Delivered', description: 'How many messages reached your customers.' },
  { term: 'Read', description: 'Who opened each message, campaign by campaign.' },
  { term: 'Replies and clicks', description: 'Who tapped a button or link, or wrote back.' },
];

const moreFeatures = [
  { title: 'Bulk broadcasting', description: 'One message to your whole list or a chosen segment.' },
  { title: 'Campaign reporting', description: 'Delivery, read and reply numbers for every send.' },
  { title: 'Click-to-WhatsApp ads', description: 'Every ad click opens a WhatsApp chat.' },
  { title: 'Lead nurturing sequences', description: 'Timed follow-ups that keep leads warm.' },
  { title: 'Contact management', description: 'Labels, custom fields and segments for every contact.' },
  { title: 'Catalog showcases', description: 'Your products laid out inside the conversation.' },
];

const faqs = [
  {
    q: 'How does this help us get more engagement without risking WhatsApp bans?',
    a: 'We set you up on the official WhatsApp Business API, not an unofficial tool. Bulk campaigns go out as Meta-approved templates to people who opted in, so you can send thousands of personalised messages and track delivery and engagement. You still need to follow Meta’s policies, and we guide your team on opt-ins and template rules during onboarding.',
  },
  {
    q: 'How can we capture leads on WhatsApp?',
    a: 'Click-to-WhatsApp ads, website chat buttons, QR codes and wa.me links all open a chat. A chatbot then asks a few quick questions, tags the lead and passes it to your team or your CRM, so contact details and context arrive at once.',
  },
  {
    q: 'What campaign reports do we get?',
    a: 'Every broadcast shows how many messages were sent, delivered and read, plus replies and button clicks. You can segment audiences, compare campaigns and export the numbers.',
  },
  {
    q: 'How does it save time when we run several campaigns?',
    a: 'Follow-ups, drip sequences and reminders run on workflows and chatbots you build once. Templates, broadcasts, the shared inbox and your team all sit in one dashboard.',
  },
  {
    q: 'Does it work with the tools we already use?',
    a: 'Yes. It connects with Shopify, WooCommerce, Google Sheets, Zapier, Make, Pabbly and n8n, and has a developer API for your own systems.',
  },
  {
    q: 'How much does it cost?',
    a: `Plans start at ${lowestPrice} a month plus a one-time setup fee, with discounts for 3, 6 or 12 months upfront. Meta’s per-message fees are paid directly to Meta, and we add 0% markup on them.`,
  },
];

function CheckList({ items, className = '' }: { items: string[]; className?: string }) {
  return (
    <ul className={`space-y-2.5 ${className}`}>
      {items.map((item) => (
        <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--ds-text-secondary)] font-[family-name:var(--font-body)]">
          <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
          {item}
        </li>
      ))}
    </ul>
  );
}

function PrimaryCta({ location, label = 'Talk to us on WhatsApp' }: { location: string; label?: string }) {
  return (
    <WhatsAppLink
      location={location}
      href={whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      className="ds-focus-ring ds-gradient-brand inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-transparent px-6 py-3 text-sm font-bold text-[var(--ds-text-on-brand)] shadow-[0_4px_20px_-6px_var(--brand-45)] font-[family-name:var(--font-body)]"
    >
      <MessageSquare className="h-4 w-4" aria-hidden="true" />
      {label}
    </WhatsAppLink>
  );
}

function SecondaryCta({ href, label }: { href: string; label: string }) {
  return (
    <Link
      href={href}
      className="ds-focus-ring inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-[var(--ds-border-strong)] px-6 py-3 text-sm font-semibold text-[var(--ds-text-primary)] transition-colors hover:border-[var(--brand-65)] hover:bg-[var(--brand-12)] font-[family-name:var(--font-body)]"
    >
      {label}
      <ArrowRight className="h-4 w-4" aria-hidden="true" />
    </Link>
  );
}

function SectionIntro({ eyebrow, title, body, center = false }: { eyebrow: string; title: string; body?: string; center?: boolean }) {
  return (
    <div className={center ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}>
      <Display variant="eyebrow" className="text-[var(--brand-hover)]">
        {eyebrow}
      </Display>
      <Display variant="h2" className="mt-3 text-[var(--ds-text-primary)]">
        {title}
      </Display>
      {body && (
        <p className="mt-3 text-base leading-relaxed text-[var(--ds-text-secondary)] font-[family-name:var(--font-body)]">{body}</p>
      )}
    </div>
  );
}

export default function MarketingSolutionPage() {
  return (
    <AppShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(getSolutionJsonLd(PATH, 'Marketing', faqs)) }} />
      <TrackViewContent contentName="WhatsApp for marketing" />
      <div className="ds-root space-y-24 py-6">
        {/* Hero */}
        {/* A div, not a section: the site styles a page's first <section> as a text hero, which would resize the mockup's text. */}
        <div className="solution-hero grid items-center gap-10 pt-6 lg:grid-cols-[1fr_1.05fr]">
          <div>
            <Badge>DataNest BD for Marketing</Badge>
            <Reveal>
              <Display variant="h1" className="solution-hero-title mt-5 text-[var(--ds-text-primary)]">
                {pageContent.heading}
              </Display>
            </Reveal>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-[var(--ds-text-secondary)] font-[family-name:var(--font-body)]">
              {pageContent.introduction}
            </p>
            <CheckList items={heroPoints} className="mt-6" />
            <div className="mt-8 flex flex-wrap gap-3">
              <PrimaryCta location="solutions-marketing-hero" />
              <SecondaryCta href="/pricing" label="See pricing" />
            </div>
            <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2">
              {trustPoints.map((t) => (
                <li key={t} className="flex items-center gap-1.5 text-xs font-semibold text-[var(--ds-text-muted)] font-[family-name:var(--font-body)]">
                  <BadgeCheck className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <Reveal variant="scale">
            <HeroAdToChat />
          </Reveal>
        </div>

        {/* Every channel */}
        <section>
          <SectionIntro
            eyebrow="Every channel"
            title="Turn every channel into a live WhatsApp conversation"
            body="Your posts, packaging, ads and website can each start a WhatsApp chat, and every one of them lands in the same inbox."
          />
          <div className="mt-10 grid gap-5 lg:grid-cols-[1fr_0.9fr]">
            <ul className="grid gap-4 sm:grid-cols-2">
              {channels.map(({ icon: Icon, title, description }) => (
                <li key={title} className="ds-card rounded-2xl p-5">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--brand-12)] text-[var(--brand-hover)]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 text-base font-bold text-[var(--ds-text-primary)] font-[family-name:var(--font-body)]">{title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[var(--ds-text-secondary)] font-[family-name:var(--font-body)]">{description}</p>
                </li>
              ))}
            </ul>
            <div className="ds-card flex flex-col justify-center rounded-2xl border-[var(--brand-35)] p-6 sm:p-8">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#25d366]/15 text-[#25d366]">
                <Inbox className="h-6 w-6" aria-hidden="true" />
              </span>
              <h3 className="mt-5 text-xl font-bold text-[var(--ds-text-primary)] font-[family-name:var(--font-body)]">
                All of it, in one WhatsApp inbox
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--ds-text-secondary)] font-[family-name:var(--font-body)]">
                Whichever channel a customer comes from, your team picks up the conversation in one place.
              </p>
              <CheckList items={['Leads captured automatically', 'A shared inbox for your whole team', 'Your catalog in every chat']} className="mt-5" />
            </div>
          </div>
        </section>

        {/* Feature rows */}
        <section>
          <SectionIntro
            center
            eyebrow="Campaign toolkit"
            title="WhatsApp tools for every part of a campaign"
            body="Bulk messaging, ads, chatbots, workflows and your catalog work together to turn conversations into sales."
          />
          <div className="mt-14 space-y-20">
            {featureRows.map((row, idx) => {
              const Mockup = row.Mockup;
              const imageFirst = idx % 2 === 1;
              return (
                <div key={row.id} id={row.id} className="grid scroll-mt-28 items-center gap-10 lg:grid-cols-2 lg:gap-14">
                  <div className={imageFirst ? 'lg:order-2' : ''}>
                    <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[var(--accent-hover)] font-[family-name:var(--font-body)]">
                      <span className="flex h-6 w-6 items-center justify-center rounded-full border border-[var(--ds-border-strong)] text-[11px] text-[var(--ds-text-secondary)]">
                        {idx + 1}
                      </span>
                      {row.label}
                    </span>
                    <h3 className="mt-4 text-2xl font-bold leading-tight text-[var(--ds-text-primary)] sm:text-3xl font-[family-name:var(--font-body)]">
                      {row.title}
                    </h3>
                    <p className="mt-3 text-base leading-relaxed text-[var(--ds-text-secondary)] font-[family-name:var(--font-body)]">{row.body}</p>
                    <CheckList items={row.points} className="mt-5" />
                    <Link
                      href={row.link.href}
                      className="ds-focus-ring mt-6 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[var(--brand-hover)] transition-colors hover:text-[var(--accent-hover)] font-[family-name:var(--font-body)]"
                    >
                      {row.link.label}
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                  <Reveal variant="scale" className={imageFirst ? 'lg:order-1' : ''}>
                    <Mockup />
                  </Reveal>
                </div>
              );
            })}
          </div>
        </section>

        {/* Mid-page CTA */}
        <section className="ds-gradient-brand flex flex-col items-center justify-between gap-6 rounded-3xl p-8 text-center sm:p-10 lg:flex-row lg:text-left">
          <div>
            <p className="text-2xl font-bold text-white font-[family-name:var(--font-body)]">Ready to market on WhatsApp?</p>
            <ul className="mt-3 flex flex-wrap justify-center gap-x-5 gap-y-2 lg:justify-start">
              {trustPoints.map((t) => (
                <li key={t} className="flex items-center gap-1.5 text-sm font-semibold text-white font-[family-name:var(--font-body)]">
                  <Check className="h-4 w-4" aria-hidden="true" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <WhatsAppLink
            location="solutions-marketing-band"
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="ds-focus-ring inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-[var(--brand)] transition-colors hover:bg-white/90 font-[family-name:var(--font-body)]"
          >
            <MessageSquare className="h-4 w-4" aria-hidden="true" />
            Book a free consultation
          </WhatsAppLink>
        </section>

        {/* Analytics */}
        <section className="grid items-center gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
          <div>
            <SectionIntro
              eyebrow="Campaign analytics"
              title="See what every campaign did"
              body="Click-to-WhatsApp ads and broadcasts are tracked in plain numbers, so you know what worked and where to spend next."
            />
            <dl className="mt-6 space-y-4">
              {metrics.map((m) => (
                <div key={m.term} className="flex gap-3 border-l-2 border-[var(--brand-65)] pl-4">
                  <div>
                    <dt className="text-sm font-bold text-[var(--ds-text-primary)] font-[family-name:var(--font-body)]">{m.term}</dt>
                    <dd className="mt-0.5 text-sm text-[var(--ds-text-secondary)] font-[family-name:var(--font-body)]">{m.description}</dd>
                  </div>
                </div>
              ))}
            </dl>
          </div>
          <Reveal variant="scale">
            <AnalyticsMockup />
          </Reveal>
        </section>

        {/* More you can do */}
        <section>
          <SectionIntro eyebrow="And more" title="More you can do with DataNest BD for Marketing" />
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {moreFeatures.map((f) => (
              <li key={f.title} className="ds-card flex items-start gap-3 rounded-2xl p-5">
                <Package className="mt-0.5 h-5 w-5 shrink-0 text-[var(--brand-hover)]" aria-hidden="true" />
                <div>
                  <h3 className="text-sm font-bold text-[var(--ds-text-primary)] font-[family-name:var(--font-body)]">{f.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-[var(--ds-text-secondary)] font-[family-name:var(--font-body)]">{f.description}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        {/* What DataNest BD adds */}
        <Reveal>
          <IncludedShowcase eyebrow="Why DataNest BD" title="A local team behind your WhatsApp marketing" />
        </Reveal>

        {/* FAQ */}
        <section className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <SectionIntro eyebrow="FAQ" title="Questions marketing teams ask us" />
            <p className="mt-4 text-sm leading-relaxed text-[var(--ds-text-secondary)] font-[family-name:var(--font-body)]">
              Can&apos;t find your answer?{' '}
              <WhatsAppLink
                location="solutions-marketing-faq"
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
            {faqs.map((f) => (
              <details key={f.q} className="ds-card group rounded-2xl">
                <summary className="ds-focus-ring flex cursor-pointer list-none items-center justify-between gap-4 rounded-2xl p-5 text-sm font-bold text-[var(--ds-text-primary)] font-[family-name:var(--font-body)] [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[var(--ds-border)] text-[var(--ds-text-muted)] transition-transform group-open:rotate-45" aria-hidden="true">
                    +
                  </span>
                </summary>
                <p className="px-5 pb-5 text-sm leading-relaxed text-[var(--ds-text-secondary)] font-[family-name:var(--font-body)]">{f.a}</p>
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
            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-[var(--ds-text-secondary)] font-[family-name:var(--font-body)]">
              Tell us about your business and we&apos;ll show you how WhatsApp marketing would work for it, in a free online consultation.
            </p>
            <ul className="mt-6 flex flex-wrap justify-center gap-x-5 gap-y-2">
              {trustPoints.map((t) => (
                <li key={t} className="flex items-center gap-1.5 text-sm font-semibold text-[var(--ds-text-secondary)] font-[family-name:var(--font-body)]">
                  <BadgeCheck className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                  {t}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <PrimaryCta location="solutions-marketing-final" />
              <SecondaryCta href="/pricing" label={`Plans from ${lowestPrice}/month`} />
            </div>
          </div>
        </section>
      </div>
    </AppShell>
  );
}
