'use client';

/**
 * Interactive product illustrations for /solutions/marketing.
 * Every number and name here is sample data for illustration, and each mockup
 * is labelled as such. Animations stop when the visitor prefers reduced motion.
 */

import React, { useState } from 'react';
import {
  ArrowDown,
  CalendarCheck,
  Check,
  CheckCheck,
  Clock,
  Megaphone,
  MessageCircle,
  Minus,
  Plus,
  RotateCcw,
  ShoppingCart,
  Users,
  Zap,
} from 'lucide-react';
import { Bubble, ChatHeader, Frame, chatBg, useSequence } from './mockup-kit';

/* ── Hero: Click-to-WhatsApp ad opening a chat ─────────────────────────── */

export function HeroAdToChat() {
  const { step, restart } = useSequence(6, 1100);
  const counters = [
    { label: 'Chats started', value: [0, 12, 31, 48, 64, 82][step] },
    { label: 'Orders from chat', value: [0, 0, 4, 9, 14, 19][step] },
  ];

  return (
    <Frame label="Ad to WhatsApp chat">
      <div className="grid gap-4 sm:grid-cols-[1fr_1.15fr] sm:items-center">
        {/* Ad */}
        <div className="rounded-xl border border-[var(--ds-border)] bg-[var(--surface-1)] p-3">
          <p className="text-[10px] text-[var(--ds-text-muted)]">Sponsored · Facebook &amp; Instagram</p>
          <div className="mt-2 flex aspect-[4/3] items-end rounded-lg bg-gradient-to-br from-[#ff8a3d] via-[#e0457b] to-[#2f8fff] p-3">
            <p className="text-sm font-extrabold leading-tight text-white">
              Eid collection
              <br />
              20% off this week
            </p>
          </div>
          <button
            type="button"
            onClick={restart}
            className="ds-focus-ring mt-3 flex w-full items-center justify-center gap-1.5 rounded-lg bg-[#25d366] px-3 py-2 text-xs font-bold text-[#0b141a] transition-transform active:scale-95"
          >
            <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" /> Send WhatsApp message
          </button>
        </div>

        {/* Chat */}
        <div className={`overflow-hidden rounded-xl ${chatBg}`}>
          <ChatHeader name="Your Brand" status="Official WhatsApp Business" />
          <div className="space-y-2 p-3" aria-live="polite">
            <Bubble from="out" show={step >= 1}>Hi! Is the Eid offer still on?</Bubble>
            <Bubble from="in" show={step >= 2}>Yes, 20% off until Friday 🎉 Want to see the collection?</Bubble>
            <Bubble from="out" show={step >= 3}>Yes please</Bubble>
            <Bubble from="in" show={step >= 4}>Here are this week&apos;s best sellers 👇</Bubble>
            <Bubble from="out" show={step >= 5}>I&apos;ll take the blue panjabi, size L</Bubble>
          </div>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3">
        {counters.map((c) => (
          <div key={c.label} className="ds-glass rounded-xl px-3 py-2.5">
            <p className="text-lg font-extrabold tabular-nums text-[var(--ds-text-primary)]">{c.value}</p>
            <p className="text-[11px] text-[var(--ds-text-secondary)]">{c.label}</p>
          </div>
        ))}
      </div>
      <button
        type="button"
        onClick={restart}
        className="ds-focus-ring absolute left-4 top-4 flex items-center gap-1 rounded-full px-2 py-1 text-[10px] font-semibold text-[var(--ds-text-muted)] hover:text-[var(--ds-text-primary)] sm:left-5 sm:top-5"
        aria-label="Replay the animation"
      >
        <RotateCcw className="h-3 w-3" aria-hidden="true" />
      </button>
    </Frame>
  );
}

/* ── Bulk broadcast with segment switcher ───────────────────────────────── */

const segments = [
  { id: 'all', label: 'All customers', targeted: 4200, sent: 4116, read: 2870, clicks: 640 },
  { id: 'repeat', label: 'Repeat buyers', targeted: 1350, sent: 1338, read: 1104, clicks: 352 },
  { id: 'dhaka', label: 'Dhaka only', targeted: 2100, sent: 2071, read: 1490, clicks: 318 },
];

export function BroadcastMockup() {
  const [segId, setSegId] = useState(segments[0].id);
  const seg = segments.find((s) => s.id === segId) ?? segments[0];
  const pct = (n: number) => Math.round((n / seg.targeted) * 100);
  const bars = [
    { label: 'Sent', value: seg.sent },
    { label: 'Read', value: seg.read },
    { label: 'Clicked', value: seg.clicks },
  ];

  return (
    <Frame label="Bulk broadcast">
      <div role="tablist" aria-label="Audience segment" className="flex flex-wrap gap-1.5">
        {segments.map((s) => (
          <button
            key={s.id}
            role="tab"
            type="button"
            aria-selected={s.id === segId}
            onClick={() => setSegId(s.id)}
            className={`ds-focus-ring rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${
              s.id === segId
                ? 'bg-[var(--brand)] text-[var(--ds-text-on-brand)]'
                : 'border border-[var(--ds-border)] text-[var(--ds-text-secondary)] hover:text-[var(--ds-text-primary)]'
            }`}
          >
            {s.label}
          </button>
        ))}
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <div className={`overflow-hidden rounded-xl ${chatBg} p-3`}>
          <div className="rounded-xl bg-[#1f2c34] p-2.5">
            <div className="flex aspect-[16/9] items-center justify-center rounded-lg bg-gradient-to-br from-[#2f8fff] to-[#78e6bb] text-sm font-extrabold text-white">
              Flash sale · 3 days
            </div>
            <p className="mt-2 text-xs leading-relaxed text-white/90">
              Hi Rahim, your favourites are back in stock. Enjoy 15% off until Sunday.
            </p>
            <div className="mt-2 grid grid-cols-2 gap-1.5">
              {['Shop now', 'Talk to us'].map((b) => (
                <span key={b} className="rounded-md border border-white/10 py-1.5 text-center text-[11px] font-semibold text-[#53bdeb]">
                  {b}
                </span>
              ))}
            </div>
          </div>
          <p className="mt-2 flex items-center justify-end gap-1 text-[10px] text-white/50">
            <Clock className="h-3 w-3" aria-hidden="true" /> Scheduled: Fri 7:30 PM
          </p>
        </div>

        <div className="space-y-3" aria-live="polite">
          <p className="text-xs text-[var(--ds-text-secondary)]">
            <span className="font-bold text-[var(--ds-text-primary)]">{seg.targeted.toLocaleString('en-US')}</span> contacts targeted
          </p>
          {bars.map((b) => (
            <div key={b.label}>
              <div className="flex justify-between text-xs">
                <span className="text-[var(--ds-text-secondary)]">{b.label}</span>
                <span className="font-bold tabular-nums text-[var(--ds-text-primary)]">
                  {b.value.toLocaleString('en-US')} · {pct(b.value)}%
                </span>
              </div>
              <div className="mt-1 h-2 overflow-hidden rounded-full bg-white/5">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[var(--brand)] to-[var(--accent)] transition-[width] duration-700"
                  style={{ width: `${pct(b.value)}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </Frame>
  );
}

/* ── Click-to-WhatsApp lead journey ─────────────────────────────────────── */

const journey = [
  { id: 'ad', icon: Megaphone, title: 'Sees your ad', detail: 'A Facebook or Instagram ad with a "Send message" button.' },
  { id: 'chat', icon: MessageCircle, title: 'Opens a chat', detail: 'WhatsApp opens with a pre-filled first message, so they just tap send.' },
  { id: 'qualify', icon: Users, title: 'Gets qualified', detail: 'Two quick questions tag the lead with the ad it came from and what they need.' },
  { id: 'booked', icon: CalendarCheck, title: 'Books a call', detail: 'They pick a time slot in the chat, and your team is notified.' },
];

export function LeadJourneyMockup() {
  const { step, restart } = useSequence(journey.length, 1400);
  const [picked, setPicked] = useState<number | null>(null);
  const active = picked ?? step;

  return (
    <Frame label="Lead journey">
      <ol className="grid gap-2 sm:grid-cols-4">
        {journey.map((j, i) => {
          const Icon = j.icon;
          const on = i <= active;
          return (
            <li key={j.id}>
              <button
                type="button"
                onClick={() => setPicked(i)}
                aria-pressed={i === active}
                className={`ds-focus-ring flex w-full flex-col items-center gap-2 rounded-xl border px-2 py-3 text-center transition-colors ${
                  i === active
                    ? 'border-[var(--brand-65)] bg-[var(--brand-12)]'
                    : on
                      ? 'border-[var(--ds-border-strong)]'
                      : 'border-[var(--ds-border)] opacity-50'
                }`}
              >
                <span
                  className={`flex h-9 w-9 items-center justify-center rounded-full ${
                    on ? 'bg-[#25d366] text-[#0b141a]' : 'bg-white/5 text-[var(--ds-text-muted)]'
                  }`}
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="text-[11px] font-bold text-[var(--ds-text-primary)]">{j.title}</span>
              </button>
            </li>
          );
        })}
      </ol>
      <div className="mt-4 flex items-start justify-between gap-3 rounded-xl border border-[var(--ds-border)] p-3" aria-live="polite">
        <p className="text-xs leading-relaxed text-[var(--ds-text-secondary)]">
          <span className="font-bold text-[var(--ds-text-primary)]">
            Step {active + 1}: {journey[active].title}.
          </span>{' '}
          {journey[active].detail}
        </p>
        <button
          type="button"
          onClick={() => {
            setPicked(null);
            restart();
          }}
          aria-label="Replay the journey"
          className="ds-focus-ring shrink-0 rounded-full p-1 text-[var(--ds-text-muted)] hover:text-[var(--ds-text-primary)]"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>
    </Frame>
  );
}

/* ── Chatbot with clickable quick replies ───────────────────────────────── */

const botAnswers: Record<string, string> = {
  'See prices': 'Our packages start at ৳1,200. Want me to send the full price list?',
  'Delivery time': 'Inside Dhaka: 1–2 days. Outside Dhaka: 3–5 days. Cash on delivery is available.',
  'Talk to a person': 'Sure! I’ve passed you to our sales team. Someone will reply within a few minutes.',
};

interface ChatMessage {
  from: 'in' | 'out';
  text: string;
}

export function ChatbotMockup() {
  const [thread, setThread] = useState<ChatMessage[]>([
    { from: 'in', text: 'Hi 👋 I’m the shop assistant. What can I help you with?' },
  ]);
  const options = Object.keys(botAnswers);

  const ask = (q: string) =>
    setThread((t) => {
      const next: ChatMessage[] = [...t, { from: 'out', text: q }, { from: 'in', text: botAnswers[q] }];
      return next.slice(-5);
    });

  return (
    <Frame label="WhatsApp chatbot">
      <div className={`overflow-hidden rounded-xl ${chatBg}`}>
        <ChatHeader name="Shop Assistant" status="Replies instantly · 24/7" />
        <div className="min-h-[180px] space-y-2 p-3" aria-live="polite">
          {thread.map((m, i) => (
            <Bubble key={i} from={m.from}>
              {m.text}
            </Bubble>
          ))}
        </div>
        <div className="flex flex-wrap gap-1.5 border-t border-white/5 p-3">
          {options.map((o) => (
            <button
              key={o}
              type="button"
              onClick={() => ask(o)}
              className="ds-focus-ring rounded-full border border-[#53bdeb]/40 px-3 py-1.5 text-[11px] font-semibold text-[#53bdeb] transition-colors hover:bg-[#53bdeb]/10"
            >
              {o}
            </button>
          ))}
        </div>
      </div>
      <p className="mt-2 text-[11px] text-[var(--ds-text-muted)]">Tap a quick reply to try it.</p>
    </Frame>
  );
}

/* ── Workflow builder ───────────────────────────────────────────────────── */

const flow = [
  { id: 'trigger', kind: 'Trigger', title: 'New lead from an ad', detail: 'Starts whenever someone messages you from a Click-to-WhatsApp ad.', icon: Zap },
  { id: 'welcome', kind: 'Message', title: 'Welcome + menu', detail: 'Sends a greeting with buttons: “See products” and “Talk to sales”.', icon: MessageCircle },
  { id: 'branch', kind: 'Button', title: 'Did they tap “See products”?', detail: 'Splits the journey based on the button the customer taps.', icon: Check },
  { id: 'catalog', kind: 'If yes', title: 'Send the catalog', detail: 'Shares your product catalog so they can browse and order in the chat.', icon: ShoppingCart },
  { id: 'followup', kind: 'If no', title: 'Follow up in 2 days', detail: 'Waits two days, then sends a reminder with a limited-time offer.', icon: Clock },
  { id: 'handover', kind: 'Hand over', title: 'Assign to the sales team', detail: 'Routes the chat to the next available agent with the full history.', icon: Users },
];

function FlowArrow() {
  return <ArrowDown className="mx-auto my-1 h-3.5 w-3.5 text-[var(--ds-text-muted)]" aria-hidden="true" />;
}

function FlowNode({ id, activeId, onSelect }: { id: string; activeId: string; onSelect: (id: string) => void }) {
  const n = flow.find((f) => f.id === id) ?? flow[0];
  const Icon = n.icon;
  const on = n.id === activeId;
  return (
      <button
        type="button"
        onClick={() => onSelect(n.id)}
        onMouseEnter={() => onSelect(n.id)}
        aria-pressed={on}
        className={`ds-focus-ring flex w-full items-center gap-2.5 rounded-xl border px-3 py-2.5 text-left transition-colors ${
          on ? 'border-[var(--brand-65)] bg-[var(--brand-12)]' : 'border-[var(--ds-border)] hover:border-[var(--ds-border-strong)]'
        }`}
      >
        <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg ${on ? 'bg-[var(--brand)] text-white' : 'bg-white/5 text-[var(--ds-text-muted)]'}`}>
          <Icon className="h-3.5 w-3.5" aria-hidden="true" />
        </span>
        <span className="min-w-0">
          <span className="block text-[10px] font-bold uppercase tracking-wider text-[var(--ds-text-muted)]">{n.kind}</span>
          <span className="block truncate text-xs font-semibold text-[var(--ds-text-primary)]">{n.title}</span>
        </span>
      </button>
  );
}

export function WorkflowMockup() {
  const [activeId, setActiveId] = useState(flow[0].id);
  const active = flow.find((f) => f.id === activeId) ?? flow[0];
  const node = (id: string) => <FlowNode id={id} activeId={activeId} onSelect={setActiveId} />;

  return (
    <Frame label="Workflow builder">
      <div className="mx-auto max-w-sm">
        {node('trigger')}
        <FlowArrow />
        {node('welcome')}
        <FlowArrow />
        {node('branch')}
        <div className="mt-2 grid grid-cols-2 gap-2">
          {node('catalog')}
          {node('followup')}
        </div>
        <FlowArrow />
        {node('handover')}
      </div>
      <p className="mt-4 rounded-xl border border-[var(--ds-border)] p-3 text-xs leading-relaxed text-[var(--ds-text-secondary)]" aria-live="polite">
        <span className="font-bold text-[var(--ds-text-primary)]">{active.title}.</span> {active.detail}
      </p>
    </Frame>
  );
}

/* ── Catalog in chat with a working cart ────────────────────────────────── */

const products = [
  { id: 'p1', name: 'Cotton panjabi', price: 2450, swatch: 'from-[#2f8fff] to-[#1d4ed8]' },
  { id: 'p2', name: 'Printed kurti', price: 1850, swatch: 'from-[#ff8a3d] to-[#e0457b]' },
  { id: 'p3', name: 'Silk scarf', price: 950, swatch: 'from-[#78e6bb] to-[#0ea5a4]' },
];

export function CatalogMockup() {
  const [cart, setCart] = useState<Record<string, number>>({});
  const [sent, setSent] = useState(false);
  const count = Object.values(cart).reduce((a, b) => a + b, 0);
  const total = products.reduce((sum, p) => sum + (cart[p.id] ?? 0) * p.price, 0);
  const change = (id: string, d: number) => {
    setSent(false);
    setCart((c) => ({ ...c, [id]: Math.max(0, (c[id] ?? 0) + d) }));
  };

  return (
    <Frame label="Catalog in chat">
      <div className={`overflow-hidden rounded-xl ${chatBg}`}>
        <ChatHeader name="Your Brand" status="Catalog · 3 items" />
        <ul className="grid grid-cols-3 gap-2 p-3">
          {products.map((p) => {
            const qty = cart[p.id] ?? 0;
            return (
              <li key={p.id} className="rounded-lg bg-[#1f2c34] p-2">
                <div className={`aspect-square rounded-md bg-gradient-to-br ${p.swatch}`} aria-hidden="true" />
                <p className="mt-1.5 truncate text-[11px] font-semibold text-white">{p.name}</p>
                <p className="text-[11px] text-white/60">৳{p.price.toLocaleString('en-US')}</p>
                <div className="mt-1.5 flex items-center justify-between rounded-md bg-black/30">
                  <button type="button" onClick={() => change(p.id, -1)} aria-label={`Remove one ${p.name}`} className="ds-focus-ring p-1.5 text-white/70 hover:text-white">
                    <Minus className="h-3 w-3" aria-hidden="true" />
                  </button>
                  <span className="text-[11px] font-bold tabular-nums text-white">{qty}</span>
                  <button type="button" onClick={() => change(p.id, 1)} aria-label={`Add one ${p.name}`} className="ds-focus-ring p-1.5 text-[#25d366] hover:text-white">
                    <Plus className="h-3 w-3" aria-hidden="true" />
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
        <div className="flex items-center justify-between gap-2 border-t border-white/5 p-3" aria-live="polite">
          <p className="flex items-center gap-1.5 text-xs text-white/80">
            <ShoppingCart className="h-3.5 w-3.5" aria-hidden="true" />
            {count} item{count === 1 ? '' : 's'} · <span className="font-bold text-white">৳{total.toLocaleString('en-US')}</span>
          </p>
          <button
            type="button"
            disabled={count === 0}
            onClick={() => setSent(true)}
            className="ds-focus-ring flex items-center gap-1 rounded-full bg-[#25d366] px-3 py-1.5 text-[11px] font-bold text-[#0b141a] transition-opacity disabled:opacity-40"
          >
            {sent ? <CheckCheck className="h-3.5 w-3.5" aria-hidden="true" /> : null}
            {sent ? 'Order sent' : 'Send order'}
          </button>
        </div>
      </div>
      <p className="mt-2 text-[11px] text-[var(--ds-text-muted)]">Use + and − to build an order.</p>
    </Frame>
  );
}

/* ── Campaign analytics dashboard ───────────────────────────────────────── */

const reportTabs = {
  broadcasts: {
    label: 'Broadcasts',
    stats: [
      { label: 'Contacts', value: '6,850' },
      { label: 'Sent', value: '97%' },
      { label: 'Read', value: '71%' },
    ],
    rows: [
      { name: 'Eid offer', status: 'Completed', targeted: 4200, sent: 4116, delivered: 4020 },
      { name: 'New arrivals', status: 'Completed', targeted: 1350, sent: 1338, delivered: 1310 },
      { name: 'Payment reminder', status: 'Scheduled', targeted: 1300, sent: 0, delivered: 0 },
    ],
  },
  ads: {
    label: 'Click-to-WhatsApp ads',
    stats: [
      { label: 'Chats started', value: '1,240' },
      { label: 'Qualified', value: '58%' },
      { label: 'Cost per chat', value: '৳14' },
    ],
    rows: [
      { name: 'Eid collection ad', status: 'Active', targeted: 820, sent: 612, delivered: 488 },
      { name: 'Free delivery ad', status: 'Active', targeted: 420, sent: 301, delivered: 232 },
      { name: 'Winter launch ad', status: 'Paused', targeted: 0, sent: 0, delivered: 0 },
    ],
  },
} as const;

type ReportTab = keyof typeof reportTabs;

export function AnalyticsMockup() {
  const [tab, setTab] = useState<ReportTab>('broadcasts');
  const data = reportTabs[tab];
  const cols = tab === 'broadcasts' ? ['Targeted', 'Sent', 'Delivered'] : ['Chats', 'Replied', 'Qualified'];

  return (
    <Frame label="Campaign reports">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm font-bold text-[var(--ds-text-primary)]">WhatsApp campaigns</p>
        <div role="tablist" aria-label="Report type" className="flex gap-1 rounded-full border border-[var(--ds-border)] p-1">
          {(Object.keys(reportTabs) as ReportTab[]).map((k) => (
            <button
              key={k}
              role="tab"
              type="button"
              aria-selected={k === tab}
              onClick={() => setTab(k)}
              className={`ds-focus-ring rounded-full px-3 py-1 text-[11px] font-semibold transition-colors ${
                k === tab ? 'bg-[var(--brand)] text-[var(--ds-text-on-brand)]' : 'text-[var(--ds-text-secondary)] hover:text-[var(--ds-text-primary)]'
              }`}
            >
              {reportTabs[k].label}
            </button>
          ))}
        </div>
      </div>

      <dl className="mt-4 grid grid-cols-3 gap-2">
        {data.stats.map((s) => (
          <div key={s.label} className="ds-glass flex flex-col-reverse rounded-xl px-3 py-2.5">
            <dt className="text-[11px] text-[var(--ds-text-secondary)]">{s.label}</dt>
            <dd className="text-lg font-extrabold tabular-nums text-[var(--ds-text-primary)]">{s.value}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-4 overflow-x-auto">
        <table className="w-full min-w-[420px] text-left text-xs">
          <thead>
            <tr className="border-b border-[var(--ds-border-strong)] text-[10px] uppercase tracking-wider text-[var(--ds-text-muted)]">
              <th scope="col" className="py-2 pr-2 font-bold">Campaign</th>
              <th scope="col" className="px-2 py-2 font-bold">Status</th>
              {cols.map((c) => (
                <th key={c} scope="col" className="px-2 py-2 text-right font-bold">{c}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.rows.map((r) => (
              <tr key={r.name} className="border-b border-[var(--ds-border)] last:border-0">
                <th scope="row" className="py-2.5 pr-2 font-semibold text-[var(--ds-text-primary)]">{r.name}</th>
                <td className="px-2 py-2.5">
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                      r.status === 'Completed' || r.status === 'Active'
                        ? 'bg-[#25d366]/15 text-[#5ee39a]'
                        : 'bg-white/5 text-[var(--ds-text-muted)]'
                    }`}
                  >
                    {r.status}
                  </span>
                </td>
                {[r.targeted, r.sent, r.delivered].map((v, i) => (
                  <td key={i} className="px-2 py-2.5 text-right tabular-nums text-[var(--ds-text-secondary)]">
                    {v ? v.toLocaleString('en-US') : '—'}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Frame>
  );
}
