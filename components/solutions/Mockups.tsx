'use client';

/**
 * Renders a MockupSpec (content/solution-pages/types.ts) as an interactive
 * product illustration. Every name and number comes from the page's content
 * file, is sample data, and is labelled as such by <Frame>.
 */

import React, { useState } from 'react';
import {
  Check,
  CheckCheck,
  Clock,
  Eye,
  EyeOff,
  Minus,
  Plus,
  RotateCcw,
  Send,
  Sparkles,
  UserRound,
} from 'lucide-react';
import type { ChatLine, MockupSpec } from '@/content/solution-pages/types';
import { solutionIcons } from './icons';
import { Bubble, ChatHeader, Frame, chatBg, useSequence } from './mockup-kit';

type SpecOf<K extends MockupSpec['kind']> = Extract<MockupSpec, { kind: K }>;

const fmt = (n: number) => n.toLocaleString('en-US');

function Pill({
  active,
  onClick,
  children,
  ...rest
}: { active: boolean; onClick: () => void; children: React.ReactNode } & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`ds-focus-ring rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${
        active
          ? 'bg-[var(--brand)] text-[var(--ds-text-on-brand)]'
          : 'border border-[var(--ds-border)] text-[var(--ds-text-secondary)] hover:text-[var(--ds-text-primary)]'
      }`}
      {...rest}
    >
      {children}
    </button>
  );
}

function ReplayButton({ onClick, label = 'Replay the animation' }: { onClick: () => void; label?: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="ds-focus-ring shrink-0 rounded-full p-1 text-[var(--ds-text-muted)] hover:text-[var(--ds-text-primary)]"
    >
      <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
    </button>
  );
}

function Thread({ messages, shown = messages.length }: { messages: ChatLine[]; shown?: number }) {
  return (
    <div className="space-y-2 p-3" aria-live="polite">
      {messages.map((m, i) => (
        <Bubble key={i} from={m.from} show={i < shown}>
          {m.text}
        </Bubble>
      ))}
    </div>
  );
}

/* ── Chat that plays out message by message ─────────────────────────────── */

function ChatScene({ spec }: { spec: SpecOf<'chatScene'> }) {
  const steps = spec.messages.length + 1;
  const { step, restart } = useSequence(steps, 1100);
  const done = step === steps - 1;

  const chat = (
    <div className={`overflow-hidden rounded-xl ${chatBg}`}>
      <ChatHeader name={spec.business} status={spec.status} />
      <Thread messages={spec.messages} shown={step} />
    </div>
  );

  return (
    <Frame label={spec.label}>
      {spec.ad ? (
        <div className="grid gap-4 sm:grid-cols-[1fr_1.15fr] sm:items-center">
          <div className="rounded-xl border border-[var(--ds-border)] bg-[var(--surface-1)] p-3">
            <p className="text-[10px] text-[var(--ds-text-muted)]">Sponsored · Facebook &amp; Instagram</p>
            <div className="mt-2 flex aspect-[4/3] items-end rounded-lg bg-gradient-to-br from-[#ff8a3d] via-[#e0457b] to-[#2f8fff] p-3">
              <p className="text-sm font-extrabold leading-tight text-white">
                {spec.ad.headline}
                <br />
                {spec.ad.sub}
              </p>
            </div>
            <button
              type="button"
              onClick={restart}
              className="ds-focus-ring mt-3 w-full rounded-lg bg-[#25d366] px-3 py-2 text-xs font-bold text-[#0b141a] transition-transform active:scale-95"
            >
              {spec.ad.button}
            </button>
          </div>
          {chat}
        </div>
      ) : (
        chat
      )}

      {spec.chips && (
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {spec.chips.map((c, i) => (
            <div
              key={c.label}
              className={`ds-glass rounded-xl px-3 py-2.5 transition-opacity duration-500 ${
                done || i === 0 ? 'opacity-100' : 'opacity-40'
              } ${spec.chips!.length % 2 === 1 && i === spec.chips!.length - 1 ? 'sm:col-span-2' : ''}`}
            >
              <p className="text-[11px] text-[var(--ds-text-muted)]">{c.label}</p>
              <p className="mt-0.5 flex items-center gap-1.5 text-sm font-bold text-[var(--ds-text-primary)]">
                {done && <Check className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />}
                {c.value}
              </p>
            </div>
          ))}
        </div>
      )}

      {spec.counters && (
        <div className="mt-4 grid grid-cols-2 gap-3">
          {spec.counters.map((c) => (
            <div key={c.label} className="ds-glass rounded-xl px-3 py-2.5">
              <p className="text-lg font-extrabold tabular-nums text-[var(--ds-text-primary)]">
                {fmt(c.values[Math.min(step, c.values.length - 1)])}
              </p>
              <p className="text-[11px] text-[var(--ds-text-secondary)]">{c.label}</p>
            </div>
          ))}
        </div>
      )}

      <div className="absolute bottom-3 left-3 sm:bottom-4 sm:left-4">
        <ReplayButton onClick={restart} />
      </div>
    </Frame>
  );
}

/* ── Chatbot with quick replies ─────────────────────────────────────────── */

function QuickReplyBot({ spec }: { spec: SpecOf<'quickReplyBot'> }) {
  const [thread, setThread] = useState<ChatLine[]>([{ from: 'in', text: spec.greeting }]);

  const ask = (question: string, answer: string) =>
    setThread((t) => {
      const next: ChatLine[] = [...t, { from: 'out', text: question }, { from: 'in', text: answer }];
      return next.slice(-5);
    });

  return (
    <Frame label={spec.label}>
      <div className={`overflow-hidden rounded-xl ${chatBg}`}>
        <ChatHeader name={spec.business} status={spec.status} />
        <div className="min-h-[190px]">
          <Thread messages={thread} />
        </div>
        <div className="flex flex-wrap gap-1.5 border-t border-white/5 p-3">
          {spec.answers.map((a) => (
            <button
              key={a.question}
              type="button"
              onClick={() => ask(a.question, a.answer)}
              className="ds-focus-ring rounded-full border border-[#53bdeb]/40 px-3 py-1.5 text-[11px] font-semibold text-[#53bdeb] transition-colors hover:bg-[#53bdeb]/10"
            >
              {a.question}
            </button>
          ))}
        </div>
      </div>
      <p className="mt-2 text-[11px] text-[var(--ds-text-muted)]">Tap a quick reply to try it.</p>
    </Frame>
  );
}

/* ── Broadcast with audience segments ───────────────────────────────────── */

function Broadcast({ spec }: { spec: SpecOf<'broadcast'> }) {
  const [idx, setIdx] = useState(0);
  const seg = spec.segments[idx];
  const pct = (n: number) => Math.round((n / seg.targeted) * 100);
  const bars = [
    { label: 'Sent', value: seg.sent },
    { label: 'Read', value: seg.read },
    { label: 'Clicked', value: seg.clicks },
  ];

  return (
    <Frame label={spec.label}>
      <div role="tablist" aria-label="Audience segment" className="flex flex-wrap gap-1.5">
        {spec.segments.map((s, i) => (
          <Pill key={s.label} role="tab" aria-selected={i === idx} active={i === idx} onClick={() => setIdx(i)}>
            {s.label}
          </Pill>
        ))}
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <div className={`overflow-hidden rounded-xl ${chatBg} p-3`}>
          <div className="rounded-xl bg-[#1f2c34] p-2.5">
            <div className="flex aspect-[16/9] items-center justify-center rounded-lg bg-gradient-to-br from-[#2f8fff] to-[#78e6bb] px-3 text-center text-sm font-extrabold text-white">
              {spec.imageText}
            </div>
            <p className="mt-2 text-xs leading-relaxed text-white/90">{spec.message}</p>
            <div className="mt-2 grid grid-cols-2 gap-1.5">
              {spec.buttons.map((b) => (
                <span key={b} className="rounded-md border border-white/10 py-1.5 text-center text-[11px] font-semibold text-[#53bdeb]">
                  {b}
                </span>
              ))}
            </div>
          </div>
          <p className="mt-2 flex items-center justify-end gap-1 text-[10px] text-white/50">
            <Clock className="h-3 w-3" aria-hidden="true" /> {spec.schedule}
          </p>
        </div>

        <div className="space-y-3" aria-live="polite">
          <p className="text-xs text-[var(--ds-text-secondary)]">
            <span className="font-bold text-[var(--ds-text-primary)]">{fmt(seg.targeted)}</span> contacts targeted
          </p>
          {bars.map((b) => (
            <div key={b.label}>
              <div className="flex justify-between text-xs">
                <span className="text-[var(--ds-text-secondary)]">{b.label}</span>
                <span className="font-bold tabular-nums text-[var(--ds-text-primary)]">
                  {fmt(b.value)} · {pct(b.value)}%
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

/* ── Step-by-step journey ───────────────────────────────────────────────── */

const stepCols: Record<number, string> = {
  3: 'grid-cols-3',
  4: 'grid-cols-2 sm:grid-cols-4',
  5: 'grid-cols-3 sm:grid-cols-5',
};

function Stepper({ spec }: { spec: SpecOf<'stepper'> }) {
  const { step, restart } = useSequence(spec.steps.length, 1400);
  const [picked, setPicked] = useState<number | null>(null);
  const active = picked ?? step;
  const current = spec.steps[active];

  return (
    <Frame label={spec.label}>
      <ol className={`grid gap-2 ${stepCols[spec.steps.length] ?? 'grid-cols-2 sm:grid-cols-4'}`}>
        {spec.steps.map((s, i) => {
          const Icon = solutionIcons[s.icon];
          const on = i <= active;
          return (
            <li key={s.title}>
              <button
                type="button"
                onClick={() => setPicked(i)}
                aria-pressed={i === active}
                className={`ds-focus-ring flex h-full w-full flex-col items-center gap-2 rounded-xl border px-2 py-3 text-center transition-colors ${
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
                <span className="text-[11px] font-bold leading-tight text-[var(--ds-text-primary)]">{s.title}</span>
              </button>
            </li>
          );
        })}
      </ol>
      <div className="mt-4 flex items-start justify-between gap-3 rounded-xl border border-[var(--ds-border)] p-3" aria-live="polite">
        <p className="text-xs leading-relaxed text-[var(--ds-text-secondary)]">
          <span className="font-bold text-[var(--ds-text-primary)]">
            Step {active + 1}: {current.title}.
          </span>{' '}
          {current.detail}
        </p>
        <ReplayButton
          label="Replay the steps"
          onClick={() => {
            setPicked(null);
            restart();
          }}
        />
      </div>
    </Frame>
  );
}

/* ── Catalog and cart in the chat ───────────────────────────────────────── */

function Catalog({ spec }: { spec: SpecOf<'catalog'> }) {
  const [qty, setQty] = useState<number[]>(() => spec.products.map(() => 0));
  const [sent, setSent] = useState(false);
  const items = qty.reduce((a, b) => a + b, 0);
  const total = spec.products.reduce((sum, p, i) => sum + p.price * qty[i], 0);

  const change = (i: number, d: number) => {
    setSent(false);
    setQty((q) => q.map((v, j) => (j === i ? Math.max(0, Math.min(9, v + d)) : v)));
  };

  return (
    <Frame label={spec.label}>
      <div className={`overflow-hidden rounded-xl ${chatBg}`}>
        <ChatHeader name={spec.business} status={`Catalog · ${spec.products.length} items`} />
        <ul className="space-y-2 p-3">
          {spec.products.map((p, i) => (
            <li key={p.name} className="flex items-center gap-3 rounded-xl bg-[#1f2c34] p-2.5">
              <span className="h-11 w-11 shrink-0 rounded-lg" style={{ background: p.swatch }} aria-hidden="true" />
              <div className="min-w-0 flex-1">
                <p className="truncate text-xs font-bold text-white">{p.name}</p>
                <p className="text-[11px] text-white/60">৳{fmt(p.price)}</p>
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => change(i, -1)}
                  aria-label={`Remove one ${p.name}`}
                  className="ds-focus-ring flex h-7 w-7 items-center justify-center rounded-full border border-white/15 text-white/80 hover:bg-white/10"
                >
                  <Minus className="h-3 w-3" aria-hidden="true" />
                </button>
                <span className="w-4 text-center text-xs font-bold tabular-nums text-white">{qty[i]}</span>
                <button
                  type="button"
                  onClick={() => change(i, 1)}
                  aria-label={`Add one ${p.name}`}
                  className="ds-focus-ring flex h-7 w-7 items-center justify-center rounded-full bg-[#25d366] text-[#0b141a] hover:bg-[#25d366]/90"
                >
                  <Plus className="h-3 w-3" aria-hidden="true" />
                </button>
              </div>
            </li>
          ))}
        </ul>
        <div className="flex items-center justify-between gap-3 border-t border-white/5 p-3" aria-live="polite">
          <p className="text-xs text-white/70">
            {items} {items === 1 ? 'item' : 'items'} · <span className="font-bold text-white">৳{fmt(total)}</span>
          </p>
          <button
            type="button"
            disabled={items === 0}
            onClick={() => setSent(true)}
            className="ds-focus-ring rounded-full bg-[#25d366] px-3.5 py-1.5 text-[11px] font-bold text-[#0b141a] disabled:opacity-40"
          >
            Send order
          </button>
        </div>
        {sent && (
          <div className="px-3 pb-3">
            <Bubble from="in">
              Order received ✅ {items} {items === 1 ? 'item' : 'items'}, ৳{fmt(total)}. We&apos;ll confirm delivery shortly.
            </Bubble>
          </div>
        )}
      </div>
      <p className="mt-2 text-[11px] text-[var(--ds-text-muted)]">Add products to try it.</p>
    </Frame>
  );
}

/* ── Report with tabs ───────────────────────────────────────────────────── */

function Analytics({ spec }: { spec: SpecOf<'analytics'> }) {
  const [idx, setIdx] = useState(0);
  const tab = spec.tabs[idx];

  return (
    <Frame label={spec.label}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm font-bold text-[var(--ds-text-primary)]">{spec.title}</p>
        <div role="tablist" aria-label="Report" className="flex flex-wrap gap-1.5">
          {spec.tabs.map((t, i) => (
            <Pill key={t.label} role="tab" aria-selected={i === idx} active={i === idx} onClick={() => setIdx(i)}>
              {t.label}
            </Pill>
          ))}
        </div>
      </div>
      <div className="mt-4 grid grid-cols-3 gap-2" aria-live="polite">
        {tab.stats.map((s) => (
          <div key={s.label} className="ds-glass rounded-xl px-3 py-2.5">
            <p className="text-base font-extrabold tabular-nums text-[var(--ds-text-primary)] sm:text-lg">{s.value}</p>
            <p className="text-[11px] text-[var(--ds-text-secondary)]">{s.label}</p>
          </div>
        ))}
      </div>
      <div className="mt-4 overflow-x-auto">
        <table className="w-full min-w-[420px] text-left text-xs">
          <thead>
            <tr className="text-[var(--ds-text-muted)]">
              <th className="py-2 pr-2 font-semibold">Name</th>
              <th className="py-2 pr-2 font-semibold">Status</th>
              {tab.columns.map((c) => (
                <th key={c} className="py-2 pr-2 text-right font-semibold">
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {tab.rows.map((r) => (
              <tr key={r.name} className="border-t border-[var(--ds-border)]">
                <td className="py-2.5 pr-2 font-semibold text-[var(--ds-text-primary)]">{r.name}</td>
                <td className="py-2.5 pr-2">
                  <span className="rounded-full bg-[var(--accent-12)] px-2 py-0.5 text-[10px] font-semibold text-[var(--accent-hover)]">
                    {r.status}
                  </span>
                </td>
                {r.values.map((v, i) => (
                  <td key={i} className="py-2.5 pr-2 text-right tabular-nums text-[var(--ds-text-secondary)]">
                    {fmt(v)}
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

/* ── Shared inbox with assignment ───────────────────────────────────────── */

function SharedInbox({ spec }: { spec: SpecOf<'sharedInbox'> }) {
  const [selected, setSelected] = useState(0);
  const [owners, setOwners] = useState<(string | null)[]>(() => spec.chats.map(() => null));
  const chat = spec.chats[selected];
  const owner = owners[selected];

  return (
    <Frame label={spec.label}>
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm font-bold text-[var(--ds-text-primary)]">Team inbox</p>
        <div className="flex -space-x-2">
          {spec.agents.map((a) => (
            <span
              key={a}
              title={a}
              className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-[var(--surface-1)] bg-[var(--brand-12)] text-[10px] font-bold text-[var(--brand-hover)]"
            >
              {a[0]}
            </span>
          ))}
        </div>
      </div>
      <div className="mt-3 grid gap-3 sm:grid-cols-[1fr_1fr]">
        <ul className="space-y-1.5">
          {spec.chats.map((c, i) => (
            <li key={c.name}>
              <button
                type="button"
                onClick={() => setSelected(i)}
                aria-pressed={i === selected}
                className={`ds-focus-ring w-full rounded-xl border p-2.5 text-left transition-colors ${
                  i === selected ? 'border-[var(--brand-65)] bg-[var(--brand-12)]' : 'border-[var(--ds-border)] hover:bg-white/5'
                }`}
              >
                <span className="flex items-center justify-between gap-2">
                  <span className="truncate text-xs font-bold text-[var(--ds-text-primary)]">{c.name}</span>
                  <span className="shrink-0 text-[10px] text-[var(--ds-text-muted)]">{c.time}</span>
                </span>
                <span className="mt-0.5 block truncate text-[11px] text-[var(--ds-text-secondary)]">{c.preview}</span>
                <span className="mt-1.5 flex flex-wrap gap-1">
                  <span className="rounded-full bg-[var(--accent-12)] px-2 py-0.5 text-[10px] font-semibold text-[var(--accent-hover)]">
                    {c.tag}
                  </span>
                  <span className="rounded-full border border-[var(--ds-border)] px-2 py-0.5 text-[10px] text-[var(--ds-text-muted)]">
                    {owners[i] ? `Assigned · ${owners[i]}` : 'Unassigned'}
                  </span>
                </span>
              </button>
            </li>
          ))}
        </ul>
        <div className={`flex flex-col overflow-hidden rounded-xl ${chatBg}`}>
          <ChatHeader name={chat.name} status={owner ? `Assigned to ${owner}` : 'Waiting for an agent'} />
          <div className="flex-1 p-3">
            <Bubble from="in">{chat.preview}</Bubble>
          </div>
          <div className="border-t border-white/5 p-3" aria-live="polite">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-white/50">Assign to</p>
            <div className="mt-1.5 flex flex-wrap gap-1.5">
              {spec.agents.map((a) => (
                <button
                  key={a}
                  type="button"
                  onClick={() => setOwners((o) => o.map((v, j) => (j === selected ? a : v)))}
                  aria-pressed={owner === a}
                  className={`ds-focus-ring rounded-full px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                    owner === a ? 'bg-[#25d366] text-[#0b141a]' : 'border border-white/15 text-white/80 hover:bg-white/10'
                  }`}
                >
                  {a}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Frame>
  );
}

/* ── Automatic follow-up ────────────────────────────────────────────────── */

function FollowUp({ spec }: { spec: SpecOf<'followUp'> }) {
  const [idx, setIdx] = useState(0);
  const delay = spec.delays[idx];

  return (
    <Frame label={spec.label}>
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-xs font-semibold text-[var(--ds-text-secondary)]">If there&apos;s no reply, follow up after</span>
        {spec.delays.map((d, i) => (
          <Pill key={d.label} active={i === idx} onClick={() => setIdx(i)} aria-pressed={i === idx}>
            {d.label}
          </Pill>
        ))}
      </div>
      <div className={`mt-4 overflow-hidden rounded-xl ${chatBg}`}>
        <ChatHeader name={spec.contact} status="Last seen recently" />
        <div className="space-y-2 p-3" aria-live="polite">
          <Bubble from="out">{spec.lastMessage}</Bubble>
          <p className="flex items-center justify-center gap-1.5 py-1 text-[10px] font-semibold text-white/50">
            <Clock className="h-3 w-3" aria-hidden="true" /> No reply · {delay.label} later
          </p>
          <Bubble key={idx} from="out">
            {delay.message}
          </Bubble>
          <p className="flex items-center justify-end gap-1 text-[10px] text-[#53bdeb]">
            <CheckCheck className="h-3 w-3" aria-hidden="true" /> Sent automatically
          </p>
        </div>
      </div>
    </Frame>
  );
}

/* ── Chats sorted by AI-detected intent ─────────────────────────────────── */

const toneClass = {
  hot: 'bg-[#ff6b4a]/15 text-[#ff8a70]',
  warm: 'bg-[#f5b942]/15 text-[#f5c96a]',
  cool: 'bg-[#53bdeb]/15 text-[#7ccff2]',
} as const;
const toneRank = { hot: 0, warm: 1, cool: 2 } as const;

function IntentBoard({ spec }: { spec: SpecOf<'intentBoard'> }) {
  const [filter, setFilter] = useState<string | null>(null);
  const [prioritise, setPrioritise] = useState(true);
  const intentOf = (id: string) => spec.intents.find((i) => i.id === id) ?? spec.intents[0];

  let chats = spec.chats.filter((c) => !filter || c.intent === filter);
  if (prioritise) chats = [...chats].sort((a, b) => toneRank[intentOf(a.intent).tone] - toneRank[intentOf(b.intent).tone]);

  return (
    <Frame label={spec.label}>
      <div className="flex flex-wrap items-center gap-1.5">
        <Pill active={filter === null} onClick={() => setFilter(null)} aria-pressed={filter === null}>
          All
        </Pill>
        {spec.intents.map((i) => (
          <Pill key={i.id} active={filter === i.id} onClick={() => setFilter(i.id)} aria-pressed={filter === i.id}>
            {i.label}
          </Pill>
        ))}
      </div>
      <label className="mt-3 flex w-fit cursor-pointer items-center gap-2 text-xs text-[var(--ds-text-secondary)]">
        <input
          type="checkbox"
          checked={prioritise}
          onChange={(e) => setPrioritise(e.target.checked)}
          className="h-3.5 w-3.5 accent-[var(--brand)]"
        />
        Hottest leads first
      </label>
      <ul className="mt-3 space-y-2" aria-live="polite">
        {chats.map((c) => {
          const intent = intentOf(c.intent);
          return (
            <li key={c.name} className="flex items-start gap-3 rounded-xl border border-[var(--ds-border)] p-3">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/5 text-[var(--ds-text-muted)]">
                <UserRound className="h-4 w-4" aria-hidden="true" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-xs font-bold text-[var(--ds-text-primary)]">{c.name}</p>
                <p className="mt-0.5 text-[11px] leading-relaxed text-[var(--ds-text-secondary)]">“{c.message}”</p>
              </div>
              <span className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold ${toneClass[intent.tone]}`}>
                <Sparkles className="mr-1 inline h-2.5 w-2.5" aria-hidden="true" />
                {intent.label}
              </span>
            </li>
          );
        })}
      </ul>
    </Frame>
  );
}

/* ── Number masking: agent view vs admin view ───────────────────────────── */

function NumberMasking({ spec }: { spec: SpecOf<'numberMasking'> }) {
  const [admin, setAdmin] = useState(false);

  return (
    <Frame label={spec.label}>
      <div role="tablist" aria-label="View as" className="flex gap-1.5">
        <Pill role="tab" aria-selected={!admin} active={!admin} onClick={() => setAdmin(false)}>
          Agent view
        </Pill>
        <Pill role="tab" aria-selected={admin} active={admin} onClick={() => setAdmin(true)}>
          Admin view
        </Pill>
      </div>
      <div className={`mt-4 overflow-hidden rounded-xl ${chatBg}`}>
        <div className="flex items-center justify-between gap-3 bg-[#0b3b33] px-3 py-2.5">
          <div className="min-w-0">
            <p className="text-xs font-bold text-white">{spec.customer}</p>
            <p className="font-mono text-[11px] text-white/70" aria-live="polite">
              {admin ? spec.number : spec.masked}
            </p>
          </div>
          <span
            className={`flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold ${
              admin ? 'bg-white/10 text-white/80' : 'bg-[#25d366]/15 text-[#25d366]'
            }`}
          >
            {admin ? <Eye className="h-3 w-3" aria-hidden="true" /> : <EyeOff className="h-3 w-3" aria-hidden="true" />}
            {admin ? 'Visible to admins' : 'Number hidden'}
          </span>
        </div>
        <Thread messages={spec.messages} />
      </div>
      <p className="mt-2 text-[11px] text-[var(--ds-text-muted)]">
        {admin
          ? 'Admins can see the full number when they need it.'
          : 'Agents reply as usual but cannot see, copy or save the number.'}
      </p>
    </Frame>
  );
}

/* ── AI rewrite of a drafted reply ──────────────────────────────────────── */

function AiRewrite({ spec }: { spec: SpecOf<'aiRewrite'> }) {
  const [rewritten, setRewritten] = useState(false);

  return (
    <Frame label={spec.label}>
      <div className={`overflow-hidden rounded-xl ${chatBg} p-3`}>
        <p className="text-[10px] font-semibold uppercase tracking-wider text-white/50">
          {rewritten ? 'Rewritten by AI' : 'Your draft'}
        </p>
        <p
          key={String(rewritten)}
          className={`mt-2 rounded-xl p-3 text-xs leading-relaxed ${
            rewritten ? 'bg-[#005c4b] text-white' : 'bg-[#1f2c34] text-white/80'
          }`}
          aria-live="polite"
        >
          {rewritten ? spec.rewritten : spec.draft}
        </p>
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => setRewritten((r) => !r)}
            className="ds-focus-ring inline-flex items-center gap-1.5 rounded-full bg-[var(--brand)] px-3.5 py-1.5 text-[11px] font-bold text-[var(--ds-text-on-brand)]"
          >
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            {rewritten ? 'Show my draft' : 'Rewrite with AI'}
          </button>
          <span className="inline-flex items-center gap-1 text-[11px] text-white/50">
            <Send className="h-3 w-3" aria-hidden="true" /> You review before it&apos;s sent
          </span>
        </div>
      </div>
    </Frame>
  );
}

/* ── Train the AI on your own material ──────────────────────────────────── */

function AiTraining({ spec }: { spec: SpecOf<'aiTraining'> }) {
  const [on, setOn] = useState<boolean[]>(() => spec.sources.map((_, i) => i === 0));
  const score = Math.min(100, spec.sources.reduce((sum, s, i) => sum + (on[i] ? s.weight : 0), 0));
  const ready = score >= 60;

  return (
    <Frame label={spec.label}>
      <p className="text-xs font-semibold text-[var(--ds-text-secondary)]">Knowledge sources</p>
      <ul className="mt-2 grid gap-2 sm:grid-cols-2">
        {spec.sources.map((s, i) => {
          const Icon = solutionIcons[s.icon];
          return (
            <li key={s.label}>
              <button
                type="button"
                onClick={() => setOn((o) => o.map((v, j) => (j === i ? !v : v)))}
                aria-pressed={on[i]}
                className={`ds-focus-ring flex w-full items-center gap-2.5 rounded-xl border p-2.5 text-left transition-colors ${
                  on[i] ? 'border-[var(--brand-65)] bg-[var(--brand-12)]' : 'border-[var(--ds-border)] hover:bg-white/5'
                }`}
              >
                <Icon className="h-4 w-4 shrink-0 text-[var(--brand-hover)]" aria-hidden="true" />
                <span className="min-w-0 flex-1">
                  <span className="block text-xs font-bold text-[var(--ds-text-primary)]">{s.label}</span>
                  <span className="block truncate text-[10px] text-[var(--ds-text-muted)]">{s.detail}</span>
                </span>
                <span
                  className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
                    on[i] ? 'border-[var(--brand)] bg-[var(--brand)] text-white' : 'border-[var(--ds-border-strong)]'
                  }`}
                >
                  {on[i] && <Check className="h-3 w-3" aria-hidden="true" />}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
      <div className="mt-4">
        <div className="flex justify-between text-xs">
          <span className="text-[var(--ds-text-secondary)]">How well the AI knows your business</span>
          <span className="font-bold tabular-nums text-[var(--ds-text-primary)]">{score}%</span>
        </div>
        <div className="mt-1 h-2 overflow-hidden rounded-full bg-white/5">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[var(--brand)] to-[var(--accent)] transition-[width] duration-500"
            style={{ width: `${score}%` }}
          />
        </div>
      </div>
      <div className={`mt-4 overflow-hidden rounded-xl ${chatBg}`}>
        <div className="space-y-2 p-3" aria-live="polite">
          <Bubble from="out">{spec.question}</Bubble>
          <Bubble key={String(ready)} from="in">
            {ready ? spec.answer : "I'm not sure about that yet. Let me pass you to our team."}
          </Bubble>
        </div>
      </div>
      <p className="mt-2 text-[11px] text-[var(--ds-text-muted)]">Switch sources on and off to see the answer change.</p>
    </Frame>
  );
}

/* ── Book a slot in the chat ────────────────────────────────────────────── */

function SlotPicker({ spec }: { spec: SpecOf<'slotPicker'> }) {
  const [dayIdx, setDayIdx] = useState(0);
  const [slot, setSlot] = useState<string | null>(null);
  const day = spec.days[dayIdx];

  return (
    <Frame label={spec.label}>
      <div className={`overflow-hidden rounded-xl ${chatBg}`}>
        <ChatHeader name={spec.business} status="Booking assistant" />
        <div className="space-y-3 p-3">
          <Bubble from="in">{spec.prompt}</Bubble>
          <div role="tablist" aria-label="Day" className="flex flex-wrap gap-1.5">
            {spec.days.map((d, i) => (
              <button
                key={d.day}
                type="button"
                role="tab"
                aria-selected={i === dayIdx}
                onClick={() => {
                  setDayIdx(i);
                  setSlot(null);
                }}
                className={`ds-focus-ring rounded-lg px-3 py-1.5 text-[11px] font-semibold transition-colors ${
                  i === dayIdx ? 'bg-white/15 text-white' : 'text-white/60 hover:bg-white/5'
                }`}
              >
                {d.day}
              </button>
            ))}
          </div>
          <div className="grid grid-cols-3 gap-1.5">
            {day.slots.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setSlot(s)}
                aria-pressed={slot === s}
                className={`ds-focus-ring rounded-lg border py-2 text-[11px] font-semibold transition-colors ${
                  slot === s
                    ? 'border-[#25d366] bg-[#25d366] text-[#0b141a]'
                    : 'border-[#53bdeb]/40 text-[#53bdeb] hover:bg-[#53bdeb]/10'
                }`}
              >
                {s}
              </button>
            ))}
          </div>
          <div aria-live="polite" className="space-y-2">
            {slot && (
              <>
                <Bubble from="out">
                  {day.day}, {slot}
                </Bubble>
                <Bubble from="in">{spec.confirm.replace('{day}', day.day).replace('{slot}', slot)}</Bubble>
              </>
            )}
          </div>
        </div>
      </div>
      <p className="mt-2 text-[11px] text-[var(--ds-text-muted)]">Pick a day and a time to try it.</p>
    </Frame>
  );
}

/* ── Checklist that fills as items arrive ───────────────────────────────── */

function Checklist({ spec }: { spec: SpecOf<'checklist'> }) {
  const [done, setDone] = useState<boolean[]>(() => spec.items.map((_, i) => i < 2));
  const count = done.filter(Boolean).length;
  const pct = Math.round((count / spec.items.length) * 100);

  return (
    <Frame label={spec.label}>
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm font-bold text-[var(--ds-text-primary)]">{spec.title}</p>
        <span className="text-xs font-bold tabular-nums text-[var(--ds-text-secondary)]" aria-live="polite">
          {count} of {spec.items.length} received
        </span>
      </div>
      <div className="mt-2 h-2 overflow-hidden rounded-full bg-white/5">
        <div
          className="h-full rounded-full bg-gradient-to-r from-[var(--brand)] to-[var(--accent)] transition-[width] duration-500"
          style={{ width: `${pct}%` }}
        />
      </div>
      <ul className="mt-4 space-y-2">
        {spec.items.map((item, i) => (
          <li key={item.label}>
            <button
              type="button"
              onClick={() => setDone((d) => d.map((v, j) => (j === i ? !v : v)))}
              aria-pressed={done[i]}
              className={`ds-focus-ring flex w-full items-center gap-3 rounded-xl border p-2.5 text-left transition-colors ${
                done[i] ? 'border-[var(--brand-35)] bg-[var(--brand-12)]' : 'border-[var(--ds-border)] hover:bg-white/5'
              }`}
            >
              <span
                className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                  done[i] ? 'bg-[#25d366] text-[#0b141a]' : 'border border-[var(--ds-border-strong)]'
                }`}
              >
                {done[i] && <Check className="h-3 w-3" aria-hidden="true" />}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-xs font-bold text-[var(--ds-text-primary)]">{item.label}</span>
                <span className="block text-[11px] text-[var(--ds-text-muted)]">
                  {done[i] ? 'Received on WhatsApp' : item.detail}
                </span>
              </span>
            </button>
          </li>
        ))}
      </ul>
      <p className="mt-2 text-[11px] text-[var(--ds-text-muted)]">Tap an item to mark it received.</p>
    </Frame>
  );
}

/* ── One dashboard, many clients ────────────────────────────────────────── */

function ClientSwitcher({ spec }: { spec: SpecOf<'clientSwitcher'> }) {
  const [idx, setIdx] = useState(0);
  const client = spec.clients[idx];

  return (
    <Frame label={spec.label}>
      <div role="tablist" aria-label="Client" className="flex flex-wrap gap-1.5">
        {spec.clients.map((c, i) => (
          <Pill key={c.name} role="tab" aria-selected={i === idx} active={i === idx} onClick={() => setIdx(i)}>
            {c.name}
          </Pill>
        ))}
      </div>
      <div className="mt-4 rounded-xl border border-[var(--ds-border)] p-4" aria-live="polite">
        <p className="text-[11px] text-[var(--ds-text-muted)]">Next campaign</p>
        <p className="mt-0.5 text-sm font-bold text-[var(--ds-text-primary)]">{client.campaign}</p>
        <p className="mt-1 flex items-center gap-1.5 text-xs text-[var(--ds-text-secondary)]">
          <Clock className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" /> {client.schedule}
        </p>
        <div className="mt-4 grid grid-cols-3 gap-2">
          {client.stats.map((s) => (
            <div key={s.label} className="ds-glass rounded-xl px-3 py-2.5">
              <p className="text-base font-extrabold tabular-nums text-[var(--ds-text-primary)]">{s.value}</p>
              <p className="text-[11px] text-[var(--ds-text-secondary)]">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </Frame>
  );
}

/** Renders any mockup spec. */
export function SolutionMockup({ spec }: { spec: MockupSpec }) {
  switch (spec.kind) {
    case 'chatScene':
      return <ChatScene spec={spec} />;
    case 'quickReplyBot':
      return <QuickReplyBot spec={spec} />;
    case 'broadcast':
      return <Broadcast spec={spec} />;
    case 'stepper':
      return <Stepper spec={spec} />;
    case 'catalog':
      return <Catalog spec={spec} />;
    case 'analytics':
      return <Analytics spec={spec} />;
    case 'sharedInbox':
      return <SharedInbox spec={spec} />;
    case 'followUp':
      return <FollowUp spec={spec} />;
    case 'intentBoard':
      return <IntentBoard spec={spec} />;
    case 'numberMasking':
      return <NumberMasking spec={spec} />;
    case 'aiRewrite':
      return <AiRewrite spec={spec} />;
    case 'aiTraining':
      return <AiTraining spec={spec} />;
    case 'slotPicker':
      return <SlotPicker spec={spec} />;
    case 'checklist':
      return <Checklist spec={spec} />;
    case 'clientSwitcher':
      return <ClientSwitcher spec={spec} />;
  }
}
