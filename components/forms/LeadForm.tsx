'use client';

import React, { useEffect, useId, useRef, useState } from 'react';
import { AlertCircle, ArrowRight, Check, CheckCircle2, Loader2, MessageSquare, Plus } from 'lucide-react';
import { siteConfig } from '@/content/site';
import { pricingTiers } from '@/content/pricing';
import {
  NO_PLAN,
  leadBusinessOptions,
  leadFollowUpOptions,
  leadPlanOptions,
  leadServiceOptions,
  normalizeLeadSelection,
} from '@/content/lead-form';
import { leadSubmissionSchema } from '@/lib/leads/schema';
import { newEventId, trackLead, trackWhatsAppClick } from '@/lib/analytics';
import { FormSelect } from './FormSelect';

interface LeadFormProps {
  initialServiceId?: string;
  initialPlanId?: string;
  title?: string;
  subtitle?: string;
  onSuccess?: () => void;
}

const suggestions: Record<string, string[]> = {
  'whatsapp-api': ['Too many messages to answer by hand', 'We want to send offers to customers', 'We need a chatbot in Bangla', 'Several staff should share one number'],
  default: ['We have a deadline', 'We have a budget in mind', 'We want to improve an existing one', 'We have examples we like'],
};

const placeholders: Record<string, string> = {
  'whatsapp-api': 'For example: we get 200 messages a day and want to answer faster.',
  consultation: 'Tell us what is slowing your business down, and we’ll suggest where to start.',
  default: 'A few lines about your business and what you want to achieve.',
};

const newSubmissionKey = () => `sub_${crypto.randomUUID()}`;

/** Ad attribution from the landing URL (?utm_source=…), stored with the lead. */
function readUtm() {
  const params = new URLSearchParams(window.location.search);
  const pick = (key: string) => params.get(key)?.trim().slice(0, 128) || undefined;
  return { utmSource: pick('utm_source'), utmMedium: pick('utm_medium'), utmCampaign: pick('utm_campaign') };
}
const label = (options: { value: string; label: string }[], value: string) => options.find((o) => o.value === value)?.label ?? value;
const phoneDigits = (v: string) => v.replace(/\D/g, '').length;
const nameValid = (v: string) => v.trim().length >= 2;
const phoneValid = (v: string) => phoneDigits(v) >= 7 && phoneDigits(v) <= 15;

/** The site's inquiry form: saves the lead, then hands off to WhatsApp with a prepared message. */
export function LeadForm({
  initialServiceId,
  initialPlanId,
  title = 'Tell us what you need',
  subtitle = 'Three quick details and you’re done. We reply on WhatsApp, usually within a few hours.',
  onSuccess,
}: LeadFormProps) {
  const id = useId();
  const initial = normalizeLeadSelection(initialServiceId, initialPlanId);
  const formRef = useRef<HTMLFormElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const pendingRef = useRef(false);
  const requestRef = useRef<AbortController | null>(null);
  const submissionRef = useRef<{ key: string; fingerprint: string; pixelEventId: string } | null>(null);

  const [serviceId, setServiceId] = useState(initial.service);
  const [planId, setPlanId] = useState(initial.plan);
  const [name, setName] = useState('');
  const [contactValue, setContactValue] = useState('');
  const [business, setBusiness] = useState('');
  const [followUp, setFollowUp] = useState('whatsapp');
  const [context, setContext] = useState('');
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [honeypot, setHoneypot] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorSummary, setErrorSummary] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({});
  const [submittedWhatsAppUrl, setSubmittedWhatsAppUrl] = useState<string | null>(null);
  const [fallbackUrl, setFallbackUrl] = useState<string | null>(null);

  useEffect(() => () => {
    requestRef.current?.abort();
    requestRef.current = null;
  }, []);
  useEffect(() => {
    if (submittedWhatsAppUrl) headingRef.current?.focus();
  }, [submittedWhatsAppUrl]);

  const isWhatsApp = serviceId === 'whatsapp-api';
  const steps = [
    { label: 'Service', done: Boolean(serviceId) },
    { label: 'Name', done: nameValid(name) },
    { label: 'WhatsApp', done: phoneValid(contactValue) },
  ];
  const doneCount = steps.filter((s) => s.done).length;

  // Client-side messages appear after a field is left; server messages always show.
  const errorFor = (field: 'name' | 'contactValue') => {
    if (fieldErrors[field]?.length) return fieldErrors[field][0];
    if (!touched[field]) return undefined;
    if (field === 'name' && !nameValid(name)) return 'Please enter your name (at least 2 letters).';
    if (field === 'contactValue' && !phoneValid(contactValue)) return 'Please enter a WhatsApp number, for example 01712-345678.';
    return undefined;
  };
  const touch = (field: string) => setTouched((t) => ({ ...t, [field]: true }));
  const clearServerError = (field: string) =>
    setFieldErrors((errors) => {
      if (!errors[field]) return errors;
      const rest = { ...errors };
      delete rest[field];
      return rest;
    });

  const addSuggestion = (text: string) => {
    setContext((c) => (c.includes(text) ? c : [c.trim(), text].filter(Boolean).join('. ')));
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (pendingRef.current || honeypot.trim()) return;
    setErrorSummary(null);
    setFieldErrors({});
    setFallbackUrl(null);
    setTouched({ name: true, contactValue: true });
    if (!nameValid(name) || !phoneValid(contactValue)) {
      setErrorSummary('Please fill in your name and WhatsApp number.');
      requestAnimationFrame(() => formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus());
      return;
    }

    const serviceLabel = label(leadServiceOptions, serviceId);
    const planLabel = isWhatsApp && planId !== NO_PLAN ? label(leadPlanOptions, planId) : isWhatsApp ? 'Not decided yet' : '';
    const followUpLabel = label(leadFollowUpOptions, followUp);
    const summary = [planLabel && `Plan: ${planLabel}`, business && `Business: ${business}`, `Preferred follow-up: ${followUpLabel}`]
      .filter(Boolean)
      .join('\n');
    const details = {
      name,
      contactMethod: 'whatsapp' as const,
      contactValue,
      serviceId,
      planId: isWhatsApp && planId !== NO_PLAN ? planId : undefined,
      context: [summary, context.trim()].filter(Boolean).join('\n\n').slice(0, 1900),
      // Consent is given by sending; the notice sits right below the button.
      inquiryAcknowledged: true as const,
      marketingOptIn: false,
      sourcePage: window.location.pathname,
      ...readUtm(),
    };
    const fingerprint = JSON.stringify(details);
    if (!submissionRef.current || submissionRef.current.fingerprint !== fingerprint) {
      submissionRef.current = { key: newSubmissionKey(), fingerprint, pixelEventId: newEventId() };
    }
    const submission = submissionRef.current;
    const validated = leadSubmissionSchema.safeParse({ ...details, idempotencyKey: submission.key, pixelEventId: submission.pixelEventId });
    if (!validated.success) {
      setFieldErrors(validated.error.flatten().fieldErrors);
      setErrorSummary('Please check the highlighted fields and try again.');
      return;
    }

    const text = [
      'Hello DataNest BD, I just sent an inquiry from your website.',
      `Name: ${name.trim()}`,
      `I need: ${serviceLabel}`,
      summary,
      context.trim() && `Details: ${context.trim()}`,
    ]
      .filter(Boolean)
      .join('\n');
    const whatsappUrl = `${siteConfig.contact.whatsappUrl}?text=${encodeURIComponent(text)}`;

    pendingRef.current = true;
    setIsSubmitting(true);
    const controller = new AbortController();
    requestRef.current = controller;
    const timeout = window.setTimeout(() => controller.abort(), 15000);
    let saved = false;
    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL ?? ''}/api/leads`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(validated.data),
        signal: controller.signal,
      });
      const data = await response.json().catch(() => null);
      if (!response.ok || !data?.success) {
        if (data?.fieldErrors) setFieldErrors(data.fieldErrors);
        setErrorSummary(
          response.status === 429
            ? 'Too many inquiries were sent. Please wait a few minutes, or message us on WhatsApp.'
            : response.status === 400
              ? 'Please check your details and try again.'
              : 'We couldn’t save your inquiry. Your details are still here: try again, or send them on WhatsApp.',
        );
        setFallbackUrl(whatsappUrl);
        return;
      }
      saved = true;
      const planPrice = pricingTiers.find((tier) => tier.id === validated.data.planId)?.monthlyPriceTk;
      trackLead({ contentName: serviceLabel, value: planPrice, eventId: submission.pixelEventId });
      setSubmittedWhatsAppUrl(whatsappUrl);
    } catch {
      if (!controller.signal.aborted || requestRef.current === controller) {
        setErrorSummary('We couldn’t confirm your inquiry was saved. Check your connection and try again, or send it on WhatsApp.');
        setFallbackUrl(whatsappUrl);
      }
    } finally {
      window.clearTimeout(timeout);
      pendingRef.current = false;
      setIsSubmitting(false);
      requestRef.current = null;
    }
    if (saved) onSuccess?.();
  };

  const startAnother = () => {
    submissionRef.current = null;
    setName('');
    setContactValue('');
    setBusiness('');
    setFollowUp('whatsapp');
    setContext('');
    setServiceId(initial.service);
    setPlanId(initial.plan);
    setTouched({});
    setErrorSummary(null);
    setFieldErrors({});
    setFallbackUrl(null);
    setSubmittedWhatsAppUrl(null);
    requestAnimationFrame(() => formRef.current?.querySelector<HTMLInputElement>('input[name="name"]')?.focus());
  };

  if (submittedWhatsAppUrl)
    return (
      <div className="glass-card lead-card rounded-3xl p-6 sm:p-10">
        <div className="lead-success">
          <span className="lead-success__icon">
            <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
          </span>
          <h2 ref={headingRef} tabIndex={-1} className="text-2xl font-bold">
            Thanks, {name.trim().split(/\s+/)[0]}! Your inquiry is saved.
          </h2>
          <p className="text-base text-[var(--color-text-secondary)]">
            One last step: open WhatsApp and press send on the message we prepared. You can check or change it first.
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href={submittedWhatsAppUrl}
              onClick={() => trackWhatsAppClick('lead-form-success')}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-btn glass-btn-accent min-h-12 px-5 text-base"
            >
              <MessageSquare className="h-5 w-5 shrink-0" aria-hidden="true" />
              Open WhatsApp
              <span className="sr-only"> (opens a new tab)</span>
            </a>
            <button type="button" onClick={startAnother} className="glass-btn min-h-12 px-5 text-sm">
              Send another inquiry
            </button>
          </div>
        </div>
      </div>
    );

  const nameError = errorFor('name');
  const phoneError = errorFor('contactValue');
  const chipList = suggestions[serviceId] ?? suggestions.default;

  return (
    <div className="glass-card lead-card rounded-3xl p-5 sm:p-8 lg:p-10">
      <div className="space-y-3">
        <h2 className="text-2xl font-bold sm:text-3xl">{title}</h2>
        <p className="text-base leading-relaxed text-[var(--color-text-secondary)]">{subtitle}</p>
      </div>

      <div className="lead-progress" aria-hidden="true">
        <div className="lead-progress__bar">
          <span style={{ width: `${(doneCount / steps.length) * 100}%` }} />
        </div>
        <ol>
          {steps.map((s) => (
            <li key={s.label} className={s.done ? 'is-done' : undefined}>
              <span>{s.done ? <Check size={11} strokeWidth={3} /> : null}</span>
              {s.label}
            </li>
          ))}
        </ol>
      </div>

      {errorSummary && (
        <div role="alert" className="lead-alert">
          <p className="flex items-start gap-2">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            {errorSummary}
          </p>
          {fallbackUrl && (
            <a
              className="mt-3 inline-flex min-h-11 items-center font-semibold underline"
              href={fallbackUrl}
              onClick={() => trackWhatsAppClick('lead-form-fallback')}
              target="_blank"
              rel="noopener noreferrer"
            >
              Send it on WhatsApp instead<span className="sr-only"> (opens a new tab)</span>
            </a>
          )}
        </div>
      )}

      <form ref={formRef} onSubmit={handleSubmit} noValidate aria-busy={isSubmitting} className="mt-6">
        <div hidden aria-hidden="true">
          <label htmlFor={`${id}-honeypot`}>Leave blank</label>
          <input id={`${id}-honeypot`} tabIndex={-1} autoComplete="off" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} />
        </div>
        <fieldset disabled={isSubmitting} className="lead-grid">
          <div className="lead-span">
            <FormSelect label="What do you need help with?" required value={serviceId} onChange={setServiceId} options={leadServiceOptions} />
          </div>

          {isWhatsApp && (
            <div className="lead-span lead-reveal">
              <FormSelect
                label="Which plan are you interested in?"
                value={planId}
                onChange={setPlanId}
                options={leadPlanOptions}
                hint="Not sure? Keep “Help me choose” and we’ll recommend one."
              />
            </div>
          )}

          <div className="lead-field min-w-0">
            <label htmlFor={`${id}-name`} className="lead-label">
              Your name<span aria-hidden="true"> *</span>
            </label>
            <div className="lead-input-wrap">
              <input
                id={`${id}-name`}
                name="name"
                required
                maxLength={100}
                autoComplete="name"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  clearServerError('name');
                }}
                onBlur={() => name && touch('name')}
                placeholder="e.g. Tanvir Ahmed"
                className="lead-input"
                aria-invalid={Boolean(nameError)}
                aria-describedby={nameError ? `${id}-name-error` : undefined}
              />
              {nameValid(name) && <Check className="lead-input__ok" size={16} aria-hidden="true" />}
            </div>
            {nameError && (
              <p id={`${id}-name-error`} className="lead-error">
                {nameError}
              </p>
            )}
          </div>

          <div className="lead-field min-w-0">
            <label htmlFor={`${id}-phone`} className="lead-label">
              WhatsApp number<span aria-hidden="true"> *</span>
            </label>
            <div className="lead-input-wrap">
              <input
                id={`${id}-phone`}
                name="contactValue"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                required
                maxLength={30}
                value={contactValue}
                onChange={(e) => {
                  setContactValue(e.target.value);
                  clearServerError('contactValue');
                }}
                onBlur={() => contactValue && touch('contactValue')}
                placeholder="01712-345678"
                className="lead-input"
                aria-invalid={Boolean(phoneError)}
                aria-describedby={phoneError ? `${id}-phone-error` : `${id}-phone-hint`}
              />
              {phoneValid(contactValue) && <Check className="lead-input__ok" size={16} aria-hidden="true" />}
            </div>
            {phoneError ? (
              <p id={`${id}-phone-error`} className="lead-error">
                {phoneError}
              </p>
            ) : (
              <p id={`${id}-phone-hint`} className="lead-hint">
                Outside Bangladesh? Add your country code, e.g. +971.
              </p>
            )}
          </div>

          <FormSelect
            label="Your type of business"
            optional
            value={business}
            onChange={setBusiness}
            options={leadBusinessOptions}
            placeholder="Select your business type"
          />
          <FormSelect label="How should we get back to you?" value={followUp} onChange={setFollowUp} options={leadFollowUpOptions} />

          <div className="lead-field lead-span min-w-0">
            <label htmlFor={`${id}-context`} className="lead-label">
              Anything else we should know? <span className="lead-label__optional">(optional)</span>
            </label>
            <div className="lead-chips" role="group" aria-label="Quick add">
              {chipList.map((chip) => {
                const added = context.includes(chip);
                return (
                  <button key={chip} type="button" className="lead-chip" aria-pressed={added} onClick={() => addSuggestion(chip)} disabled={added}>
                    {added ? <Check size={12} aria-hidden="true" /> : <Plus size={12} aria-hidden="true" />}
                    {chip}
                  </button>
                );
              })}
            </div>
            <textarea
              id={`${id}-context`}
              name="context"
              rows={3}
              maxLength={1500}
              value={context}
              onChange={(e) => setContext(e.target.value)}
              placeholder={placeholders[serviceId] ?? placeholders.default}
              className="lead-input lead-textarea"
              aria-describedby={`${id}-context-count`}
            />
            <p id={`${id}-context-count`} className="lead-hint text-right">
              {context.length}/1500
            </p>
          </div>

          <div className="lead-span space-y-3">
            <button type="submit" disabled={isSubmitting} className="glass-btn glass-btn-accent lead-submit">
              {isSubmitting ? (
                <Loader2 className="h-5 w-5 shrink-0 animate-spin" aria-hidden="true" />
              ) : (
                <MessageSquare className="h-5 w-5 shrink-0" aria-hidden="true" />
              )}
              {isSubmitting ? 'Sending…' : 'Send inquiry'}
              {!isSubmitting && <ArrowRight className="lead-submit__arrow h-4 w-4" aria-hidden="true" />}
            </button>
            <p className="lead-hint text-center">
              By sending, you agree that DataNest BD may contact you about this inquiry. Meetings are online, on Google Meet or Zoom.{' '}
              <a
                href={siteConfig.contact.whatsappUrl}
                onClick={() => trackWhatsAppClick('lead-form-skip')}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[var(--color-link)] underline underline-offset-4"
              >
                Or skip the form and chat on WhatsApp<span className="sr-only"> (opens a new tab)</span>
              </a>
            </p>
          </div>
        </fieldset>
        <p role="status" className="sr-only">
          {isSubmitting ? 'Sending your inquiry. Please wait.' : ''}
        </p>
      </form>
    </div>
  );
}
