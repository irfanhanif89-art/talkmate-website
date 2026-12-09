'use client'

import { useState } from 'react'

type IndustryKey = 'food' | 'towing' | 'realestate' | 'trades'

interface Conversation {
  business: string
  bubbles: Array<{ from: 'caller' | 'agent'; text: string; orange?: boolean }>
  summary?: { lines: Array<[string, string]>; total?: [string, string] }
  stats: Array<{ n: string; l: string }>
}

const CONVERSATIONS: Record<IndustryKey, Conversation> = {
  food: {
    business: '🐟 Example: fish & chip shop',
    bubbles: [
      { from: 'caller', text: "G'day, can I get one large fish and chips please?" },
      { from: 'agent', text: 'No worries, one large fish and chips. Want to add garlic bread for $4? Goes great with it.' },
      { from: 'caller', text: 'Yeah go on, throw it in.' },
      { from: 'agent', text: "Sweet. Is the number you're calling from the best one to text your confirmation to?", orange: true },
    ],
    summary: {
      lines: [
        ['1× Large fish & chips', '$22.00'],
        ['1× Garlic bread', '$4.00'],
      ],
      total: ['Total · ETA 18 min', '$26.00'],
    },
    stats: [
      { n: '<2s', l: 'answer time' },
      { n: '24/7', l: 'orders taken' },
      { n: 'Text', l: 'order confirmation' },
    ],
  },
  towing: {
    business: '🚛 Hume Towing',
    bubbles: [
      { from: 'caller', text: "I've broken down on the M1 northbound, just past Robina." },
      { from: 'agent', text: "Got it. Are you safe? I'll send a tow now. Can I confirm your name and a contact number?" },
      { from: 'caller', text: "Yeah I'm fine, pulled off. Adam, 0412 555 234." },
      { from: 'agent', text: 'All booked in. The truck will be there in about 28 minutes, and the driver will text you when he is 5 minutes away.', orange: true },
    ],
    stats: [
      { n: '24/7', l: 'breakdown coverage' },
      { n: '$8.1K', l: 'recovered month 1' },
      { n: '<2s', l: 'answer time' },
    ],
  },
  realestate: {
    business: '🏡 Example: real estate agency',
    bubbles: [
      { from: 'caller', text: 'Hi, I saw the listing on Norfolk Avenue, can I book an inspection?' },
      { from: 'agent', text: 'Sure. Are you pre-approved, and what budget range are you working with?' },
      { from: 'caller', text: "Yes, pre-approved up to $1.2M." },
      { from: 'agent', text: "You're booked in for the inspection Saturday at 11am. I'm texting you the details now.", orange: true },
    ],
    stats: [
      { n: '<2s', l: 'answer time' },
      { n: 'Booked', l: 'inspections on the call' },
      { n: '24/7', l: 'enquiries answered' },
    ],
  },
  trades: {
    business: '🔧 Example: plumbing business',
    bubbles: [
      { from: 'caller', text: "There's water leaking out of my hot water system, it's spreading." },
      { from: 'agent', text: "Sounds urgent. I'll get someone out today. Can I take your address and best contact number?" },
      { from: 'caller', text: "12 Banksia Drive, Mermaid Waters. 0412 999 100." },
      { from: 'agent', text: "You're booked in for 3pm today. The plumber will text you 30 minutes before he arrives.", orange: true },
    ],
    stats: [
      { n: 'same-day', l: 'job booking' },
      { n: '<2s', l: 'answer time' },
      { n: 'Text', l: 'when the plumber is on the way' },
    ],
  },
}

const TABS: Array<{ key: IndustryKey; label: string }> = [
  { key: 'food', label: 'Food' },
  { key: 'towing', label: 'Towing' },
  { key: 'realestate', label: 'Real Estate' },
  { key: 'trades', label: 'Trades' },
]

export default function DemoCard() {
  const [active, setActive] = useState<IndustryKey>('food')
  const data = CONVERSATIONS[active]

  return (
    <div style={{
      background: 'rgba(27,36,51,0.03)',
      border: '1px solid rgba(27,36,51,0.09)',
      borderRadius: 20,
      overflow: 'hidden',
    }}>
      <div style={{
        padding: '14px 18px',
        background: 'rgba(27,36,51,0.04)',
        borderBottom: '1px solid rgba(27,36,51,0.07)',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span style={{ display: 'flex', gap: 6 }}>
            <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#FF5F57' }} />
            <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#FEBC2E' }} />
            <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#28C840' }} />
          </span>
          <span style={{ fontSize: 12, color: 'rgba(27,36,51,0.64)' }}>{data.business}</span>
        </div>
        <span style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 11, fontWeight: 700, color: '#15803D', letterSpacing: '0.1em' }}>
          <span className="pulse-dot" style={{ width: 6, height: 6, background: 'var(--green)', borderRadius: '50%' }} />
          LIVE
        </span>
      </div>

      <div style={{ padding: '20px 18px' }}>
        <div style={{ display: 'flex', gap: 6, marginBottom: 16, background: 'rgba(27,36,51,0.04)', borderRadius: 10, padding: 4 }}>
          {TABS.map(t => (
            <button
              key={t.key}
              onClick={() => setActive(t.key)}
              style={{
                flex: 1, padding: '7px',
                borderRadius: 7,
                fontFamily: 'Outfit, sans-serif',
                fontSize: 11, fontWeight: 600,
                color: active === t.key ? 'white' : 'rgba(27,36,51,0.65)',
                background: active === t.key ? 'var(--orange)' : 'transparent',
                border: 'none',
                cursor: 'pointer',
                transition: 'all 0.2s',
              }}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="fade-up" key={active} style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 16, minHeight: 200 }}>
          {data.bubbles.map((b, i) => (
            <div
              key={i}
              style={{
                maxWidth: '82%',
                padding: '10px 14px',
                borderRadius: 14,
                fontSize: 13,
                lineHeight: 1.5,
                alignSelf: b.from === 'caller' ? 'flex-start' : 'flex-end',
                background: b.from === 'caller' ? 'rgba(27,36,51,0.06)' : (b.orange ? 'var(--orange)' : 'var(--blue)'),
                color: b.from === 'caller' ? 'var(--ink)' : 'white',
                border: b.from === 'caller' ? '1px solid rgba(27,36,51,0.1)' : 'none',
                borderBottomLeftRadius: b.from === 'caller' ? 4 : 14,
                borderBottomRightRadius: b.from === 'agent' ? 4 : 14,
              }}
            >{b.text}</div>
          ))}
        </div>

        {data.summary && (
          <div style={{
            background: 'rgba(27,36,51,0.04)',
            border: '1px solid rgba(27,36,51,0.07)',
            borderRadius: 12,
            padding: 14, marginBottom: 14,
          }}>
            {data.summary.lines.map(([k, v], i) => (
              <div key={i} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: 'rgba(27,36,51,0.7)', padding: '3px 0' }}>
                <span>{k}</span><span>{v}</span>
              </div>
            ))}
            {data.summary.total && (
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, fontWeight: 700, color: 'var(--ink)', paddingTop: 8, marginTop: 6, borderTop: '1px solid rgba(27,36,51,0.09)' }}>
                <span>{data.summary.total[0]}</span><span>{data.summary.total[1]}</span>
              </div>
            )}
          </div>
        )}

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8 }}>
          {data.stats.map((s, i) => (
            <div key={i} style={{ background: 'rgba(27,36,51,0.04)', borderRadius: 9, padding: 10, textAlign: 'center' }}>
              <div style={{ fontSize: 20, fontWeight: 800, color: 'var(--orange)', letterSpacing: '-0.5px', lineHeight: 1, marginBottom: 2 }}>{s.n}</div>
              <div style={{ fontSize: 10, color: 'rgba(27,36,51,0.64)', lineHeight: 1.2 }}>{s.l}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
