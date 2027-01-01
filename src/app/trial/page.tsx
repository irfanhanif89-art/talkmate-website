'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import IntroVideo from '@/components/IntroVideo'
import { WHAT_IT_DOES } from '@/lib/what-it-does'
import { captureAttribution } from '@/lib/attribution'
import { track } from '@/lib/track'
import { DEMO_LINE_TEL, DEMO_LINE_DISPLAY } from '@/lib/demo-line'
import { useStickyOffset } from '@/lib/use-sticky-offset'
import { calendlySrc as buildCalendlySrc, startTrialRequest, completeTrialRequest, type TrialDone } from '@/lib/trial'

// Free 14-day trial: a 3-step form (Dec 2026).
//   Step 1: name + mobile. Saved straight away, so a drop-off is still a lead.
//   Step 2: business name + email. Completes the same lead.
//   Step 3: a celebration, then the visitor books their setup call in Calendly.
// Small steps first, then the bigger ask: each "Next" is a little yes.

// The live demo line: a TalkMate agent answers it 24/7.

const STEPS = [
  ['30 seconds', 'Tell us who you are and what your business is called.'],
  ['20 minutes', 'A setup call. We ask about your services, hours and how you take jobs.'],
  ['Within 24 hours', 'We build your agent and test it. You hear it before any customer does.'],
  ['14 days free', 'Send it your real calls. No card needed, no lock-in.'],
]

export default function TrialPage() {
  const [step, setStep] = useState<1 | 2 | 3>(1)
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [business, setBusiness] = useState('')
  const [email, setEmail] = useState('')
  const [honeypot, setHoneypot] = useState('')
  const [requestId, setRequestId] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [done, setDone] = useState<TrialDone | null>(null)
  const mbarRef = useRef<HTMLDivElement | null>(null)
  useStickyOffset(mbarRef, !(step === 3 && done))
  const step2First = useRef<HTMLInputElement>(null)

  useEffect(() => {
    captureAttribution()
  }, [])

  useEffect(() => {
    if (step === 2) step2First.current?.focus()
    if (step === 3) {
      window.scrollTo({ top: 0, behavior: 'smooth' })
      fireConfetti()
    }
  }, [step])

  async function nextFromStep1(e: React.FormEvent) {
    e.preventDefault()
    setError(null)
    if (phone.replace(/\D/g, '').length < 8) {
      setError('Please enter a valid mobile number.')
      return
    }
    // Came back from step 2: the lead is already saved, and step 2 sends the
    // name and phone again, so any edit here is picked up without a second lead.
    if (requestId) {
      setStep(2)
      return
    }
    setBusy(true)
    try {
      setRequestId(await startTrialRequest(name.trim(), phone.trim(), honeypot))
      setStep(2)
    } catch (err) {
      setError((err as Error).message)
    } finally {
      setBusy(false)
    }
  }

  async function nextFromStep2(e: React.FormEvent) {
    e.preventDefault()
    setError(null)
    setBusy(true)
    try {
      setDone(
        await completeTrialRequest({
          request_id: requestId,
          full_name: name.trim(),
          phone: phone.trim(),
          business_name: business.trim(),
          email: email.trim(),
          honeypot,
        }),
      )
      setStep(3)
    } catch (err) {
      setError((err as Error).message)
    } finally {
      setBusy(false)
    }
  }

  const firstName = name.trim().split(/\s+/)[0] || ''

  if (step === 3 && done) {
    return (
      <div className="trial-page">
        <style dangerouslySetInnerHTML={{ __html: CSS }} />
        <main className="trial-main">
          <section className="trial-done">
            <div className="trial-burst" aria-hidden="true">
              <svg viewBox="0 0 52 52" width="76" height="76"><circle cx="26" cy="26" r="24" /><path d="M15 27l7 7 15-16" /></svg>
            </div>
            <p className="trial-eyebrow">You&apos;re in 🎉</p>
            <h1>Nice one{firstName ? `, ${firstName}` : ''}! <span>Your AI receptionist is on its way.</span></h1>
            <p className="trial-lead">
              {business.trim() ? <><strong>{business.trim()}</strong> is about to stop missing calls. </> : null}
              That&apos;s the hard part done. Grab a time below and we&apos;ll build your agent with you.
            </p>
            <ul className="trial-wins">
              <li><b>✓</b> 14 days free, no card needed</li>
              <li><b>✓</b> Built and tested for your business</li>
              <li><b>✓</b> Answers every call, day and night</li>
            </ul>
            <div className="trial-progress trial-progress--done" aria-hidden="true"><span style={{ width: '100%' }} /></div>
            <p className="trial-steplabel">Final step: pick a time for your 20 minute setup call. We call you.</p>
            <iframe className="trial-calendly" src={buildCalendlySrc(done)} title="Book your TalkMate setup call" loading="lazy" />
            <p className="trial-fine trial-fine--center">None of the times suit? No stress. We&apos;ll ring you within one business day anyway.</p>
          </section>
        </main>
      </div>
    )
  }

  return (
    <div className="trial-page">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <main className="trial-main">
        <div className="trial-grid">
          <section className="trial-intro">
            <h1>TalkMate takes your calls. <span>You take care of the business.</span></h1>
            <p className="trial-offer">We set it up for you. Try it free for 14 days, no card needed.</p>
            <ul className="trial-proof">
              <li>Gold Coast owned</li>
              <li>Set up with you personally</li>
              <li>14 day money-back guarantee</li>
            </ul>
          </section>

          <section className="trial-video">
            <IntroVideo location="trial" />
            <a className="trial-jump" href="#trial-form">Start for free</a>
          </section>

          <section className="trial-leadwrap">
            <p className="trial-lead">
              <strong>It&apos;s like having a second you.</strong> TalkMate answers every call, books the job into your calendar, texts the customer, sends the invoice and gets you paid. More jobs booked, fewer no-shows, and your evenings back.
            </p>
          </section>

          <section className="trial-callwrap">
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
          <section className="trial-list" aria-labelledby="trial-list-title">
            <h2 id="trial-list-title">What TalkMate does, <span>and what that means for you</span></h2>
            <div className="trial-list-groups">
              {WHAT_IT_DOES.map((item) => (
                <div className="trial-list-group" key={item.title}>
                  <h3>{item.title}</h3>
                  <ul>
                    {item.points.map(([lead, rest]) => (
                      <li key={lead}><span className="trial-list-check" aria-hidden="true">✓</span><span><b>{lead}</b><span className="trial-list-means">{rest}</span></span></li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <a className="trial-list-cta" href="#trial-form">Start for free</a>
          </section>

          <div className="trial-form" id="trial-form">
            <div className="trial-formhead">
              <span className="trial-steplabel">Step {step} of 3</span>
              <span className="trial-steptag">{step === 1 ? 'Takes 30 seconds' : 'Almost there'}</span>
            </div>
            <div className="trial-progress" aria-hidden="true"><span style={{ width: step === 1 ? '33%' : '66%' }} /></div>

            {step === 1 ? (
              <form onSubmit={nextFromStep1} className="trial-stepform" key="s1">
                <h2>Start for free</h2>
                <p className="trial-sub">First, who should we talk to?</p>
                <label>Your name<input name="full_name" required autoComplete="name" maxLength={120} value={name} onChange={e => setName(e.target.value)} /></label>
                <label>Mobile<input name="phone" required type="tel" autoComplete="tel" inputMode="tel" maxLength={40} value={phone} onChange={e => setPhone(e.target.value)} /></label>
                <input type="text" name="company_website" tabIndex={-1} autoComplete="off" className="trial-hp" aria-hidden="true" value={honeypot} onChange={e => setHoneypot(e.target.value)} />
                {error && <p className="trial-error" role="alert">{error}</p>}
                <button type="submit" disabled={busy}>{busy ? 'One sec…' : 'Next →'}</button>
                <p className="trial-fine">No card needed. We only use your details to set up your trial. See our <Link href="/privacy">privacy policy</Link>.</p>
              </form>
            ) : (
              <form onSubmit={nextFromStep2} className="trial-stepform" key="s2">
                <h2>Great{firstName ? `, ${firstName}` : ''}! Now your business.</h2>
                <p className="trial-sub">So we can build your agent around it.</p>
                <label>Business name<input ref={step2First} name="business_name" required autoComplete="organization" maxLength={160} value={business} onChange={e => setBusiness(e.target.value)} /></label>
                <label>Email<input name="email" required type="email" autoComplete="email" maxLength={160} value={email} onChange={e => setEmail(e.target.value)} /></label>
                {error && <p className="trial-error" role="alert">{error}</p>}
                <button type="submit" disabled={busy}>{busy ? 'Saving…' : 'Next: book my setup call →'}</button>
                <button type="button" className="trial-back" onClick={() => { setError(null); setStep(1) }}>← Back</button>
              </form>
            )}
          </div>
        </div>
      </main>

      <div className="trial-mbar" ref={mbarRef}>
        <a className="trial-mbar-call" href={`tel:${DEMO_LINE_TEL}`} onClick={() => track('demo_call_click', { location: 'trial_bar' })}>Call our AI</a>
        <a className="trial-mbar-start" href="#trial-form">Start for free</a>
      </div>
    </div>
  )
}

// A short burst of confetti on the "you're in" screen. No library, and it
// skips itself for people who have asked their device to reduce motion.
function fireConfetti() {
  if (typeof window === 'undefined') return
  if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return
  const canvas = document.createElement('canvas')
  canvas.setAttribute('aria-hidden', 'true')
  canvas.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:9999'
  document.body.appendChild(canvas)
  const ctx = canvas.getContext('2d')
  if (!ctx) { canvas.remove(); return }
  const dpr = window.devicePixelRatio || 1
  const W = window.innerWidth
  const H = window.innerHeight
  canvas.width = W * dpr
  canvas.height = H * dpr
  ctx.scale(dpr, dpr)
  const colours = ['#E8622A', '#22C55E', '#1565C0', '#F5B841', '#ffffff']
  const bits = Array.from({ length: 160 }, (_, i) => {
    const fromLeft = i % 2 === 0
    return {
      x: fromLeft ? W * 0.15 : W * 0.85,
      y: H * 0.35,
      vx: (fromLeft ? 1 : -1) * (2 + Math.random() * 7),
      vy: -6 - Math.random() * 9,
      size: 6 + Math.random() * 6,
      rot: Math.random() * Math.PI,
      vr: (Math.random() - 0.5) * 0.3,
      colour: colours[i % colours.length],
    }
  })
  const start = performance.now()
  function frame(now: number) {
    const t = now - start
    ctx!.clearRect(0, 0, W, H)
    for (const b of bits) {
      b.vy += 0.25
      b.vx *= 0.99
      b.x += b.vx
      b.y += b.vy
      b.rot += b.vr
      ctx!.save()
      ctx!.globalAlpha = Math.max(0, 1 - t / 3200)
      ctx!.translate(b.x, b.y)
      ctx!.rotate(b.rot)
      ctx!.fillStyle = b.colour
      ctx!.fillRect(-b.size / 2, -b.size / 4, b.size, b.size / 2)
      ctx!.restore()
    }
    if (t < 3200) requestAnimationFrame(frame)
    else canvas.remove()
  }
  requestAnimationFrame(frame)
}

const CSS = `
.trial-page { min-height: 100vh; background: var(--bg); color: var(--ink); font-family: inherit; }
.trial-main { max-width: 1080px; margin: 0 auto; padding: 116px 16px 64px; }
.trial-grid { display: grid; grid-template-columns: minmax(0,1fr) minmax(0,460px); grid-template-areas: 'intro form' 'video form' 'lead form' 'call form' 'how form' 'list list'; column-gap: 48px; row-gap: 0; align-items: start; }
.trial-intro { grid-area: intro; }
.trial-video { grid-area: video; margin: 4px 0 26px; }
@media (min-width: 901px) { .trial-video .intro-video { max-width: 420px; } }
.trial-leadwrap { grid-area: lead; }
.trial-callwrap { grid-area: call; }
.trial-jump { display: none; }
.trial-proof { list-style: none; display: flex; flex-wrap: wrap; gap: 8px; padding: 0; margin: 14px 0 0; }
.trial-proof li { padding: 6px 12px; border-radius: 999px; background: rgba(34,197,94,0.12); color: #0F6B4C; font-size: 13.5px; font-weight: 700; }
.trial-proof li::before { content: '✓ '; }
.trial-mbar { display: none; position: fixed; left: 0; right: 0; bottom: 0; z-index: 80; gap: 10px; padding: 10px 14px calc(10px + env(safe-area-inset-bottom)); background: #fff; border-top: 1px solid rgba(27,36,51,0.1); box-shadow: 0 -10px 30px -12px rgba(27,36,51,0.25); }
.trial-mbar a { flex: 1; text-align: center; padding: 14px 10px; border-radius: 999px; font-size: 16px; font-weight: 800; text-decoration: none; }
.trial-mbar-call { border: 2px solid var(--orange); color: var(--orange); background: #fff; }
.trial-mbar-start { background: var(--orange); color: #fff; }
.trial-how { grid-area: how; }
.trial-form { grid-area: form; }
.trial-list { grid-area: list; margin-top: 56px; padding-top: 48px; border-top: 1px solid rgba(27,36,51,0.1); }
.trial-list h2 { font-size: clamp(26px, 3.4vw, 36px); line-height: 1.15; letter-spacing: -0.5px; font-weight: 800; margin: 0 0 28px; text-align: center; }
.trial-list h2 span { color: var(--orange); }
.trial-list-groups { display: grid; grid-template-columns: repeat(2, minmax(0,1fr)); gap: 28px 40px; }
.trial-list-group h3 { margin: 0 0 14px; padding: 10px 14px; border-radius: 10px; background: rgba(72,117,185,0.1); font-size: 19px; font-weight: 800; }
.trial-list-group ul { list-style: none; margin: 0; padding: 0; display: grid; gap: 12px; }
.trial-list-group li { display: flex; gap: 12px; align-items: flex-start; font-size: 16px; line-height: 1.45; }
.trial-list-check { color: var(--green, #22C55E); font-weight: 800; }
.trial-list-group b { display: block; color: var(--ink); }
.trial-list-means { display: block; color: rgba(27,36,51,0.7); font-size: 15px; margin-top: 2px; }
.trial-list-cta { display: block; width: fit-content; margin: 36px auto 0; padding: 15px 28px; border-radius: 999px; background: var(--orange); color: #fff; font-size: 17px; font-weight: 800; text-decoration: none; }
@media (max-width: 900px) { .trial-list { margin-top: 16px; padding-top: 32px; } .trial-list-groups { grid-template-columns: 1fr; } .trial-list-cta { width: 100%; max-width: 520px; text-align: center; } }

.trial-eyebrow { color: var(--orange); text-transform: uppercase; letter-spacing: .16em; font-size: 13px; font-weight: 700; margin: 0 0 14px; }
.trial-intro h1, .trial-done h1 { font-size: clamp(30px, 4.4vw, 44px); line-height: 1.1; letter-spacing: -1px; font-weight: 800; margin: 0 0 16px; }
.trial-intro h1 span, .trial-done h1 span { color: var(--orange); }
.trial-offer { margin: 0; font-size: 18px; line-height: 1.5; font-weight: 600; color: #4A5168; }
.trial-lead { color: rgba(27,36,51,0.82); font-size: 16px; line-height: 1.65; margin: 0 0 28px; }
.trial-steps { list-style: none; padding: 0; margin: 0 0 28px; display: grid; gap: 14px; }
.trial-steps li { display: grid; grid-template-columns: 120px 1fr; gap: 12px; padding: 14px 16px; border: 1px solid rgba(27,36,51,0.088); border-radius: 12px; background: rgba(27,36,51,0.033); font-size: 15px; line-height: 1.5; }
.trial-steps strong { color: var(--orange); }
.trial-steps span { color: rgba(27,36,51,0.88); }
.trial-trust { list-style: none; padding: 0; margin: 0 0 18px; display: grid; gap: 8px; font-size: 14px; color: rgba(27,36,51,0.88); }
.trial-trust li { display: flex; gap: 10px; align-items: flex-start; }
.trial-trust li::before { content: '✓'; color: var(--green, #22C55E); font-weight: 800; }
.trial-more { margin: 0; font-size: 14px; color: rgba(27,36,51,0.76); }
.trial-more a { color: var(--ink); }
.trial-call { display: flex; align-items: center; gap: 14px; margin: 0 0 28px; padding: 16px 18px; border: 1px solid rgba(232,98,42,0.55); border-radius: 14px; background: rgba(232,98,42,0.10); color: var(--ink); text-decoration: none; transition: background .15s, border-color .15s; }
.trial-call:hover { background: rgba(232,98,42,0.18); border-color: var(--orange); }
.trial-call-icon { flex: 0 0 44px; width: 44px; height: 44px; border-radius: 999px; background: var(--orange); color: #fff; display: grid; place-items: center; }
.trial-call-text { display: grid; gap: 3px; font-size: 14px; line-height: 1.45; color: rgba(27,36,51,0.85); }
.trial-call-text strong { font-size: 16px; color: var(--ink); }
.trial-call-text b { color: var(--ink); white-space: nowrap; }
.trial-form { background: #fff; color: var(--ink); border-radius: 18px; padding: 24px; border: 1px solid #E1E7EF; box-shadow: 0 24px 60px -30px rgba(27,36,51,0.3); }
.trial-formhead { display: flex; justify-content: space-between; align-items: baseline; gap: 12px; margin-bottom: 8px; }
.trial-steplabel { font-size: 13px; font-weight: 700; color: var(--orange); text-transform: uppercase; letter-spacing: .08em; }
.trial-steptag { font-size: 13px; color: #6B7388; }
.trial-progress { height: 8px; border-radius: 999px; background: #EEF1F6; overflow: hidden; margin-bottom: 18px; }
.trial-progress span { display: block; height: 100%; border-radius: 999px; background: linear-gradient(90deg, var(--orange), #F5B841); transition: width .5s cubic-bezier(.2,.8,.2,1); }
.trial-progress--done { max-width: 420px; margin: 26px auto 10px; }
.trial-progress--done span { background: linear-gradient(90deg, var(--orange), var(--green, #22C55E)); }
.trial-stepform { display: grid; gap: 14px; animation: trialIn .35s ease both; }
@keyframes trialIn { from { opacity: 0; transform: translateX(18px); } to { opacity: 1; transform: none; } }
.trial-stepform h2 { margin: 0; font-size: 22px; line-height: 1.25; }
.trial-sub { margin: -6px 0 2px; font-size: 15px; color: #4A5168; }
.trial-stepform label { display: grid; gap: 6px; font-size: 14px; font-weight: 600; color: var(--ink); }
.trial-stepform input { font: inherit; font-weight: 400; font-size: 16px; padding: 12px 12px; border: 1px solid #D5DBE5; border-radius: 10px; background: #fff; color: var(--ink); width: 100%; box-sizing: border-box; }
.trial-stepform input:focus { outline: 2px solid var(--orange); outline-offset: 1px; }
.trial-hp { position: absolute; left: -9999px; width: 1px; height: 1px; opacity: 0; }
.trial-stepform button[type=submit] { margin-top: 4px; padding: 15px 18px; border: 0; border-radius: 999px; background: var(--orange); color: #fff; font-size: 17px; font-weight: 800; cursor: pointer; box-shadow: 0 10px 24px -10px rgba(232,98,42,0.7); transition: transform .12s, box-shadow .12s; }
.trial-stepform button[type=submit]:hover { transform: translateY(-1px); box-shadow: 0 14px 28px -10px rgba(232,98,42,0.8); }
.trial-stepform button:disabled { opacity: .6; cursor: wait; transform: none; }
.trial-back { justify-self: start; padding: 4px 0; border: 0; background: none; color: #6B7388; font-size: 14px; cursor: pointer; }
.trial-back:hover { color: var(--ink); }
.trial-error { margin: 0; padding: 10px 12px; border-radius: 10px; background: #FEE2E2; color: #991B1B; font-size: 14px; }
.trial-fine { margin: 0; font-size: 12.5px; color: #6B7388; }
.trial-fine a { color: #4A5168; }
.trial-fine--center { text-align: center; margin-top: 12px; }
.trial-done { max-width: 820px; margin: 0 auto; text-align: center; }
.trial-done .trial-lead { max-width: 620px; margin-left: auto; margin-right: auto; margin-bottom: 18px; }
.trial-burst { display: inline-grid; place-items: center; margin-bottom: 14px; animation: trialPop .6s cubic-bezier(.2,1.6,.4,1) both; }
.trial-burst circle { fill: var(--green, #22C55E); }
.trial-burst path { fill: none; stroke: #fff; stroke-width: 5; stroke-linecap: round; stroke-linejoin: round; stroke-dasharray: 40; stroke-dashoffset: 40; animation: trialTick .45s .35s ease forwards; }
@keyframes trialPop { from { transform: scale(.3); opacity: 0; } to { transform: scale(1); opacity: 1; } }
@keyframes trialTick { to { stroke-dashoffset: 0; } }
.trial-wins { list-style: none; padding: 0; margin: 0 auto; display: flex; flex-wrap: wrap; justify-content: center; gap: 10px; }
.trial-wins li { padding: 8px 14px; border-radius: 999px; background: rgba(34,197,94,0.12); color: var(--ink); font-size: 14px; font-weight: 600; animation: trialIn .4s ease both; }
.trial-wins li:nth-child(2) { animation-delay: .12s; }
.trial-wins li:nth-child(3) { animation-delay: .24s; }
.trial-wins b { color: var(--green, #22C55E); margin-right: 4px; }
.trial-calendly { width: 100%; height: 720px; border: 0; border-radius: 16px; background: #fff; margin-top: 8px; }
@media (prefers-reduced-motion: reduce) {
  .trial-stepform, .trial-wins li, .trial-burst { animation: none; }
  .trial-burst path { animation: none; stroke-dashoffset: 0; }
  .trial-progress span { transition: none; }
}
@media (max-width: 900px) {
  .trial-grid { grid-template-columns: 1fr; grid-template-areas: 'intro' 'call' 'video' 'lead' 'form' 'how' 'list'; row-gap: 24px; }
  .trial-main { padding-bottom: 110px; }
  .trial-mbar { display: flex; }
  .trial-proof { gap: 6px; }
  .trial-proof li { padding: 5px 10px; font-size: 12.5px; }
  .trial-intro h1 { margin-bottom: 12px; }
  .trial-offer { font-size: 16px; }
  .trial-leadwrap .trial-lead { margin-bottom: 0; }
  .trial-video { margin: 0; }
  .trial-video .intro-video { margin: 0 auto; }
  .trial-jump { display: block; max-width: 520px; margin: 16px auto 0; padding: 15px 18px; border-radius: 999px; background: var(--orange); color: #fff; font-size: 17px; font-weight: 800; text-align: center; text-decoration: none; }
  .trial-form { scroll-margin-top: 84px; }
  .trial-call { margin-bottom: 0; }
}
@media (max-width: 520px) {
  .trial-steps li { grid-template-columns: 1fr; gap: 4px; }
  .trial-main { padding-top: 92px; }
  .trial-calendly { height: 900px; }
}
`
