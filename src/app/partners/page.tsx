import Link from 'next/link'
import PageHero from '@/components/PageHero'
import FinalCTA from '@/components/FinalCTA'
import PartnerForm from '@/components/PartnerForm'
import { ArrowRight, Building2, Layers, LifeBuoy, Trophy } from 'lucide-react'
import { pageMeta } from '@/lib/seo'

export const metadata = pageMeta('/partners', 'Partner program · TalkMate', 'Refer Australian businesses to TalkMate or offer it to your own clients, and earn a monthly commission for as long as they stay.')

const STEPS = [
  { n: '1', title: 'Share your referral link', body: 'Send it by text, WhatsApp or email. We write the message for you, so you don\'t have to.' },
  { n: '2', title: 'They sign up and start using it', body: 'You start earning once they have paid for their first month and TalkMate has answered at least 10 of their calls.' },
  { n: '3', title: 'You earn every month', body: '15% of what they pay us, paid into your bank account on the 1st of every month.' },
]

const TIERS = [
  { tier: 'Starter Partner', range: '1 to 2 active referrals', rate: '15%', color: '#2B7BD9' },
  { tier: 'Silver Partner', range: '3 to 9 active referrals', rate: '20%', color: '#5A6577' },
  { tier: 'Gold Partner', range: '10 or more active referrals', rate: '25%', color: '#B45309' },
]

const EARNINGS = [
  { count: 1, monthly: 15, annual: 175 },
  { count: 3, monthly: 58, annual: 698 },
  { count: 5, monthly: 97, annual: 1164 },
  { count: 10, monthly: 243, annual: 2910 },
  { count: 20, monthly: 485, annual: 5820 },
]

export default function PartnersPage() {
  return (
    <>
      <PageHero
        eyebrow="Partner program"
        title={<>Earn <span style={{ color: '#15803D' }}>monthly income</span> sharing TalkMate.</>}
        sub="Refer once. Earn every month. 15% of what they pay, into your bank on the 1st. No limits, and it doesn&apos;t run out."
        primary={{ label: 'Join the Partner Program', href: '#join' }}
        secondary={{ label: 'Book a free trial', href: '/trial' }}
      />

      <section style={{ background: 'var(--bg)' }}>
        <div className="section-pad" style={{ maxWidth: 1080, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 56 }}>
            <div className="section-eyebrow">How it works</div>
            <h2 className="section-h">Refer once. <span className="orange">Earn every month.</span></h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 16 }}>
            {STEPS.map(s => (
              <div key={s.n} style={{
                background: 'rgba(27,36,51,0.03)',
                border: '1px solid rgba(27,36,51,0.08)',
                borderRadius: 16, padding: 26,
              }}>
                <div style={{ width: 36, height: 36, borderRadius: '50%', background: 'rgba(232,98,42,0.15)', border: '1px solid rgba(232,98,42,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 15, fontWeight: 800, color: 'var(--orange)', marginBottom: 14 }}>{s.n}</div>
                <h3 style={{ fontSize: 16, fontWeight: 700, color: 'var(--ink)', marginBottom: 8 }}>{s.title}</h3>
                <p style={{ fontSize: 13, color: 'rgba(27,36,51,0.73)', lineHeight: 1.65 }}>{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ background: 'var(--light)' }}>
        <div className="section-pad" style={{ maxWidth: 1080, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 48 }}>
            <div className="section-eyebrow">Tiered earnings</div>
            <h2 className="section-h dark">The more you refer, <span style={{ color: 'var(--orange)' }}>the more you earn</span>.</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 16 }}>
            {TIERS.map(t => (
              <div key={t.tier} style={{
                background: 'white', border: `1px solid var(--edge)`, borderRadius: 16, padding: 26, textAlign: 'center',
                position: 'relative', overflow: 'hidden',
              }}>
                <div style={{ height: 3, background: t.color, marginLeft: -26, marginRight: -26, marginTop: -26, marginBottom: 18 }} />
                <Trophy size={28} color={t.color} style={{ marginBottom: 10 }} />
                <div style={{ fontSize: 38, fontWeight: 800, color: t.color, letterSpacing: '-0.5px' }}>{t.rate}</div>
                <div style={{ fontSize: 15, fontWeight: 700, color: 'var(--navy)', marginTop: 4 }}>{t.tier}</div>
                <div style={{ fontSize: 12, color: 'var(--muted)', marginTop: 4 }}>{t.range}</div>
              </div>
            ))}
          </div>

          <div style={{ marginTop: 48, background: 'white', border: '1px solid var(--edge)', borderRadius: 16, overflow: 'hidden' }}>
            <div style={{ padding: '18px 24px', borderBottom: '1px solid var(--edge)' }}>
              <h3 style={{ fontSize: 15, fontWeight: 700, color: 'var(--navy)' }}>Estimated earnings, by referral count</h3>
              <p style={{ fontSize: 12, color: 'var(--muted)', marginTop: 4 }}>Based on referrals at the $97 base price. Customers with add-ons earn you more.</p>
            </div>
            <table style={{ width: '100%', borderCollapse: 'collapse' as const }}>
              <thead>
                <tr style={{ background: 'var(--light)' }}>
                  {['Active referrals', 'Monthly earnings', 'Annual earnings'].map(h => (
                    <th key={h} style={{ padding: '12px 24px', textAlign: 'left' as const, fontSize: 11, fontWeight: 700, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {EARNINGS.map((e, i) => (
                  <tr key={e.count} style={{ borderTop: i > 0 ? '1px solid var(--edge)' : 'none' }}>
                    <td style={{ padding: '14px 24px', fontSize: 14, fontWeight: 600, color: 'var(--navy)' }}>{e.count} referral{e.count > 1 ? 's' : ''}</td>
                    <td style={{ padding: '14px 24px', fontSize: 14, fontWeight: 700, color: 'var(--orange)' }}>${e.monthly.toLocaleString()}/mo</td>
                    <td style={{ padding: '14px 24px', fontSize: 14, fontWeight: 600, color: '#16A34A' }}>${e.annual.toLocaleString()}/yr</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p style={{ marginTop: 14, fontSize: 12, color: 'var(--muted)', textAlign: 'center' }}>
            Numbers reflect $97 a month referrals at your tier rate (15%, 20% or 25%). Customers with add-ons pay you more.
          </p>
        </div>
      </section>

      {/* White-label section (Session 3 brief Part 7) */}
      <section style={{ background: 'var(--bg)', borderTop: '1px solid rgba(27,36,51,0.06)' }}>
        <div className="section-pad" style={{ maxWidth: 1080, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 48 }}>
            <div className="section-eyebrow">White label</div>
            <h2 className="section-h">Offer TalkMate to all your clients <span className="orange">under your own name</span>.</h2>
            <p className="section-p" style={{ margin: '12px auto 0', maxWidth: 720 }}>
              For agencies, franchise groups and industry groups. Your name and logo, your prices. We do the rest.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16, marginBottom: 36 }}>
            {[
              { icon: Building2, title: 'Your name on the app', body: 'Your logo, colours and contact details, and on Gold, no TalkMate name at all. Your clients log in to your version, not ours.' },
              { icon: Layers, title: 'Earn on every client you sign up', body: 'Bulk pricing for franchise groups and agencies. You keep the difference between our wholesale price and what you charge.' },
              { icon: LifeBuoy, title: 'Full support from the TalkMate team', body: 'Your own contact at TalkMate, quick fixes when you need them, and marketing material you can use. We help you get started and keep it going.' },
            ].map(b => {
              const Icon = b.icon
              return (
                <div key={b.title} style={{
                  background: 'rgba(27,36,51,0.03)', border: '1px solid rgba(27,36,51,0.09)',
                  borderRadius: 16, padding: 26,
                }}>
                  <div style={{ width: 44, height: 44, background: 'rgba(232,98,42,0.12)', borderRadius: 11, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 14 }}>
                    <Icon size={22} color="#E8622A" />
                  </div>
                  <h3 style={{ fontSize: 17, fontWeight: 700, color: 'var(--ink)', marginBottom: 8, letterSpacing: '-0.3px' }}>{b.title}</h3>
                  <p style={{ fontSize: 13, color: 'rgba(27,36,51,0.73)', lineHeight: 1.65 }}>{b.body}</p>
                </div>
              )
            })}
          </div>

          <div style={{ textAlign: 'center' }}>
            <Link
              href="#join"
              className="btn-orange"
              style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: 15, padding: '14px 26px' }}
            >
              Talk to us about white labelling <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      <PartnerForm />

      <FinalCTA
        heading={<>Start earning from your <span className="orange">first referral</span>.</>}
        sub="Free to join. No minimum number of referrals. Paid into your bank on the 1st of every month."
        primary="Join the Partner Program"
        primaryHref="#join"
      />
    </>
  )
}
