'use client'

import { useState } from 'react'
import Link from 'next/link'
import { TRIAL_INDUSTRIES, calendlySrc, submitTrialRequest, type TrialDone } from '@/lib/trial'
import { SELECTION_KEY, selectionSummary, type AddonKey, type BillingCycle } from '@/lib/pricing'

// What the visitor ticked in the pricing builder above, if anything.
function readSelection(): string | null {
  try {
    const raw = sessionStorage.getItem(SELECTION_KEY)
    if (!raw) return null
    const v = JSON.parse(raw) as { addons?: AddonKey[]; cycle?: BillingCycle }
    if (!Array.isArray(v.addons) || v.addons.length === 0) return null
    return selectionSummary(v.addons, v.cycle === 'annual' ? 'annual' : 'monthly')
  } catch {
    return null
  }
}

// The free-trial form, placed on /pricing so visitors who come here to check
// the price can start their trial without going back to /trial. Same fields,
// same /api/trial endpoint and same Google Ads conversion as /trial.
export default function PricingTrialForm() {
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [done, setDone] = useState<TrialDone | null>(null)

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setSubmitting(true)
    setError(null)
    try {
      setDone(await submitTrialRequest(e.currentTarget, { page: 'pricing', interest: readSelection() }))
      document.getElementById('start-trial')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    } catch (err) {
      setError((err as Error).message)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section id="start-trial" className="ptf">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      {done ? (
        <div className="ptf-done">
          <p className="ptf-eyebrow">Step 2 of 4</p>
          <h2>Thanks{done.name ? `, ${done.name.split(' ')[0]}` : ''}. Now pick a time for your setup call.</h2>
          <p className="ptf-lead">20 minutes on the phone. We call you. If none of these times suit, we&apos;ll ring you anyway within one business day.</p>
          <iframe className="ptf-calendly" src={calendlySrc(done)} title="Book your TalkMate setup call" loading="lazy" />
        </div>
      ) : (
        <div className="ptf-grid">
          <div className="ptf-intro">
            <p className="ptf-eyebrow">Start your free 14 days</p>
            <h2>Happy with the price? <span>Try it free first.</span></h2>
            <p className="ptf-lead">Fill this in and pick a time for a 20-minute setup call. We set it up for your business, test it with you, then you use it on your real calls for 14 days.</p>
            <ul className="ptf-trust">
              <li>No card needed to start</li>
              <li>No setup fee, no lock-in</li>
              <li>From $97 a month after the trial, or walk away</li>
            </ul>
          </div>
          <form className="ptf-form" onSubmit={submit}>
            <h3>Book your free trial</h3>
            <label>Your name<input name="full_name" required autoComplete="name" maxLength={120} /></label>
            <label>Business name<input name="business_name" required autoComplete="organization" maxLength={160} /></label>
            <div className="ptf-row">
              <label>Mobile<input name="phone" required type="tel" autoComplete="tel" maxLength={40} /></label>
              <label>Email<input name="email" required type="email" autoComplete="email" maxLength={160} /></label>
            </div>
            <label>Your trade or industry
              <select name="industry" required defaultValue="">
                <option value="" disabled>Choose one</option>
                {TRIAL_INDUSTRIES.map(i => <option key={i}>{i}</option>)}
              </select>
            </label>
            <label>Anything we should know? <span className="ptf-opt">(optional)</span>
              <textarea name="notes" rows={2} maxLength={900} placeholder="For example: we miss calls after 5pm, or we use ServiceM8" />
            </label>
            <input type="text" name="company_website" tabIndex={-1} autoComplete="off" className="ptf-hp" aria-hidden="true" />
            {error && <p className="ptf-error" role="alert">{error}</p>}
            <button type="submit" disabled={submitting}>{submitting ? 'Sending…' : 'Next: pick a setup call time →'}</button>
            <p className="ptf-fine">No card needed. We only use your details to set up your trial. See our <Link href="/privacy">privacy policy</Link>.</p>
          </form>
        </div>
      )}
    </section>
  )
}

const CSS = `
.ptf { background: var(--bg); padding: 80px 24px; scroll-margin-top: 80px; }
.ptf-grid { max-width: 1040px; margin: 0 auto; display: grid; grid-template-columns: minmax(0,1fr) minmax(0,460px); gap: 48px; align-items: center; }
.ptf-eyebrow { color: var(--orange); text-transform: uppercase; letter-spacing: .16em; font-size: 13px; font-weight: 700; margin: 0 0 14px; }
.ptf-intro h2, .ptf-done h2 { font-size: clamp(28px, 4vw, 40px); line-height: 1.12; letter-spacing: -0.8px; font-weight: 800; color: var(--ink); margin: 0 0 16px; }
.ptf-intro h2 span { color: var(--orange); }
.ptf-lead { color: rgba(27,36,51,0.82); font-size: 16px; line-height: 1.65; margin: 0 0 22px; }
.ptf-trust { list-style: none; padding: 0; margin: 0; display: grid; gap: 10px; font-size: 15px; color: rgba(27,36,51,0.88); }
.ptf-trust li { display: flex; gap: 10px; }
.ptf-trust li::before { content: '✓'; color: #12805F; font-weight: 800; }
.ptf-form { background: #fff; border-radius: 18px; padding: 26px 24px; display: grid; gap: 14px; border: 1px solid #E1E7EF; box-shadow: 0 24px 60px -30px rgba(27,36,51,0.3); }
.ptf-form h3 { margin: 0; font-size: 22px; color: var(--ink); }
.ptf-form label { display: grid; gap: 6px; font-size: 14px; font-weight: 600; color: var(--ink); }
.ptf-form input, .ptf-form select, .ptf-form textarea { font: inherit; font-weight: 400; font-size: 16px; padding: 11px 12px; border: 1px solid #D5DBE5; border-radius: 10px; background: #fff; color: var(--ink); width: 100%; box-sizing: border-box; }
.ptf-form input:focus, .ptf-form select:focus, .ptf-form textarea:focus { outline: 2px solid var(--orange); outline-offset: 1px; }
.ptf-row { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
.ptf-opt { font-weight: 400; color: #6B7388; }
.ptf-hp { position: absolute; left: -9999px; width: 1px; height: 1px; opacity: 0; }
.ptf-form button { margin-top: 4px; padding: 14px 18px; border: 0; border-radius: 999px; background: var(--orange); color: #fff; font-size: 16px; font-weight: 700; cursor: pointer; }
.ptf-form button:disabled { opacity: .6; cursor: wait; }
.ptf-error { margin: 0; padding: 10px 12px; border-radius: 10px; background: #FEE2E2; color: #991B1B; font-size: 14px; }
.ptf-fine { margin: 0; font-size: 12.5px; color: #6B7388; }
.ptf-fine a { color: #4A5168; }
.ptf-done { max-width: 820px; margin: 0 auto; text-align: center; }
.ptf-calendly { width: 100%; height: 720px; border: 0; border-radius: 16px; background: #fff; margin-top: 8px; }
@media (max-width: 900px) {
  .ptf { padding: 56px 16px; }
  .ptf-grid { grid-template-columns: 1fr; gap: 28px; }
}
@media (max-width: 520px) {
  .ptf-row { grid-template-columns: 1fr; }
  .ptf-calendly { height: 900px; }
}
`
