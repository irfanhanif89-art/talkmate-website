import { NextResponse } from 'next/server'
import { forwardLead } from '@/lib/lead-forward'

// "Join the Partner Program" form on /partners. The old button linked to the
// portal's Refer and Earn page, which needs a customer login, so outside
// partners hit a login wall. This saves the enquiry and alerts Irfan through
// the same portal lead endpoint as the other website forms. It is sent as a
// "callback" lead (the portal only knows trial/demo/callback) with the
// industry and notes marking it clearly as a partner enquiry.
export async function POST(req: Request) {
  const b = (await req.json().catch(() => null)) as Record<string, unknown> | null
  if (!b) return NextResponse.json({ ok: false, error: 'Bad request' }, { status: 400 })

  const str = (v: unknown) => (typeof v === 'string' ? v.trim() : '')
  const interest = str(b.interest) === 'whitelabel' ? 'White label for my network' : 'Referring businesses'
  const about = str(b.about)

  const r = await forwardLead(req, 'callback', {
    full_name: str(b.full_name),
    phone: str(b.phone),
    email: str(b.email),
    business_name: str(b.business_name),
    industry: 'Partner program',
    notes: [`PARTNER PROGRAM ENQUIRY. Interested in: ${interest}.`, about].filter(Boolean).join(' '),
    company_website: b.company_website,
    attribution: b.attribution,
  })
  return NextResponse.json({ ok: r.ok, error: r.error }, { status: r.ok ? 200 : r.status })
}
