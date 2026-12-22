import PageHero from '@/components/PageHero'
import HowItWorksIndustryPicker from '@/components/HowItWorksIndustryPicker'
import OnboardingSteps from '@/components/OnboardingSteps'
import FinalCTA from '@/components/FinalCTA'
import FeatureRow from '@/components/FeatureRow'
import DemoCard from '@/components/DemoCard'
import { CheckCircle2, MessageSquare, Phone, Sparkles, ListChecks, ArrowRight } from 'lucide-react'
import { pageMeta } from '@/lib/seo'

export const metadata = pageMeta('/how-it-works', 'How it works · TalkMate AI Receptionist', 'We set up your AI receptionist with you, test it together, then you try it free on your real calls for 14 days.')

const CALL_FLOW = [
  { icon: Phone, title: 'Answers in under 2 seconds', body: 'No matter the time of day. No hold music, no voicemail loops.' },
  { icon: ListChecks, title: 'Takes down every detail', body: 'Name, number, address, order, vehicle, how urgent it is. Whatever your business needs.' },
  { icon: Sparkles, title: 'Offers the extras', body: 'Suggests garlic bread with a fish order. Mentions extras on a job. Never pushy.' },
  { icon: ArrowRight, title: 'Puts the important calls through', body: "A big job, a complaint, or anything it isn't sure about goes straight to you." },
  { icon: MessageSquare, title: 'A confirmation text in seconds', body: "Customer gets a confirmation text before they've hung up." },
  { icon: CheckCircle2, title: 'Saved in your TalkMate app', body: 'A recording, a written copy of the call, what happened and what the job was worth. Easy to search.' },
]

export default function HowItWorksPage() {
  return (
    <>
      <PageHero
        eyebrow="How it works"
        title={<>From a ringing phone to <span style={{ color: 'var(--orange)' }}>a booked job</span>, without you lifting a finger.</>}
        sub="TalkMate answers the call, takes the details, sends the customer a text and saves it all for you. Here&apos;s exactly what happens when your phone rings."
        primary={{ label: 'Book your free 14-day trial', href: '/trial' }}
        secondary={{ label: 'See pricing', href: '/pricing' }}
      />

      <HowItWorksIndustryPicker />

      {/* What happens on every call */}
      <section style={{ background: 'var(--bg)' }}>
        <div className="section-pad" style={{ maxWidth: 1280, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 56 }}>
            <div className="section-eyebrow">Every single call</div>
            <h2 className="section-h">What happens when your <span className="orange">phone rings</span>.</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1.2fr) minmax(280px, 480px)', gap: 40, alignItems: 'flex-start' }} className="how-grid">
            <style>{`@media (max-width: 900px) { .how-grid { grid-template-columns: 1fr !important; } }`}</style>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {CALL_FLOW.map((f, i) => (
                <FeatureRow
                  key={f.title} icon={f.icon} title={f.title} body={f.body}
                  accent={['#E8622A', '#4A9FE8', '#22C55E', '#8B5CF6', '#F59E0B', '#EC4899'][i] || '#E8622A'}
                />
              ))}
            </div>
            <DemoCard />
          </div>
        </div>
      </section>

      <OnboardingSteps />

      <FinalCTA
        heading={<>Book a 20-minute setup call and TalkMate can be <span className="orange">answering your phone within 24 hours</span>.</>}
        sub="No salesperson reading from a script. A real person who listens to how your business works, then sets it all up for you."
        primary="Book your free 14-day trial"
        primaryHref="/trial"
      />
    </>
  )
}
