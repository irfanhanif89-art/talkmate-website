import { BASE_MONTHLY, BONUSES, BONUS_TOTAL, formatAud } from '@/lib/pricing'

// New Year kick-off (January 2027): the full value stack shown as one receipt.
// It is seasonal framing of the standard offer, NOT a discount and NOT a
// deadline: the Business Overhaul comes with every plan all year. Rendered on
// the server (pricing page revalidates hourly) so it disappears by itself
// after the end date without a layout jump.
export const NEW_YEAR_ENDS = new Date('2027-02-01T00:00:00+10:00')

export function newYearActive(now: Date = new Date()): boolean {
  return now < NEW_YEAR_ENDS
}

export default function NewYearStack() {
  if (!newYearActive()) return null
  const total = BASE_MONTHLY + BONUS_TOTAL

  return (
    <section className="nys" aria-labelledby="nys-title">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div className="nys-card">
        <div className="nys-head">
          <p className="nys-eyebrow">New Year kick-off · January 2027</p>
          <h2 id="nys-title">
            Start 2027 with <span>${formatAud(total)} of work</span> done for your business.
          </h2>
          <p className="nys-sub">Here is everything you get in your first month, and what each part costs on its own.</p>
        </div>

        <ul className="nys-list">
          <li>
            <span className="nys-name">TalkMate AI Receptionist <em>(first month)</em></span>
            <span className="nys-dots" aria-hidden="true" />
            <span className="nys-val">${formatAud(BASE_MONTHLY)}</span>
          </li>
          {BONUSES.map(b => (
            <li key={b.name}>
              <span className="nys-name">{b.name}</span>
              <span className="nys-dots" aria-hidden="true" />
              <span className="nys-val">${formatAud(b.price)}</span>
            </li>
          ))}
        </ul>

        <div className="nys-total">
          <div>
            <p className="nys-label">Total value</p>
            <p className="nys-was">${formatAud(total)}</p>
          </div>
          <div className="nys-pay">
            <p className="nys-label">You pay</p>
            <p className="nys-now">${formatAud(BASE_MONTHLY)}<span>/month</span></p>
          </div>
        </div>

        <div className="nys-ctas">
          <a href="#start-trial" className="nys-cta">Start for free →</a>
          <p className="nys-fine">14 days free, no card needed. No setup fee, no lock-in, 14 day money-back guarantee. Prices include GST.</p>
        </div>
      </div>
    </section>
  )
}

const CSS = `
.nys{background:var(--light);padding:8px 16px 0}
.nys-card{max-width:880px;margin:0 auto;background:#061322;color:#fff;border-radius:24px;padding:36px clamp(20px,5vw,48px);box-shadow:0 30px 70px -30px rgba(6,19,34,.6);position:relative;overflow:hidden}
.nys-card::before{content:'';position:absolute;right:-120px;top:-120px;width:320px;height:320px;border-radius:50%;background:radial-gradient(circle,rgba(232,98,42,.35),transparent 70%)}
.nys-head{position:relative;text-align:center}
.nys-eyebrow{display:inline-block;margin:0 0 14px;padding:6px 14px;border-radius:999px;background:rgba(232,98,42,.16);color:#FF9A6B;font-size:13px;font-weight:800;letter-spacing:.04em;text-transform:uppercase}
.nys h2{margin:0;font-size:clamp(26px,4vw,40px);line-height:1.15;font-weight:800;letter-spacing:-.02em}
.nys h2 span{color:var(--orange)}
.nys-sub{margin:12px auto 0;max-width:560px;color:rgba(255,255,255,.72);font-size:16px;line-height:1.55}
.nys-list{list-style:none;margin:28px 0 0;padding:0;position:relative}
.nys-list li{display:flex;align-items:baseline;gap:10px;padding:10px 0;border-bottom:1px solid rgba(255,255,255,.08);font-size:15.5px}
.nys-name{font-weight:600}
.nys-name em{font-style:normal;color:rgba(255,255,255,.6);font-weight:500}
.nys-dots{flex:1;border-bottom:2px dotted rgba(255,255,255,.18);transform:translateY(-4px);min-width:16px}
.nys-val{font-weight:700;font-variant-numeric:tabular-nums;color:rgba(255,255,255,.9)}
.nys-total{display:flex;justify-content:space-between;align-items:flex-end;gap:20px;margin-top:24px;padding:20px 22px;border-radius:16px;background:rgba(255,255,255,.06);position:relative}
.nys-label{margin:0 0 4px;font-size:13px;font-weight:700;color:rgba(255,255,255,.6);text-transform:uppercase;letter-spacing:.05em}
.nys-was{margin:0;font-size:28px;font-weight:800;text-decoration:line-through;text-decoration-color:var(--orange);text-decoration-thickness:3px;color:rgba(255,255,255,.7)}
.nys-pay{text-align:right}
.nys-now{margin:0;font-size:44px;font-weight:800;line-height:1;color:#fff}
.nys-now span{font-size:16px;font-weight:600;color:rgba(255,255,255,.7);margin-left:4px}
.nys-ctas{text-align:center;margin-top:26px;position:relative}
.nys-cta{display:inline-block;padding:16px 34px;border-radius:999px;background:var(--orange);color:#fff;font-size:18px;font-weight:800;text-decoration:none;box-shadow:0 12px 30px -10px rgba(232,98,42,.8)}
.nys-cta:hover{filter:brightness(1.08)}
.nys-fine{margin:14px auto 0;max-width:520px;font-size:13px;line-height:1.55;color:rgba(255,255,255,.6)}
@media (max-width:600px){
  .nys-card{padding:28px 18px;border-radius:18px}
  .nys-list li{font-size:14px}
  .nys-total{flex-direction:column;align-items:stretch;text-align:left}
  .nys-pay{text-align:left}
  .nys-now{font-size:38px}
  .nys-cta{display:block}
}
`
