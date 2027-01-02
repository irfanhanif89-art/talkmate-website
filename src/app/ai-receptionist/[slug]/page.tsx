import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Check, Phone } from 'lucide-react'
import PageHero from '@/components/PageHero'
import FinalCTA from '@/components/FinalCTA'
import IndustryDemo from '@/components/IndustryDemo'
import { TRADE_PAGES, getTradePage } from '@/lib/trade-pages'
import { pageMeta } from '@/lib/seo'
import { JsonLd, serviceLd, faqLd, breadcrumbLd } from '@/lib/jsonld'
import { DEMO_LINE_TEL, DEMO_LINE_DISPLAY } from '@/lib/demo-line'

export const dynamicParams = false

export function generateStaticParams() {
  return TRADE_PAGES.map(t => ({ slug: t.slug }))
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const t = getTradePage(params.slug)
  if (!t) return { title: 'TalkMate' }
  return pageMeta(`/ai-receptionist/${t.slug}`, t.seoTitle, t.seoDescription)
}

// What every trade gets. Only live features; mirrors /features and /faq.
const INCLUDED: Array<[string, string]> = [
  ['Answers in your business name, 24/7.', 'Day, night, weekends and public holidays. No voicemail.'],
  ['Takes the details you need.', 'Name, number, address, what the job is and how urgent it is.'],
  ['Books jobs or saves a callback.', 'Into the times you are free, with a text to the customer to confirm. Or just the details for you to ring back.'],
  ['Sends you a summary of every call.', 'An alert on your phone the moment a call comes in, and you can listen back to any call in the app.'],
  ['Keeps your number.', 'Customers ring the number they always have. We help you switch it on.'],
  ['Set up for you within 24 hours.', 'We build it around your business and test it with you before any customer hears it.'],
]

const H2 = { fontSize: 'clamp(24px, 3.4vw, 32px)', fontWeight: 800, color: 'var(--ink)', letterSpacing: '-1px', lineHeight: 1.15, marginBottom: 18 } as const

export default function TradeLandingPage({ params }: { params: { slug: string } }) {
  const t = getTradePage(params.slug)
  if (!t) return notFound()
  const path = `/ai-receptionist/${t.slug}`
  const others = TRADE_PAGES.filter(o => o.slug !== t.slug)

  return (
    <>
      <JsonLd
        data={[
          serviceLd({ name: `TalkMate AI receptionist for ${t.trade}`, audience: t.trade, url: `https://talkmate.com.au${path}` }),
          faqLd(t.faqs),
          breadcrumbLd([
            { name: 'Home', path: '/' },
            { name: 'Trades', path: '/industries/trades' },
            { name: t.h1.replace(/\.$/, ''), path },
          ]),
        ]}
      />

      <PageHero
        eyebrow={t.eyebrow}
        title={t.h1}
        sub={t.sub}
        primary={{ label: 'Start for free', href: '/trial' }}
        secondary={{ label: 'See pricing', href: '/pricing' }}
      />

      {/* The problem */}
      <section style={{ background: 'var(--bg)' }}>
        <div className="section-pad" style={{ maxWidth: 820, margin: '0 auto' }}>
          <h2 style={H2}>{t.problemHeading}</h2>
          {t.problem.map(p => (
            <p key={p} style={{ fontSize: 17, color: 'rgba(27,36,51,0.78)', lineHeight: 1.7, marginBottom: 14 }}>{p}</p>
          ))}
          <a
            href={`tel:${DEMO_LINE_TEL}`}
            style={{ display: 'inline-flex', alignItems: 'center', gap: 10, marginTop: 10, padding: '12px 18px', borderRadius: 12, background: 'rgba(232,98,42,0.1)', color: 'var(--orange)', fontWeight: 700, fontSize: 15, textDecoration: 'none' }}
          >
            <Phone size={17} /> Hear it answer: ring {DEMO_LINE_DISPLAY}
          </a>
        </div>
      </section>

      {/* Call types + demo */}
      <section style={{ background: 'var(--bg)' }}>
        <div className="section-pad" style={{ maxWidth: 1180, margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) minmax(280px, 440px)', gap: 40, alignItems: 'flex-start' }} className="trade-grid">
            <style>{`@media (max-width: 900px) { .trade-grid { grid-template-columns: 1fr !important; } }`}</style>
            <div>
              <div className="section-eyebrow">The calls you get</div>
              <h2 style={H2}>How TalkMate handles calls for {t.trade}.</h2>
              <p style={{ fontSize: 15, color: 'rgba(27,36,51,0.68)', lineHeight: 1.6, marginBottom: 22 }}>
                This is how we usually set it up. You tell us how you want each kind of call handled, and we change it to suit you.
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
                {t.callTypes.map(c => (
                  <div key={c.title}>
                    <h3 style={{ fontSize: 17, fontWeight: 700, color: 'var(--ink)', marginBottom: 4 }}>{c.title}</h3>
                    <p style={{ fontSize: 15, color: 'rgba(27,36,51,0.72)', lineHeight: 1.6 }}>{c.body}</p>
                  </div>
                ))}
              </div>
            </div>
            <div style={{ position: 'sticky', top: 100 }}>
              <IndustryDemo business={t.demo.business} bubbles={t.demo.bubbles} />
            </div>
          </div>
        </div>
      </section>

      {/* What you get */}
      <section style={{ background: 'var(--light)' }}>
        <div className="section-pad" style={{ maxWidth: 900, margin: '0 auto' }}>
          <div className="section-eyebrow">What you get</div>
          <h2 style={H2}>Everything a receptionist does, for $297 a month.</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {INCLUDED.map(([lead, rest]) => (
              <div key={lead} style={{ display: 'flex', gap: 12, alignItems: 'flex-start', fontSize: 15, lineHeight: 1.55 }}>
                <Check size={17} color="var(--green)" style={{ flexShrink: 0, marginTop: 3 }} />
                <span><b style={{ color: 'var(--ink)' }}>{lead}</b> <span style={{ color: 'rgba(27,36,51,0.68)' }}>{rest}</span></span>
              </div>
            ))}
          </div>
          <p style={{ marginTop: 22, fontSize: 14, color: 'rgba(27,36,51,0.62)', lineHeight: 1.6 }}>
            $297 a month, GST included. No setup fee and no lock-in. <Link href="/pricing" style={{ color: 'var(--orange)', fontWeight: 700 }}>See pricing</Link>
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section style={{ background: 'var(--bg)' }}>
        <div className="section-pad" style={{ maxWidth: 820, margin: '0 auto' }}>
          <div className="section-eyebrow">Questions</div>
          <h2 style={H2}>Questions {t.trade} ask us.</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            {t.faqs.map(f => (
              <div key={f.q}>
                <h3 style={{ fontSize: 17, fontWeight: 700, color: 'var(--ink)', marginBottom: 6 }}>{f.q}</h3>
                <p style={{ fontSize: 15, color: 'rgba(27,36,51,0.72)', lineHeight: 1.65 }}>{f.a}</p>
              </div>
            ))}
          </div>

          <div style={{ marginTop: 36, paddingTop: 24, borderTop: '1px solid rgba(27,36,51,0.08)', fontSize: 14, color: 'rgba(27,36,51,0.68)', lineHeight: 1.9 }}>
            Also for:{' '}
            {others.map((o, i) => (
              <span key={o.slug}>
                <Link href={`/ai-receptionist/${o.slug}`} style={{ color: 'var(--orange)', fontWeight: 600 }}>{o.trade}</Link>
                {i < others.length - 1 ? ', ' : ''}
              </span>
            ))}
            {' '}and <Link href="/industries/trades" style={{ color: 'var(--orange)', fontWeight: 600 }}>all trades</Link>.
          </div>
        </div>
      </section>

      <FinalCTA
        heading={<>Stop losing jobs to <span className="orange">voicemail</span>.</>}
        sub={`We set TalkMate up for your business within 24 hours. Then you try it free on your real calls for 14 days, no card needed.`}
        primary="Start for free"
        primaryHref="/trial"
      />
    </>
  )
}
