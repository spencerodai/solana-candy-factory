import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { analyticsConfigured, loadAnalytics, trackPageView } from '@/lib/analytics'

const STORAGE_KEY = 'rcn-consent-v1'
type Consent = 'granted' | 'denied'

function readConsent(): Consent | null {
  try {
    const v = localStorage.getItem(STORAGE_KEY)
    return v === 'granted' || v === 'denied' ? v : null
  } catch {
    return null
  }
}

/**
 * GDPR-friendly cookie/consent banner. Analytics scripts are only injected
 * after explicit consent, and SPA page views are tracked thereafter.
 * If no analytics is configured, the banner never shows.
 */
export function ConsentBanner() {
  const [consent, setConsent] = useState<Consent | null>(() => readConsent())
  const location = useLocation()
  const reduce = useReducedMotion()

  // Load analytics once if consent was previously granted.
  useEffect(() => {
    if (consent === 'granted' && analyticsConfigured) loadAnalytics()
  }, [consent])

  // Track SPA navigations after consent.
  useEffect(() => {
    if (consent === 'granted') trackPageView(location.pathname + location.search)
  }, [consent, location.pathname, location.search])

  const decide = (value: Consent) => {
    try {
      localStorage.setItem(STORAGE_KEY, value)
    } catch {
      /* storage unavailable — respect the choice for this session only */
    }
    setConsent(value)
  }

  const show = analyticsConfigured && consent === null

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          role="dialog"
          aria-live="polite"
          aria-label="Cookie consent"
          className="fixed inset-x-3 bottom-3 z-50 sm:inset-x-auto sm:right-6 sm:bottom-6 sm:max-w-md"
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduce ? { opacity: 0 } : { opacity: 0, y: 24 }}
          transition={{ duration: 0.3 }}
        >
          <div className="rounded-3xl border border-forest-100 bg-white p-5 shadow-lift">
            <p className="text-sm leading-relaxed text-ink-soft">
              We use privacy-friendly analytics to understand how our site is used and improve it.
              No data is collected until you agree.
            </p>
            <div className="mt-4 flex gap-2">
              <button type="button" className="btn-primary flex-1" onClick={() => decide('granted')}>
                Accept
              </button>
              <button
                type="button"
                className="btn-secondary flex-1"
                onClick={() => decide('denied')}
              >
                Decline
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
