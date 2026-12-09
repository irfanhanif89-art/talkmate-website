'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Check, Sparkles } from 'lucide-react'
import { EofyWas, EofyBadge } from '@/components/EofySale'

export type BillingCycle = 'monthly' | 'annual'

export interface Plan {
  key: 'starter' | 'growth' | 'pro'
  name: string
  monthly: number
  annual: number          // 10× monthly — 2 months free
  annual_savings: number  // (monthly × 12) − annual
  setup_fee: number       // one-off
  quote?: boolean         // no list price: priced on a call
  pitch: string
  features: string[]
  popular?: boolean
  cta: string
  ctaHref: string
}

export const PLANS: Plan[] = [
  {
    key: 'starter',
    name: 'Starter',
    monthly: 99,
    annual: 990,
    annual_savings: 198,
    setup_fee: 0,
    pitch: 'For a business with one location that wants every call answered and no job missed.',
    features: [
      '1 location',
      'Answers your calls 24/7, set up for you',
      'Takes job details and answers common questions',
      'Urgent calls put straight through to you',
      'Every call recorded, with a short summary, in the app',
      'Jobs sent straight into ServiceM8',
      'Texts people back if you miss their call',
      'Asks happy customers for a Google review',
      'Email support',
    ],
    cta: 'Start free trial',
    ctaHref: '/trial?plan=starter',
  },
  {
    key: 'growth',
    name: 'Growth',
    monthly: 149,
    annual: 1490,
    annual_savings: 298,
    setup_fee: 0,
    popular: true,
    pitch: 'For busy teams. Jobs booked around when your crew is free, all from the TalkMate app.',
    features: [
      'Everything in Starter',
      "Books jobs around your team's availability",
      '200 booking confirmation and reminder texts a month',
      'Quotes your call-out fee by distance, during the call',
      'Ask the app about your calls in plain English',
      'Replies to your customer emails for you',
      'Detailed reports on your calls and jobs',
      'Priority support',
    ],
    cta: 'Start free trial',
    ctaHref: '/trial?plan=growth',
  },
  {
    key: 'pro',
    name: 'Pro',
    monthly: 0,
    annual: 0,
    annual_savings: 0,
    setup_fee: 0,
    quote: true,
    pitch: 'For businesses with more than one location, or a lot of calls. Priced to fit, quoted on a quick call.',
    features: [
      'Everything in Growth',
      'Multiple locations',
      'Handles lots of calls at once',
      '500 booking confirmation and reminder texts a month',
      'Your own setup contact',
      'Priority phone support',
    ],
    cta: 'Get a quote',
    ctaHref: '/trial?plan=pro',
  },
]

const GUARANTEES = [
  'Setup included',
  'Free 7-day trial, set up for you',
  'No lock-in contracts',
  'Cancel anytime',
]

function formatAud(n: number): string {
  return n.toLocaleString('en-AU')
}

export default function PricingCards({ background = 'light' }: { background?: 'light' | 'dark' }) {
  // Light theme (Dec 2026): always use the light treatment.
  const isDark = background === 'dark' && false
  const [cycle, setCycle] = useState<BillingCycle>('monthly')
  const isAnnual = cycle === 'annual'
  const router = useRouter()

  return (
    <section style={{ background: isDark ? 'var(--navy)' : 'var(--light)', color: isDark ? 'white' : 'var(--navy)' }}>
      <div className="section-pad" style={{ maxWidth: 1280, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 24 }}>
          <div style={{ marginBottom: 14 }}><EofyBadge /></div>
          <h2 className={isDark ? 'section-h' : 'section-h dark'}>
            One subscription. <span style={{ color: 'var(--orange)' }}>Pay yearly, get 2 months free.</span>
          </h2>
          <p className={isDark ? 'section-p' : 'section-p dark'} style={{ margin: '12px auto 0' }}>
            Pay monthly or yearly. Cancel anytime. One extra job a month can cover the cost.
          </p>
        </div>

        {/* Trust signal strip */}
        <div style={{
          background: isDark ? 'rgba(255,255,255,0.03)' : 'white',
          border: `1px solid ${isDark ? 'rgba(27,36,51,0.07)' : 'var(--edge)'}`,
          borderRadius: 100,
          padding: '10px 18px',
          display: 'flex', flexWrap: 'wrap', gap: 16,
          margin: '0 auto 24px',
          fontSize: 12,
          color: isDark ? 'rgba(255,255,255,0.6)' : 'var(--muted)',
          alignItems: 'center', justifyContent: 'center',
          width: 'fit-content', maxWidth: '100%',
        }}>
          {GUARANTEES.map((g, i) => (
            <span key={g} style={{ display: 'flex', alignItems: 'center', gap: 6, fontWeight: 500 }}>
              <Check size={13} color="var(--green)" />
              {g}
              {i < GUARANTEES.length - 1 && <span style={{ marginLeft: 8, opacity: 0.4 }}>·</span>}
            </span>
          ))}
        </div>

        {/* Annual upsell pill — replaces the old "No setup fees" pill */}
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          gap: 10, marginBottom: 22,
          padding: '10px 18px', borderRadius: 99,
          background: isDark ? 'rgba(34,197,94,0.10)' : 'rgba(34,197,94,0.08)',
          border: '1px solid rgba(34,197,94,0.35)',
          width: 'fit-content', maxWidth: '100%',
          marginLeft: 'auto', marginRight: 'auto',
          color: '#15803D', fontSize: 14, fontWeight: 700,
          fontFamily: 'Outfit, sans-serif', textAlign: 'center' as const,
        }}>
          <Sparkles size={16} color="#22C55E" />
          <span>2 months free on annual plans</span>
        </div>

        {/* Monthly / Annual toggle */}
        <div role="tablist" aria-label="Billing cycle" style={{
          display: 'flex', justifyContent: 'center', marginBottom: 30,
        }}>
          <div style={{
            display: 'inline-flex', gap: 4, padding: 4, borderRadius: 99,
            background: 'var(--bg)',
            border: '1px solid rgba(27,36,51,0.09)',
          }}>
            <ToggleButton
              label="Monthly"
              active={!isAnnual}
              onClick={() => setCycle('monthly')}
            />
            <ToggleButton
              label="Annual"
              badge="2 MONTHS FREE"
              active={isAnnual}
              onClick={() => setCycle('annual')}
            />
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20 }}>
          {PLANS.map(p => {
            const popular = p.popular
            const price = isAnnual ? p.annual : p.monthly
            const cardCta = isAnnual && !p.quote
              ? `Get started, save $${formatAud(p.annual_savings)}`
              : p.cta
            const cardHref = p.quote
              ? p.ctaHref
              : isAnnual
              ? `${p.ctaHref}&billing=annual`
              : `${p.ctaHref}&billing=monthly`

            return (
              // Whole card opens the trial form for this plan: Clarity showed a
              // visitor clicking the price itself repeatedly with no effect.
              <div key={p.name} onClick={() => router.push(cardHref)} style={{
                position: 'relative',
                cursor: 'pointer',
                background: isDark ? (popular ? 'linear-gradient(135deg, rgba(232,98,42,0.08), rgba(74,159,232,0.04))' : 'rgba(255,255,255,0.03)') : 'white',
                border: `${popular ? 2 : 1}px solid ${popular ? 'var(--orange)' : isDark ? 'rgba(27,36,51,0.08)' : 'var(--edge)'}`,
                borderRadius: 18,
                padding: 30,
                display: 'flex', flexDirection: 'column',
                boxShadow: popular && !isDark ? '0 12px 32px rgba(232,98,42,0.12)' : 'none',
                transform: isAnnual ? 'scale(1.015)' : 'scale(1)',
                transition: 'transform 220ms cubic-bezier(0.34, 1.56, 0.64, 1)',
              }}>
                {popular && (
                  <span style={{
                    position: 'absolute', top: -12, right: 24,
                    background: 'var(--orange)', color: 'white',
                    fontSize: 10, fontWeight: 800, letterSpacing: '0.12em',
                    padding: '5px 12px', borderRadius: 99,
                  }}>MOST POPULAR</span>
                )}

                {popular && isAnnual && (
                  <span style={{
                    position: 'absolute', top: -12, left: 24,
                    background: 'var(--green)', color: 'white',
                    fontSize: 10, fontWeight: 800, letterSpacing: '0.12em',
                    padding: '5px 12px', borderRadius: 99,
                  }}>BEST VALUE</span>
                )}

                <div style={{ fontSize: 15, fontWeight: 700, color: isDark ? 'white' : 'var(--navy)', marginBottom: 8 }}>{p.name}</div>

                <div style={{ display: 'flex', alignItems: 'baseline', gap: 6, marginBottom: 4 }}>
                  {isAnnual && !p.quote && (
                    <Sparkles size={20} color="var(--orange)" style={{ marginRight: 2, marginBottom: -2 }} />
                  )}
                  {!p.quote && <EofyWas net={price} style={{ fontSize: 22 }} />}
                  <span style={{ fontSize: 44, fontWeight: 800, color: isDark ? 'white' : 'var(--navy)', letterSpacing: '-1px' }}>
                    {p.quote ? "Let's talk" : `$${formatAud(price)}`}
                  </span>
                  {!p.quote && (
                    <span style={{ fontSize: 14, color: isDark ? 'rgba(255,255,255,0.5)' : 'var(--muted)' }}>
                      {isAnnual ? '/year' : '/month'}
                    </span>
                  )}
                </div>

                {isAnnual && !p.quote ? (
                  <div style={{ fontSize: 12, color: isDark ? 'rgba(255,255,255,0.5)' : 'var(--muted)', marginBottom: 6 }}>
                    Billed annually
                  </div>
                ) : null}

                <div style={{
                  fontSize: 12, color: isDark ? 'rgba(255,255,255,0.45)' : 'var(--muted)',
                  marginBottom: 12,
                }}>
                  {p.quote ? 'Custom quote, no setup fee' : `No setup fee${!isAnnual && p.key === 'starter' ? ". That's about $3 a day." : ''}`}
                </div>

                {isAnnual && !p.quote && (
                  <div style={{
                    display: 'inline-flex', alignItems: 'center', gap: 6,
                    alignSelf: 'flex-start',
                    padding: '4px 11px', borderRadius: 99,
                    background: 'rgba(34,197,94,0.12)',
                    border: '1px solid rgba(34,197,94,0.35)',
                    color: '#15803D', fontSize: 12, fontWeight: 800,
                    marginBottom: 16,
                    animation: 'pricingSavingsPop 280ms ease-out',
                  }}>
                    Save ${formatAud(p.annual_savings)}
                  </div>
                )}

                <p style={{ fontSize: 14, color: isDark ? 'rgba(255,255,255,0.55)' : 'var(--muted)', lineHeight: 1.55, marginBottom: 22 }}>{p.pitch}</p>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 10, flex: 1, marginBottom: 22 }}>
                  {p.features.map(f => (
                    <div key={f} style={{ display: 'flex', gap: 10, alignItems: 'flex-start', fontSize: 14, color: isDark ? 'rgba(255,255,255,0.8)' : 'var(--navy)' }}>
                      <Check size={15} color="var(--green)" style={{ flexShrink: 0, marginTop: 2 }} />
                      <span>{f}</span>
                    </div>
                  ))}
                </div>

                <Link href={cardHref} style={{
                  display: 'block', width: '100%', textAlign: 'center',
                  padding: '13px 18px',
                  background: popular ? 'var(--orange)' : (isDark ? 'rgba(255,255,255,0.06)' : 'var(--navy)'),
                  color: 'white', border: 'none', borderRadius: 11,
                  fontFamily: 'Outfit, sans-serif',
                  fontSize: 14, fontWeight: 700, cursor: 'pointer', textDecoration: 'none',
                }}>
                  {cardCta} →
                </Link>
              </div>
            )
          })}
        </div>

      </div>

      <style>{`
        @keyframes pricingSavingsPop {
          0%   { transform: scale(0.85); opacity: 0; }
          60%  { transform: scale(1.06); opacity: 1; }
          100% { transform: scale(1); opacity: 1; }
        }
      `}</style>
    </section>
  )
}

function ToggleButton({
  label, badge, active, onClick,
}: { label: string; badge?: string; active: boolean; onClick: () => void }) {
  return (
    <button
      role="tab"
      aria-selected={active}
      onClick={onClick}
      style={{
        display: 'inline-flex', alignItems: 'center', gap: 8,
        padding: '10px 18px', borderRadius: 99, border: 'none', cursor: 'pointer',
        background: active ? 'var(--orange)' : 'transparent',
        color: active ? 'white' : 'rgba(27,36,51,0.75)',
        fontFamily: 'Outfit, sans-serif', fontSize: 14, fontWeight: 700,
        transition: 'all 0.15s ease',
      }}
    >
      {label}
      {badge && (
        <span style={{
          fontSize: 9, fontWeight: 800, letterSpacing: '0.08em',
          padding: '2px 7px', borderRadius: 99,
          background: active ? 'rgba(255,255,255,0.18)' : 'rgba(34,197,94,0.18)',
          color: active ? 'white' : '#15803D',
          border: `1px solid ${active ? 'rgba(255,255,255,0.25)' : 'rgba(34,197,94,0.35)'}`,
        }}>
          {badge}
        </span>
      )}
    </button>
  )
}
