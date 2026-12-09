// Shared free-trial request logic, used by /trial and the form on /pricing.
// The form goes to /api/trial, which forwards it to the portal (saved +
// alerted to Irfan), then the visitor books a setup call in Calendly.

import { readAttribution } from '@/lib/attribution'
import { track, trackAdsConversion, ADS_TRIAL_CONVERSION } from '@/lib/track'

export const CALENDLY_URL = 'https://calendly.com/hello-talkmate/talkmate-free-trial-setup-call'

export const TRIAL_INDUSTRIES = [
  'Plumbing',
  'Electrical',
  'Air conditioning',
  'Water, storm or fire restoration',
  'Property management',
  'Other trade or home service',
  'Other',
]

export type TrialDone = { name: string; email: string; phone: string }

// Calendly pre-fills the "we call you" phone field from ?location=, but it
// needs international format. Turns "0412 345 678" into "+61412345678".
export function toE164AU(raw: string): string {
  const d = raw.replace(/[^\d+]/g, '')
  if (!d) return ''
  if (d.startsWith('+')) return d
  if (d.startsWith('61')) return '+' + d
  if (d.startsWith('0')) return '+61' + d.slice(1)
  return ''
}

export function calendlySrc(done: TrialDone): string {
  const tel = toE164AU(done.phone)
  return `${CALENDLY_URL}?embed_domain=talkmate.com.au&embed_type=Inline&hide_gdpr_banner=1&primary_color=e8622a&name=${encodeURIComponent(done.name)}&email=${encodeURIComponent(done.email)}${tel ? `&location=${encodeURIComponent(tel)}` : ''}`
}

// Sends the form, fires the analytics + Google Ads conversion, and returns the
// details Calendly needs. Throws with a readable message on failure.
export async function submitTrialRequest(
  form: HTMLFormElement,
  opts: { plan?: string | null; page: 'trial' | 'pricing' },
): Promise<TrialDone> {
  const data = Object.fromEntries(new FormData(form).entries()) as Record<string, string>
  const extra: string[] = []
  if (opts.plan) extra.push(opts.plan === 'pro' ? 'Interested in the Pro plan (needs a quote).' : `Interested in the ${opts.plan} plan.`)
  if (opts.page === 'pricing') extra.push('Sent from the pricing page.')
  if (extra.length) data.notes = [...extra, data.notes].filter(Boolean).join(' ')

  const res = await fetch('/api/trial', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ ...data, attribution: readAttribution() }),
  })
  const out = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string }
  if (!res.ok || out.ok === false) throw new Error(out.error || 'Something went wrong. Please try again.')
  track('generate_lead', { lead_type: 'trial', industry: data.industry, team_size: data.team_size, form_location: opts.page })
  trackAdsConversion(ADS_TRIAL_CONVERSION)
  return { name: data.full_name ?? '', email: data.email ?? '', phone: data.phone ?? '' }
}
