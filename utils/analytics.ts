type EventParams = Record<string, unknown>;

export function trackEvent(eventName: string, params: EventParams = {}) {
  if (typeof window === 'undefined') return;
  if (typeof window.gtag !== 'function') return;

  window.gtag('event', eventName, params);
}
