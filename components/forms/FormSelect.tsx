'use client';

import { Check, ChevronDown } from 'lucide-react';
import React, { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react';
import type { LeadFormOption } from '@/content/lead-form';

interface FormSelectProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: LeadFormOption[];
  placeholder?: string;
  required?: boolean;
  optional?: boolean;
  disabled?: boolean;
  error?: string;
  hint?: string;
}

/**
 * A dropdown that shows a short description under each option.
 * Follows the WAI-ARIA "select-only combobox" pattern: focus stays on the
 * button, arrow keys move through the list, Enter or Space picks, Escape closes,
 * and typing a letter jumps to the next option starting with it.
 */
export function FormSelect({ label, value, onChange, options, placeholder = 'Select an option', required, optional, disabled, error, hint }: FormSelectProps) {
  const id = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);

  const selectedIndex = options.findIndex((o) => o.value === value);
  const selected = options[selectedIndex];

  useEffect(() => {
    if (!open) return;
    const close = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('pointerdown', close);
    return () => document.removeEventListener('pointerdown', close);
  }, [open]);

  useEffect(() => {
    if (open) listRef.current?.querySelector<HTMLElement>(`[data-index="${active}"]`)?.scrollIntoView({ block: 'nearest' });
  }, [open, active]);

  const show = () => {
    setActive(Math.max(selectedIndex, 0));
    setOpen(true);
  };
  const pick = (i: number) => {
    onChange(options[i].value);
    setOpen(false);
  };

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    const last = options.length - 1;
    if (!open) {
      if (['ArrowDown', 'ArrowUp', 'Enter', ' '].includes(e.key)) {
        e.preventDefault();
        show();
      }
      return;
    }
    const moves: Record<string, number> = { ArrowDown: Math.min(active + 1, last), ArrowUp: Math.max(active - 1, 0), Home: 0, End: last, PageDown: Math.min(active + 5, last), PageUp: Math.max(active - 5, 0) };
    if (e.key in moves) {
      e.preventDefault();
      setActive(moves[e.key]);
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      pick(active);
    } else if (e.key === 'Escape') {
      e.preventDefault();
      setOpen(false);
    } else if (e.key === 'Tab') {
      setOpen(false);
    } else if (e.key.length === 1 && /\S/.test(e.key)) {
      const ch = e.key.toLowerCase();
      const order = [...options.slice(active + 1), ...options.slice(0, active + 1)];
      const hit = order.find((o) => o.label.toLowerCase().startsWith(ch));
      if (hit) setActive(options.indexOf(hit));
    }
  };

  const describedBy = [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(' ') || undefined;

  return (
    <div ref={rootRef} className="lead-field relative min-w-0">
      <span id={`${id}-label`} className="lead-label">
        {label}
        {required && <span aria-hidden="true"> *</span>}
        {optional && <span className="lead-label__optional"> (optional)</span>}
      </span>
      <button
        type="button"
        role="combobox"
        aria-labelledby={`${id}-label`}
        aria-controls={`${id}-list`}
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-required={required || undefined}
        aria-invalid={Boolean(error) || undefined}
        aria-describedby={describedBy}
        aria-activedescendant={open ? `${id}-opt-${active}` : undefined}
        disabled={disabled}
        className={`lead-select${open ? ' is-open' : ''}${selected ? '' : ' is-empty'}`}
        onClick={() => (open ? setOpen(false) : show())}
        onKeyDown={onKeyDown}
      >
        <span className="lead-select__value">{selected ? selected.label : placeholder}</span>
        <ChevronDown className="lead-select__chevron" size={18} aria-hidden="true" />
      </button>
      {hint && !error && (
        <p id={`${id}-hint`} className="lead-hint">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className="lead-error">
          {error}
        </p>
      )}
      <ul ref={listRef} id={`${id}-list`} role="listbox" aria-labelledby={`${id}-label`} className="lead-options" hidden={!open}>
        {options.map((o, i) => (
          <li
            key={o.value}
            id={`${id}-opt-${i}`}
            data-index={i}
            role="option"
            aria-selected={o.value === value}
            className={`lead-option${i === active ? ' is-active' : ''}`}
            onPointerMove={() => setActive(i)}
            onPointerDown={(e) => e.preventDefault()}
            onClick={() => pick(i)}
          >
            <span className="min-w-0">
              <span className="lead-option__label">{o.label}</span>
              {o.description && <span className="lead-option__description">{o.description}</span>}
            </span>
            {o.value === value && <Check className="lead-option__check" size={16} aria-hidden="true" />}
          </li>
        ))}
      </ul>
    </div>
  );
}
