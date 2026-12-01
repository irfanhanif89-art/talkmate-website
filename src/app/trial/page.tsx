'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { captureAttribution, readAttribution } from '@/lib/attribution'
import { track, trackAdsConversion, ADS_TRIAL_CONVERSION } from '@/lib/track'

// Free 7-day trial request. TalkMate sets every agent up by hand, so this is a
// short qualifying form, then the visitor books a 20-minute setup call in
// Irfan's Calendly. The form goes to /api/trial, which forwards it to the
// portal (saved + alerted to Irfan).

const CALENDLY_URL = 'https://calendly.com/hello-talkmate/talkmate-free-trial-setup-call'

// The live demo line: a TalkMate agent answers it 24/7.
const DEMO_LINE_TEL = '+61480892284'
const DEMO_LINE_DISPLAY = '0480 892 284'

const INDUSTRIES = [
  'Plumbing',
  'Electrical',
  'Air conditioning',
  'Water, storm or fire restoration',
  'Property management',
  'Other trade or home service',
  'Other',
]

// Calendly pre-fills the "we call you" phone field from ?location=, but it
// needs international format. Turns "0412 345 678" into "+61412345678".
function toE164AU(raw: string): string {
  const d = raw.replace(/[^\d+]/g, '')
  if (!d) return ''
  if (d.startsWith('+')) return d
  if (d.startsWith('61')) return '+' + d
  if (d.startsWith('0')) return '+61' + d.slice(1)
  return ''
}

const STEPS = [
  ['30 seconds', 'Tell us about your business below.'],
  ['20 minutes', 'Pick a time for a setup call. We ask about your services, hours and how you take jobs.'],
  ['Within 48 hours', 'We build and test your agent. You hear it before any customer does.'],
  ['7 days free', 'Send it your calls. No card needed. Keep it from $299 a month, or walk away.'],
]

export default function TrialPage() {
  const [plan, setPlan] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [done, setDone] = useState<{ name: string; email: string; phone: string } | null>(null)

  useEffect(() => {
    captureAttribution()
    const p = new URLSearchParams(window.location.search).get('plan')
    if (p && ['starter', 'growth', 'pro'].includes(p)) setPlan(p)
  }, [])

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setSubmitting(true)
    setError(null)
    const data = Object.fromEntries(new FormData(e.currentTarget).entries()) as Record<string, string>
    if (plan) data.notes = [`Interested in the ${plan} plan.`, data.notes].filter(Boolean).join(' ')
    try {
      const res = await fetch('/api/trial', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, attribution: readAttribution() }),
      })
      const out = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string }
      if (!res.ok || out.ok === false) throw new Error(out.error || 'Something went wrong. Please try again.')
      track('generate_lead', { lead_type: 'trial', industry: data.industry, team_size: data.team_size })
      trackAdsConversion(ADS_TRIAL_CONVERSION)
      setDone({ name: data.full_name ?? '', email: data.email ?? '', phone: data.phone ?? '' })
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } catch (err) {
      setError((err as Error).message)
    } finally {
      setSubmitting(false)
    }
  }

  const calendlySrc = done
    ? `${CALENDLY_URL}?embed_domain=talkmate.com.au&embed_type=Inline&hide_gdpr_banner=1&primary_color=e8622a&name=${encodeURIComponent(done.name)}&email=${encodeURIComponent(done.email)}${toE164AU(done.phone) ? `&location=${encodeURIComponent(toE164AU(done.phone))}` : ''}`
    : ''

  return (
    <div className="trial-page">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <main className="trial-main">
        {done ? (
          <section className="trial-done">
            <p className="trial-eyebrow">Step 2 of 4</p>
            <h1>Thanks{done.name ? `, ${done.name.split(' ')[0]}` : ''}. Now pick a time for your setup call.</h1>
            <p className="trial-lead">20 minutes on the phone. We call you. If none of these times suit, we&apos;ll ring you anyway within one business day.</p>
            <iframe className="trial-calendly" src={calendlySrc} title="Book your TalkMate setup call" loading="lazy" />
          </section>
        ) : (
          <div className="trial-grid">
            <section className="trial-intro">
              <p className="trial-eyebrow">Every missed call is a job for someone else</p>
              <h1>Never miss another job. <span>We set it up, you try it free.</span></h1>
              <p className="trial-lead">
                TalkMate answers every call, day or night, takes the job details and puts emergencies straight through to you. We build it for your business and test it with you, then you try it on your real calls for 7 days.
              </p>
              <div className="trial-price">
                <p className="trial-price-main"><strong>From $299 a month</strong> after your free 7 days. That&apos;s under $10 a day.</p>
                <p className="trial-price-sub">One extra job a month can cover it. No card needed to start, no lock-in, cancel anytime. <Link href="/pricing" target="_blank">See all plans</Link></p>
              </div>
              <a
                className="trial-call"
                href={`tel:${DEMO_LINE_TEL}`}
                onClick={() => track('demo_call_click', { location: 'trial' })}
              >
                <span className="trial-call-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z" /></svg>
                </span>
                <span className="trial-call-text">
                  <strong>Hear it first: call our AI now</strong>
                  <span>Ring <b>{DEMO_LINE_DISPLAY}</b> any time and talk to it like a customer would. No sales pitch.</span>
                </span>
              </a>
            </section>

            <section className="trial-how">
              <ol className="trial-steps">
                {STEPS.map(([when, what]) => (
                  <li key={when}><strong>{when}</strong><span>{what}</span></li>
                ))}
              </ol>
              <ul className="trial-trust">
                <li>Gold Coast owned and operated</li>
                <li>Set up personally with you on a call</li>
                <li>Tells callers it&apos;s an AI, never pretends to be human</li>
                <li>Hand over to a real person any time</li>
              </ul>
              <p className="trial-more">Want the details first? <Link href="/how-it-works" target="_blank">See how it works</Link></p>
            </section>

            <form className="trial-form" onSubmit={submit}>
              <h2>Book your free trial</h2>
              <p className="trial-spots">We build every agent by hand, so we only set up a few new businesses each week.</p>
              {plan && <p className="trial-plan">Plan: <strong>{plan[0].toUpperCase() + plan.slice(1)}</strong> (you can change it later)</p>}

              <label>Your name<input name="full_name" required autoComplete="name" maxLength={120} /></label>
              <label>Business name<input name="business_name" required autoComplete="organization" maxLength={160} /></label>
              <div className="trial-row">
                <label>Mobile<input name="phone" required type="tel" autoComplete="tel" maxLength={40} /></label>
                <label>Email<input name="email" required type="email" autoComplete="email" maxLength={160} /></label>
              </div>
              <label>Your trade or industry
                <select name="industry" required defaultValue="">
                  <option value="" disabled>Choose one</option>
                  {INDUSTRIES.map(i => <option key={i}>{i}</option>)}
                </select>
              </label>
              <label>Anything we should know? <span className="trial-opt">(optional)</span>
                <textarea name="notes" rows={3} maxLength={1000} placeholder="For example: we miss calls after 5pm, or we use ServiceM8" />
              </label>
              <input type="text" name="company_website" tabIndex={-1} autoComplete="off" className="trial-hp" aria-hidden="true" />

              {error && <p className="trial-error" role="alert">{error}</p>}
              <button type="submit" disabled={submitting}>{submitting ? 'Sending…' : 'Next: pick a setup call time →'}</button>
              <p className="trial-fine">No card needed. We only use your details to set up your trial. See our <Link href="/privacy">privacy policy</Link>.</p>
            </form>
          </div>
        )}
      </main>
    </div>
  )
}

const CSS = `
.trial-page { min-height: 100vh; background: var(--navy); color: #fff; font-family: inherit; }
.trial-main { max-width: 1080px; margin: 0 auto; padding: 116px 16px 64px; }
.trial-grid { display: grid; grid-template-columns: minmax(0,1fr) minmax(0,480px); grid-template-areas: 'intro form' 'how form'; column-gap: 48px; row-gap: 0; align-items: start; }
.trial-intro { grid-area: intro; }
.trial-how { grid-area: how; }
.trial-form { grid-area: form; }
.trial-eyebrow { color: var(--orange); text-transform: uppercase; letter-spacing: .16em; font-size: 13px; font-weight: 700; margin: 0 0 14px; }
.trial-intro h1, .trial-done h1 { font-size: clamp(30px, 4.4vw, 44px); line-height: 1.1; letter-spacing: -1px; font-weight: 800; margin: 0 0 16px; }
.trial-intro h1 span { color: var(--orange); }
.trial-lead { color: rgba(255,255,255,0.7); font-size: 16px; line-height: 1.65; margin: 0 0 28px; }
.trial-steps { list-style: none; padding: 0; margin: 0 0 28px; display: grid; gap: 14px; }
.trial-steps li { display: grid; grid-template-columns: 120px 1fr; gap: 12px; padding: 14px 16px; border: 1px solid rgba(255,255,255,0.08); border-radius: 12px; background: rgba(255,255,255,0.03); font-size: 15px; line-height: 1.5; }
.trial-steps strong { color: var(--orange); }
.trial-steps span { color: rgba(255,255,255,0.8); }
.trial-price { margin: 0 0 20px; padding: 14px 18px; border-left: 3px solid var(--green, #22C55E); background: rgba(34,197,94,0.08); border-radius: 0 12px 12px 0; }
.trial-price p { margin: 0; }
.trial-price-main { font-size: 16px; color: #fff; line-height: 1.5; }
.trial-price-sub { margin-top: 4px !important; font-size: 14px; color: rgba(255,255,255,0.7); line-height: 1.5; }
.trial-price-sub a, .trial-more a { color: #fff; }
.trial-trust { list-style: none; padding: 0; margin: 0 0 18px; display: grid; gap: 8px; font-size: 14px; color: rgba(255,255,255,0.8); }
.trial-trust li { display: flex; gap: 10px; align-items: flex-start; }
.trial-trust li::before { content: '✓'; color: var(--green, #22C55E); font-weight: 800; }
.trial-more { margin: 0; font-size: 14px; color: rgba(255,255,255,0.6); }
.trial-spots { margin: -6px 0 0; font-size: 13.5px; color: #B4501F; font-weight: 600; }
.trial-call { display: flex; align-items: center; gap: 14px; margin: 0 0 28px; padding: 16px 18px; border: 1px solid rgba(232,98,42,0.55); border-radius: 14px; background: rgba(232,98,42,0.10); color: #fff; text-decoration: none; transition: background .15s, border-color .15s; }
.trial-call:hover { background: rgba(232,98,42,0.18); border-color: var(--orange); }
.trial-call-icon { flex: 0 0 44px; width: 44px; height: 44px; border-radius: 999px; background: var(--orange); color: #fff; display: grid; place-items: center; }
.trial-call-text { display: grid; gap: 3px; font-size: 14px; line-height: 1.45; color: rgba(255,255,255,0.75); }
.trial-call-text strong { font-size: 16px; color: #fff; }
.trial-call-text b { color: #fff; white-space: nowrap; }
.trial-form { background: #fff; color: #0B1226; border-radius: 18px; padding: 26px 24px; display: grid; gap: 14px; box-shadow: 0 24px 60px -30px rgba(0,0,0,0.6); }
.trial-form h2 { margin: 0; font-size: 22px; }
.trial-plan { margin: 0; font-size: 14px; color: #4A5168; }
.trial-form label { display: grid; gap: 6px; font-size: 14px; font-weight: 600; color: #0B1226; }
.trial-form input, .trial-form select, .trial-form textarea { font: inherit; font-weight: 400; font-size: 16px; padding: 11px 12px; border: 1px solid #D5DBE5; border-radius: 10px; background: #fff; color: #0B1226; width: 100%; box-sizing: border-box; }
.trial-form input:focus, .trial-form select:focus, .trial-form textarea:focus { outline: 2px solid var(--orange); outline-offset: 1px; }
.trial-row { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
.trial-opt { font-weight: 400; color: #6B7388; }
.trial-hp { position: absolute; left: -9999px; width: 1px; height: 1px; opacity: 0; }
.trial-form button { margin-top: 4px; padding: 14px 18px; border: 0; border-radius: 999px; background: var(--orange); color: #fff; font-size: 16px; font-weight: 700; cursor: pointer; }
.trial-form button:disabled { opacity: .6; cursor: wait; }
.trial-error { margin: 0; padding: 10px 12px; border-radius: 10px; background: #FEE2E2; color: #991B1B; font-size: 14px; }
.trial-fine { margin: 0; font-size: 12.5px; color: #6B7388; }
.trial-fine a { color: #4A5168; }
.trial-done { max-width: 820px; margin: 0 auto; text-align: center; }
.trial-calendly { width: 100%; height: 720px; border: 0; border-radius: 16px; background: #fff; margin-top: 8px; }
@media (max-width: 900px) {
  .trial-grid { grid-template-columns: 1fr; grid-template-areas: 'intro' 'form' 'how'; row-gap: 28px; }
}
@media (max-width: 520px) {
  .trial-row { grid-template-columns: 1fr; }
  .trial-steps li { grid-template-columns: 1fr; gap: 4px; }
  .trial-main { padding-top: 92px; }
  .trial-calendly { height: 900px; }
}
`
