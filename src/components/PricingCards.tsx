'use client'

import { useEffect, useState } from 'react'
import { Check, Plus, Sparkles } from 'lucide-react'
import {
  ADDONS, ALL_ADDONS_MONTHLY, BASE_FEATURES, BASE_MONTHLY, SELECTION_KEY,
  formatAud, price, totalMonthly, type AddonKey, type BillingCycle,
} from '@/lib/pricing'

const GUARANTEES = [
  'No setup fee',
  'Set up for you',
  'No lock-in contracts',
  'Cancel anytime',
]

// Value ladder (Dec 2026): one base price plus tick-box add-ons, with a live
// total. Replaces the old Starter / Growth / Pro cards.
export default function PricingCards() {
  const [cycle, setCycle] = useState<BillingCycle>('monthly')
  const [picked, setPicked] = useState<AddonKey[]>([])
  const isAnnual = cycle === 'annual'
  const per = isAnnual ? '/year' : '/month'
  const monthlyTotal = totalMonthly(picked)
  const total = price(monthlyTotal, cycle)
  const allPicked = picked.length === ADDONS.length

  useEffect(() => {
    try { sessionStorage.setItem(SELECTION_KEY, JSON.stringify({ addons: picked, cycle })) } catch { /* private mode */ }
  }, [picked, cycle])

  function toggle(k: AddonKey) {
    setPicked(p => (p.includes(k) ? p.filter(x => x !== k) : [...p, k]))
  }

  return (
    <section className="pc" style={{ background: 'var(--light)', color: 'var(--navy)' }}>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div className="section-pad" style={{ maxWidth: 1180, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 22 }}>
          <h2 className="section-h dark">
            Build your price. <span style={{ color: 'var(--orange)' }}>See the total as you go.</span>
          </h2>
          <p className="section-p dark" style={{ margin: '12px auto 0' }}>
            Every business gets the AI receptionist for ${BASE_MONTHLY} a month. Tick any extras below and see your total straight away.
          </p>
        </div>

        <div className="pc-trust">
          {GUARANTEES.map(g => (
            <span key={g}><Check size={13} color="var(--green)" />{g}</span>
          ))}
        </div>

        <div role="tablist" aria-label="Billing cycle" className="pc-toggle-wrap">
          <div className="pc-toggle">
            <button role="tab" aria-selected={!isAnnual} className={!isAnnual ? 'on' : ''} onClick={() => setCycle('monthly')}>Monthly</button>
            <button role="tab" aria-selected={isAnnual} className={isAnnual ? 'on' : ''} onClick={() => setCycle('annual')}>
              Yearly <span className="pc-badge">2 MONTHS FREE</span>
            </button>
          </div>
        </div>

        <div className="pc-grid">
          <div className="pc-left">
            <div className="pc-base">
              <div className="pc-base-head">
                <div>
                  <p className="pc-kicker">Included for everyone</p>
                  <h3>TalkMate AI Receptionist</h3>
                </div>
                <div className="pc-price">
                  <strong>${formatAud(price(BASE_MONTHLY, cycle))}</strong><span>{per}</span>
                </div>
              </div>
              <ul className="pc-feats">
                {BASE_FEATURES.map(f => (
                  <li key={f}><Check size={15} color="var(--green)" />{f}</li>
                ))}
              </ul>
            </div>

            <p className="pc-kicker" style={{ margin: '26px 0 12px' }}>Optional add-ons</p>
            <div className="pc-addons">
              {ADDONS.map(a => {
                const on = picked.includes(a.key)
                return (
                  <button
                    key={a.key}
                    type="button"
                    role="checkbox"
                    aria-checked={on}
                    className={`pc-addon${on ? ' on' : ''}`}
                    onClick={() => toggle(a.key)}
                  >
                    <span className="pc-box">{on ? <Check size={14} color="white" /> : <Plus size={14} />}</span>
                    <span className="pc-addon-body">
                      <span className="pc-addon-name">{a.name}</span>
                      <span className="pc-addon-blurb">{a.blurb}</span>
                    </span>
                    <span className="pc-addon-price">+${formatAud(price(a.monthly, cycle))}<small>{per}</small></span>
                  </button>
                )
              })}
            </div>
            <p className="pc-note">
              <Sparkles size={14} color="var(--orange)" /> Take every add-on and DM Setter, which replies to your social media messages, is included free.
            </p>
          </div>

          <aside className="pc-total" aria-live="polite">
            <p className="pc-kicker">Your total</p>
            <div className="pc-total-price">
              <strong>${formatAud(total)}</strong><span>{per}</span>
            </div>
            {isAnnual ? (
              <p className="pc-save">You save ${formatAud(monthlyTotal * 2)} a year</p>
            ) : (
              <p className="pc-sub">or ${formatAud(monthlyTotal * 10)} a year, 2 months free</p>
            )}
            <ul className="pc-lines">
              <li><span>AI Receptionist</span><span>${formatAud(price(BASE_MONTHLY, cycle))}</span></li>
              {ADDONS.filter(a => picked.includes(a.key)).map(a => (
                <li key={a.key}><span>{a.name}</span><span>${formatAud(price(a.monthly, cycle))}</span></li>
              ))}
              {allPicked && <li><span>DM Setter</span><span className="pc-free">Free</span></li>}
            </ul>
            <a href="#start-trial" className="pc-cta">Try it free first →</a>
            <p className="pc-fine">Prices include GST. No setup fee. Change add-ons anytime in your TalkMate portal.</p>
            {!allPicked && picked.length > 0 && (
              <p className="pc-fine">Everything, with DM Setter free: ${formatAud(price(BASE_MONTHLY + ALL_ADDONS_MONTHLY, cycle))}{per}</p>
            )}
          </aside>
        </div>
      </div>
    </section>
  )
}

const CSS = `
.pc-trust{background:white;border:1px solid var(--edge);border-radius:100px;padding:10px 18px;display:flex;flex-wrap:wrap;gap:8px 18px;margin:0 auto 22px;font-size:12px;color:var(--muted);align-items:center;justify-content:center;width:fit-content;max-width:100%}
.pc-trust span{display:flex;align-items:center;gap:6px;font-weight:500}
.pc-toggle-wrap{display:flex;justify-content:center;margin-bottom:28px}
.pc-toggle{display:inline-flex;gap:4px;padding:4px;border-radius:99px;background:var(--bg);border:1px solid rgba(27,36,51,0.09)}
.pc-toggle button{display:inline-flex;align-items:center;gap:8px;padding:10px 18px;border-radius:99px;border:none;cursor:pointer;background:transparent;color:rgba(27,36,51,0.75);font-family:Outfit,sans-serif;font-size:14px;font-weight:700}
.pc-toggle button.on{background:var(--orange);color:white}
.pc-badge{font-size:9px;font-weight:800;letter-spacing:.08em;padding:2px 7px;border-radius:99px;background:rgba(34,197,94,0.18);color:#15803D;border:1px solid rgba(34,197,94,0.35)}
.pc-toggle button.on .pc-badge{background:rgba(255,255,255,0.18);color:white;border-color:rgba(255,255,255,0.25)}
.pc-grid{display:grid;grid-template-columns:minmax(0,1fr) 340px;gap:24px;align-items:start}
.pc-kicker{font-size:11px;font-weight:800;letter-spacing:.1em;text-transform:uppercase;color:var(--orange);margin:0}
.pc-base{background:white;border:2px solid var(--orange);border-radius:18px;padding:26px;box-shadow:0 12px 32px rgba(232,98,42,0.10)}
.pc-base-head{display:flex;justify-content:space-between;align-items:flex-start;gap:16px;flex-wrap:wrap;margin-bottom:16px}
.pc-base h3{font-size:20px;font-weight:800;color:var(--navy);margin:4px 0 0}
.pc-price strong{font-size:40px;font-weight:800;letter-spacing:-1px;color:var(--navy)}
.pc-price span{font-size:14px;color:var(--muted);margin-left:4px}
.pc-feats{list-style:none;padding:0;margin:0;display:grid;grid-template-columns:1fr 1fr;gap:10px 20px}
.pc-feats li{display:flex;gap:9px;align-items:flex-start;font-size:14px;color:var(--navy);line-height:1.4}
.pc-feats li svg{flex-shrink:0;margin-top:2px}
.pc-addons{display:flex;flex-direction:column;gap:10px}
.pc-addon{display:flex;align-items:center;gap:14px;width:100%;text-align:left;background:white;border:1.5px solid var(--edge);border-radius:14px;padding:16px 18px;cursor:pointer;font-family:inherit;transition:border-color .15s,background .15s}
.pc-addon:hover{border-color:rgba(232,98,42,0.5)}
.pc-addon.on{border-color:var(--orange);background:rgba(232,98,42,0.05)}
.pc-box{flex-shrink:0;width:24px;height:24px;border-radius:7px;border:1.5px solid rgba(27,36,51,0.25);display:inline-flex;align-items:center;justify-content:center;color:var(--muted)}
.pc-addon.on .pc-box{background:var(--orange);border-color:var(--orange)}
.pc-addon-body{flex:1;min-width:0;display:flex;flex-direction:column;gap:3px}
.pc-addon-name{font-size:15px;font-weight:700;color:var(--navy)}
.pc-addon-blurb{font-size:13px;color:var(--muted);line-height:1.45}
.pc-addon-price{flex-shrink:0;font-size:16px;font-weight:800;color:var(--navy);white-space:nowrap}
.pc-addon-price small{font-size:12px;font-weight:500;color:var(--muted);margin-left:2px}
.pc-note{display:flex;align-items:center;gap:8px;font-size:13px;color:var(--navy);margin:14px 0 0;font-weight:600}
.pc-total{position:sticky;top:96px;background:var(--navy);color:white;border-radius:18px;padding:26px}
.pc-total .pc-kicker{color:#F5A47E}
.pc-total-price{margin:8px 0 2px}
.pc-total-price strong{font-size:46px;font-weight:800;letter-spacing:-1px}
.pc-total-price span{font-size:15px;opacity:.7;margin-left:4px}
.pc-save{display:inline-block;margin:6px 0 0;padding:4px 11px;border-radius:99px;background:rgba(34,197,94,0.18);color:#86EFAC;font-size:12px;font-weight:800}
.pc-sub{margin:4px 0 0;font-size:13px;opacity:.7}
.pc-lines{list-style:none;padding:16px 0 0;margin:16px 0 0;border-top:1px solid rgba(255,255,255,0.15);display:flex;flex-direction:column;gap:8px}
.pc-lines li{display:flex;justify-content:space-between;gap:12px;font-size:14px}
.pc-lines li span:first-child{opacity:.8}
.pc-free{color:#86EFAC;font-weight:700}
.pc-cta{display:block;text-align:center;margin:20px 0 12px;padding:14px 18px;border-radius:11px;background:var(--orange);color:white;font-family:Outfit,sans-serif;font-size:15px;font-weight:700;text-decoration:none}
.pc-fine{font-size:12px;opacity:.65;line-height:1.5;margin:6px 0 0}
@media (max-width:900px){
  .pc-grid{grid-template-columns:1fr}
  .pc-total{position:static}
  .pc-feats{grid-template-columns:1fr}
}
@media (max-width:480px){
  .pc-addon{padding:14px;gap:12px;flex-wrap:wrap}
  .pc-addon-body{flex-basis:calc(100% - 40px)}
  .pc-addon-price{margin-left:38px}
  .pc-price strong{font-size:34px}
}
`
