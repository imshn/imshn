'use client';

import { useState } from 'react';
import { profile } from '@/content/site';
import { trackLead } from '@/lib/analytics';
import Guarantee from './Guarantee';

type Status = 'idle' | 'sending' | 'sent' | 'error';

const field =
  'w-full rounded-xl border border-paper/20 bg-paper/[0.04] px-4 py-3 text-[15px] text-paper placeholder:text-paper/40 outline-none transition-colors focus:border-paper/60';

export default function ContactForm() {
  const [status, setStatus] = useState<Status>('idle');
  const [error, setError] = useState('');

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    if (data.get('botcheck')) return; // honeypot

    const name = String(data.get('name') || '').trim();
    const email = String(data.get('email') || '').trim();
    const message = String(data.get('message') || '').trim();
    const whatsapp = String(data.get('whatsapp') || '').trim();
    const budget = String(data.get('budget') || '').trim();

    setStatus('sending');
    setError('');
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: profile.web3formsKey,
          subject: `Portfolio enquiry from ${name}`,
          from_name: 'imshn.vercel.app',
          replyto: email,
          name,
          email,
          message,
          whatsapp: whatsapp || 'Not given',
          budget: budget || 'Not given',
          page: typeof window !== 'undefined' ? window.location.href : '',
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || !json.success) throw new Error(json.message || `Request failed (${res.status})`);
      setStatus('sent');
      trackLead('contact_form');
      form.reset();
      (window as unknown as { dataLayer?: unknown[] }).dataLayer?.push({ event: 'contact_form_submitted' });
    } catch (err) {
      setStatus('error');
      setError(err instanceof Error ? err.message : 'Something went wrong');
    }
  }

  if (status === 'sent') {
    return (
      <div role="status" className="rounded-2xl border border-paper/20 bg-paper/[0.04] p-8">
        <p className="text-xl font-semibold">Thanks, your message is in.</p>
        <p className="mt-3 text-paper/70">
          I&apos;ll reply within 24 hours, by email or on WhatsApp if you shared your number.
        </p>
        <button type="button" onClick={() => setStatus('idle')} className="mt-6 text-sm underline underline-offset-4">
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4" aria-label="Contact form">
      <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-2 text-sm text-paper/70">
          Name
          <input name="name" required maxLength={120} autoComplete="name" className={field} placeholder="Your name" />
        </label>
        <label className="grid gap-2 text-sm text-paper/70">
          Email
          <input
            name="email"
            type="email"
            required
            maxLength={200}
            autoComplete="email"
            className={field}
            placeholder="you@company.com"
          />
        </label>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-2 text-sm text-paper/70">
          WhatsApp number (optional)
          <input
            name="whatsapp"
            type="tel"
            maxLength={30}
            autoComplete="tel"
            inputMode="tel"
            className={field}
            placeholder="+91 98xxx xxxxx"
          />
        </label>
        <label className="grid gap-2 text-sm text-paper/70">
          Budget (optional)
          <select name="budget" defaultValue="" className={field}>
            <option value="" className="text-ink">Pick a range</option>
            <option value="Under ₹20,000 / $500" className="text-ink">Under ₹20,000 / $500</option>
            <option value="₹20,000 to ₹50,000 / $500 to $1,000" className="text-ink">₹20,000 to ₹50,000 / $500 to $1,000</option>
            <option value="₹50,000 to ₹1,00,000 / $1,000 to $2,000" className="text-ink">₹50,000 to ₹1,00,000 / $1,000 to $2,000</option>
            <option value="Above ₹1,00,000 / $2,000" className="text-ink">Above ₹1,00,000 / $2,000</option>
            <option value="Not sure yet" className="text-ink">Not sure yet</option>
          </select>
        </label>
      </div>
      <label className="grid gap-2 text-sm text-paper/70">
        What are you building?
        <textarea
          name="message"
          required
          minLength={10}
          maxLength={5000}
          rows={5}
          className={field}
          placeholder="A few lines about the product, your timeline and your budget."
        />
      </label>
      <div className="flex flex-wrap items-center gap-4">
        <button type="submit" disabled={status === 'sending'} className="btn bg-paper text-ink hover:bg-white disabled:opacity-60">
          {status === 'sending' ? 'Sending…' : 'Send message'}
        </button>
        <p className="text-sm text-paper/70">
          I reply within 24 hours with questions or a fixed quote. Or email {profile.email}
        </p>
      </div>
      <Guarantee tone="dark" />
      {status === 'error' && (
        <p role="alert" className="text-sm text-red-300">
          Your message didn&apos;t send ({error}). Please email me at{' '}
          <a href={`mailto:${profile.email}`} className="underline">
            {profile.email}
          </a>{' '}
          instead.
        </p>
      )}
    </form>
  );
}
