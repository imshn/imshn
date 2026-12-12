'use client';

import { profile } from '@/content/site';
import { trackLead } from '@/lib/analytics';

declare global {
  interface Window {
    Calendly?: { initPopupWidget: (options: { url: string }) => void };
  }
}

const SCRIPT_ID = 'calendly-widget-js';
const CSS_ID = 'calendly-widget-css';

function loadCalendly(): Promise<void> {
  if (window.Calendly) return Promise.resolve();
  if (!document.getElementById(CSS_ID)) {
    const link = document.createElement('link');
    link.id = CSS_ID;
    link.rel = 'stylesheet';
    link.href = 'https://assets.calendly.com/assets/external/widget.css';
    document.head.appendChild(link);
  }
  return new Promise((resolve, reject) => {
    const existing = document.getElementById(SCRIPT_ID) as HTMLScriptElement | null;
    const script = existing ?? document.createElement('script');
    script.addEventListener('load', () => resolve(), { once: true });
    script.addEventListener('error', () => reject(new Error('Calendly failed to load')), { once: true });
    if (!existing) {
      script.id = SCRIPT_ID;
      script.src = 'https://assets.calendly.com/assets/external/widget.js';
      script.async = true;
      document.body.appendChild(script);
    }
  });
}

type Props = { className?: string; children?: React.ReactNode };

export default function CalendlyButton({ className = 'btn btn-outline-light', children = 'Book a 30-min call' }: Props) {
  const url = `${profile.calendly}?hide_gdpr_banner=1`;

  async function open(e: React.MouseEvent<HTMLAnchorElement>) {
    trackLead('calendly');
    // Without JS (or if the widget fails) the link opens Calendly in a new tab.
    if (e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    try {
      await loadCalendly();
      window.Calendly?.initPopupWidget({ url });
    } catch {
      window.open(profile.calendly, '_blank', 'noopener,noreferrer');
    }
  }

  if (!profile.calendly) return null;
  return (
    <a href={profile.calendly} target="_blank" rel="noopener noreferrer" onClick={open} className={className}>
      {children}
    </a>
  );
}
