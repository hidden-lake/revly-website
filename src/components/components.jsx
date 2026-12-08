// Revly — Shared components
import React, { useState, useEffect, useRef } from 'react';

// ---------- Icons (lucide-style, lightweight inline SVG) ----------
export const Icon = ({ name, size = 24, className = "" }) => {
  const props = { width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", className };
  switch (name) {
    case "chevron-down":return <svg {...props}><polyline points="6 9 12 15 18 9" /></svg>;
    case "chevron-right":return <svg {...props}><polyline points="9 18 15 12 9 6" /></svg>;
    case "menu":return <svg {...props}><line x1="4" x2="20" y1="6" y2="6" /><line x1="4" x2="20" y1="12" y2="12" /><line x1="4" x2="20" y1="18" y2="18" /></svg>;
    case "x":return <svg {...props}><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg>;
    case "check":return <svg {...props}><polyline points="20 6 9 17 4 12" /></svg>;
    case "users":return <svg {...props}><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg>;
    case "msg":return <svg {...props}><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" /></svg>;
    case "nav":return <svg {...props}><polygon points="3 11 22 2 13 21 11 13 3 11" /></svg>;
    case "dash":return <svg {...props}><rect width="7" height="9" x="3" y="3" rx="1" /><rect width="7" height="5" x="14" y="3" rx="1" /><rect width="7" height="9" x="14" y="12" rx="1" /><rect width="7" height="5" x="3" y="16" rx="1" /></svg>;
    case "trend":return <svg {...props}><polyline points="22 7 13.5 15.5 8.5 10.5 2 17" /><polyline points="16 7 22 7 22 13" /></svg>;
    case "search":return <svg {...props}><circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" /></svg>;
    case "ear":return <svg {...props}><path d="M6 8.5a6.5 6.5 0 1 1 13 0c0 6-6 6-6 10a3.5 3.5 0 1 1-7 0" /><path d="M15 8.5a2.5 2.5 0 0 0-5 0v1a2 2 0 1 1 0 4" /></svg>;
    case "heart":return <svg {...props}><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.29 1.51 4.04 3 5.5L12 21z" /></svg>;
    case "shield":return <svg {...props}><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" /><path d="m9 12 2 2 4-4" /></svg>;
    case "eye":return <svg {...props}><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" /><circle cx="12" cy="12" r="3" /></svg>;
    case "mic":return <svg {...props}><rect x="9" y="2" width="6" height="12" rx="3" /><path d="M19 10v2a7 7 0 0 1-14 0v-2" /><line x1="12" x2="12" y1="19" y2="22" /></svg>;
    default:return null;
  }
};

// ---------- Navbar ----------
// Product menu label: [before, bold, after].
const ProductLabel = ({ label: [pre, bold, post] }) => <>{pre}<strong>{bold}</strong>{post}</>;

export function Navbar() {
  const [productOpen, setProductOpen] = useState(false);
  const [useCasesOpen, setUseCasesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const ref = useRef(null);
  const ucRef = useRef(null);
  useEffect(() => {
    const onClick = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setProductOpen(false);
      if (ucRef.current && !ucRef.current.contains(e.target)) setUseCasesOpen(false);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
  const productLinks = [
  // label = [before, bold, after]: the bold part is the word a scanning eye looks for.
  { to: "/collect-quality-reviews/", label: ["", "Collect", " Quality Reviews"] },
  { to: "/monitor-platforms/", label: ["", "Monitor", " Multiple Review Platforms"] },
  { to: "/manage-review-responses/", label: ["", "Manage", " Review Responses"] },
  { to: "/review-widgets/", label: ["", "Display", " Reviews On Your Site"] },
  { to: "/claude-mcp/", label: ["", "Connect", " to Claude or ChatGPT"] },
  { to: "/slack/", label: ["Get ", "Slack Notifications", " for Reviews"] }];
  const useCasesLinks = [
  { to: "/use-cases/saas/", label: "SaaS teams" },
  { to: "/use-cases/agencies/", label: "Agencies" }];

  return (
    <header className="nav">
      <div className="container-x" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: "100%" }}>
        <a href="/" style={{ display: "flex", alignItems: "center" }}>
          <img src="/assets/revly-logo.png" alt="Revly" width="277" height="96" decoding="async" style={{ height: "2rem", width: "auto" }} />
        </a>
        <nav style={{ display: "flex", alignItems: "center", gap: "0.25rem" }} className="hide-md">
          <div ref={ref} style={{ position: "relative" }}>
            <button className="nav-link" onClick={() => setProductOpen((v) => !v)} style={{ display: "flex", alignItems: "center", gap: ".25rem", border: 0, background: "transparent", fontSize: "15px" }}>
              product <Icon name="chevron-down" size={16} />
            </button>
            {productOpen &&
            <div className="dropdown">
                {productLinks.map((l) =>
              <a key={l.to} href={l.to} onClick={() => setProductOpen(false)}><ProductLabel label={l.label} /></a>
              )}
              </div>
            }
          </div>
          <div ref={ucRef} style={{ position: "relative" }}>
            <button className="nav-link" onClick={() => setUseCasesOpen((v) => !v)} style={{ display: "flex", alignItems: "center", gap: ".25rem", border: 0, background: "transparent", fontSize: "15px", whiteSpace: "nowrap" }}>
              who it's for <Icon name="chevron-down" size={16} />
            </button>
            {useCasesOpen &&
            <div className="dropdown">
                {useCasesLinks.map((l) =>
              <a key={l.to} href={l.to} onClick={() => setUseCasesOpen(false)}>{l.label}</a>
              )}
              </div>
            }
          </div>
          <a className="nav-link" href="/pricing/">pricing</a>
          <a className="nav-link" href="/blog/">blog</a>
          <a className="btn btn-ghost btn-sm" href="https://app.revly.io/login" style={{ marginLeft: ".5rem", color: "hsl(var(--foreground) / 0.61)" }}>Sign in</a>
          <a className="btn btn-default btn-sm" href="https://app.revly.io/signup">Start for free</a>
        </nav>
        <button className="show-md" onClick={() => setMobileOpen((v) => !v)} aria-label="Menu" style={{ border: 0, background: "transparent", display: "none" }}>
          <Icon name={mobileOpen ? "x" : "menu"} />
        </button>
      </div>
      {mobileOpen &&
      <div className="show-md" style={{ borderTop: "1px solid hsl(var(--border))", background: "hsl(var(--card))", padding: "1rem 1.5rem" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: ".25rem" }}>
            {productLinks.map((l) => <a key={l.to} href={l.to} onClick={() => setMobileOpen(false)} style={{ padding: ".5rem 0" }}><ProductLabel label={l.label} /></a>)}
            <div style={{ height: "1px", background: "hsl(var(--border))", margin: ".4rem 0" }} />
            {useCasesLinks.map((l) => <a key={l.to} href={l.to} onClick={() => setMobileOpen(false)} style={{ padding: ".5rem 0" }}>{l.label}</a>)}
            <a href="/pricing/" onClick={() => setMobileOpen(false)} style={{ padding: ".5rem 0" }}>Pricing</a>
            <a href="/blog/" onClick={() => setMobileOpen(false)} style={{ padding: ".5rem 0" }}>Blog</a>
            <a className="btn btn-default" href="https://app.revly.io/signup" style={{ marginTop: ".5rem" }}>Start for free</a>
          </div>
        </div>
      }
      <style>{`
        @media (max-width: 880px) { .hide-md { display: none !important; } .show-md { display: inline-flex !important; } }
        @media (min-width: 881px) { .show-md { display: none !important; } }
      `}</style>
    </header>);

}

// ---------- Footer ----------
export function Footer() {
  return (
    <footer className="footer">
      <div className="container-x">
        <div style={{ display: "grid", gridTemplateColumns: "1.5fr 1fr 1fr 1fr 1fr", gap: "2.25rem" }} className="footer-grid">
          <div>
            <img src="/assets/revly-logo-icon-white.png" alt="Revly" width="260" height="90" loading="lazy" decoding="async" style={{ height: "1.85rem", width: "auto" }} />
            <p style={{ color: "rgba(255,255,255,0.6)", marginTop: ".75rem", fontSize: ".95rem", maxWidth: "24rem" }}>Review management for software companies.</p>
            <div style={{ display: "flex", gap: "0.9rem", alignItems: "center", marginTop: "1.25rem" }}>
              <a href="https://www.youtube.com/@revlyhq" target="_blank" rel="noopener" aria-label="Revly on YouTube" style={{ color: "#fff", display: "inline-flex" }}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M23.5 6.2a3.02 3.02 0 0 0-2.12-2.14C19.5 3.55 12 3.55 12 3.55s-7.5 0-9.38.51A3.02 3.02 0 0 0 .5 6.2 31.5 31.5 0 0 0 0 12a31.5 31.5 0 0 0 .5 5.8 3.02 3.02 0 0 0 2.12 2.14c1.88.51 9.38.51 9.38.51s7.5 0 9.38-.51a3.02 3.02 0 0 0 2.12-2.14A31.5 31.5 0 0 0 24 12a31.5 31.5 0 0 0-.5-5.8zM9.6 15.6V8.4l6.2 3.6-6.2 3.6z" /></svg>
              </a>
              <a href="https://www.linkedin.com/company/revlyhq/" target="_blank" rel="noopener" aria-label="Revly on LinkedIn" style={{ color: "#fff", display: "inline-flex" }}>
                <svg width="21" height="21" viewBox="0 0 24 24" fill="currentColor"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.07 2.07 0 1 1 0-4.14 2.07 2.07 0 0 1 0 4.14zM7.12 20.45H3.55V9h3.57v11.45zM22.22 0H1.77C.8 0 0 .78 0 1.74v20.52C0 23.22.8 24 1.77 24h20.45c.98 0 1.78-.78 1.78-1.74V1.74C24 .78 23.2 0 22.22 0z" /></svg>
              </a>
              <a href="https://open.spotify.com/playlist/4nJO121CkVgAQI9mOyTSc6" target="_blank" rel="noopener" aria-label="Revly on Spotify" style={{ color: "#fff", display: "inline-flex" }}>
                <svg width="21" height="21" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z"/></svg>
              </a>
            </div>
          </div>
          <FooterCol title="Product" links={[
          ["Collect Quality Reviews", "/collect-quality-reviews/"],
          ["Monitor Multiple Review Platforms", "/monitor-platforms/"],
          ["Manage Review Responses", "/manage-review-responses/"],
          ["Display Reviews On Your Site", "/review-widgets/"],
          ["Connect to Claude or ChatGPT", "/claude-mcp/"],
          ["Get Slack Notifications for Reviews", "/slack/"],
          // The free scan needs no account and is the one page on app.revly.io meant
          // to be found in search. Nothing on this site linked to it until now.
          ["Free review health check", "https://app.revly.io/scan"]]
          } />
          <FooterCol title="Platforms" items={[
          "G2",
          "Trustpilot",
          "Shopify App Marketplace",
          "Apple App Store",
          "WordPress Plugin Marketplace",
          "WooCommerce Marketplace",
          "Xero Marketplace",
          "QuickBooks Marketplace",
          "Capterra"]
          } />
          <FooterCol title="Who it's for" links={[
          ["SaaS teams", "/use-cases/saas/"],
          ["Agencies", "/use-cases/agencies/"]]
          } />
          <FooterCol title="Company" links={[["Blog", "/blog/"], ["Contact", "mailto:hello@revly.io"], ["Privacy", "/privacy/"], ["Terms", "/terms/"]]} />
        </div>
        <div style={{ borderTop: "1px solid rgba(255,255,255,0.1)", marginTop: "3rem", paddingTop: "1.5rem", color: "rgba(255,255,255,0.55)", fontSize: ".85rem" }}>
          © 2026 Revly. Built for software companies.
        </div>
      </div>
      <style>{`@media (max-width: 880px){ .footer-grid { grid-template-columns: 1fr 1fr !important; } } @media (max-width: 540px){ .footer-grid { grid-template-columns: 1fr !important; } }`}</style>
    </footer>);

}
export function FooterCol({ title, links, items }) {
  return (
    <div>
      <h2 style={{ fontFamily: "Bricolage Grotesque", fontWeight: 700, fontSize: ".95rem", color: "white", marginBottom: ".9rem" }}>{title}</h2>
      <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: ".55rem" }}>
        {items ?
        items.map((label) =>
        <li key={label} style={{ color: "rgba(255,255,255,0.6)", fontSize: ".9rem", lineHeight: 1.4 }}>{label}</li>
        ) :
        links.map(([label, to]) =>
        <li key={label}>
            {to.startsWith("/") ? <a href={to} style={{ color: "rgba(255,255,255,0.6)", fontSize: ".9rem" }}>{label}</a> :
          <a href={to} style={{ color: "rgba(255,255,255,0.6)", fontSize: ".9rem" }}>{label}</a>}
          </li>
        )}
      </ul>
    </div>);

}

// ---------- BeforeAfterSlider: the before/after comparison ----------
// Real table markup, because a screen reader and an answer engine both need to know
// that a "without" cell and a "with" cell are two halves of one row.
//
// Each <tr> is its own two-column grid. An earlier version put `display: contents` on
// the rows so every cell became an item of one big grid, which laid out correctly but
// Chromium then refused to paint the z-indexed "with" cells at all. Per-row grids keep
// real boxes in the tree, so the three paint layers below behave.
//
// The two backdrops are decorative and sit outside the table, since a positioned div
// cannot live inside one. Paint order is deliberate and load-bearing:
//   without cell (1) < the white "with" card (2) < with cell (3)
// so a row rule drawn full width disappears under the card instead of crossing it.
export function BeforeAfterSlider({ rows, caption = "Working without Revly compared with working with Revly" }) {
  return (
    <div className="ba2-wrap">
      <div className="ba2-backdrop ba2-backdrop-without" aria-hidden="true"></div>
      <div className="ba2-backdrop ba2-backdrop-with" aria-hidden="true"></div>

      <table className="ba2-grid">
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr>
            <th scope="col" className="ba2-h without">Without Revly</th>
            <th scope="col" className="ba2-h with"><span>With Revly</span></th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) =>
          <tr key={i}>
              <td className="ba2-cell without"><span>{r.without}</span></td>
              <td className="ba2-cell with"><span>{r.with}</span></td>
            </tr>
          )}
        </tbody>
      </table>
    </div>);

}

// ---------- FAQ Accordion ----------
export function FAQ({ items, title = "Common questions" }) {
  const [open, setOpen] = useState(-1);
  return (
    <section className="section" style={{ background: "hsl(var(--card))" }}>
      <div className="container-x" style={{ maxWidth: "720px" }}>
        <h2 className="h2" style={{ textAlign: "center", marginBottom: "3rem" }}>{title}</h2>
        <div>
          {items.map((it, i) =>
          <div key={i} className={"acc-item" + (open === i ? " open" : "")}>
              <button className="acc-trigger" onClick={() => setOpen(open === i ? -1 : i)}>
                <span>{it.q}</span>
                <Icon name="chevron-down" size={20} />
              </button>
              <div className="acc-content">
                <div>{it.a}</div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>);

}

// ---------- Learn (blog cards, last section above the footer) ----------
// Same card styling as the blog index (bl-card, bl-cover in blog.css), so a reader
// recognises the posts when they land on the blog. Data comes from lib/learn-posts.js.
export function LearnSection({ posts }) {
  return (
    <section className="section" style={{ background: "hsl(var(--card))" }}>
      <div className="container-x">
        <h2 className="h2" style={{ textAlign: "center", marginBottom: "2.5rem" }}>Learn</h2>
        <div className={"learn-grid" + (posts.length === 2 ? " learn-grid-2" : "")}>
          {posts.map((p) =>
          <a key={p.slug} href={`/blog/${p.slug}/`} className="card bl-card">
              <div className="bl-cover">
                <img src={p.cover} alt={p.coverAlt} loading="lazy" decoding="async" width="640" height="360" />
              </div>
              <div className="bl-card-body">
                <h3>{p.title}</h3>
                <p>{p.teaser}</p>
                <div className="bl-meta"><span>{p.readTime}</span><span className="learn-cta">Read the article →</span></div>
              </div>
            </a>
          )}
        </div>
      </div>
    </section>);
}

// ---------- Cross-links ----------
// The eyebrow and the link label are props so other bands can reuse the layout.
// (Product and use-case pages no longer carry a "Further reading" band; blog
// articles link to each other on their own. Nov 2026.)
export function CrossLinks({ items, eyebrow = "Also in Revly", cta = "Learn more →", bg = "#f6f6f4" }) {
  return (
    <section style={{ background: bg, padding: "4rem 0" }}>
      <div className="container-x">
        <div style={{ fontSize: ".8rem", textTransform: "uppercase", letterSpacing: "0.1em", fontWeight: 700, color: "hsl(var(--foreground)/0.5)", textAlign: "center", marginBottom: "2rem" }}>{eyebrow}</div>
        <div className="grid-3">
          {items.map((it, i) =>
          <a key={i} href={it.to} className="card" style={{ padding: "1.75rem", display: "flex", flexDirection: "column", height: "100%", transition: "all .2s" }}>
              <div className="chip chip-amber" style={{ marginBottom: "1rem", alignSelf: "flex-start" }}>{it.chip}</div>
              <h3 style={{ fontFamily: "Bricolage Grotesque", fontWeight: 800, fontSize: "1.35rem", marginBottom: ".5rem", minHeight: "2.6em" }}>{it.title}</h3>
              <p style={{ color: "hsl(var(--foreground)/0.6)", fontSize: ".95rem", margin: 0 }}>{it.body}</p>
              <div style={{ color: "hsl(var(--primary-text))", fontWeight: 700, marginTop: "auto", paddingTop: "1.25rem", fontSize: ".9rem" }}>{cta}</div>
            </a>
          )}
        </div>
      </div>
    </section>);

}
