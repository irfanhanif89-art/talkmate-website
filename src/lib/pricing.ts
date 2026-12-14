// Value ladder pricing (15 Dec 2026). Starter/Growth/Pro are retired.
// Everyone pays the base price and adds only what they need.
// GST included. Yearly = 10x monthly (2 months free). No setup fee.
// Keep in step with talkmate-portal src/lib/addons.ts (same keys and prices).

export type AddonKey = 'scheduler' | 'invoicing' | 'dispatch' | 'call_routing' | 'busy_line_boost'
export type BillingCycle = 'monthly' | 'annual'

export const BASE_MONTHLY = 97

export const BASE_FEATURES = [
  'Answers your calls 24/7, set up for you',
  'Takes job details and answers common questions',
  'Every call recorded, with a short summary, in the app',
  'Texts people back if you miss their call',
  'Chat assistant for your website',
  'Quotes your call-out fee by distance, during the call',
  'Replies to your customer emails for you',
  'Asks happy customers for a Google review',
  'Jobs sent straight into ServiceM8',
  'Answers 2 calls at once',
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

// The pricing builder remembers the visitor's picks so the trial form on the
// same page can pass them on in the lead's notes.
export const SELECTION_KEY = 'tm_pricing_selection'
