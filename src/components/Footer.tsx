'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import Logo from './Logo'
import { TRADE_PAGES } from '@/lib/trade-pages'

export default function Footer() {
  const pathname = usePathname()
  if (pathname === '/') return null
  return (
    <footer style={{ background: '#EEF2F7', borderTop: '1px solid rgba(27,36,51,0.08)', paddingBottom: 90 }}>
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '64px 32px 32px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 40 }}>
        <div>
          <Logo />
          <p style={{ marginTop: 16, fontSize: 13, color: 'rgba(27,36,51,0.67)', lineHeight: 1.7, maxWidth: 240 }}>
            Australia&apos;s AI receptionist for small business.
          </p>
          <p style={{ marginTop: 12, fontSize: 12, color: 'rgba(27,36,51,0.58)' }}>
            Gold Coast owned and operated.
          </p>
        </div>

        <FooterCol heading="Product" links={[
          { href: '/how-it-works', label: 'How it works' },
          { href: '/features', label: 'Features' },
          { href: '/pricing', label: 'Pricing' },
          { href: '/industries', label: 'Industries' },
          { href: '/#app', label: 'iPhone app' },
        ]} />

        <FooterCol heading="For tradies" links={[
          { href: '/industries/trades', label: 'All trades' },
          ...TRADE_PAGES.map(t => ({ href: `/ai-receptionist/${t.slug}`, label: t.trade.charAt(0).toUpperCase() + t.trade.slice(1) })),
        ]} />

        <FooterCol heading="Company" links={[
          { href: '/about', label: 'About us' },
          { href: '/partners', label: 'Partner program' },
          { href: '/blog', label: 'Blog' },
          { href: '/status', label: 'System status' },
          { href: '/trial', label: 'Start for free' },
        ]} />

        <FooterCol heading="Legal" links={[
          { href: '/privacy', label: 'Privacy Policy' },
          { href: '/terms', label: 'Terms of Service' },
          { href: '/sla', label: 'Service Level Agreement' },
          { href: '/privacy#act', label: 'Australian Privacy Act' },
        ]} />
      </div>

      <div style={{
        maxWidth: 1280, margin: '0 auto', padding: '20px 32px',
        borderTop: '1px solid rgba(27,36,51,0.06)',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 16, flexWrap: 'wrap',
        fontSize: 12, color: 'rgba(27,36,51,0.61)',
      }}>
        <span>© {new Date().getFullYear()} TalkMate Pty Ltd · Gold Coast, QLD</span>
        <span>Built on the <span style={{ color: 'var(--orange)' }}>Gold Coast</span> for Australian business</span>
      </div>
    </footer>
  )
}

function FooterCol({ heading, links }: { heading: string; links: { href: string; label: string }[] }) {
  return (
    <div>
      <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--ink)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 14 }}>{heading}</div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
        {links.map(l => (
          <Link key={l.href + l.label} href={l.href} style={{ fontSize: 13, color: 'rgba(27,36,51,0.7)', textDecoration: 'none' }}>{l.label}</Link>
        ))}
      </div>
    </div>
  )
}
