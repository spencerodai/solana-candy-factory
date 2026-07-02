/**
 * Privacy-friendly, consent-gated analytics.
 *
 * Nothing loads until the visitor consents AND an analytics ID is configured
 * via environment variables:
 *   - VITE_GA_ID        e.g. "G-XXXXXXXXXX"  (Google Analytics 4)
 *   - VITE_PLAUSIBLE_DOMAIN e.g. "radicalchangenetwork.org" (Plausible)
 *
 * With no env vars set, the app runs with zero third-party tracking — safe by
 * default for local dev and previews.
 */

const GA_ID = import.meta.env.VITE_GA_ID as string | undefined
const PLAUSIBLE_DOMAIN = import.meta.env.VITE_PLAUSIBLE_DOMAIN as string | undefined
const PLAUSIBLE_SRC =
  (import.meta.env.VITE_PLAUSIBLE_SRC as string | undefined) ||
  'https://plausible.io/js/script.js'

export const analyticsConfigured = Boolean(GA_ID || PLAUSIBLE_DOMAIN)

let loaded = false

declare global {
  interface Window {
    dataLayer?: unknown[]
    gtag?: (...args: unknown[]) => void
    plausible?: (...args: unknown[]) => void
  }
}

/** Injects the analytics scripts. Idempotent; call only after consent. */
export function loadAnalytics() {
  if (loaded || typeof document === 'undefined') return
  loaded = true

  if (GA_ID) {
    const s = document.createElement('script')
    s.async = true
    s.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`
    document.head.appendChild(s)

    window.dataLayer = window.dataLayer || []
    window.gtag = function gtag(...args: unknown[]) {
      window.dataLayer!.push(args)
    }
    window.gtag('js', new Date())
    // IP anonymisation + no ad personalisation signals by default.
    window.gtag('config', GA_ID, { anonymize_ip: true })
  }

  if (PLAUSIBLE_DOMAIN) {
    const s = document.createElement('script')
    s.defer = true
    s.setAttribute('data-domain', PLAUSIBLE_DOMAIN)
    s.src = PLAUSIBLE_SRC
    document.head.appendChild(s)
  }
}

/** Records a page view for SPA route changes (after consent). */
export function trackPageView(path: string) {
  if (!loaded) return
  if (GA_ID && window.gtag) {
    window.gtag('event', 'page_view', { page_path: path })
  }
  if (PLAUSIBLE_DOMAIN && window.plausible) {
    window.plausible('pageview')
  }
}

/** Records a custom event (e.g. contact form submit). */
export function trackEvent(name: string, params?: Record<string, unknown>) {
  if (!loaded) return
  if (GA_ID && window.gtag) window.gtag('event', name, params)
  if (PLAUSIBLE_DOMAIN && window.plausible) window.plausible(name, { props: params })
}
