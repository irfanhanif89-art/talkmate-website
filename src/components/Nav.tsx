'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ChevronDown, Menu, X } from 'lucide-react'
import Logo from './Logo'

interface NavLinkItem {
  href: string
  label: string
  dividerBefore?: boolean
}

const INDUSTRY_LINKS: NavLinkItem[] = [
  { href: '/industries/trades', label: 'Trades & Services' },
  { href: '/industries/towing', label: 'Towing & Transport' },
  { href: '/industries/real-estate', label: 'Real Estate' },
  { href: '/industries/property-management', label: 'Property Management' },
  { href: '/industries/healthcare', label: 'Healthcare & Clinics' },
  { href: '/industries/ndis', label: 'NDIS Providers' },
  { href: '/industries/professional-services', label: 'Professional Services' },
  { href: '/industries/restaurants', label: 'Restaurants & Takeaway' },
  { href: '/industries/retail', label: 'Retail' },
  { href: '/industries', label: 'View all industries' },
]

const COMPANY_LINKS: NavLinkItem[] = [
  { href: '/about', label: 'About us' },
  { href: '/partners', label: 'Partner program' },
  { href: '/blog', label: 'Blog' },
  { href: '/status', label: 'System status' },
]

export default function Nav() {
  const pathname = usePathname()
  const [openDropdown, setOpenDropdown] = useState<'industries' | 'company' | null>(null)
  const [mobileOpen, setMobileOpen] = useState(false)
  const ref = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    function onDoc(e: MouseEvent) {
      if (!ref.current) return
      if (!ref.current.contains(e.target as Node)) setOpenDropdown(null)
    }
    document.addEventListener('mousedown', onDoc)
    return () => document.removeEventListener('mousedown', onDoc)
  }, [])

  // The homepage has its own nav. This return must stay AFTER every hook:
  // an early return above a hook crashes the site when someone navigates to /.
  if (pathname === '/') return null

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
      height: 76, padding: '0 clamp(16px, 4vw, 32px)',
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      background: 'rgba(247,249,252,0.97)',
      borderBottom: '1px solid rgba(27,36,51,0.07)',
    }} ref={ref}>
      <Link href="/" aria-label="TalkMate home" style={{ textDecoration: 'none' }}>
        <Logo />
      </Link>

      <div className="hidden lg:flex" style={{ alignItems: 'center', gap: 32 }}>
        <NavLink href="/how-it-works">How it works</NavLink>
        <NavLink href="/features">Features</NavLink>
        <NavLink href="/pricing">Pricing</NavLink>
        <NavLink href="/faq">FAQ</NavLink>

        <Dropdown
          label="Industries"
          isOpen={openDropdown === 'industries'}
          onToggle={() => setOpenDropdown(openDropdown === 'industries' ? null : 'industries')}
          links={INDUSTRY_LINKS}
        />
        <Dropdown
          label="Company"
          isOpen={openDropdown === 'company'}
          onToggle={() => setOpenDropdown(openDropdown === 'company' ? null : 'company')}
          links={COMPANY_LINKS}
        />
      </div>

      <div className="hidden lg:flex" style={{ alignItems: 'center', gap: 12 }}>
        <a
          href="https://app.talkmate.com.au/login"
          style={{
            padding: '9px 20px', fontFamily: 'Outfit, sans-serif',
            fontSize: 14, fontWeight: 600, color: 'rgba(27,36,51,0.82)',
            background: 'transparent', border: '1px solid rgba(27,36,51,0.1)',
            borderRadius: 9, cursor: 'pointer', textDecoration: 'none',
          }}
        >Log in</a>
        <a
          href="/trial"
          className="nav-cta"
          style={{
            padding: '12px 26px', fontFamily: 'Outfit, sans-serif',
            fontSize: 16, fontWeight: 800, color: 'white',
            background: 'var(--orange)', border: 'none',
            borderRadius: 10, cursor: 'pointer', textDecoration: 'none',
            boxShadow: '0 8px 20px -8px rgba(232,98,42,0.75)',
          }}
        >Start for free</a>
      </div>

      <div className="flex lg:hidden" style={{ alignItems: 'center', gap: 6 }}>
        <a
          href="/trial"
          style={{
            padding: '10px 16px', fontSize: 14, fontWeight: 800, color: 'white',
            background: 'var(--orange)', borderRadius: 10, textDecoration: 'none', whiteSpace: 'nowrap',
          }}
        >Start for free</a>
        <button
          aria-label="Open menu"
          onClick={() => setMobileOpen(true)}
          style={{ background: 'transparent', border: 'none', color: 'var(--ink)', cursor: 'pointer', padding: 6 }}
        >
          <Menu size={24} />
        </button>
      </div>

      {mobileOpen && (
        <div className="lg:hidden" style={{ position: 'fixed', inset: 0, background: 'var(--bg)', zIndex: 200, padding: 24, overflowY: 'auto' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 32 }}>
            <Logo />
            <button onClick={() => setMobileOpen(false)} aria-label="Close menu" style={{ background: 'transparent', border: 'none', color: 'var(--ink)', cursor: 'pointer', padding: 4 }}>
              <X size={24} />
            </button>
          </div>
          <nav style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
            {[
              ['/how-it-works', 'How it works'],
              ['/features', 'Features'],
              ['/pricing', 'Pricing'],
              ['/faq', 'FAQ'],
            ].map(([href, label]) => (
              <Link key={href} href={href} onClick={() => setMobileOpen(false)} style={{ padding: '14px 0', borderBottom: '1px solid rgba(27,36,51,0.07)', color: 'var(--ink)', textDecoration: 'none', fontWeight: 600, fontSize: 16 }}>{label}</Link>
            ))}
            <details style={{ padding: '14px 0', borderBottom: '1px solid rgba(27,36,51,0.07)' }}>
              <summary style={{ color: 'var(--ink)', fontWeight: 600, fontSize: 16, cursor: 'pointer', listStyle: 'none' }}>Industries ›</summary>
              <div style={{ paddingTop: 8, paddingLeft: 16 }}>
                {INDUSTRY_LINKS.map(l => (
                  <span key={l.href + l.label} style={{ display: 'block' }}>
                    {l.dividerBefore && <span style={{ display: 'block', height: 1, margin: '6px 0', background: 'rgba(27,36,51,0.09)' }} aria-hidden="true" />}
                    <Link
                      href={l.href}
                      onClick={() => setMobileOpen(false)}
                      style={{
                        display: 'block', padding: '8px 0',
                        color: l.dividerBefore ? 'var(--orange)' : 'rgba(27,36,51,0.78)',
                        textDecoration: 'none', fontSize: 14,
                        fontWeight: l.dividerBefore ? 700 : 400,
                      }}
                    >{l.label}</Link>
                  </span>
                ))}
              </div>
            </details>
            <details style={{ padding: '14px 0', borderBottom: '1px solid rgba(27,36,51,0.07)' }}>
              <summary style={{ color: 'var(--ink)', fontWeight: 600, fontSize: 16, cursor: 'pointer', listStyle: 'none' }}>Company ›</summary>
              <div style={{ paddingTop: 8, paddingLeft: 16 }}>
                {COMPANY_LINKS.map(l => (
                  <Link key={l.href} href={l.href} onClick={() => setMobileOpen(false)} style={{ display: 'block', padding: '8px 0', color: 'rgba(27,36,51,0.82)', textDecoration: 'none', fontSize: 14 }}>{l.label}</Link>
                ))}
              </div>
            </details>
          </nav>
          <div style={{ marginTop: 28, display: 'flex', flexDirection: 'column', gap: 10 }}>
            <a href="https://app.talkmate.com.au/login" style={{ padding: '14px 18px', borderRadius: 10, border: '1px solid rgba(27,36,51,0.1)', color: 'var(--ink)', textDecoration: 'none', fontWeight: 600, textAlign: 'center', fontSize: 15 }}>Log in</a>
            <a href="/trial" onClick={() => setMobileOpen(false)} style={{ padding: '14px 18px', borderRadius: 10, background: 'var(--orange)', color: 'white', textDecoration: 'none', fontWeight: 800, textAlign: 'center', fontSize: 16 }}>Start for free</a>
          </div>
        </div>
      )}
    </nav>
  )
}

function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} style={{ fontSize: 14, fontWeight: 500, color: 'rgba(27,36,51,0.76)', textDecoration: 'none' }}>{children}</Link>
  )
}

function Dropdown({ label, isOpen, onToggle, links }: { label: string; isOpen: boolean; onToggle: () => void; links: NavLinkItem[] }) {
  return (
    <div style={{ position: 'relative' }}>
      <button
        onClick={onToggle}
        style={{
          display: 'flex', alignItems: 'center', gap: 4,
          background: 'transparent', border: 'none',
          fontSize: 14, fontWeight: 500, color: 'rgba(27,36,51,0.76)',
          cursor: 'pointer', fontFamily: 'Outfit, sans-serif',
          padding: 0,
        }}
      >
        {label}
        <ChevronDown size={14} style={{ transform: isOpen ? 'rotate(180deg)' : 'none', transition: 'transform 0.15s' }} />
      </button>
      {isOpen && (
        <div className="fade-up" style={{
          position: 'absolute', top: 'calc(100% + 12px)', left: -8, minWidth: 240,
          background: 'var(--surface)', border: '1px solid rgba(27,36,51,0.09)',
          borderRadius: 12, padding: 6,
          boxShadow: '0 16px 40px rgba(0,0,0,0.4)',
        }}>
          {links.map(l => (
            <span key={l.href + l.label} style={{ display: 'block' }}>
              {l.dividerBefore && (
                <span style={{
                  display: 'block', height: 1, margin: '6px 8px',
                  background: 'rgba(27,36,51,0.09)',
                }} aria-hidden="true" />
              )}
              <Link href={l.href} onClick={onToggle} style={{
                display: 'block', padding: '9px 12px', borderRadius: 8,
                fontSize: 13,
                color: l.dividerBefore ? 'var(--orange)' : 'rgba(27,36,51,0.78)',
                textDecoration: 'none',
                fontWeight: l.dividerBefore ? 700 : 500,
              }}>{l.label}</Link>
            </span>
          ))}
        </div>
      )}
    </div>
  )
}
