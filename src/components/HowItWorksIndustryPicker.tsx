'use client'

import { useState } from 'react'
import { Phone, Brain, MessageSquare } from 'lucide-react'

// Industry-aware How It Works section. Used on /how-it-works only.
// Default state (no industry selected) renders the same generic 3 steps
// as the homepage HowItWorks component. Clicking a pill swaps the step
// titles and bodies to receptionist-named, industry-specific copy.

interface Step {
  title: string
  body: string
}

interface IndustryFlow {
  key: string
  label: string
  steps: [Step, Step, Step]
}

const GENERIC_STEPS: [Step, Step, Step] = [
  {
    title: 'Tell us about your business',
    body: 'A 20-minute call. Your services, prices, hours and how you want calls handled.',
  },
  {
    title: 'We set up your receptionist',
    body: 'We teach your AI receptionist about your business, how you like to talk to customers and what to do with each kind of call.',
  },
  {
    title: 'Your number goes live',
    body: 'Within 48 hours. Your receptionist starts answering every call, and you can see every call and what happened in the TalkMate app.',
  },
]

const INDUSTRY_FLOWS: IndustryFlow[] = [
  {
    key: 'restaurants',
    label: 'Restaurants',
    steps: [
      { title: 'Tell us about your menu and hours', body: 'Your menu, prices, delivery areas and opening hours.' },
      { title: 'We train Bella on your business', body: 'Your receptionist learns your full menu, the extras to offer, dietary options and how you take orders.' },
      { title: 'Bella answers every order call', body: 'Within 48 hours. Orders taken, extras offered, confirmation texts sent. You focus on cooking.' },
    ],
  },
  {
    key: 'towing',
    label: 'Towing',
    steps: [
      { title: 'Tell us about your services and coverage', body: 'Your job types, the area you cover, your rates and how you send out trucks.' },
      { title: 'We train Troy on your business', body: 'Troy learns every type of job you do, the right questions to ask and the details to take down.' },
      { title: 'Troy takes every job call', body: 'Within 48 hours. Jobs taken down, arrival times given and a confirmation text sent to every caller.' },
    ],
  },
  {
    key: 'real-estate',
    label: 'Real Estate',
    steps: [
      { title: 'Tell us about your agency and listings', body: 'Your agency, the areas you cover and how you handle enquiries.' },
      { title: 'We train Charlotte on your business', body: 'Charlotte learns the questions to ask buyers, how to book inspections and how to handle after-hours calls.' },
      { title: 'Charlotte answers every property enquiry', body: "Within 48 hours. Buyers sorted, inspections booked and new leads coming in while you're at open homes." },
    ],
  },
  {
    key: 'trades',
    label: 'Trades',
    steps: [
      { title: 'Tell us about your trade and service area', body: 'What you do, where you work and how you book jobs.' },
      { title: 'We train Jake on your business', body: "Jake learns your job types, how to tell what's urgent and how to book call-backs properly." },
      { title: 'Jake answers every job enquiry', body: "Within 48 hours. Emergencies flagged, jobs booked, and no enquiry falls through the cracks while you're on the tools." },
    ],
  },
  {
    key: 'healthcare',
    label: 'Healthcare',
    steps: [
      { title: 'Tell us about your clinic and practitioners', body: 'Your services, practitioners and how appointments are booked.' },
      { title: 'We train Grace on your clinic', body: 'Grace learns your appointment types, how billing works and when a call needs to go straight to your team.' },
      { title: 'Grace manages every patient call', body: 'Within 48 hours. Appointments booked, urgent patients put through, and your front desk phone finally quiet.' },
    ],
  },
  {
    key: 'ndis',
    label: 'NDIS',
    steps: [
      { title: 'Tell us about your services and participants', body: 'The supports you offer, the areas you cover and how you take on new participants.' },
      { title: 'We train Sophie on your business', body: 'Sophie learns your services, funding types and how to look after participant and coordinator calls with care.' },
      { title: 'Sophie answers every enquiry', body: 'Within 48 hours. Participants and coordinators looked after warmly and professionally, every time.' },
    ],
  },
  {
    key: 'retail',
    label: 'Retail',
    steps: [
      { title: 'Tell us about your store and products', body: 'Your products, opening hours, location and the questions customers usually ask.' },
      { title: 'We train Mia on your business', body: 'Mia learns your stock, your policies and how to handle every kind of customer question.' },
      { title: 'Mia answers every customer call', body: 'Within 48 hours. Stock questions answered, orders taken, and your team free for the customers in store.' },
    ],
  },
  {
    key: 'professional-services',
    label: 'Professional Services',
    steps: [
      { title: 'Tell us about your firm and services', body: 'What you do, your team and how you handle new client enquiries.' },
      { title: 'We train James on your business', body: 'James learns which questions to ask new enquiries, how to book consultations and how to handle calls from existing clients.' },
      { title: 'James manages every incoming call', body: 'Within 48 hours. New enquiries sorted, consultations booked and your time protected.' },
    ],
  },
]

const STEP_ICONS = [Phone, Brain, MessageSquare] as const

export default function HowItWorksIndustryPicker() {
  const [activeKey, setActiveKey] = useState<string | null>(null)

  const activeFlow = INDUSTRY_FLOWS.find(f => f.key === activeKey)
  const steps: [Step, Step, Step] = activeFlow ? activeFlow.steps : GENERIC_STEPS

  return (
    <section style={{ background: 'var(--light)', color: 'var(--navy)' }}>
      <div className="section-pad" style={{ maxWidth: 1280, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          <div className="section-eyebrow">How it works</div>
          <h2 className="section-h dark">
            Three steps. One missed call <span style={{ color: 'var(--orange)' }}>becomes a sale</span>.
          </h2>
          <p className="section-p dark" style={{ margin: '12px auto 0' }}>
            Pick your industry to see exactly what getting set up looks like for you.
          </p>
        </div>

        {/* Industry pill selector */}
        <div
          role="tablist"
          aria-label="Industry"
          style={{
            display: 'flex', flexWrap: 'wrap', justifyContent: 'center',
            gap: 8, marginBottom: 36,
          }}
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeKey === null}
            onClick={() => setActiveKey(null)}
            style={pillStyle(activeKey === null)}
          >All industries</button>
          {INDUSTRY_FLOWS.map(f => (
            <button
              key={f.key}
              type="button"
              role="tab"
              aria-selected={activeKey === f.key}
              onClick={() => setActiveKey(f.key)}
              style={pillStyle(activeKey === f.key)}
            >{f.label}</button>
          ))}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 24 }}>
          {steps.map((s, i) => {
            const Icon = STEP_ICONS[i]
            return (
              <div key={i} style={{
                background: 'white', border: '1px solid var(--edge)',
                borderRadius: 16, padding: 28,
              }}>
                <div style={{
                  width: 44, height: 44,
                  background: 'rgba(232,98,42,0.1)', borderRadius: 11,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  marginBottom: 18,
                }}>
                  <Icon size={22} color="var(--orange)" />
                </div>
                <div style={{ fontSize: 11, fontWeight: 800, color: 'var(--orange)', letterSpacing: '0.2em', marginBottom: 10 }}>
                  STEP 0{i + 1}
                </div>
                <h3 style={{ fontSize: 19, fontWeight: 700, color: 'var(--navy)', marginBottom: 10, lineHeight: 1.25 }}>
                  {s.title}
                </h3>
                <p style={{ fontSize: 14, color: 'var(--muted)', lineHeight: 1.65 }}>{s.body}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function pillStyle(active: boolean): React.CSSProperties {
  return {
    padding: '8px 16px',
    fontSize: 13, fontWeight: 600,
    fontFamily: 'Outfit, sans-serif',
    background: active ? 'var(--orange)' : 'white',
    color: active ? 'white' : 'var(--navy)',
    border: `1px solid ${active ? 'var(--orange)' : 'var(--edge)'}`,
    borderRadius: 99, cursor: 'pointer',
    transition: 'background 0.15s, color 0.15s, border-color 0.15s',
  }
}
