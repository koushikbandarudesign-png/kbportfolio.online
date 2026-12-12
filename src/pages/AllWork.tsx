import { HashLink } from '../components/HashLink'
import { useLensView } from '../context/SiteContext'
import { CASE_STUDIES, caseNumber } from '../data/caseStudies'

/** Every case study as a card grid; the featured ones also have full rows on the home page. */
export default function AllWork() {
  const v = useLensView()
  return (
    <div className="page">
      <header style={{ borderBottom: "1px solid var(--line)" }}>
        <div className="header-bar gutter wrap">
          <HashLink to="home" style={{ display: "inline-flex", alignItems: "center", minHeight: "44px", fontSize: "15px", textDecoration: "none", color: "var(--ink2)" }}>← Koushik Bandaru</HashLink>
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <span className="label">Reading as</span>
            <div role="group" aria-label="Choose your view" style={{ display: "flex", padding: "4px", border: "1px solid var(--line2)", borderRadius: "999px", background: "var(--surface)" }}>
              <button onClick={v.setRec} aria-pressed={v.isRec} style={v.recBtn} type="button">Recruiter</button>
              <button onClick={v.setDes} aria-pressed={v.isDes} style={v.desBtn} type="button">Designer</button>
            </div>
          </div>
        </div>
      </header>
      <main className="gutter wrap" style={{ maxWidth: "1240px", margin: "0 auto", padding: "80px 32px 120px" }}>
        <p className="eyebrow">Work</p>
        <h1 style={{ margin: "18px 0 0", fontSize: "clamp(56px, 8vw, 120px)", lineHeight: "0.95", letterSpacing: "-0.045em", fontWeight: "500" }}>All work</h1>
        <p style={{ margin: "20px 0 0", maxWidth: "52ch", fontSize: "19px", lineHeight: "1.5", color: "var(--ink2)" }}>
          {CASE_STUDIES.length} case studies. {v.isRec ? "Each opens on a short summary: role, timeline and the key finding." : "Each opens on the full process: the hard decision and the options I rejected."}
        </p>
        <ul className="work-grid">
          {CASE_STUDIES.map((c) => (
            <li key={c.id}>
              <HashLink to={v.isRec ? c.route : c.processRoute} className="work-card" aria-label={`${c.name} case study`}>
                <span className="work-card-cover">
                  <img src={c.cover.src} alt={c.cover.alt} loading="lazy" decoding="async" />
                  {c.featured && <span className="work-card-badge">Featured</span>}
                </span>
                <span className="work-card-eyebrow">
                  {caseNumber(c.id)} · {c.discipline}
                </span>
                <span className="work-card-name">{c.name}</span>
                <span className="work-card-summary">{c.summary}</span>
                <span className="work-card-meta">{v.isRec ? c.facts : `Chose: ${c.decision}`}</span>
                <span className="work-card-cta">
                  {v.isRec ? "Read the summary" : "Read the full process"} <span aria-hidden="true">→</span>
                </span>
              </HashLink>
            </li>
          ))}
        </ul>
      </main>
    </div>
  )
}
