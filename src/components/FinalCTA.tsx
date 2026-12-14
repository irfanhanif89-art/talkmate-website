import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

// Session 17B -- FinalCTA primary defaults to "Sign Up" pointing at the
// signup flow on app.talkmate.com.au. Industry slug pages override the
// primary prop to point somewhere else (e.g. the partner program).
export default function FinalCTA({ heading, sub, primary = 'Book your free 14-day trial', primaryHref = '/trial', secondary = 'See pricing', secondaryHref = '/pricing' }: {
  heading?: React.ReactNode
  sub?: React.ReactNode
  primary?: string
  primaryHref?: string
  secondary?: string
  secondaryHref?: string
}) {
  const primaryIsExternal = /^https?:\/\//.test(primaryHref)
  const secondaryIsExternal = /^https?:\/\//.test(secondaryHref)
  return (
    <section style={{ background: 'var(--bg)', borderTop: '1px solid rgba(27,36,51,0.07)' }}>
      <div className="section-pad" style={{ maxWidth: 880, margin: '0 auto', textAlign: 'center' }}>
        <h2 className="section-h">
          {heading ?? <>Every missed call is <span className="orange">a job for someone else</span>.</>}
        </h2>
        <p className="section-p" style={{ margin: '12px auto 32px' }}>
          {sub ?? 'We set it up for you, usually within 48 hours, then you try it free on your real calls for 14 days.'}
        </p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 14, flexWrap: 'wrap', marginBottom: 18 }}>
          {primaryIsExternal ? (
            <a href={primaryHref} className="btn-orange">
              {primary} <ArrowRight size={16} />
            </a>
          ) : (
            <Link href={primaryHref} className="btn-orange">
              {primary} <ArrowRight size={16} />
            </Link>
          )}
          {secondaryIsExternal ? (
            <a href={secondaryHref} className="btn-ghost">
              {secondary}
            </a>
          ) : (
            <Link href={secondaryHref} className="btn-ghost">
              {secondary}
            </Link>
          )}
        </div>
        <p style={{ fontSize: 13, color: 'rgba(27,36,51,0.64)' }}>
          Set up for you · Free for 14 days · No card needed
        </p>
      </div>
    </section>
  )
}
