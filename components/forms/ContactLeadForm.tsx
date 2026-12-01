'use client';

import { useSearchParams } from 'next/navigation';
import { LeadForm } from './LeadForm';

export function ContactLeadForm() {
  const searchParams = useSearchParams();
  const service = searchParams.get('service') || undefined;
  const plan = searchParams.get('plan') || undefined;

  return (
    <LeadForm
      initialServiceId={service}
      initialPlanId={plan}
      title="Send us an inquiry"
      subtitle="Pick what you need, add your name and WhatsApp number, and we’ll take it from there."
    />
  );
}
