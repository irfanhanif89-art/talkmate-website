'use client'

import { useEffect, useState } from 'react'
import { ArrowRight, Check } from 'lucide-react'
import { captureAttribution, readAttribution } from '@/lib/attribution'
import { track } from '@/lib/track'

// Partner sign-up form on /partners. Anyone can apply, no TalkMate account
// needed. Posts to /api/partner, which alerts Irfan. Existing customers are
// pointed to their Refer and Earn page in the portal instead.
export default function PartnerForm() {
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [done, setDone] = useState(false)

  useEffect(() => {
    try { captureAttribution() } catch { /* never break the page over tracking */ }
  }, [])

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setSubmitting(true)
    setError(null)
    const data = Object.fromEntries(new FormData(e.currentTarget).entries()) as Record<string, string>
    try {
      const res = await fetch('/api/partner', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, attribution: readAttribution() }),
      })
      const out = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string }
      if (!res.ok || out.ok === false) throw new Error(out.error || 'Something went wrong. Please try again.')
      track('partner_enquiry', { interest: data.interest })
      setDone(true)
    } catch (err) {
      setError((err as Error).message)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section id="join" style={{ background: 'var(--light)', scrollMarginTop: 80 }}>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div className="section-pad" style={{ maxWidth: 1080, margin: '0 auto' }}>
        <div className="pf-grid">
          <div>
            <div className="section-eyebrow">Join the partner program</div>
            <h2 className="section-h dark" style={{ textAlign: 'left' }}>
              Tell us a bit about you. <span style={{ color: 'var(--orange)' }}>We&apos;ll get you set up.</span>
            </h2>
            <p style={{ fontSize: 15, color: 'var(--muted)', lineHeight: 1.65, marginTop: 12 }}>
              Free to join and you don&apos;t need to be a TalkMate customer. We&apos;ll set up your partner account, send your referral link and answer any questions.
            </p>
            <p style={{ fontSize: 14, color: 'var(--muted)', lineHeight: 1.65, marginTop: 16 }}>
              Already a TalkMate customer? Your referral link is ready in your TalkMate app.{' '}
              <a href="https://app.talkmate.com.au/refer-and-earn" style={{ color: 'var(--orange)', fontWeight: 600 }}>
                Log in to Refer and Earn
              </a>
            </p>
          </div>

          {done ? (
            <div className="pf-card" style={{ textAlign: 'center' }}>
              <div style={{ width: 52, height: 52, background: 'rgba(34,197,94,0.12)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 14px' }}>
                <Check size={26} color="#16A34A" />
              </div>
              <div style={{ fontSize: 19, fontWeight: 700, color: 'var(--navy)', marginBottom: 6 }}>Thanks, we&apos;ve got your details</div>
              <div style={{ fontSize: 14, color: 'var(--muted)', lineHeight: 1.6 }}>
                We&apos;ll be in touch soon to get you set up.
              </div>
            </div>
          ) : (
            <form onSubmit={submit} className="pf-card">
              <input type="text" name="company_website" tabIndex={-1} autoComplete="off" className="pf-hp" aria-hidden="true" />
              <label className="pf-field">
                <span>Your name</span>
                <input name="full_name" required placeholder="Pat Smith" autoComplete="name" />
              </label>
              <label className="pf-field">
                <span>Mobile</span>
                <input name="phone" required type="tel" placeholder="0412 345 678" autoComplete="tel" />
              </label>
              <label className="pf-field">
                <span>Email</span>
                <input name="email" required type="email" placeholder="pat@example.com.au" autoComplete="email" />
              </label>
              <label className="pf-field">
                <span>Business name (optional)</span>
                <input name="business_name" placeholder="Smith Accounting" autoComplete="organization" />
              </label>
              <label className="pf-field">
                <span>I&apos;m interested in</span>
                <select name="interest" defaultValue="referral">
                  <option value="referral">Referring businesses (earn 15 to 25% monthly)</option>
                  <option value="whitelabel">Selling TalkMate under my own name</option>
                </select>
              </label>
              <label className="pf-field">
                <span>Who would you refer? (optional)</span>
                <textarea name="about" rows={3} placeholder="For example: I'm a bookkeeper with 40 trade clients" />
              </label>
              {error && <p className="pf-error" role="alert">{error}</p>}
              <button type="submit" disabled={submitting} className="btn-orange pf-submit">
                {submitting ? 'Sending...' : 'Apply to become a partner'} <ArrowRight size={16} />
              </button>
              <p style={{ fontSize: 12, color: 'var(--muted)', marginTop: 10, textAlign: 'center' }}>
                We only use your details to set up your partner account.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}

const CSS = `
.pf-grid { display: grid; grid-template-columns: 1fr minmax(320px, 480px); gap: 40px; align-items: start; }
@media (max-width: 880px) { .pf-grid { grid-template-columns: 1fr; gap: 28px; } }
.pf-card { background: white; border: 1px solid var(--edge); border-radius: 16px; padding: 24px; }
.pf-field { display: block; margin-bottom: 14px; }
.pf-field span { display: block; font-size: 12px; font-weight: 600; color: var(--navy); margin-bottom: 6px; }
.pf-field input, .pf-field select, .pf-field textarea {
  width: 100%; padding: 11px 12px; border: 1px solid var(--edge); border-radius: 9px;
  font-family: Outfit, sans-serif; font-size: 15px; color: var(--navy); background: white; outline: none;
}
.pf-field textarea { resize: vertical; }
.pf-field input:focus, .pf-field select:focus, .pf-field textarea:focus { border-color: var(--orange); }
.pf-submit { width: 100%; justify-content: center; border: none; cursor: pointer; font-size: 15px; }
.pf-submit:disabled { opacity: 0.6; cursor: default; }
.pf-error { color: #B91C1C; font-size: 13px; margin: 0 0 10px; }
.pf-hp { position: absolute; left: -9999px; width: 1px; height: 1px; opacity: 0; }
`
