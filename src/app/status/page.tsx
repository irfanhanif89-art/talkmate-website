'use client'

import { useEffect, useState } from 'react'

interface Service {
  name: string
  description: string
  status: 'operational' | 'degraded' | 'down'
  lastCheck: string
}

interface StatusPayload {
  overall: 'operational' | 'degraded' | 'down'
  updatedAt: string
  services: Service[]
  incidents: Array<{ id: string; type: string; message: string; sent_at: string; resolved: boolean }>
}

const STATUS_LABEL: Record<Service['status'], { bg: string; color: string; label: string }> = {
  operational: { bg: 'rgba(34,197,94,0.12)', color: '#15803D', label: 'OPERATIONAL' },
  degraded: { bg: 'rgba(245,158,11,0.12)', color: '#F59E0B', label: 'DEGRADED' },
  down: { bg: 'rgba(239,68,68,0.12)', color: '#EF4444', label: 'DOWN' },
}

// Fallback uses an empty timestamp so server-rendered HTML matches the
// initial client render (any new Date() at module load would differ
// between server and client and trip a hydration mismatch).
// The portal reports 'outage'; this page calls it 'down'. Unknown values
// used to fall through to 'operational', so an outage never showed.
function toStatus(v: unknown): Service['status'] {
  if (v === 'outage' || v === 'down') return 'down'
  if (v === 'degraded') return 'degraded'
  if (v === 'operational') return 'operational'
  return 'degraded'
}

const FALLBACK: StatusPayload = {
  overall: 'operational',
  updatedAt: '',
  services: [
    { name: 'AI Receptionist', description: 'Inbound AI receptionist answering and call handling', status: 'operational', lastCheck: '' },
    { name: 'Client Portal', description: 'app.talkmate.com.au: dashboard, settings, billing', status: 'operational', lastCheck: '' },
    { name: 'Billing', description: 'Subscriptions, payments, partner payouts', status: 'operational', lastCheck: '' },
  ],
  incidents: [],
}

export default function StatusPage() {
  const [data, setData] = useState<StatusPayload>(FALLBACK)

  useEffect(() => {
    let mounted = true
    async function pull() {
      const now = new Date().toISOString()
      try {
        // Pull from our same-origin proxy, which fetches the portal
        // server-side and avoids the cross-origin CORS dependency.
        const res = await fetch('/api/status', { cache: 'no-store' })
        if (!res.ok) throw new Error(String(res.status))
        const json = await res.json()
        // API returns { status, checks, timestamp } — map to our internal shape
        const checkNames: Record<string, string> = {
          database: 'Database',
          voice_agent: 'AI Receptionist',
          billing: 'Billing',
          portal: 'Client Portal',
        }
        const services: Service[] = Object.entries(json.checks ?? {}).map(([key, val]: [string, unknown]) => ({
          name: checkNames[key] ?? key,
          description: '',
          status: toStatus((val as Record<string,string>).status),
          lastCheck: json.timestamp ?? now,
        }))
        const overall = toStatus(json.status)
        if (mounted) setData({ overall, services, incidents: [], updatedAt: json.timestamp ?? now })
      } catch {
        // Could not reach the status check: never claim all is well.
        if (mounted) setData({
          ...FALLBACK,
          overall: 'degraded',
          updatedAt: now,
          services: FALLBACK.services.map(s => ({ ...s, status: 'degraded', description: 'Status check unavailable right now', lastCheck: now })),
        })
      }
    }
    pull()
    const t = setInterval(pull, 60_000)
    return () => { mounted = false; clearInterval(t) }
  }, [])

  const overall = STATUS_LABEL[data.overall]

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg)', padding: '120px 24px 80px' }}>
      <div style={{ maxWidth: 760, margin: '0 auto' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 32 }}>
          <span style={{ marginLeft: 'auto', fontSize: 12, color: 'rgba(27,36,51,0.67)' }}>Public status</span>
        </div>

        <div style={{
          background: '#FFFFFF',
          border: `1px solid ${overall.bg}`,
          borderRadius: 16, padding: 26, marginBottom: 24,
          display: 'flex', alignItems: 'center', gap: 14,
        }}>
          <div style={{ width: 14, height: 14, borderRadius: '50%', background: overall.color }} className="pulse-dot" />
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 20, fontWeight: 800, color: 'var(--ink)' }}>
              {data.overall === 'operational' ? 'All systems operational' : data.overall === 'degraded' ? 'Degraded performance' : 'Service disruption'}
            </div>
            <div style={{ fontSize: 12, color: 'rgba(27,36,51,0.7)', marginTop: 4 }}>
              {data.updatedAt ? <>Updated {new Date(data.updatedAt).toLocaleString('en-AU')} · </> : null}refreshes every 60 seconds
            </div>
          </div>
        </div>

        <div style={{ background: '#FFFFFF', border: '1px solid rgba(27,36,51,0.07)', borderRadius: 16, overflow: 'hidden', marginBottom: 24 }}>
          <div style={{ padding: '14px 22px', borderBottom: '1px solid rgba(27,36,51,0.07)', fontSize: 12, fontWeight: 700, color: 'rgba(27,36,51,0.73)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
            Services
          </div>
          {data.services.map((s, i) => {
            const label = STATUS_LABEL[s.status]
            return (
              <div key={s.name} style={{ display: 'flex', alignItems: 'center', gap: 16, padding: '16px 22px', borderTop: i > 0 ? '1px solid rgba(27,36,51,0.07)' : 'none' }}>
                <span style={{ width: 10, height: 10, borderRadius: '50%', background: label.color }} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--ink)' }}>{s.name}</div>
                  <div style={{ fontSize: 12, color: 'rgba(27,36,51,0.7)', marginTop: 2 }}>{s.description}</div>
                </div>
                <span style={{ fontSize: 11, fontWeight: 700, padding: '4px 10px', borderRadius: 99, background: label.bg, color: label.color, letterSpacing: '0.05em' }}>{label.label}</span>
              </div>
            )
          })}
        </div>

        <div style={{ background: '#FFFFFF', border: '1px solid rgba(27,36,51,0.07)', borderRadius: 16, overflow: 'hidden' }}>
          <div style={{ padding: '14px 22px', borderBottom: '1px solid rgba(27,36,51,0.07)', fontSize: 12, fontWeight: 700, color: 'rgba(27,36,51,0.73)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
            Recent incidents
          </div>
          {data.incidents.length === 0 ? (
            <div style={{ padding: 22, fontSize: 13, color: 'rgba(27,36,51,0.7)' }}>No incidents reported in the last 30 days.</div>
          ) : data.incidents.map(i => (
            <div key={i.id} style={{ padding: '14px 22px', borderTop: '1px solid rgba(27,36,51,0.04)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12 }}>
                <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--ink)' }}>{i.type.replace(/_/g, ' ')}</div>
                <span style={{ fontSize: 11, color: i.resolved ? '#22C55E' : '#F59E0B' }}>{i.resolved ? 'Resolved' : 'Investigating'}</span>
              </div>
              <div style={{ fontSize: 12, color: 'rgba(27,36,51,0.7)', marginTop: 4 }}>{i.message}</div>
              <div style={{ fontSize: 11, color: 'rgba(27,36,51,0.64)', marginTop: 4 }}>{new Date(i.sent_at).toLocaleString('en-AU')}</div>
            </div>
          ))}
        </div>

        <div style={{ marginTop: 32, fontSize: 12, color: 'rgba(27,36,51,0.64)', textAlign: 'center' }}>
          <a href="https://talkmate.com.au" style={{ color: 'var(--bluel)', textDecoration: 'none' }}>← Back to TalkMate</a>
          <span style={{ margin: '0 8px' }}>·</span>
          Need help? <a href="mailto:hello@talkmate.com.au" style={{ color: 'var(--bluel)', textDecoration: 'none' }}>hello@talkmate.com.au</a>
        </div>
      </div>
    </div>
  )
}
