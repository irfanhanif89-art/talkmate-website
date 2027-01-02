'use client'

import { useEffect, useRef, useState } from 'react'
import './talkmate-home.css'
import { JsonLd, serviceLd } from '@/lib/jsonld'
import { TRADE_PAGES } from '@/lib/trade-pages'
import IntroVideo, { INTRO_VIDEO_LENGTH } from '@/components/IntroVideo'
import { WHAT_IT_DOES } from '@/lib/what-it-does'
import { DEMO_LINE_TEL, DEMO_LINE_DISPLAY } from '@/lib/demo-line'
import { track } from '@/lib/track'
import { useStickyOffset } from '@/lib/use-sticky-offset'

// "Three bad options" section. Keep every line true: the wage matches the
// cost comparison used elsewhere on the site.
const BAD_OPTIONS = [
  { title: 'Let it go to voicemail', body: 'Plenty of callers won\'t leave a message. They hang up and ring the next business on Google. You never even find out the job existed.' },
  { title: 'Hire a receptionist', body: 'Around $65,000 a year in wages, before super and leave. And they still go home at 5, take holidays and get sick.' },
  { title: 'Answer it yourself', body: 'Climb down the ladder, take the gloves off and rush the customer in front of you. Then spend your evening ringing people back.' },
]

const HERO_DOES = [
  'Answers every call, day or night',
  'Books jobs straight into your calendar',
  'Texts customers to confirm and reminds them before the job',
  'Puts urgent calls straight through to you',
  'Sends the invoice and gets you paid',
  'Sends you a summary of every call',
]

const VAPI_PUBLIC_KEY = '829a1868-99e0-4365-a86d-528752f4bbaa'
const VAPI_ASSISTANTS: Record<string, string> = {
  receptionist: 'ca0752a1-b87b-49eb-93d7-b83ea864494c',
  dispatcher: 'e0190f41-a823-4670-8006-ea94177210f1', // towing demo template — canonical dispatcher
}

type VapiState = 'idle' | 'connecting' | 'active' | 'error'

// Each point is [bold lead words, rest of the line]
const APP_STORE_URL = 'https://apps.apple.com/au/app/talkmate/id6776078640'

// Only features that are live in the app on every plan.
const APP_POINTS = [
  'Get an alert the moment TalkMate takes a call',
  'Read every call summary and see who called and what they need',
  'Check your bookings and the callbacks you owe',
  'Keep all your customer contacts in one place',
]

export default function HomePage() {
  // ----- Vapi live demo -----
  const vapiRef = useRef<{ start: (id: string) => Promise<unknown>; stop: () => void; on: (evt: string, fn: (...args: unknown[]) => void) => void } | null>(null)
  const [vapiState, setVapiState] = useState<VapiState>('idle')
  const [vapiErr, setVapiErr] = useState('')

  useEffect(() => {
    let cancelled = false
    let vapi: { start: (id: string) => Promise<unknown>; stop: () => void; on: (evt: string, fn: (...args: unknown[]) => void) => void } | null = null
    import('@vapi-ai/web').then(({ default: Vapi }) => {
      if (cancelled) return
      vapi = new Vapi(VAPI_PUBLIC_KEY) as unknown as typeof vapi
      vapiRef.current = vapi
      vapi!.on('call-start', () => setVapiState('active'))
      vapi!.on('call-end', () => setVapiState('idle'))
      vapi!.on('error', (e: unknown) => {
        console.error('Vapi error', e)
        setVapiErr('Could not connect. Please allow microphone access and try again.')
        setVapiState('error')
        setTimeout(() => { setVapiState('idle'); setVapiErr('') }, 4000)
      })
    }).catch(() => {
      console.error('Vapi SDK failed to load')
    })
    return () => {
      cancelled = true
      vapi?.stop()
    }
  }, [])

  const handleDemoClick = async () => {
    if (!vapiRef.current) return
    if (vapiState === 'active') {
      vapiRef.current.stop()
      setVapiState('idle')
      return
    }
    if (vapiState === 'connecting') return
    const assistantId = VAPI_ASSISTANTS.receptionist
    if (!assistantId) return
    setVapiState('connecting')
    // If the microphone prompt is ignored or blocked, don't sit on "Connecting…" forever.
    setTimeout(() => {
      setVapiState((s) => {
        if (s !== 'connecting') return s
        vapiRef.current?.stop()
        setVapiErr('Could not start the call. Please allow microphone access and tap the green button again.')
        setTimeout(() => setVapiErr(''), 6000)
        return 'idle'
      })
    }, 20000)
    try {
      await vapiRef.current.start(assistantId)
    } catch (e) {
      console.error(e)
      setVapiErr('Could not connect. Please allow microphone access and try again.')
      setVapiState('error')
      setTimeout(() => { setVapiState('idle'); setVapiErr('') }, 4000)
    }
  }

  const demoLive = vapiState === 'active' || vapiState === 'connecting'

  // ----- sticky CTA -----
  const [stickyShow, setStickyShow] = useState(false)
  const [stickyDismissed, setStickyDismissed] = useState(false)
  const stickyRef = useRef<HTMLDivElement | null>(null)
  useStickyOffset(stickyRef, stickyShow && !stickyDismissed)

  useEffect(() => {
    if (typeof window === 'undefined') return
    if (sessionStorage.getItem('tm-sticky-dismissed') === '1') {
      setStickyDismissed(true)
      return
    }
    const onScroll = () => {
      const past = window.scrollY > 700
      const docBottom = document.documentElement.scrollHeight
      const nearBottom = window.scrollY + window.innerHeight > docBottom - 120
      setStickyShow(past && !nearBottom)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const dismissSticky = () => {
    sessionStorage.setItem('tm-sticky-dismissed', '1')
    setStickyDismissed(true)
    setStickyShow(false)
  }

  // ----- smooth scroll on anchor clicks -----
  const handleAnchor = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const href = e.currentTarget.getAttribute('href') || ''
    if (href.length > 1 && href.startsWith('#')) {
      const el = document.querySelector(href)
      if (el) {
        e.preventDefault()
        el.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }
    }
  }

  // ----- photo loader (silent) -----
  // images are referenced directly via <img src> with onError fallback below

  // ----- hero phone call simulation -----
  const [callerLabel, setCallerLabel] = useState('incoming call')
  const [callerName, setCallerName] = useState('Unknown caller')
  const [callerSub, setCallerSub] = useState('Mobile · +61 4XX XXX XXX')
  const [callStatus, setCallStatus] = useState('TalkMate is answering')
  const [swapLabel, setSwapLabel] = useState(false)
  const [swapName, setSwapName] = useState(false)
  const [swapSub, setSwapSub] = useState(false)
  const [swapStatus, setSwapStatus] = useState(false)

  useEffect(() => {
    let timers: ReturnType<typeof setTimeout>[] = []
    let cancelled = false

    const swap = (setter: (v: boolean) => void, setText: (s: string) => void, text: string) => {
      setter(true)
      const t = setTimeout(() => {
        if (cancelled) return
        setText(text)
        setter(false)
      }, 300)
      timers.push(t)
    }

    const schedule = (fn: () => void, ms: number) => {
      timers.push(setTimeout(fn, ms))
    }

    const clearAll = () => {
      timers.forEach(clearTimeout)
      timers = []
    }

    const runCycle = () => {
      clearAll()
      swap(setSwapLabel, setCallerLabel, 'incoming call')
      swap(setSwapName, setCallerName, 'Unknown caller')
      swap(setSwapSub, setCallerSub, 'Mobile · +61 4XX XXX XXX')
      swap(setSwapStatus, setCallStatus, 'TalkMate is answering')

      schedule(() => {
        swap(setSwapLabel, setCallerLabel, 'active call')
        swap(setSwapName, setCallerName, 'Sarah · Northcote')
        swap(setSwapSub, setCallerSub, 'Mobile · +61 422 187 503')
        swap(setSwapStatus, setCallStatus, 'Booking job · Tues 2:30pm')
      }, 1600)

      schedule(() => swap(setSwapStatus, setCallStatus, 'Texting the customer…'), 3800)
      schedule(() => swap(setSwapStatus, setCallStatus, 'Call complete · 47s'), 6000)
      schedule(runCycle, 9000)
    }

    const onVisibility = () => {
      if (document.hidden) {
        clearAll()
      } else {
        runCycle()
      }
    }
    document.addEventListener('visibilitychange', onVisibility)
    runCycle()

    return () => {
      cancelled = true
      clearAll()
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [])

  return (
    <div className="tm-home">
      <JsonLd data={serviceLd({ audience: 'Australian tradies and small businesses', url: 'https://talkmate.com.au' })} />
      <header className="wrap" data-screen-label="Header">
        <nav className="nav">
          <a href="/" className="brand" aria-label="TalkMate home">
            <span className="brand-mark" aria-hidden="true"></span>
            <span>TalkMate</span>
          </a>

          <div className="nav-links">
            <a href="/how-it-works">How it works</a>
            <a href="/pricing">Pricing</a>
            <a href="/industries">Industries</a>
            <a href="/faq">FAQ</a>
          </div>

          <div className="nav-right">
            <a className="login" href="https://app.talkmate.com.au/login">Log in</a>
            <a className="signup" href="/trial">Start for free</a>
          </div>
        </nav>
      </header>

      <main>
        <section className="wrap hero" id="hero" data-screen-label="01 Hero">
          <section className="hero-left">
            <h1 className="headline">
              TalkMate takes your calls. <span className="accent">You take care of the business.</span>
            </h1>

            <p className="subhead hero-lead">
              <strong>It&apos;s like having a second you.</strong> TalkMate takes care of all the jobs that eat up your day:
            </p>
            <ul className="hero-does">
              {HERO_DOES.map((line) => (
                <li key={line}><span className="tick" aria-hidden="true">✓</span><span>{line}</span></li>
              ))}
            </ul>
            <p className="hero-payoff">More jobs booked. Fewer no-shows. Happier customers. And your evenings back.</p>

            <div className="cta-row">
              <a className="btn btn-primary" href="/trial">
                <span>Start for free →</span>
              </a>
              <button type="button" className="btn btn-secondary" onClick={handleDemoClick} disabled={vapiState === 'connecting'}>
                {vapiState === 'active' ? 'End the demo call' : vapiState === 'connecting' ? 'Connecting…' : 'Hear it answer a call'}
              </button>
            </div>

            <a className="hero-demo-line" href={`tel:${DEMO_LINE_TEL}`} onClick={() => track('demo_call_click', { location: 'home_hero' })}>
              <span className="hero-demo-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z" /></svg>
              </span>
              <span>Or ring our AI now: <b>{DEMO_LINE_DISPLAY}</b></span>
            </a>

            <a className="hero-watch" href="#what-is-talkmate" onClick={handleAnchor}>
              <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M8 5.1v13.8a1 1 0 0 0 1.5.86l11.2-6.9a1 1 0 0 0 0-1.72L9.5 4.24A1 1 0 0 0 8 5.1z" /></svg>
              <span>Watch: Why I built TalkMate <small>{INTRO_VIDEO_LENGTH}</small></span>
            </a>

            <p className="hero-price-line">Free for 14 days, then $297 a month. No card needed, no lock-in.</p>

            <div className="trust-row">
              <span><span className="tick">✓</span> Set up for you</span>
              <span><span className="tick">✓</span> Ready in 24 hours</span>
              <span><span className="tick">✓</span> 14 days free, no card</span>
              <span><span className="tick">✓</span> 14 day money-back guarantee</span>
            </div>

            <p className="real-trust">
              Built and run on the Gold Coast. We set it up with you personally, on a call.
            </p>

          </section>

          <section className="hero-right" id="try-it" aria-hidden="false">
            <div className="glow" aria-hidden="true"></div>

            <div className={`try-it try-it-${vapiState}`} aria-live="polite">
              {vapiState === 'active' ? (
                <><span className="try-it-dot" aria-hidden="true"></span> Live. Speak like a customer would.</>
              ) : vapiState === 'connecting' ? (
                <>Connecting you to TalkMate…</>
              ) : (
                <>Try it now: tap the green button <span className="try-it-arrow" aria-hidden="true">↓</span></>
              )}
            </div>

            <div className={`phone phone-demo-${vapiState}`} role="group" aria-label="Live demo: tap the green button to talk to TalkMate">
              <span className="side-btn left side-action" aria-hidden="true"></span>
              <span className="side-btn left side-vol-up" aria-hidden="true"></span>
              <span className="side-btn left side-vol-down" aria-hidden="true"></span>
              <span className="side-btn right side-power" aria-hidden="true"></span>
              <span className="side-btn right side-camera" aria-hidden="true"></span>
              <div className="screen">
                <div className="status-bar">
                  <span>9:41</span>
                  <span className="right">
                    <span className="sb-bars" aria-hidden="true"><i></i><i></i><i></i><i></i></span>
                    <span style={{ fontWeight: 600 }}>Telstra</span>
                    <span className="sb-battery" aria-hidden="true"><i></i></span>
                  </span>
                </div>

                <div className="island" aria-hidden="true"></div>

                <p className={`incoming${swapLabel ? ' swap' : ''}`}><span>{demoLive ? 'live demo' : callerLabel}</span></p>
                <p className={`caller-name${swapName ? ' swap' : ''}`}><span>{demoLive ? 'TalkMate' : callerName}</span></p>
                <p className={`caller-sub${swapSub ? ' swap' : ''}`}><span>{demoLive ? 'Answering for you' : callerSub}</span></p>

                <div className="avatar" aria-hidden="true">
                  <svg viewBox="0 0 64 64" fill="none">
                    <circle cx="32" cy="24" r="10" fill="currentColor" />
                    <path d="M12 56c0-11 9-18 20-18s20 7 20 18" fill="currentColor" />
                  </svg>
                </div>

                <div className="status-chip">
                  <span className="d"></span>
                  <span className={`status-chip-text${swapStatus ? ' swap' : ''}`}>{vapiState === 'connecting' ? 'Connecting…' : vapiState === 'active' ? 'Live call · say hello' : vapiState === 'error' ? 'Mic blocked? Tap to retry' : callStatus}</span>
                </div>

                <div className="wave" aria-hidden="true">
                  <i></i><i></i><i></i><i></i><i></i><i></i><i></i>
                </div>

                <div className="call-actions">
                  <button type="button" className="call-btn decline" aria-label="End demo call" onClick={() => { if (vapiState === 'active') handleDemoClick() }}>
                    <svg viewBox="0 0 24 24" fill="currentColor"><path d="M20 15.5c-1.25 0-2.45-.2-3.57-.57a1 1 0 0 0-1.02.24l-2.2 2.2a15.05 15.05 0 0 1-6.59-6.58l2.2-2.21a1 1 0 0 0 .25-1.02A11.36 11.36 0 0 1 8.5 4a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1 17 17 0 0 0 17 17 1 1 0 0 0 1-1v-3.5a1 1 0 0 0-1-1z" /></svg>
                  </button>
                  <button
                    type="button"
                    className={`call-btn answer demo-answer demo-answer-${vapiState}`}
                    aria-label={vapiState === 'active' ? 'End demo call' : 'Start a live demo call with TalkMate'}
                    onClick={handleDemoClick}
                    disabled={vapiState === 'connecting'}
                  >
                    <span className="answer-mark" aria-hidden="true"></span>
                  </button>
                </div>
              </div>
            </div>
            {vapiErr && <p className="demo-err hero-demo-err" role="alert">{vapiErr}</p>}
            <p className="try-it-note">Uses your microphone. No signup, nothing to install.</p>
          </section>
        </section>

        {/* 03a THREE BAD OPTIONS */}
        <section className="section section--options" id="options" data-screen-label="03a Three bad options">
          <div className="wrap">
            <p className="section-eyebrow">Sound familiar?</p>
            <h2 className="section-title">Your phone rings on the job. <span className="accent">You&apos;ve got three bad options.</span></h2>

            <div className="opt-grid">
              {BAD_OPTIONS.map((o, i) => (
                <div className="opt-card" key={o.title}>
                  <span className="opt-num" aria-hidden="true">{i + 1}</span>
                  <span className="opt-x" aria-hidden="true">✕</span>
                  <h3>{o.title}</h3>
                  <p>{o.body}</p>
                </div>
              ))}
            </div>

            <div className="opt-four">
              <span className="opt-tick" aria-hidden="true">✓</span>
              <div className="opt-four-body">
                <p className="opt-four-kicker">Option four</p>
                <h3>Let TalkMate answer it.</h3>
                <p>It picks up every call in your business name, day or night, books the job and sends you the details. You finish the job you&apos;re on. $297 a month.</p>
              </div>
              <div className="opt-four-ctas">
                <a className="btn btn-primary" href="/trial"><span>Start for free →</span></a>
                <a className="opt-four-call" href={`tel:${DEMO_LINE_TEL}`} onClick={() => track('demo_call_click', { location: 'home_options' })}>Or ring our AI: <b>{DEMO_LINE_DISPLAY}</b></a>
              </div>
            </div>
          </div>
        </section>

        {/* 03b WHAT IS TALKMATE */}
        <section className="section section--light" id="what-is-talkmate" data-screen-label="03b What is TalkMate">
          <div className="wrap">
            <h2 className="section-title">Why I built TalkMate, <span className="accent">and what it does for you.</span></h2>
            <div className="founder-badge">
              <img src="/irfan.jpg" alt="Irfan Hanif, founder of TalkMate" width={64} height={64} loading="lazy" />
              <div><b>Irfan Hanif</b><span>Founder, Gold Coast</span></div>
            </div>
            <p className="section-sub wid-video-intro">I&apos;m Irfan, the founder. In 2 minutes: a bit about me, then how TalkMate takes the calls, the bookings and the paperwork off your plate.</p>
            <div className="wid-video">
              <IntroVideo location="home" />
              <a className="btn btn-primary" href="/trial"><span>Start for free →</span></a>
            </div>
            <p className="section-sub"><b>The full list.</b> Every job TalkMate takes off your hands, and what that means for your business.</p>

            <div className="wid-list">
              {WHAT_IT_DOES.map((item) => (
                <div className="wid-group" key={item.title}>
                  <h3 className="wid-band">{item.title}</h3>
                  <ul>
                    {item.points.map(([lead, rest]) => (
                      <li key={lead}><span className="wid-check" aria-hidden="true">✓</span><span><b>{lead}</b> <span className="wid-means">{rest}</span></span></li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 04 HOW IT WORKS */}
        <section className="section" id="how" data-screen-label="04 How it works">
          <div className="wrap">
            <p className="section-eyebrow">How it works</p>
            <h2 className="section-title">You make one call. <span className="accent">We do the rest.</span></h2>
            <p className="section-sub">No tech skills needed. Your customers ring the same number they always have.</p>

            <div className="how-grid">
              <div className="how-card">
                <p className="how-step">Step 1 · 30 seconds</p>
                <h3>Tell us about your business.</h3>
                <p>Fill in a short form and pick a time for a 20 minute call. No card needed.</p>
              </div>
              <div className="how-card">
                <p className="how-step">Step 2 · Within 24 hours</p>
                <h3>We build it and test it.</h3>
                <p>We teach it your services, prices, hours and how you like jobs booked. You hear it answer before any customer does.</p>
              </div>
              <div className="how-card">
                <p className="how-step">Step 3 · 14 days free</p>
                <h3>Turn it on.</h3>
                <p>Send it every call, or just the ones you miss. We show you how and check it&apos;s working with you. After 14 days, keep it or walk away.</p>
              </div>
            </div>

            <div className="how-cta">
              <a className="btn btn-primary" href="/trial"><span>Start for free →</span></a>
            </div>
          </div>
        </section>

        {/* 04b THE TALKMATE APP */}
        <section className="section section--light" id="app" data-screen-label="04b iPhone app">
          <div className="wrap">
            <p className="section-eyebrow">The TalkMate app</p>
            <h2 className="section-title">Your calls, <span className="accent">in your pocket.</span></h2>
            <p className="section-sub">Download the free TalkMate app for iPhone and sign in with your TalkMate login. Everything your receptionist does shows up on your phone.</p>

            <div className="app-card">
              <img src="/app-icon.png" alt="TalkMate app icon" className="app-icon" width={96} height={96} />
              <ul className="app-points">
                {APP_POINTS.map(p => (
                  <li key={p}><span className="wid-check" aria-hidden="true">✓</span><span>{p}</span></li>
                ))}
              </ul>
              <div className="app-actions">
                <a
                  className="app-store-btn"
                  href={APP_STORE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Download TalkMate on the App Store"
                >
                  <svg viewBox="0 0 384 512" width="22" height="22" aria-hidden="true" fill="currentColor"><path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z"/></svg>
                  <span><small>Download on the</small>App Store</span>
                </a>
                <p className="app-note">iPhone only for now. On Android, use app.talkmate.com.au in your phone&apos;s browser.</p>
              </div>
            </div>
          </div>
        </section>

        {/* 5b WHAT TALKMATE WON'T DO */}
        <section className="section section--trust" id="trust" data-screen-label="05b What we won't do">
          <div className="wrap">
            <p className="section-eyebrow">Built on trust</p>
            <h2 className="section-title">A few lines we <span className="accent">don&apos;t cross.</span></h2>
            <p className="section-sub">There&apos;s a lot of hype around AI. Here&apos;s what TalkMate will never do, no matter who&apos;s asking.</p>

            <div className="trust-list">
              <div className="trust-row-item">
                <div className="trust-x" aria-hidden="true">✕</div>
                <div>
                  <h4>We won&apos;t pretend to be human.</h4>
                  <p>If a caller asks, TalkMate tells them it&apos;s AI. No tricks and no fake names. It works because it does a good job, not because it fools anyone.</p>
                </div>
              </div>
              <div className="trust-row-item">
                <div className="trust-x" aria-hidden="true">✕</div>
                <div>
                  <h4>We won&apos;t take payment details over the phone.</h4>
                  <p>Card numbers stay between your customer and whoever handles your payments. TalkMate texts them a secure payment link instead. Less risk for you, safer for them.</p>
                </div>
              </div>
              <div className="trust-row-item">
                <div className="trust-x" aria-hidden="true">✕</div>
                <div>
                  <h4>We won&apos;t call your customers without consent.</h4>
                  <p>Cold calling comes with strict rules in Australia, and AI is no exception. TalkMate answers your calls and replies by text and email. It only rings your customers when you&apos;ve said it can.</p>
                </div>
              </div>
              <div className="trust-row-item">
                <div className="trust-x" aria-hidden="true">✕</div>
                <div>
                  <h4>We won&apos;t lock you into a contract.</h4>
                  <p>Pay month to month. Try it free for 14 days first, then cancel anytime in your portal. No awkward phone call needed.</p>
                </div>
              </div>
              <div className="trust-row-item">
                <div className="trust-x" aria-hidden="true">✕</div>
                <div>
                  <h4>We won&apos;t make decisions you haven&apos;t approved.</h4>
                  <p>Refunds, complaints, big quotes, anything out of the ordinary. TalkMate takes the details, sends them to your phone and leaves the decision to you.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 10b PRICING */}
        <section className="section section--pricing" id="pricing" data-screen-label="10b Pricing">
          <span id="contact" aria-hidden="true" />
          <div className="wrap">
            <p className="section-eyebrow">Pricing</p>
            <h2 className="section-title">$297 a month. <span className="accent">Plus $3,876 of work for your business, included.</span></h2>
            <p className="section-sub">Your AI receptionist, plus the Business Overhaul: your Google profile, website, reviews and social media done for you in your first 30 days. Try it free for 14 days.</p>

            <div className="price-trust-row">
              <span><span className="tk">✓</span> No setup fee</span>
              <span><span className="tk">✓</span> 14 days free, no card</span>
              <span><span className="tk">✓</span> No lock-in contracts</span>
              <span><span className="tk">✓</span> 14 day money-back</span>
            </div>

            <div className="price-simple-ctas">
              <a className="btn btn-primary" href="/pricing"><span>See everything included →</span></a>
              <a className="btn btn-secondary" href="/trial">Start for free</a>
            </div>

            <p className="price-footnote">Set up for you, usually within 24 hours. Prices include GST.</p>
          </div>
        </section>

      </main>

      {/* FOOTER */}
      <footer className="footer" data-screen-label="12 Footer">
        <div className="wrap">
          <div className="footer-inner">
            <div className="footer-brand">
              <a href="/" className="brand" aria-label="TalkMate home">
                <span className="brand-mark" aria-hidden="true"></span>
                <span>TalkMate</span>
              </a>
              <p>Never miss another call. Made in Australia for small business.</p>
              <p className="footer-muted">Gold Coast owned and operated.</p>
            </div>
            <div className="footer-col">
              <p className="footer-h">Product</p>
              <a href="/how-it-works">How it works</a>
              <a href="/features">Features</a>
              <a href="/pricing">Pricing</a>
              <a href="/industries">Industries</a>
            </div>
            <div className="footer-col">
              <p className="footer-h">For tradies</p>
              <a href="/industries/trades">All trades</a>
              {TRADE_PAGES.map(t => (
                <a key={t.slug} href={`/ai-receptionist/${t.slug}`}>{t.trade.charAt(0).toUpperCase() + t.trade.slice(1)}</a>
              ))}
            </div>
            <div className="footer-col">
              <p className="footer-h">Company</p>
              <a href="/about">About us</a>
              <a href="/partners">Partner program</a>
              <a href="/blog">Blog</a>
              <a href="/status">System status</a>
              <a href="/faq">FAQ</a>
            </div>
            <div className="footer-col">
              <p className="footer-h">Legal</p>
              <a href="/privacy">Privacy Policy</a>
              <a href="/terms">Terms of Service</a>
              <a href="/sla">Service Level Agreement</a>
              <a href="/privacy">Australian Privacy Act</a>
            </div>
          </div>
          <div className="footer-bottom">
            <p>© {new Date().getFullYear()} TalkMate Pty Ltd · Gold Coast, QLD</p>
            <p>Built on the <span className="orange">Gold Coast</span> for Australian business.</p>
          </div>
        </div>
      </footer>

      {/* STICKY CTA */}
      {!stickyDismissed && (
        <div ref={stickyRef} className={`sticky-cta${stickyShow ? ' show' : ''}`}>
          <p><span className="accent">Every missed call</span> is a job for someone else. Try TalkMate free for 14 days.</p>
          <div className="sticky-right">
            <a className="btn-pill" href={`tel:${DEMO_LINE_TEL}`} onClick={() => track('demo_call_click', { location: 'home_sticky' })}>Call our AI</a>
            <a className="btn-pill btn-pill-primary" href="/trial">Start for free →</a>
            <button className="sticky-close" aria-label="Dismiss" onClick={dismissSticky}>×</button>
          </div>
        </div>
      )}
    </div>
  )
}
