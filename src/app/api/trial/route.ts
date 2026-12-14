import { NextResponse } from 'next/server'
import { forwardLead } from '@/lib/lead-forward'

// Trial request forms: the 3-step form on /trial (step 1 sends stage=start,
// step 2 sends request_id to complete that row) and the form on /pricing.
export async function POST(req: Request) {
  const body = (await req.json().catch(() => null)) as Record<string, unknown> | null
  if (!body) return NextResponse.json({ ok: false, error: 'Bad request' }, { status: 400 })
  const r = await forwardLead(req, 'trial', body)
  return NextResponse.json({ ok: r.ok, error: r.error, id: r.id ?? null }, { status: r.ok ? 200 : r.status })
}
