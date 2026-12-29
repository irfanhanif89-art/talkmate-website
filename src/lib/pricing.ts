// Offer v3 (30 Dec 2026): one price, $297 a month, with the Business Overhaul
// bonuses included. Add-ons are not shown on the site until each is tested.
// GST included. Yearly = 10x monthly (2 months free). No setup fee.
// Keep in step with talkmate-portal src/lib/addons.ts (same keys and prices).

export type AddonKey = 'scheduler' | 'invoicing' | 'dispatch' | 'call_routing' | 'busy_line_boost'
export type BillingCycle = 'monthly' | 'annual'

export const BASE_MONTHLY = 297

/** Answered calls included each month. */
export const CALLS_INCLUDED = 300

export const BASE_FEATURES = [
  'Answers your calls 24/7, set up for you',
  'Takes job details and answers common questions',
  'Every call recorded, with a short summary, in the app',
  'Texts people back if you miss their call',
  'Chat assistant for your website',
  'Quotes your call-out fee by distance, during the call',
  'Replies to your customer emails for you',
  'Asks happy customers for a Google review',
  'Answers 2 calls at once',
  '300 answered calls a month included',
]

export interface Addon {
  key: AddonKey
  name: string
  monthly: number
  blurb: string
}

export const ADDONS: Addon[] = [
  { key: 'scheduler', name: 'Scheduler', monthly: 57, blurb: 'Books jobs straight into your calendar and sends text and email reminders.' },
  { key: 'call_routing', name: 'Call Routing', monthly: 87, blurb: 'Puts callers through to the right person on your team, and takes a message if no one picks up.' },
  { key: 'busy_line_boost', name: 'Busy Line Boost', monthly: 27, blurb: 'Answers up to 8 calls at once instead of 2. Good for busy mornings.' },
  { key: 'invoicing', name: 'Invoicing & Payments', monthly: 197, blurb: 'Quotes from your price list, sends the invoice when the job is done and tracks who has paid.' },
  { key: 'dispatch', name: 'Dispatch', monthly: 477, blurb: 'Sends jobs to your team on their phones from one live board. Answers up to 16 calls at once.' },
]

export const ALL_ADDONS_MONTHLY = ADDONS.reduce((s, a) => s + a.monthly, 0)

export function price(monthly: number, cycle: BillingCycle): number {
  return cycle === 'annual' ? monthly * 10 : monthly
}

export function totalMonthly(keys: AddonKey[]): number {
  return BASE_MONTHLY + ADDONS.filter(a => keys.includes(a.key)).reduce((s, a) => s + a.monthly, 0)
}

export function formatAud(n: number): string {
  return n.toLocaleString('en-AU')
}

/** Plain-English summary for a lead note, e.g. "TalkMate + Scheduler, $154/month". */
export function selectionSummary(keys: AddonKey[], cycle: BillingCycle): string {
  const names = ADDONS.filter(a => keys.includes(a.key)).map(a => a.name)
  const total = price(totalMonthly(keys), cycle)
  return `${['TalkMate', ...names].join(' + ')}, $${formatAud(total)}/${cycle === 'annual' ? 'year' : 'month'}`
}

// The Business Overhaul bonuses. Keep in step with talkmate-portal
// src/lib/offer.ts. Each one is also sold on its own at this price, so the
// stack value is a genuine price. Promise the work, never a result.
export interface Bonus { name: string; what: string; price: number; week: 1 | 2 | 3 | 4 }

export const BONUSES: Bonus[] = [
  { name: 'Done-For-You Setup', what: 'We build your receptionist from your website and switch call forwarding on with you. Live in 24 hours.', price: 497, week: 1 },
  { name: 'AI Website Chat', what: 'A chat assistant on your website that answers questions and captures leads, even at 2am.', price: 297, week: 1 },
  { name: 'Missed Call and Quote Follow-Up', what: 'Missed callers get a text straight away. Quotes get a follow-up text on day 2 and day 7.', price: 297, week: 1 },
  { name: '5-Star Review Booster', what: 'A review request text after every job, plus written replies to your existing reviews.', price: 297, week: 2 },
  { name: 'Google Profile Makeover', what: 'Categories, services, suburbs, description, photo list and first posts, ready to paste in.', price: 497, week: 2 },
  { name: 'Website and Local SEO Fix Pack', what: 'A rewritten homepage headline, service pages and page titles, plus the suburbs to target.', price: 997, week: 3 },
  { name: 'Social Media Makeover', what: 'New Facebook, Instagram and LinkedIn bios, plus 30 days of posts from your job photos.', price: 497, week: 4 },
  { name: 'Offer and Price Review', what: 'Your offer, guarantee and prices reviewed, plus the exact words for a price rise.', price: 497, week: 4 },
]

export const BONUS_TOTAL = BONUSES.reduce((s, b) => s + b.price, 0)

// The pricing builder remembers the visitor's picks so the trial form on the
// same page can pass them on in the lead's notes.
export const SELECTION_KEY = 'tm_pricing_selection'
