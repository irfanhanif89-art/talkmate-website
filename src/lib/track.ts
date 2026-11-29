// Sends a named event to whichever analytics tools are loaded (Google
// Analytics via gtag, Google Tag Manager via dataLayer). Silent no-op when
// none are switched on.
type Params = Record<string, string | number | boolean | undefined>

// Google Ads account 605-544-8370. Public IDs, safe to ship in the page.
export const GOOGLE_ADS_ID = 'AW-18602339122'
// "Free trial request" conversion action (Submit lead form, count One).
export const ADS_TRIAL_CONVERSION = 'AW-18602339122/RZuFCICK1cEdELLWpKZF'

export function track(event: string, params: Params = {}) {
  if (typeof window === 'undefined') return
  const w = window as unknown as {
    gtag?: (...args: unknown[]) => void
    dataLayer?: unknown[]
  }
  try {
    if (typeof w.gtag === 'function') w.gtag('event', event, params)
    else if (Array.isArray(w.dataLayer)) w.dataLayer.push({ event, ...params })
  } catch {
    // never break the page over tracking
  }
}

// Reports a Google Ads conversion. Needs gtag (always loaded by the layout).
export function trackAdsConversion(sendTo: string) {
  if (typeof window === 'undefined') return
  const w = window as unknown as { gtag?: (...args: unknown[]) => void }
  try {
    if (typeof w.gtag === 'function') w.gtag('event', 'conversion', { send_to: sendTo })
  } catch {
    // never break the page over tracking
  }
}
