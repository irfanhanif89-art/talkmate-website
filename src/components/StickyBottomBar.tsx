'use client'

import { usePathname } from 'next/navigation'
import { useRef, useState } from 'react'
import { useStickyOffset } from '@/lib/use-sticky-offset'
import { DEMO_LINE_TEL } from '@/lib/demo-line'
import { X } from 'lucide-react'

const HIDE_ON = ['/', '/trial', '/status']

export default function StickyBottomBar() {
  const pathname = usePathname()
  const [closed, setClosed] = useState(false)
  const ref = useRef<HTMLDivElement | null>(null)
  const hidden = HIDE_ON.includes(pathname) || closed
  useStickyOffset(ref, !hidden)
  if (hidden) return null

  return (
    <div ref={ref} style={{
      position: 'fixed', bottom: 0, left: 0, right: 0, zIndex: 80,
      background: '#FFFFFF', boxShadow: '0 -8px 24px -12px rgba(27,36,51,0.18)',
      borderTop: '1px solid rgba(232,98,42,0.2)',
      padding: '12px 24px',
    }}>
      <div style={{
        maxWidth: 1280, margin: '0 auto',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        gap: 16, flexWrap: 'wrap',
      }}>
        <div style={{ flex: 1, minWidth: 200, fontSize: 14, color: 'var(--ink)', fontWeight: 500 }}>
          <span style={{ color: 'var(--orange)', fontWeight: 700 }}>Every missed call</span> costs you money. TalkMate can be answering for you within 24 hours.
        </div>
        <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
          <a href={`tel:${DEMO_LINE_TEL}`} style={{
            padding: '9px 18px', fontSize: 13, fontWeight: 600,
            color: 'rgba(27,36,51,0.85)',
            background: 'transparent',
            border: '1px solid rgba(27,36,51,0.1)',
            borderRadius: 8, textDecoration: 'none',
          }}>Call our AI</a>
          <a href={pathname === '/pricing' ? '#start-trial' : '/trial'} style={{
            padding: '9px 20px', fontSize: 13, fontWeight: 700,
            color: 'white', background: 'var(--orange)',
            border: 'none', borderRadius: 8, textDecoration: 'none',
          }}>Start for free →</a>
          <button onClick={() => setClosed(true)} aria-label="Dismiss" style={{ background: 'transparent', border: 'none', color: 'rgba(27,36,51,0.64)', cursor: 'pointer', padding: 4, marginLeft: 4 }}>
            <X size={16} />
          </button>
        </div>
      </div>
    </div>
  )
}
