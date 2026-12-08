// Revly — Pricing page
import React from 'react';
import { Navbar, Footer, Icon, FAQ } from './components.jsx';
import { PRICING_FAQ } from '../lib/faqs.js';

const PLANS = [
  {
    name: "Free", price: "$0", priceSub: "/mo", desc: "For getting started",
    bullets: ["2 channels, 1 collection link","10 collected reviews/month","Daily review monitoring","Email support"],
    cta: { label: "Get started", href: "https://app.revly.io/signup" }, variant: "outline",
  },
  {
    name: "Core", price: "$41", priceSub: "/mo", desc: "For growing businesses",
    sub: "$49 billed monthly",
    bullets: ["5 channels, 3 collection links","200 collected reviews/month","AI enhancement, sentiment & responses","Custom branding & incentives","Reports, widget & notifications"],
    cta: { label: "Get started", href: "https://app.revly.io/signup?plan=core" }, popular: true,
  },
  {
    name: "Team", price: "$84", priceSub: "/mo", desc: "For teams at scale",
    sub: "$99 billed monthly",
    bullets: ["15 channels, 10 collection links","1,000 collected reviews/month","Unlimited team members","Everything in Core, plus API & integrations","Custom domain & white-label"],
    cta: { label: "Get started", href: "https://app.revly.io/signup?plan=team" }, variant: "outline",
  },
  {
    name: "Agency", price: "Custom", priceSub: "", desc: "For agencies managing clients",
    sub: "Contact us for pricing",
    bullets: ["10+ managed clients","Everything in Team","Multi-client dashboard & billing","Per-client branding & dedicated support"],
    cta: { label: "Contact us", href: "mailto:hello@revly.io?subject=Agency%20Plan%20Inquiry" }, variant: "outline",
  },
];

const COMPARE = [
  { section: "Limits", rows: [
    ["Monitored channels", "2", "5 (+$5/mo)", "15 (+$3/mo)", "5/client (+$3/mo)"],
    ["Collection links", "1", "3", "10", "5/client"],
    ["Collected reviews/month", "10", "200", "1,000", "500/client"],
    ["Team members", "1", "3", "Unlimited", "Unlimited"],
    ["Managed clients", "—", "—", "—", "10+"],
  ]},
  { section: "Review Monitoring", rows: [
    ["Review monitoring", "Every day", "Every 6 hours", "Every 2 hours", "Every 2 hours"],
    ["AI response suggestions", "—", "✓", "✓", "✓"],
    ["Apple App Store replies from Revly", "—", "✓", "✓", "✓"],
    ["Apple App Store auto-reply", "—", "✓", "✓", "✓"],
    ["AI sentiment analysis", "—", "✓", "✓", "✓"],
  ]},
  { section: "Review Collection", rows: [
    ["Basic collection", "Yes (branded)", "✓", "✓", "✓"],
    ["AI review enhancement", "—", "✓", "✓", "✓"],
    ["Custom branding", "—", "✓", "✓", "Yes (per-client)"],
    ["Incentives", "—", "✓", "✓", "✓"],
    ["Auto incentive fulfillment", "—", "—", "✓", "✓"],
    ["Param rules", "—", "—", "✓", "✓"],
    ["Collection analytics", "—", "✓", "✓", "✓"],
    ["Hide Revly branding", "—", "—", "✓", "✓"],
    ["Custom domain", "—", "—", "✓", "✓"],
  ]},
  { section: "Reporting", rows: [
    ["Reports dashboard", "—", "✓", "✓", "✓"],
    ["Scheduled reports", "—", "✓", "✓", "✓"],
  ]},
  { section: "Integrations & Exports", rows: [
    ["Review widget (embed)", "—", "✓", "Yes + CSS", "Yes + CSS"],
    ["Email notifications", "Weekly digest", "✓", "✓", "✓"],
    ["Slack notifications", "—", "✓", "✓", "✓"],
    ["Webhook notifications", "—", "—", "✓", "✓"],
    ["CSV export", "—", "✓", "✓", "✓"],
    ["Google Sheets export", "—", "—", "✓", "✓"],
    ["HubSpot integration", "—", "—", "✓", "✓"],
    ["API access", "—", "—", "✓", "✓"],
  ]},
  { section: "Support", rows: [
    ["Support", "Email", "Email", "Priority email", "Dedicated"],
  ]},
];

export function CmpCell({ value }) {
  if (value === "✓") return <span className="check"><Icon name="check" size={18}/></span>;
  if (value === "—") return <span className="dash">—</span>;
  return <span>{value}</span>;
}

// What a known promo code gives, shown on the pricing page when a visitor
// arrives with ?promo=CODE (Base.astro carries the code to every signup link).
const PROMO_OFFERS = {
  PILOT3: "your first 3 months of Core are free when you pay monthly",
};

function readPromo() {
  try {
    return window.sessionStorage.getItem("revlyPromo");
  } catch {
    return null;
  }
}

export function Pricing() {
  const FAQS = PRICING_FAQ;
  const [promo, setPromo] = React.useState(null);
  React.useEffect(() => { setPromo(readPromo()); }, []);
  const offer = promo && PROMO_OFFERS[promo.toUpperCase()];

  return (<>
    <Navbar/>
    <main>
      <section style={{background:"hsl(var(--muted))", padding:"5rem 0 3rem"}}>
        <div className="container-x" style={{textAlign:"center", maxWidth:"720px"}}>
          <h1 className="h1">Simple, transparent pricing</h1>
          <p className="lead" style={{marginTop:"1.25rem"}}>Start free. No per-seat pricing, no hidden fees.</p>
          {promo && (
            <p role="status" style={{marginTop:"1.5rem", display:"inline-block", background:"white", border:"1px solid hsl(var(--primary)/0.35)", borderRadius:"12px", padding:".6rem 1.1rem", fontSize:".95rem"}}>
              Code <strong>{promo}</strong> applied{offer ? <>: {offer}.</> : "."} It's added at checkout.
            </p>
          )}
        </div>
      </section>

      <section style={{background:"hsl(var(--muted))", paddingBottom:"5rem"}}>
        <div className="container-x">
          <div className="grid-4 grid-4-pricing" style={{alignItems:"stretch"}}>
            {PLANS.map(p => (
              <div key={p.name} className="card" style={{padding:"2rem", display:"flex", flexDirection:"column", position:"relative", border: p.popular ? "2px solid hsl(var(--primary))" : undefined}}>
                {p.popular && <div style={{position:"absolute", top:"-0.85rem", left:"50%", transform:"translateX(-50%)", background:"hsl(var(--primary))", color:"white", fontSize:".7rem", fontWeight:700, textTransform:"uppercase", letterSpacing:"0.08em", padding:".35rem .75rem", borderRadius:"999px"}}>Most popular</div>}
                <h3 style={{fontFamily:"Bricolage Grotesque", fontWeight:800, fontSize:"1.4rem"}}>{p.name}</h3>
                <p style={{color:"hsl(var(--foreground)/0.6)", fontSize:".9rem", marginTop:".15rem"}}>{p.desc}</p>
                <div style={{marginTop:"1.25rem", display:"flex", alignItems:"baseline", gap:".25rem"}}>
                  <span style={{fontFamily:"Bricolage Grotesque", fontWeight:800, fontSize:"2.5rem", lineHeight:1}}>{p.price}</span>
                  {p.priceSub && <span style={{color:"hsl(var(--foreground)/0.6)", fontSize:"1rem"}}>{p.priceSub}</span>}
                </div>
                {p.sub && <div style={{color:"hsl(var(--foreground)/0.61)", fontSize:".85rem", marginTop:".25rem"}}>{p.sub}</div>}
                <ul style={{listStyle:"none", padding:0, margin:"1.5rem 0 1.75rem", display:"flex", flexDirection:"column", gap:".65rem"}}>
                  {p.bullets.map((b, i) => (
                    <li key={i} style={{display:"flex", alignItems:"flex-start", gap:".55rem", fontSize:".92rem"}}>
                      <span style={{color:"hsl(var(--primary))", marginTop:"2px", flex:"none"}}><Icon name="check" size={16}/></span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
                <a href={p.cta.href} className={"btn " + (p.popular ? "btn-default" : "btn-outline")} style={{marginTop:"auto"}}>{p.cta.label}</a>
              </div>
            ))}
          </div>
          <p style={{textAlign:"center", marginTop:"2.5rem", color:"hsl(var(--foreground)/0.7)"}}>
            Not sure how many reviews you need? See <a href="/blog/how-many-g2-reviews-do-you-need/" style={{color:"hsl(var(--primary-text))", fontWeight:600, textDecoration:"underline"}}>how many G2 reviews you actually need</a>.
          </p>
        </div>
      </section>

      <section className="section" style={{background:"#f6f6f4"}}>
        <div className="container-x">
          <h2 className="h2" style={{textAlign:"center", marginBottom:"2.5rem"}}>Compare plans</h2>
          <div style={{overflowX:"auto"}}>
            <table className="cmp">
              <thead>
                <tr>
                  <th></th>
                  <th>Free</th>
                  <th>Core</th>
                  <th>Team</th>
                  <th>Agency</th>
                </tr>
              </thead>
              <tbody>
                {COMPARE.map((g, gi) => (
                  <React.Fragment key={gi}>
                    <tr className="section-row"><td colSpan={5}>{g.section}</td></tr>
                    {g.rows.map((r, ri) => (
                      <tr key={ri}>
                        <td style={{fontWeight:500}}>{r[0]}</td>
                        <td><CmpCell value={r[1]}/></td>
                        <td><CmpCell value={r[2]}/></td>
                        <td><CmpCell value={r[3]}/></td>
                        <td><CmpCell value={r[4]}/></td>
                      </tr>
                    ))}
                  </React.Fragment>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <FAQ items={FAQS}/>

      <section className="section">
        <div className="container-x">
          <div className="ctaA">
            <h2 className="h2">Your review chaos? <span className="mag">Solved.</span></h2>
            <p className="lead" style={{ color: "rgba(255,255,255,0.75)", margin: "1rem auto 0", maxWidth: "46ch" }}>One smart link. Every platform. Up and running in minutes.</p>
            <div style={{ display: "flex", justifyContent: "center", gap: "0.75rem", marginTop: "2rem", flexWrap: "wrap" }}>
              <a className="btn btn-default btn-lg" href="https://app.revly.io/signup">Get started for free</a>
            </div>
          </div>
        </div>
      </section>
    </main>
    <Footer/>
  </>);
}
