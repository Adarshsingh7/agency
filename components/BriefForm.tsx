'use client';

import React, { useState } from 'react';
import { Mail, Send, CheckCircle2 } from 'lucide-react';
import { SERVICE_OPTIONS, type ServiceOption } from '@/lib/scribble-data';
import { DoodleArrowDownLeft } from './Doodles';

interface BriefFormProps {
  variant?: 'landing' | 'contact';
  initialService?: string | null;
  initialReference?: string | null;
}

const BUDGET_OPTIONS = ['Under $5k', '$5k – $15k', '$15k+'] as const;

export function BriefForm({
  variant = 'landing',
  initialService = null,
  initialReference = null,
}: BriefFormProps) {
  const isContact = variant === 'contact';

  const [selectedServices, setSelectedServices] = useState<ServiceOption[]>(() => {
    if (initialService && SERVICE_OPTIONS.includes(initialService as ServiceOption)) {
      return [initialService as ServiceOption];
    }
    return isContact ? ['SMM', 'SEO'] : ['SMM'];
  });
  const [budget, setBudget] = useState<string>('$5k – $15k');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [notes, setNotes] = useState(() =>
    initialReference
      ? `Interested in a sprint similar to ${initialReference}.`
      : ''
  );
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<{
    referenceId: string;
    services: string[];
  } | null>(null);

  function toggleService(service: ServiceOption) {
    setReceipt(null);
    setErrorMessage(null);
    setSelectedServices((prev) =>
      prev.includes(service)
        ? prev.filter((item) => item !== service)
        : [...prev, service]
    );
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrorMessage(null);

    if (selectedServices.length === 0) {
      setErrorMessage('Pick at least one service to kick things off.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/brief', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          email,
          notes,
          services: selectedServices,
          budget: isContact ? budget : undefined,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrorMessage(data?.error || 'Could not send brief. Please check your entries.');
      } else {
        setReceipt({
          referenceId: data.referenceId,
          services: data.services,
        });
        setName('');
        setEmail('');
        setNotes('');
      }
    } catch {
      setErrorMessage('Network error while sending brief. Please try again.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={`bg-light-surface-container-lowest border-2 border-ink p-gutter-xl ink-shadow flex flex-col gap-gutter-lg ${
        isContact ? 'sketch-border' : 'rounded-DEFAULT'
      }`}
    >
      <div className="flex flex-col gap-gutter-xs">
        <div className="flex items-center justify-between gap-gutter-sm flex-wrap">
          <span className="font-label text-label-lg text-light-on-surface">
            {isContact ? '1. Pick your services' : 'What do you need help with?'}
          </span>
          {isContact && (
            <span className="font-hand text-hand-md text-light-primary">
              tap as many as you like
            </span>
          )}
        </div>
        <div className="flex flex-wrap gap-gutter-sm" role="group" aria-label="Select services">
          {SERVICE_OPTIONS.map((service) => {
            const active = selectedServices.includes(service);
            return (
              <button
                key={service}
                type="button"
                aria-pressed={active}
                onClick={() => toggleService(service)}
                className={`px-gutter-md py-gutter-xs rounded-full border-2 border-ink font-label text-label-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-ochre text-on-ochre'
                    : 'bg-light-surface text-light-on-surface hover:bg-light-surface-container-low'
                }`}
              >
                {service}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
        <label className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-lg text-light-on-surface">
            {isContact ? '2. Your Name or Brand' : 'Your Name or Brand'}
          </span>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Maya at Koda Coffee"
            className={`w-full px-gutter-md py-gutter-sm border-2 border-ink font-body text-body-md placeholder:text-light-on-surface-variant focus:outline-none focus:ring-2 focus:ring-light-primary focus:border-light-primary ${
              isContact
                ? 'sketch-input bg-light-surface text-light-on-surface'
                : 'rounded-DEFAULT bg-light-surface-container-lowest text-light-on-surface'
            }`}
          />
        </label>

        <label className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-lg text-light-on-surface">
            {isContact ? '3. Work Email' : 'Work Email'}
          </span>
          <div className="relative flex items-center">
            <Mail
              aria-hidden="true"
              className="w-4 h-4 absolute left-3 text-light-on-surface-variant pointer-events-none"
            />
            <input
              type="email"
              required
              inputMode="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="hello@yourbrand.com"
              className={`w-full pl-10 pr-gutter-md py-gutter-sm border-2 border-ink font-body text-body-md placeholder:text-light-on-surface-variant focus:outline-none focus:ring-2 focus:ring-light-primary focus:border-light-primary ${
                isContact
                  ? 'sketch-input bg-light-surface text-light-on-surface'
                  : 'rounded-DEFAULT bg-light-surface-container-lowest text-light-on-surface'
              }`}
            />
          </div>
        </label>
      </div>

      {isContact && (
        <div className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-lg text-light-on-surface">
            4. Rough Budget
          </span>
          <div className="flex flex-wrap gap-gutter-sm" role="radiogroup" aria-label="Rough budget">
            {BUDGET_OPTIONS.map((option) => {
              const active = budget === option;
              return (
                <button
                  key={option}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() => setBudget(option)}
                  className={`px-gutter-md py-gutter-xs rounded-full border-2 border-ink font-label text-label-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-light-secondary-container text-light-on-secondary-container'
                      : 'bg-light-surface text-light-on-surface hover:bg-light-surface-container-low'
                  }`}
                >
                  {option}
                </button>
              );
            })}
          </div>
        </div>
      )}

      <label className="flex flex-col gap-gutter-xs">
        <div className="flex items-center justify-between gap-gutter-sm flex-wrap">
          <span className="font-label text-label-lg text-light-on-surface">
            {isContact ? '5. Sketch Out Your Idea' : 'Quick Project Notes'}
          </span>
          {isContact && (
            <span className="font-hand text-hand-md text-light-primary">
              links &amp; messy notes welcome
            </span>
          )}
        </div>
        <textarea
          rows={isContact ? 4 : 3}
          required={isContact}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder={
            isContact
              ? "Tell us what you're launching, your timeline, or drop a link to your current site..."
              : 'Tell us your timeline, goals, or link us your current site...'
          }
          className={`w-full px-gutter-md py-gutter-sm border-2 border-ink font-body text-body-md placeholder:text-light-on-surface-variant focus:outline-none focus:ring-2 focus:ring-light-primary focus:border-light-primary ${
            isContact
              ? 'sketch-input bg-light-surface text-light-on-surface'
              : 'rounded-DEFAULT bg-light-surface-container-lowest text-light-on-surface'
          }`}
        />
      </label>

      {errorMessage && (
        <div
          role="alert"
          className="px-gutter-md py-gutter-sm rounded-DEFAULT bg-blush text-crimson border-2 border-ink font-body text-body-md font-medium"
        >
          {errorMessage}
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-gutter-md pt-gutter-xs">
        <div className="relative inline-flex items-center gap-gutter-md">
          <button
            type="submit"
            disabled={submitting}
            className={
              isContact
                ? 'inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-md sketch-doodle-btn bg-ochre text-on-ochre border-2 border-ink font-label text-label-lg uppercase cursor-pointer disabled:opacity-60 whitespace-nowrap'
                : 'inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-md rounded-full bg-light-primary text-light-on-primary border-2 border-ink ink-shadow-sm ink-shadow-press font-label text-label-lg uppercase cursor-pointer disabled:opacity-60 whitespace-nowrap'
            }
          >
            {isContact && <Send className="w-4 h-4" aria-hidden="true" />}
            <span>
              {submitting
                ? 'Sending...'
                : isContact
                  ? 'Send Sketchy Brief'
                  : 'Send Project Brief'}
            </span>
          </button>

          {isContact && (
            <DoodleArrowDownLeft className="w-10 h-8 text-light-primary hidden sm:block -rotate-6" />
          )}
        </div>

        {receipt && (
          <div
            role="status"
            className="flex items-center gap-2 font-hand text-hand-md text-light-primary"
          >
            <CheckCircle2 className="w-5 h-5 shrink-0" aria-hidden="true" />
            <span>
              {isContact
                ? `Sent! Ref ${receipt.referenceId} · Talk soon ✦`
                : `Got it! (${receipt.referenceId}) We'll sketch a reply within 24h ✦`}
            </span>
          </div>
        )}
      </div>
    </form>
  );
}
