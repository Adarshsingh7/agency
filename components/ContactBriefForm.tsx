'use client';

import React from 'react';
import { useSearchParams } from 'next/navigation';
import { BriefForm } from './BriefForm';

export function ContactBriefForm() {
  const params = useSearchParams();
  const service = params.get('service');
  const reference = params.get('ref');

  return (
    <BriefForm
      key={`${service ?? ''}-${reference ?? ''}`}
      variant="contact"
      initialService={service}
      initialReference={reference}
    />
  );
}
