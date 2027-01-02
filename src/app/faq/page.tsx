import Link from 'next/link'
import PageHero from '@/components/PageHero'
import { Phone } from 'lucide-react'
import { pageMeta } from '@/lib/seo'
import { JsonLd, faqLd } from '@/lib/jsonld'

export const metadata = pageMeta('/faq', 'Questions and answers · TalkMate AI Receptionist', 'Answers to common questions about TalkMate: pricing, setup, how calls are handled, keeping your number and the free trial.')

const SECTIONS: Array<{ heading: string; faqs: Array<{ q: string; a: string }> }> = [
  {
    heading: 'How it works',
    faqs: [
      { q: 'Does TalkMate work for my type of business?', a: 'TalkMate works for any business that gets phone calls. We have ready-made setups for restaurants, towing, real estate, trades, healthcare, NDIS providers, retail and professional services. If your phone rings, TalkMate can answer it.' },
      { q: 'Will my customers know they\'re talking to an AI?', a: 'Most won\'t notice. The voice sounds natural and it chats like a person would. If a caller asks, TalkMate always tells them it\'s AI. We don\'t believe in fooling anyone.' },
      { q: 'What if the AI gets something wrong?', a: 'If TalkMate isn\'t sure, it puts the call through to you or takes a message instead of guessing. If it ever gets something wrong, flag it in the app and we fix it. You stay in control.' },
      { q: 'Is my data stored in Australia?', a: 'Yes. Your information is kept on servers here in Australia, and we follow Australian privacy law.' },
      { q: 'How good is TalkMate at handling calls?', a: 'It answers every call. Most calls it handles start to finish on its own, and anything it can\'t handle goes to you. You can listen back to every call in the app, and you hear it on test calls before it ever talks to a customer.' },
    ],
  },
  {
    heading: 'Getting set up',
    faqs: [
      { q: 'How long does setup take?', a: 'Usually within 24 hours. We do it for you: a 20-minute setup call, then we teach it about your business, test it with you and help you send your calls to it.' },
      { q: 'Do I need to change my phone number?', a: 'No. You keep your number and send your calls to a TalkMate number we give you. Customers keep ringing the same number they always have.' },
      { q: 'What if my menu or services change?', a: 'Change them in your TalkMate portal. Your receptionist knows about it within seconds.' },
      { q: 'Is there a TalkMate app?', a: 'Yes. The free TalkMate app for iPhone is on the App Store. Sign in with your TalkMate login and you get an alert the moment a call comes in, plus every call summary, your bookings, callbacks and customer contacts. There is no Android app yet, so on Android just use app.talkmate.com.au in your phone\'s browser.' },
      { q: 'Can I review what TalkMate sounds like before going live?', a: 'Yes. Once it\'s set up, you ring a test number and hear it for yourself. Your customers don\'t hear it until you\'re happy.' },
    ],
  },
  {
    heading: 'Price and payments',
    faqs: [
      { q: 'Is there a setup fee?', a: 'No. There is no setup fee on any plan. We set up your AI receptionist, pick the voice, teach it about your business and help you get started at no extra cost. You just pay the monthly or yearly price.' },
      { q: 'Is there a limit on how many calls I get?', a: '300 answered calls a month are included, which covers a busy tradie. We text you if you reach 250. If you regularly need more, we will talk it through with you first. No surprise bills.' },
      { q: 'Can I cancel anytime?', a: 'Yes. Cancel anytime in your TalkMate portal. It keeps working until the end of the period you\'ve paid for.' },
      { q: 'How does the free trial work?', a: 'We set it all up for free, then you use it on your real calls for 14 days. No card needed. At the end, keep it for $297 a month, or walk away and pay nothing.' },
    ],
  },
]

export default function FAQPage() {
  return (
    <>
      <JsonLd data={faqLd(SECTIONS.flatMap(s => s.faqs))} />
      <PageHero
        eyebrow="Questions"
        title={<>Honest answers. <span style={{ color: 'var(--orange)' }}>No spin.</span></>}
        sub="The questions Australian business owners actually ask before they sign up."
      />

      <section style={{ background: 'var(--light)' }}>
        <div className="section-pad" style={{ maxWidth: 820, margin: '0 auto' }}>
          {SECTIONS.map(section => (
            <div key={section.heading} style={{ marginBottom: 40 }}>
              <h2 style={{ fontSize: 22, fontWeight: 800, color: 'var(--navy)', marginBottom: 18 }}>{section.heading}</h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {section.faqs.map(({ q, a }) => (
                  <details key={q} style={{ background: 'white', border: '1px solid var(--edge)', borderRadius: 12, padding: '16px 22px' }}>
                    <summary style={{ fontSize: 15, fontWeight: 700, color: 'var(--navy)', cursor: 'pointer', listStyle: 'none', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
                      <span>{q}</span>
                      <span style={{ color: 'var(--orange)', fontSize: 18, fontWeight: 700, flexShrink: 0 }}>+</span>
                    </summary>
                    <p style={{ fontSize: 14, color: 'var(--muted)', lineHeight: 1.75, marginTop: 12 }}>{a}</p>
                  </details>
                ))}
              </div>
            </div>
          ))}

          <div style={{
            background: 'white', border: '1px solid var(--edge)', borderRadius: 16, padding: 32, textAlign: 'center',
          }}>
            <h3 style={{ fontSize: 22, fontWeight: 800, color: 'var(--navy)', marginBottom: 8 }}>Still have questions?</h3>
            <p style={{ fontSize: 15, color: 'var(--muted)', marginBottom: 22, lineHeight: 1.6 }}>
              Talk to a real person on the Gold Coast. We&apos;ll answer honestly. No sales scripts.
            </p>
            <div style={{ display: 'flex', justifyContent: 'center', gap: 12, flexWrap: 'wrap' }}>
              <Link href="/trial" className="btn-orange">Start for free</Link>
              <a href="mailto:hello@talkmate.com.au" className="btn-ghost-light"><Phone size={16} /> Email us</a>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
