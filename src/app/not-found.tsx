import Link from 'next/link'

export default function NotFound() {
  return (
    <div style={{ minHeight: '70vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '120px 24px 80px' }}>
      <div style={{ textAlign: 'center', maxWidth: 540 }}>
        <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--orange)', textTransform: 'uppercase', letterSpacing: '0.2em', marginBottom: 12 }}>404</div>
        <h1 style={{ fontSize: 'clamp(32px, 5vw, 44px)', fontWeight: 800, color: 'var(--ink)', letterSpacing: '-1px', marginBottom: 14 }}>
          That page took a wrong turn.
        </h1>
        <p style={{ fontSize: 16, color: 'rgba(27,36,51,0.73)', lineHeight: 1.6, marginBottom: 28 }}>
          But the AI agent never does. Take a step back, or book a free trial and stop missing calls.
        </p>
        <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link href="/" className="btn-orange">Back to home</Link>
          <Link href="/trial" className="btn-ghost">Book your free trial</Link>
        </div>
      </div>
    </div>
  )
}
