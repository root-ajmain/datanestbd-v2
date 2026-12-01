'use client';

import React, { useId, useState } from 'react';
import { BadgePercent, Landmark, Infinity as InfinityIcon } from 'lucide-react';
import { Display } from './Heading';
import {
  competitors,
  countryRates,
  formatUsd,
  messageCostUsd,
  messageTypes,
  messageVolume,
  metaFeePromises,
  metaRatesEffectiveDate,
} from '@/content/meta-fees';

const promiseIcons = [BadgePercent, Landmark, InfinityIcon];

function clampVolume(value: number): number {
  if (!Number.isFinite(value)) return messageVolume.min;
  return Math.min(messageVolume.max, Math.max(messageVolume.min, Math.round(value)));
}

/** A read-only setting, or a select when there's more than one option. */
function Setting({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: { id: string; name: string }[];
  onChange: (id: string) => void;
}) {
  const id = useId();
  return (
    <div className="ds-glass rounded-xl px-4 py-3">
      <label htmlFor={id} className="block text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--ds-text-muted)] font-[family-name:var(--font-body)]">
        {label}
      </label>
      {options.length > 1 ? (
        <select
          id={id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="ds-focus-ring mt-1 w-full rounded-md bg-transparent text-sm font-semibold text-[var(--ds-text-primary)] font-[family-name:var(--font-body)]"
        >
          {options.map((o) => (
            <option key={o.id} value={o.id}>
              {o.name}
            </option>
          ))}
        </select>
      ) : (
        <output id={id} className="mt-1 block text-sm font-semibold text-[var(--ds-text-primary)] font-[family-name:var(--font-body)]">
          {options.find((o) => o.id === value)?.name}
        </output>
      )}
    </div>
  );
}

export function MetaFeesSection() {
  const [countryId, setCountryId] = useState(countryRates[0].id);
  const [competitorId, setCompetitorId] = useState(competitors[0].id);
  const [volume, setVolume] = useState(messageVolume.default);
  const [volumeDraft, setVolumeDraft] = useState(String(messageVolume.default));
  const volumeId = useId();

  const country = countryRates.find((c) => c.id === countryId) ?? countryRates[0];
  const competitor = competitors.find((c) => c.id === competitorId) ?? competitors[0];

  const setVolumeFromNumber = (n: number) => {
    const v = clampVolume(n);
    setVolume(v);
    setVolumeDraft(String(v));
  };

  const formattedVolume = volume.toLocaleString('en-US');

  return (
    <section aria-label="Meta's fees: what each message costs you" className="ds-glass relative overflow-hidden rounded-3xl p-6 sm:p-10">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full blur-3xl"
        style={{ background: 'radial-gradient(circle, var(--brand-12), transparent 70%)' }}
      />
      <div className="relative">
        {/* Intro */}
        <Display variant="eyebrow" className="text-[var(--brand-hover)]">
          Meta&apos;s fees
        </Display>
        <Display variant="h2" className="mt-3 max-w-2xl text-[var(--ds-text-primary)]">
          What each message costs you
        </Display>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--ds-text-secondary)] sm:text-base font-[family-name:var(--font-body)]">
          WhatsApp charges for every delivered message, at rates Meta sets for each country. Many platforms add 12
          to 20% on top. We add nothing.
        </p>

        {/* Promises */}
        <ul className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {metaFeePromises.map((promise, idx) => {
            const Icon = promiseIcons[idx % promiseIcons.length];
            return (
              <li key={promise.title} className="ds-card flex items-start gap-3 rounded-2xl p-5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--brand-12)] text-[var(--brand)]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-bold text-[var(--ds-text-primary)] font-[family-name:var(--font-body)]">
                    {promise.title}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--ds-text-secondary)] font-[family-name:var(--font-body)]">
                    {promise.description}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>

        {/* Calculator */}
        <div className="ds-card mt-10 rounded-2xl p-5 sm:p-8">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
            <h3 className="text-lg font-bold text-[var(--ds-text-primary)] font-[family-name:var(--font-body)]">
              Compare the cost with another platform
            </h3>
            <p className="text-xs text-[var(--ds-text-muted)] font-[family-name:var(--font-body)]">
              Meta&apos;s list rates, effective {metaRatesEffectiveDate}.
            </p>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
            <Setting label="Sending to" value={country.id} options={countryRates} onChange={setCountryId} />
            <Setting
              label="Currency"
              value={country.currency}
              options={[{ id: country.currency, name: country.currency }]}
              onChange={() => {}}
            />
            <Setting label="Compare with" value={competitor.id} options={competitors} onChange={setCompetitorId} />
          </div>

          <div className="mt-5 rounded-xl border border-[var(--ds-border)] p-4">
            <div className="flex items-center justify-between gap-3">
              <label
                htmlFor={volumeId}
                className="text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--ds-text-muted)] font-[family-name:var(--font-body)]"
              >
                Messages a month
              </label>
              <input
                type="number"
                inputMode="numeric"
                aria-label="Messages a month"
                min={messageVolume.min}
                max={messageVolume.max}
                step={messageVolume.step}
                value={volumeDraft}
                onChange={(e) => {
                  setVolumeDraft(e.target.value);
                  const n = Number(e.target.value);
                  if (e.target.value !== '' && n >= messageVolume.min && n <= messageVolume.max) setVolume(Math.round(n));
                }}
                onBlur={() => setVolumeFromNumber(Number(volumeDraft))}
                className="ds-focus-ring w-32 rounded-lg border border-[var(--ds-border-strong)] bg-transparent px-3 py-1.5 text-right text-sm font-bold text-[var(--ds-text-primary)] font-[family-name:var(--font-body)]"
              />
            </div>
            <input
              id={volumeId}
              type="range"
              min={messageVolume.min}
              max={messageVolume.max}
              step={messageVolume.step}
              value={volume}
              onChange={(e) => setVolumeFromNumber(Number(e.target.value))}
              aria-valuetext={`${formattedVolume} messages a month`}
              className="mt-4 w-full accent-[var(--brand)]"
            />
            <div className="mt-1 flex justify-between text-[11px] text-[var(--ds-text-muted)] font-[family-name:var(--font-body)]">
              <span>{messageVolume.min.toLocaleString('en-US')}</span>
              <span>{messageVolume.max.toLocaleString('en-US')}</span>
            </div>
          </div>

          {/* Markup summary */}
          <div className="mt-5 grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-[var(--brand-65)] bg-[var(--brand-12)] px-4 py-3">
              <p className="text-sm font-bold text-[var(--ds-text-primary)] font-[family-name:var(--font-body)]">DataNest BD</p>
              <p className="mt-0.5 text-xs text-[var(--ds-text-secondary)] font-[family-name:var(--font-body)]">
                Meta&apos;s rate <span className="font-bold text-[var(--ds-text-primary)]">+0%</span>
              </p>
            </div>
            <div className="rounded-xl border border-[var(--ds-border)] px-4 py-3">
              <p className="text-sm font-bold text-[var(--ds-text-primary)] font-[family-name:var(--font-body)]">{competitor.name}</p>
              <p className="mt-0.5 text-xs text-[var(--ds-text-secondary)] font-[family-name:var(--font-body)]">
                Meta&apos;s rate <span className="font-bold text-[var(--ds-text-primary)]">+{competitor.markupPct}%</span>
              </p>
            </div>
          </div>

          {/* Cost table */}
          <div className="mt-5 overflow-x-auto">
            <table className="w-full min-w-[440px] text-left text-sm font-[family-name:var(--font-body)]">
              <caption className="sr-only">
                Cost of {formattedVolume} messages to {country.name}, by message type
              </caption>
              <thead>
                <tr className="border-b border-[var(--ds-border-strong)] text-[11px] uppercase tracking-[0.14em] text-[var(--ds-text-muted)]">
                  <th scope="col" className="py-2.5 pr-3 font-bold">Type</th>
                  <th scope="col" className="px-3 py-2.5 text-right font-bold">DataNest BD</th>
                  <th scope="col" className="px-3 py-2.5 text-right font-bold">{competitor.name}</th>
                  <th scope="col" className="py-2.5 pl-3 text-right font-bold">You save</th>
                </tr>
              </thead>
              <tbody>
                {messageTypes.map((type) => {
                  const rate = country.ratePerMessageUsd[type.id];
                  const ours = messageCostUsd(rate, volume, 0);
                  const theirs = messageCostUsd(rate, volume, competitor.markupPct);
                  return (
                    <tr key={type.id} className="border-b border-[var(--ds-border)] last:border-0">
                      <th scope="row" className="py-3 pr-3 font-semibold text-[var(--ds-text-primary)]">{type.label}</th>
                      <td className="px-3 py-3 text-right tabular-nums text-[var(--ds-text-primary)]">{formatUsd(ours)}</td>
                      <td className="px-3 py-3 text-right tabular-nums text-[var(--ds-text-secondary)]">{formatUsd(theirs)}</td>
                      <td className="py-3 pl-3 text-right font-bold tabular-nums text-[var(--brand-hover)]">
                        {formatUsd(Math.round((theirs - ours) * 100) / 100)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-xs leading-relaxed text-[var(--ds-text-muted)] font-[family-name:var(--font-body)]">
            {competitor.name} adds {competitor.markupPct}% to Meta&apos;s rates. Each row is the cost if all{' '}
            {formattedVolume} messages were of that type.
          </p>
        </div>
      </div>
    </section>
  );
}
