import PageHero from '@/components/PageHero'
import PricingCards from '@/components/PricingCards'
import PricingComparison from '@/components/PricingComparison'
import PricingTrialForm from '@/components/PricingTrialForm'
import { pageMeta } from '@/lib/seo'

export const metadata = pageMeta('/pricing', 'Pricing: plans from $99 a month · TalkMate', 'Simple monthly plans for the TalkMate AI receptionist. Starter $99 and Growth $149 a month, GST included. No setup fee, no lock-in and a free 7-day trial.')

const FAQS = [
  { q: 'Is there a limit on how many calls I get?', a: 'Every plan comfortably covers the calls a normal small business gets. If you expect very high call volumes, tell us on your setup call and we will make sure you are on the right plan. No surprise bills.' },
  { q: 'Is there a setup fee?', a: 'No. There is no setup fee on any plan. We set up your AI receptionist, pick the voice, teach it about your business and help you get started at no extra cost. You just pay the monthly or yearly price.' },
  { q: 'How does the free trial work?', a: 'We set it all up for free, then you use it on your real calls for 7 days. No card needed. At the end, keep it on the plan that suits you, or walk away and pay nothing.' },
  { q: 'Can I change plans?', a: 'Yes, anytime, in the TalkMate app. The change happens straight away and you only pay for what you use.' },
]

export default function PricingPage() {
  return (
    <>
      <PageHero
        eyebrow="Pricing"
        title={<>Simple, honest pricing. <span style={{ color: 'var(--orange)' }}>2 months free when you pay yearly.</span></>}
        sub="Try Starter or Growth free for 7 days. We set it up for you. Cancel anytime. Prices include GST."
      />

      <PricingCards />

      <PricingComparison />

      <section style={{ background: 'var(--bg)' }}>
        <div className="section-pad" style={{ maxWidth: 880, margin: '0 auto', textAlign: 'center' }}>
          <h3 style={{ fontSize: 22, fontWeight: 700, color: 'var(--ink)', marginBottom: 10 }}>Need more than 3 locations?</h3>
          <p style={{ fontSize: 16, color: 'rgba(27,36,51,0.73)', marginBottom: 22, lineHeight: 1.65 }}>
            Talk to us about a plan for franchises and bigger businesses. We work with businesses across Australia that have several sites.
          </p>
          <a href="mailto:hello@talkmate.com.au?subject=Enterprise%20enquiry" className="btn-orange">Talk to us →</a>
        </div>
      </section>

      <section style={{ background: 'var(--light)' }}>
        <div className="section-pad" style={{ maxWidth: 720, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 40 }}>
            <div className="section-eyebrow">Common questions</div>
            <h2 className="section-h dark">Quick answers.</h2>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {FAQS.map(({ q, a }) => (
              <details key={q} style={{
                background: 'white', border: '1px solid var(--edge)', borderRadius: 12, padding: '16px 22px',
              }}>
                <summary style={{ fontSize: 15, fontWeight: 700, color: 'var(--navy)', cursor: 'pointer', listStyle: 'none', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  {q}
                  <span style={{ color: 'var(--orange)', fontSize: 18, fontWeight: 700 }}>+</span>
                </summary>
                <p style={{ fontSize: 14, color: 'var(--muted)', lineHeight: 1.7, marginTop: 12 }}>{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <PricingTrialForm />
    </>
  )
}
