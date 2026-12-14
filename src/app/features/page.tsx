import PageHero from '@/components/PageHero'
import FeatureRow from '@/components/FeatureRow'
import FinalCTA from '@/components/FinalCTA'
import { Phone, FileText, Volume2, Zap, ListChecks, Bell, Activity, CreditCard, Database, BarChart, Globe, Sparkles, Upload, Users, ListFilter, GitBranch, Search, Download, CalendarDays, MapPin, Tag, Inbox as InboxIcon, Star, PhoneMissed, Bot, LineChart } from 'lucide-react'
import { pageMeta } from '@/lib/seo'

export const metadata = pageMeta('/features', 'Features · TalkMate AI Receptionist', 'Everything TalkMate does for your business: answers every call 24/7, takes the details, books jobs and lets you know in the app.')

const CORE = [
  { icon: Phone, title: 'Your AI receptionist', body: 'Picks up every call in under 2 seconds. Knows your business: your menu or services, your prices, your hours.', accent: '#E8622A' },
  { icon: InboxIcon, title: 'All your customer texts in one place', body: 'See and answer every customer text in the TalkMate app. It can suggest a reply for you, so no enquiry gets lost.', accent: '#E8622A' },
  { icon: Sparkles, title: 'Teach it new answers anytime', body: 'Add common questions, services, prices and team details whenever you like. TalkMate uses them on the very next call.', accent: '#7C3AED' },
  { icon: PhoneMissed, title: 'Texts back missed callers', body: "If someone hangs up before TalkMate answers, it texts them back within 90 seconds, so you don't lose the job.", accent: '#F59E0B' },
  { icon: Star, title: 'Asks for Google reviews', body: 'After every job, TalkMate asks the customer for a Google review. More good reviews without you having to chase them.', accent: '#22C55E' },
  { icon: Bot, title: 'Chat on your website', body: 'A chat box on your website that knows your business inside out. It answers questions and takes down enquiries, and it knows the same things your phone receptionist knows.', accent: '#1565C0' },
  { icon: LineChart, title: "See what it's worth to you", body: 'See what TalkMate has brought in for you: after-hours calls answered, missed callers won back and website enquiries, each with a rough dollar value.', accent: '#22C55E' },
  { icon: CalendarDays, title: 'Books jobs around your team', body: "TalkMate checks who's free, books the job and texts the customer a confirmation. See your day or week at a glance in the app.", accent: '#4A9FE8' },
  { icon: MapPin, title: 'Quotes by distance, on the call', body: 'TalkMate works out the distance between the pickup and drop-off, then quotes from your price list and gives an arrival time, all while the customer is on the phone.', accent: '#22C55E' },
  { icon: Bell, title: 'Confirmation and reminder texts', body: 'Customers get a text when they book, then a reminder the day before and 2 hours before. Far fewer no-shows.', accent: '#F59E0B' },
  { icon: Tag, title: 'Fills cancelled bookings', body: 'When someone cancels, the next person on your waitlist gets a text straight away and has 30 minutes to grab the spot.', accent: '#8B5CF6' },
  { icon: Users, title: 'Knows your regular account customers', body: "Link several phone numbers to one trade account. When any of them rings, TalkMate uses that account's rates.", accent: '#06B6D4' },
  { icon: Volume2, title: 'An Aussie voice', body: 'Your customers hear someone who sounds like a local.', accent: '#22C55E' },
  { icon: ListChecks, title: 'Takes down every order and job', body: 'Items, quantities, addresses, vehicles and how urgent it is. Written down properly every time.', accent: '#8B5CF6' },
  { icon: FileText, title: 'Every call recorded and written down', body: "Listen back to any call or read it word for word. If TalkMate got something wrong, flag it and we'll fix it.", accent: '#EC4899' },
  { icon: BarChart, title: 'Your calls at a glance', body: 'See your calls as they happen, the jobs and money they brought in, and your busiest times of day.', accent: '#06B6D4' },
  { icon: Sparkles, title: 'Offers the extras', body: 'Suggests the garlic bread, the extras or the upgrade, on every call. Never pushy.', accent: '#E8622A' },
  { icon: Upload, title: 'Copies your menu for you', body: 'Give us your website, Menulog or Uber Eats link and we fill in your menu in seconds.', accent: '#1565C0' },
  { icon: Zap, title: 'Set up for you', body: 'We set it up for your business and test it with you, usually within 48 hours. Nothing technical for you to do.', accent: '#22C55E' },
]

const CRM = [
  { icon: Users, title: 'Every caller saved as a contact', body: "Each new caller is saved with their name, number and what they asked about. Ring twice and they're still only saved once.", accent: '#1565C0' },
  { icon: ListFilter, title: 'Lists that sort themselves', body: "Regulars, regulars you haven't heard from in a while, keen new enquiries, complaints. The lists keep themselves up to date as calls come in, set up to suit your industry.", accent: '#22C55E' },
  { icon: GitBranch, title: 'Track every enquiry to the finish (real estate, trades, professional services)', body: 'See where each enquiry is up to, from first call to job done. Move them along yourself, or let TalkMate do it after a call, for example once an inspection is booked.', accent: '#E8622A' },
  { icon: Search, title: 'Find anyone fast', body: 'Search by name or number. If someone is saved twice, join them up with one click and keep all their calls together.', accent: '#8B5CF6' },
  { icon: Download, title: 'Bring your customer list with you', body: 'Bring across a customer list from a spreadsheet in 4 steps. Download all of it anytime: names, numbers, notes and call history.', accent: '#06B6D4' },
]

const RELIABILITY = [
  { icon: Activity, title: 'Checked every minute', body: 'We check every minute that TalkMate is working. If anything goes wrong, you get a text straight away.', accent: '#E8622A' },
  { icon: Phone, title: 'A test call every morning', body: 'Every morning at 9am we ring your TalkMate number to make sure your calls are still coming through. If not, we let you know before your customers notice.', accent: '#4A9FE8' },
  { icon: CreditCard, title: "Billing hiccups won't switch you off", body: 'We double-check your payments every 15 minutes, so a glitch on our side never turns your receptionist off.', accent: '#22C55E' },
  { icon: Database, title: 'Backed up every night', body: 'Your information is backed up securely every night and kept for 30 days, on servers here in Australia.', accent: '#8B5CF6' },
  { icon: BarChart, title: 'Usage at a glance', body: 'See how many calls TalkMate answered this month, and what came of them, in the app or on your laptop.', accent: '#F59E0B' },
  { icon: Globe, title: "Check we're running, anytime", body: 'Our status page shows if everything is working right now, and any past problems.', accent: '#EC4899' },
]

export default function FeaturesPage() {
  return (
    <>
      <PageHero
        eyebrow="Features"
        title={<>Built for every business that <span style={{ color: 'var(--orange)' }}>takes calls</span>.</>}
        sub="Everything here does one job: turn more of your calls into paid work. No fluff."
        primary={{ label: 'Book your free 14-day trial', href: '/trial' }}
        secondary={{ label: 'See pricing', href: '/pricing' }}
      />

      <section style={{ background: 'var(--bg)' }}>
        <div className="section-pad" style={{ maxWidth: 1280, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 56 }}>
            <div className="section-eyebrow">What it does</div>
            <h2 className="section-h">Everything you need. <span className="orange">Nothing you don&apos;t.</span></h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 14 }}>
            {CORE.map(f => (
              <div key={f.title} style={{ scrollMarginTop: 80 }}>
                <FeatureRow icon={f.icon} title={f.title} body={f.body} accent={f.accent} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ background: 'var(--bg)', borderTop: '1px solid rgba(27,36,51,0.06)' }}>
        <div className="section-pad" style={{ maxWidth: 1280, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 56 }}>
            <div className="section-eyebrow">Your customer list</div>
            <h2 className="section-h">Your contact list <span className="orange">writes itself</span>.</h2>
            <p className="section-p" style={{ margin: '12px auto 0' }}>
              Every call adds or updates a customer in your list. Sorted lists, tracking each enquiry, and asking questions in plain English are all included on every plan.
            </p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 14 }}>
            {CRM.map(f => (
              <FeatureRow key={f.title} icon={f.icon} title={f.title} body={f.body} accent={f.accent} />
            ))}
          </div>
        </div>
      </section>

      <section style={{ background: 'var(--light)' }}>
        <div className="section-pad" style={{ maxWidth: 1280, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 56 }}>
            <div className="section-eyebrow">Always working</div>
            <h2 className="section-h dark">When we say <span style={{ color: 'var(--orange)' }}>always on</span>, we mean always on.</h2>
            <p className="section-p dark" style={{ margin: '12px auto 0' }}>
              We keep a close eye on it around the clock, so your phone never goes unanswered.
            </p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 14 }}>
            {RELIABILITY.map(f => (
              <FeatureRow key={f.title} icon={f.icon} title={f.title} body={f.body} accent={f.accent} variant="light" />
            ))}
          </div>
        </div>
      </section>

      <FinalCTA
        heading={<>See it all <span className="orange">in action</span> on your free 14-day trial.</>}
        sub="A real person sets it up with you and gives you an honest answer on whether TalkMate suits your business."
        primary="Book your free 14-day trial"
        primaryHref="/trial"
      />
    </>
  )
}
