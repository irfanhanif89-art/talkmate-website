import PageHero from '@/components/PageHero'
import { JsonLd, serviceLd } from '@/lib/jsonld'
import PricingCards from '@/components/PricingCards'
import PricingTrialForm from '@/components/PricingTrialForm'
import NewYearStack from '@/components/NewYearStack'

// Hourly, so the New Year block switches itself off after January.
export const revalidate = 3600
import { pageMeta } from '@/lib/seo'

export const metadata = pageMeta('/pricing', 'Pricing: $297 a month · TalkMate', 'The TalkMate AI receptionist is $297 a month, GST included, with the Business Overhaul: your Google profile, website, reviews and social media done for you. No setup fee and no lock-in.')

const FAQS = [
  { q: 'Is there a limit on how many calls I get?', a: '300 answered calls a month are included, which covers a busy tradie. We text you if you reach 250. If you regularly need more, we will talk it through with you first. No surprise bills.' },
  { q: 'Is there a setup fee?', a: 'No. There is no setup fee. We set up your AI receptionist, pick the voice, teach it about your business and help you get started at no extra cost. You just pay the monthly or yearly price.' },
  { q: 'How does the free trial work?', a: 'We set it all up for free, then you use it on your real calls for 14 days. No card needed. At the end, keep it for $297 a month, or walk away and pay nothing.' },
  { q: 'What is the Business Overhaul?', a: 'Eight things we do for your business in your first 30 days, included in your price: setup, website chat, missed call and quote follow-up, review booster, a Google profile makeover, a website and local SEO fix pack, a social media makeover and an offer and price review. Each one is sold on its own at the price shown. We do the work; we never promise a ranking.' },
  { q: 'What if it is not for me?', a: 'Ask within 14 days of your first payment and we refund it in full. No lock-in, and you keep your own number the whole time.' },
  { q: 'What is included for $297?', a: 'The full AI receptionist: it answers every call 24/7, takes job details, answers common questions, texts people back if you miss their call, chats on your website, replies to customer emails and asks happy customers for a Google review. Plus the eight Business Overhaul bonuses.' },
]

export default function PricingPage() {
  return (
    <>
      <JsonLd data={serviceLd({ url: 'https://talkmate.com.au/pricing' })} />
      <PageHero
        eyebrow="Pricing"
        title={<>$297 a month. <span style={{ color: 'var(--orange)' }}>Everything included.</span></>}
        sub="Try it free for 14 days. We set it up for you. Pay yearly and get 2 months free. Prices include GST."
        primary={{ label: 'Start for free', href: '#start-trial' }}
      />

      <NewYearStack />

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
