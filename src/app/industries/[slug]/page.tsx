import Link from 'next/link'
import { notFound } from 'next/navigation'
import PageHero from '@/components/PageHero'
import FinalCTA from '@/components/FinalCTA'
import IndustryDemo from '@/components/IndustryDemo'
import AvatarCard from '@/components/AvatarCard'
import { Check } from 'lucide-react'
import { INDUSTRIES, getIndustry, INDUSTRY_CRM } from '@/lib/industries'
import { Database } from 'lucide-react'
import { receptionistForIndustry } from '@/lib/receptionists'
import { pageMeta } from '@/lib/seo'
import { TRADE_PAGES } from '@/lib/trade-pages'
import { JsonLd, breadcrumbLd } from '@/lib/jsonld'

export async function generateStaticParams() {
  return INDUSTRIES.map(i => ({ slug: i.slug }))
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const i = getIndustry(params.slug)
  if (!i) return { title: 'Industry · TalkMate' }
  return pageMeta(
    `/industries/${i.slug}`,
    i.seoTitle ?? `${i.name} · TalkMate AI Receptionist`,
    i.seoDescription ?? `${i.tagline} TalkMate answers, captures, and confirms every call for ${i.name.toLowerCase()} in Australia.`,
  )
}

export default function IndustryPage({ params }: { params: { slug: string } }) {
  const ind = getIndustry(params.slug)
  if (!ind) return notFound()

  const receptionist = receptionistForIndustry(params.slug)

  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'Industries', path: '/industries' }, { name: ind.name, path: `/industries/${ind.slug}` }])} />
      <PageHero
        eyebrow={ind.hero.eyebrow}
        title={<>{ind.hero.title} <span style={{ color: 'var(--orange)' }}>{ind.hero.accent}</span></>}
        sub={ind.hero.sub}
        primary={{ label: 'Start for free', href: '/trial' }}
        secondary={{ label: 'See pricing', href: '/pricing' }}
      />

      {receptionist && (
        <section style={{ background: 'var(--bg)', padding: '64px 32px', borderTop: '1px solid rgba(27,36,51,0.06)' }}>
          <div style={{ maxWidth: 720, margin: '0 auto', textAlign: 'center' as const }}>
            <div className="section-eyebrow">Meet your receptionist</div>
            <h2 style={{
              fontSize: 'clamp(24px, 3.6vw, 34px)', fontWeight: 800, color: 'var(--ink)',
              letterSpacing: '-1px', lineHeight: 1.2, marginTop: 10, marginBottom: 28,
            }}>
              Meet <span style={{ color: 'var(--orange)' }}>{receptionist.name}</span>, your {ind.name.toLowerCase()} receptionist.
            </h2>
            <div style={{ maxWidth: 420, margin: '0 auto', textAlign: 'left' as const }}>
              <AvatarCard r={receptionist} avatarSize={84} />
            </div>
            <Link
              href={`/receptionist/${receptionist.slug}`}
              style={{
                display: 'inline-block', marginTop: 22,
                fontSize: 14, fontWeight: 700, color: 'var(--orange)',
                textDecoration: 'none', letterSpacing: '0.02em',
              }}
            >
              Click to see what {receptionist.name} knows →
            </Link>
          </div>
        </section>
      )}

      {/* Demo + handles */}
      <section style={{ background: 'var(--bg)' }}>
        <div className="section-pad" style={{ maxWidth: 1280, margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) minmax(280px, 480px)', gap: 40, alignItems: 'flex-start' }} className="ind-grid">
            <style>{`@media (max-width: 900px) { .ind-grid { grid-template-columns: 1fr !important; } }`}</style>
            <div>
              <div className="section-eyebrow">What it does for you</div>
              <h2 style={{ fontSize: 32, fontWeight: 800, color: 'var(--ink)', letterSpacing: '-1px', lineHeight: 1.15, marginBottom: 22 }}>
                Everything it takes <span style={{ color: 'var(--orange)' }}>off your plate</span>.
              </h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                {ind.handles.map(([lead, rest]) => (
                  <div key={lead} style={{ display: 'flex', gap: 12, alignItems: 'flex-start', fontSize: 15, lineHeight: 1.55 }}>
                    <Check size={17} color="var(--green)" style={{ flexShrink: 0, marginTop: 3 }} />
                    <span><b style={{ color: 'var(--ink)' }}>{lead}</b> <span style={{ color: 'rgba(27,36,51,0.68)' }}>{rest}</span></span>
                  </div>
                ))}
              </div>
            </div>
            <IndustryDemo business={ind.demo.business} bubbles={ind.demo.bubbles} />
          </div>
        </div>
      </section>

      {INDUSTRY_CRM[ind.slug.replace(/-/g, '_')] && (
        <section style={{ background: 'var(--bg)' }}>
          <div className="section-pad" style={{ maxWidth: 1080, margin: '0 auto' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) minmax(280px, 480px)', gap: 40, alignItems: 'center' }} className="crm-grid">
              <style>{`@media (max-width: 880px) { .crm-grid { grid-template-columns: 1fr !important; } }`}</style>
              <div>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '4px 12px', borderRadius: 99, background: 'rgba(74,159,232,0.1)', color: 'var(--bluel)', fontSize: 11, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase' as const, marginBottom: 12 }}>
                  <Database size={12} /> Your customer list, done for you
                </div>
                <h2 style={{ fontSize: 32, fontWeight: 800, color: 'var(--ink)', letterSpacing: '-1px', lineHeight: 1.15, marginBottom: 14 }}>
                  Every {ind.name.toLowerCase()} caller is saved as a customer.
                </h2>
                <p style={{ fontSize: 15, color: 'rgba(27,36,51,0.76)', lineHeight: 1.65 }}>{INDUSTRY_CRM[ind.slug.replace(/-/g, '_')].intro}</p>
              </div>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 10 }}>
                {INDUSTRY_CRM[ind.slug.replace(/-/g, '_')].useCases.map(uc => (
                  <li key={uc} style={{
                    display: 'flex', gap: 12, alignItems: 'flex-start',
                    padding: '12px 14px', background: 'rgba(27,36,51,0.03)',
                    border: '1px solid rgba(27,36,51,0.07)', borderRadius: 10,
                    fontSize: 13, color: 'rgba(27,36,51,0.88)', lineHeight: 1.5,
                  }}>
                    <span style={{ color: 'var(--bluel)', flexShrink: 0, marginTop: 1 }}>✓</span>
                    <span>{uc}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      )}

      {ind.slug === 'trades' && (
        <section style={{ background: 'var(--light)' }}>
          <div className="section-pad" style={{ maxWidth: 980, margin: '0 auto', textAlign: 'center' as const }}>
            <div className="section-eyebrow">Pick your trade</div>
            <h2 style={{ fontSize: 'clamp(24px, 3.4vw, 32px)', fontWeight: 800, color: 'var(--ink)', letterSpacing: '-1px', lineHeight: 1.15, margin: '10px 0 24px' }}>
              See how it works for <span style={{ color: 'var(--orange)' }}>your trade</span>.
            </h2>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, justifyContent: 'center' }}>
              {TRADE_PAGES.map(t => (
                <Link key={t.slug} href={`/ai-receptionist/${t.slug}`} style={{
                  padding: '12px 18px', borderRadius: 12, background: 'white', border: '1px solid var(--edge)',
                  color: 'var(--navy)', fontWeight: 700, fontSize: 15, textDecoration: 'none',
                }}>
                  AI receptionist for {t.trade} →
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {ind.testimonial && (
        <section style={{ background: 'var(--light)' }}>
          <div className="section-pad" style={{ maxWidth: 760, margin: '0 auto' }}>
            <div style={{
              background: 'white', border: '1px solid var(--edge)',
              borderRadius: 18, padding: 32, textAlign: 'center',
            }}>
              <div style={{ fontSize: 32, marginBottom: 16 }}>“</div>
              <p style={{ fontSize: 18, color: 'var(--navy)', lineHeight: 1.55, marginBottom: 20, fontWeight: 500 }}>
                {ind.testimonial.quote}
              </p>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 14, flexWrap: 'wrap' }}>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--navy)' }}>{ind.testimonial.name}</div>
                  <div style={{ fontSize: 12, color: 'var(--muted)' }}>{ind.testimonial.location}</div>
                </div>
                <span style={{ fontSize: 12, fontWeight: 700, padding: '5px 10px', borderRadius: 99, background: 'rgba(34,197,94,0.12)', color: '#16A34A' }}>
                  {ind.testimonial.badge}
                </span>
              </div>
            </div>
          </div>
        </section>
      )}

      <FinalCTA
        heading={<>Ready for <span className="orange">a second you</span>?</>}
        sub={`We set TalkMate up for your ${ind.name.toLowerCase()} business within 24 hours. Then you try it free for 14 days, no card needed.`}
        primary="Start for free"
        primaryHref="/trial"
      />
    </>
  )
}
