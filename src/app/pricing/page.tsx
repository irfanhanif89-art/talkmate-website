import PageHero from '@/components/PageHero'
import PricingCards from '@/components/PricingCards'
import PricingTrialForm from '@/components/PricingTrialForm'
import { pageMeta } from '@/lib/seo'

export const metadata = pageMeta('/pricing', 'Pricing: from $97 a month · TalkMate', 'The TalkMate AI receptionist is $97 a month, GST included. Add only the extras you need, like booking, call routing or invoicing. No setup fee and no lock-in.')

const FAQS = [
  { q: 'Is there a limit on how many calls I get?', a: 'TalkMate comfortably covers the calls a normal small business gets. It answers 2 calls at once, or up to 8 with Busy Line Boost. If you expect very high call volumes, tell us on your setup call. No surprise bills.' },
  { q: 'Is there a setup fee?', a: 'No. There is no setup fee. We set up your AI receptionist, pick the voice, teach it about your business and help you get started at no extra cost. You just pay the monthly or yearly price.' },
  { q: 'How does the free trial work?', a: 'We set it all up for free, then you use it on your real calls for 14 days. No card needed. At the end, keep it with the add-ons that suit you, or walk away and pay nothing.' },
  { q: 'Can I add or remove add-ons later?', a: 'Yes, anytime, in your TalkMate portal. The change happens straight away and you only pay for what you use.' },
  { q: 'What is included for $97?', a: 'The full AI receptionist: it answers every call 24/7, takes job details, answers common questions, texts people back if you miss their call, chats on your website, replies to customer emails and asks happy customers for a Google review. Add-ons are only for extra jobs like booking into your calendar, putting calls through to your team or sending invoices.' },
]

export default function PricingPage() {
  return (
    <>
      <PageHero
        eyebrow="Pricing"
        title={<>From $97 a month. <span style={{ color: 'var(--orange)' }}>Add only what you need.</span></>}
        sub="Try it free for 14 days. We set it up for you. Pay yearly and get 2 months free. Prices include GST."
        primary={{ label: 'Book your free 14-day trial', href: '#start-trial' }}
      />

      <PricingCards />

      <section style={{ background: 'var(--bg)' }}>
        <div className="section-pad" style={{ maxWidth: 880, margin: '0 auto', textAlign: 'center' }}>
          <h3 style={{ fontSize: 22, fontWeight: 700, color: 'var(--ink)', marginBottom: 10 }}>Need more than 3 locations?</h3>
          <p style={{ fontSize: 16, color: 'rgba(27,36,51,0.73)', marginBottom: 22, lineHeight: 1.65 }}>
            Talk to us about pricing for franchises and bigger businesses. We work with businesses across Australia that have several sites.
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
