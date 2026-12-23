import Link from 'next/link'
import PageHero from '@/components/PageHero'
import FinalCTA from '@/components/FinalCTA'
import { INDUSTRIES } from '@/lib/industries'
import { ArrowRight } from 'lucide-react'
import { pageMeta } from '@/lib/seo'

export const metadata = pageMeta('/industries', 'Industries we serve · TalkMate AI Receptionist', 'AI receptionists set up for trades, property managers and other busy Australian businesses. See how TalkMate handles calls in your industry.')

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        eyebrow="Industries"
        title={<>Built for the businesses <span style={{ color: 'var(--orange)' }}>Australians ring every day</span>.</>}
        sub="Every industry has its own words, its own jobs and its own curly questions. We set TalkMate up to know yours, so every caller feels like they've reached your business."
      />

      <section style={{ background: 'var(--light)' }}>
        <div className="section-pad" style={{ maxWidth: 1280, margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 16 }}>
            {INDUSTRIES.map(i => (
              <Link key={i.slug} href={`/industries/${i.slug}`} style={{
                background: 'white', border: '1px solid var(--edge)',
                borderRadius: 16, padding: 26, textDecoration: 'none',
                transition: 'all 0.18s',
                display: 'block',
              }} className="industry-card">
                <h3 style={{ fontSize: 18, fontWeight: 700, color: 'var(--navy)', marginBottom: 6 }}>{i.name}</h3>
                <p style={{ fontSize: 13, color: 'var(--muted)', lineHeight: 1.6, marginBottom: 14 }}>{i.tagline}</p>
                <span style={{ fontSize: 13, fontWeight: 700, color: 'var(--orange)', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                  See it in action <ArrowRight size={14} />
                </span>
              </Link>
            ))}
          </div>
          <style>{`.industry-card:hover { border-color: var(--orange); transform: translateY(-2px); box-shadow: 0 10px 28px rgba(0,0,0,0.06); }`}</style>
        </div>
      </section>

      <FinalCTA
        heading={<>Don&apos;t see your industry? <span className="orange">We probably handle it anyway.</span></>}
        sub="We teach TalkMate how your business works when we set it up, usually within 24 hours. Then you try it free for 14 days, no card needed."
        primary="Book your free 14-day trial"
        primaryHref="/trial"
      />
    </>
  )
}
