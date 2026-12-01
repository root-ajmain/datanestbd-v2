'use client';

/** Shared building blocks for the /solutions/* interactive mockups. */

import React, { useEffect, useState, useSyncExternalStore } from 'react';
import { BadgeCheck, UserRound } from 'lucide-react';

const REDUCED_MOTION = '(prefers-reduced-motion: reduce)';

function subscribeReducedMotion(onChange: () => void) {
  const mq = window.matchMedia(REDUCED_MOTION);
  mq.addEventListener('change', onChange);
  return () => mq.removeEventListener('change', onChange);
}

export function usePrefersReducedMotion() {
  return useSyncExternalStore(
    subscribeReducedMotion,
    () => window.matchMedia(REDUCED_MOTION).matches,
    () => false
  );
}

/** Advances 0..steps-1 on a timer, then holds; restart() replays. Reduced motion shows the last step. */
export function useSequence(steps: number, intervalMs: number) {
  const reduced = usePrefersReducedMotion();
  const [tick, setTick] = useState(0);
  const [run, setRun] = useState(0);

  useEffect(() => {
    if (reduced) return;
    const id = window.setInterval(() => {
      setTick((t) => {
        if (t >= steps - 1) {
          window.clearInterval(id);
          return t;
        }
        return t + 1;
      });
    }, intervalMs);
    return () => window.clearInterval(id);
  }, [steps, intervalMs, run, reduced]);

  const restart = () => {
    setTick(0);
    setRun((r) => r + 1);
  };
  return { step: reduced ? steps - 1 : tick, restart };
}

export function Frame({ children, label, className = '' }: { children: React.ReactNode; label: string; className?: string }) {
  return (
    <figure className={`ds-card relative rounded-2xl p-4 sm:p-5 ${className}`}>
      {children}
      <figcaption className="mt-3 text-right text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--ds-text-muted)] font-[family-name:var(--font-body)]">
        {label} · sample data
      </figcaption>
    </figure>
  );
}

export function ChatHeader({ name, status }: { name: string; status: string }) {
  return (
    <div className="flex items-center gap-2.5 rounded-t-xl bg-[#0b3b33] px-3 py-2.5">
      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#25d366]/20 text-[#25d366]">
        <UserRound className="h-4 w-4" aria-hidden="true" />
      </span>
      <div className="min-w-0">
        <p className="flex items-center gap-1 text-xs font-bold text-white">
          {name} <BadgeCheck className="h-3.5 w-3.5 text-[#25d366]" aria-hidden="true" />
        </p>
        <p className="text-[10px] text-white/60">{status}</p>
      </div>
    </div>
  );
}

export function Bubble({ from, children, show = true }: { from: 'in' | 'out'; children: React.ReactNode; show?: boolean }) {
  return (
    <div
      className={`flex transition-all duration-500 ${from === 'out' ? 'justify-end' : 'justify-start'} ${
        show ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-2 opacity-0'
      }`}
    >
      <div
        className={`max-w-[85%] rounded-xl px-3 py-2 text-xs leading-relaxed ${
          from === 'out' ? 'rounded-br-sm bg-[#005c4b] text-white' : 'rounded-bl-sm bg-[#1f2c34] text-white/90'
        }`}
      >
        {children}
      </div>
    </div>
  );
}

export const chatBg = 'bg-[#0b141a]';
