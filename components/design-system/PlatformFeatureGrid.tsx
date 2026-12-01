import React from 'react';
import {
  Send,
  MousePointerClick,
  Layers,
  Users,
  Bot,
  BrainCircuit,
  CalendarCheck,
  ShoppingBag,
  CreditCard,
  ClipboardList,
  MessagesSquare,
  Workflow,
  Store,
  Zap,
  Shapes,
  ArrowLeftRight,
  Server,
  FileSpreadsheet,
  Code,
  ShoppingCart,
  Package,
  Plug,
  type LucideIcon,
} from 'lucide-react';
import { platformFeatureGroups, type PlatformFeatureGroup } from '@/content/pricing';
import { Display } from './Heading';
import { Reveal } from './Reveal';

const featureIcons: Record<string, LucideIcon> = {
  'Bulk WhatsApp Broadcast': Send,
  'Click to WhatsApp Ads': MousePointerClick,
  'Omnichannel Inbox': Layers,
  'Shared Inbox': Users,
  'WhatsApp Chatbot': Bot,
  'AI Agent': BrainCircuit,
  'Appointment Booking': CalendarCheck,
  'WhatsApp Catalog': ShoppingBag,
  'WhatsApp Payments': CreditCard,
  'WhatsApp Forms': ClipboardList,
  Zapier: Zap,
  Make: Shapes,
  Pabbly: ArrowLeftRight,
  n8n: Server,
  'Google Sheets': FileSpreadsheet,
  API: Code,
  Shopify: ShoppingCart,
  WooCommerce: Package,
  'WhatsApp Commerce': ShoppingBag,
};

const groupIcons: Record<string, LucideIcon> = {
  messaging: MessagesSquare,
  automation: Workflow,
  commerce: Store,
  integrations: Plug,
};

interface PlatformFeatureGridProps {
  eyebrow?: string;
  title?: string;
  className?: string;
}

/**
 * Everything the WhatsApp Official API platform can do, as three side-by-side
 * columns (Messaging / Automation / Commerce). Each column is a card with its
 * own header, and features are listed as rows inside, so groups of different
 * sizes still line up and nothing is left orphaned on its own row.
 */
function GroupHeader({ group }: { group: PlatformFeatureGroup }) {
  const GroupIcon = groupIcons[group.id] ?? Layers;
  return (
    <div className="flex items-center gap-3 border-b border-[var(--ds-border)] px-5 py-4">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-12)] text-[var(--accent-hover)]">
        <GroupIcon className="h-5 w-5" aria-hidden="true" />
      </span>
      <h3 className="flex-1 text-base font-bold text-[var(--ds-text-primary)] font-[family-name:var(--font-body)]">
        {group.title}
      </h3>
      <span className={`${group.wide ? 'inline-block' : 'inline-block md:hidden lg:inline-block'} shrink-0 rounded-full border border-[var(--ds-border)] px-2.5 py-1 text-[11px] font-semibold text-[var(--ds-text-muted)] font-[family-name:var(--font-body)]`}>
        {group.features.length} {group.wide ? 'integrations' : 'features'}
      </span>
    </div>
  );
}

function FeatureItem({ title, description }: { title: string; description: string }) {
  const Icon = featureIcons[title] ?? Bot;
  return (
    <div className="flex items-start gap-3.5">
      <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[var(--brand-12)] text-[var(--brand-hover)]">
        <Icon className="h-4 w-4" aria-hidden="true" />
      </span>
      <div className="min-w-0">
        <h4 className="text-sm font-bold text-[var(--ds-text-primary)] font-[family-name:var(--font-body)]">{title}</h4>
        <p className="mt-1 text-[13px] leading-relaxed text-[var(--ds-text-secondary)] font-[family-name:var(--font-body)]">
          {description}
        </p>
      </div>
    </div>
  );
}

export function PlatformFeatureGrid({
  eyebrow = 'What the Platform Does',
  title = 'One number. Messaging, automation and commerce.',
  className = '',
}: PlatformFeatureGridProps) {
  const columnGroups = platformFeatureGroups.filter((g) => !g.wide);
  const wideGroups = platformFeatureGroups.filter((g) => g.wide);
  const featureCount = columnGroups.reduce((n, g) => n + g.features.length, 0);
  const integrationCount = wideGroups.reduce((n, g) => n + g.features.length, 0);

  return (
    <section
      aria-label={eyebrow}
      className={`platform-features ds-glass relative overflow-hidden rounded-3xl border-[var(--brand-35)] p-6 sm:p-10 ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full blur-3xl"
        style={{ background: 'radial-gradient(circle, var(--accent-12), transparent 70%)' }}
      />
      <div className="relative">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <Display variant="eyebrow" className="text-[var(--brand-hover)]">
              {eyebrow}
            </Display>
            <Display variant="h2" className="mt-3 max-w-2xl text-[var(--ds-text-primary)]">
              {title}
            </Display>
          </div>
          <p className="max-w-xs text-sm leading-relaxed text-[var(--ds-text-secondary)] font-[family-name:var(--font-body)] lg:text-right">
            {featureCount} capabilities and {integrationCount} integrations on the official Meta WhatsApp Cloud API, all from one business number.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
          {columnGroups.map((group, groupIdx) => (
            <Reveal key={group.id} delay={groupIdx * 0.08} variant="scale" className="h-full">
              <div className="ds-card flex h-full flex-col rounded-2xl">
                <GroupHeader group={group} />
                <ul className="flex-1 divide-y divide-[var(--ds-border)] px-5">
                  {group.features.map((item) => (
                    <li key={item.title} className="py-4">
                      <FeatureItem title={item.title} description={item.description} />
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>

        {wideGroups.map((group) => (
          <Reveal key={group.id} variant="scale" className="mt-5 block">
            <div className="ds-card rounded-2xl">
              <GroupHeader group={group} />
              <ul className="grid grid-cols-1 gap-3 p-5 md:grid-cols-3">
                {group.features.map((item) => (
                  <li key={item.title} className="ds-glass-tile rounded-xl p-4 transition-colors duration-200 hover:border-[var(--brand-65)]">
                    <FeatureItem title={item.title} description={item.description} />
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
