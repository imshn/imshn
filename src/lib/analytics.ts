export const GA_MEASUREMENT_ID = 'G-D4YX727XVQ';

type Gtag = (...args: unknown[]) => void;

/** Send a GA4 event. Safe to call before the tag loads: gtag queues into dataLayer. */
export function trackEvent(name: string, params: Record<string, unknown> = {}) {
  if (typeof window === 'undefined') return;
  const gtag = (window as unknown as { gtag?: Gtag }).gtag;
  if (gtag) gtag('event', name, params);
}

/** A lead: someone sent the form or reached for a way to contact. */
export function trackLead(method: string) {
  trackEvent('generate_lead', { method, page_path: window.location.pathname });
}
