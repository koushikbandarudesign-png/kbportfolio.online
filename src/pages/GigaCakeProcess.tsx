import type { ReactNode } from 'react'
import { CaseCol, CaseGrid, Flow, Stat } from '../components/case/CaseGrid'
import { PhaseTimeline } from '../components/case/Timeline'
import { HashLink } from '../components/HashLink'
import { Shot } from '../components/Shot'

interface FigureProps {
  name: string
  alt: string
  width: number
  height: number
  children: ReactNode
}

/** Screen with a caption, sized for in-flow process figures. */
function Figure({ name, alt, width, height, children }: FigureProps) {
  return (
    <figure style={{ margin: "0" }}>
      <Shot name={name} alt={alt} loading="lazy" decoding="async" width={width} height={height} style={{ display: "block", width: "100%", height: "auto", borderRadius: "14px", border: "1px solid var(--line)", background: "#FFFFFF", cursor: "zoom-in" }} />
      <figcaption style={{ marginTop: "10px", fontSize: "14px", lineHeight: "1.5", color: "var(--ink2)" }}>{children}</figcaption>
    </figure>
  )
}

/** The stakeholder map's three rings, innermost first. */
const RINGS = [
  {
    ring: "Inner ring",
    note: "Hands on the food",
    groups: ["Farmers", "Food producers & manufacturers", "Logistics", "Distributors", "F&B business owners", "Testing labs", "Enablers", "Consumers"],
  },
  {
    ring: "Middle ring",
    note: "Set and police the rules",
    groups: ["Regulatory bodies", "Government institutes", "Healthcare", "Education", "NGOs", "Consumer rights organisations"],
  },
  {
    ring: "Outer ring",
    note: "Shape the conditions",
    groups: ["Financial institutions & investors", "Technology & innovation firms", "Media", "International organisations"],
  },
]

const PROCESS_STEPS = ["Desk research and history", "Surveys and interviews", "Affinity mapping", "Systems tools", "The Giga Cake"]

/** Section anchors for the "The full process" table of contents. */
const SECTIONS: [id: string, label: string][] = [
  ["role", "01 My role"],
  ["brief", "02 The brief"],
  ["process", "03 Process"],
  ["history", "04 History"],
  ["research", "05 Research"],
  ["stakeholders", "06 Stakeholders"],
  ["loops", "07 Loops"],
  ["insights", "08 Insights"],
  ["map", "09 The Giga Cake"],
  ["leverage", "10 Leverage points"],
  ["briefs", "11 Briefs"],
  ["tradeoffs", "12 Trade-offs"],
  ["outcome", "13 Outcome"],
]

export default function GigaCakeProcess() {
  return <>
    <div className="page">
      <header style={{ borderBottom: "1px solid var(--line)" }}>
        <div className="header-bar gutter wrap">
          <HashLink to="home" style={{ display: "inline-flex", alignItems: "center", minHeight: "44px", fontSize: "15px", textDecoration: "none", color: "var(--ink2)" }}>← Koushik Bandaru</HashLink>
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <span className="label">Reading as</span>
            <div role="group" aria-label="Choose your view" style={{ display: "flex", padding: "4px", border: "1px solid var(--line2)", borderRadius: "999px", background: "var(--surface)" }}>
              <HashLink to="gigacake" style={{ display: "inline-flex", alignItems: "center", minHeight: "36px", padding: "0 16px", borderRadius: "999px", fontSize: "14px", textDecoration: "none", color: "var(--ink2)" }}>Recruiter</HashLink>
              <span aria-current="true" style={{ display: "inline-flex", alignItems: "center", minHeight: "36px", padding: "0 16px", borderRadius: "999px", fontSize: "14px", background: "var(--ink)", color: "var(--on-ink)" }}>Designer</span>
            </div>
          </div>
        </div>
      </header>
      <section className="gutter wrap" style={{ maxWidth: "1240px", margin: "0 auto", padding: "80px 32px 40px" }}>
        <p className="eyebrow">Case study 03 · Systems design · Public health · Studio project</p>
        <h1 style={{ margin: "18px 0 0", fontSize: "clamp(56px, 8vw, 120px)", lineHeight: "0.95", letterSpacing: "-0.045em", fontWeight: "500" }}>Giga Cake</h1>
        <p style={{ margin: "14px 0 0", fontFamily: "'JetBrains Mono', ui-monospace, monospace", fontSize: "13px", letterSpacing: "0.04em", textTransform: "uppercase", color: "var(--ink2)" }}>A systems map of food adulteration in India</p>
        <p style={{ margin: "28px 0 0", maxWidth: "30ch", fontSize: "clamp(24px, 2.4vw, 34px)", lineHeight: "1.25", letterSpacing: "-0.015em" }}>
          Food adulteration isn’t one dishonest vendor.
          {" "}
          <span style={{ color: "var(--ink3)" }}>It’s a recipe the whole system follows.</span>
        </p>
        <dl className="stack-sm" style={{ margin: "48px 0 0", display: "grid", gridTemplateColumns: "repeat(4, minmax(0, 1fr))", gap: "24px", borderTop: "1px solid var(--line)", paddingTop: "24px" }}>
          <div>
            <dt className="label">Role</dt>
            <dd className="meta-value">Systems designer</dd>
          </div>
          <div>
            <dt className="label">Team</dt>
            <dd className="meta-value">Four-person studio team</dd>
          </div>
          <div>
            <dt className="label">Timeline</dt>
            <dd className="meta-value">Sep to Oct 2025</dd>
          </div>
          <div>
            <dt className="label">Methods</dt>
            <dd className="meta-value">Surveys · interviews · desk research · giga mapping</dd>
          </div>
        </dl>
      </section>
      <section className="gutter wrap" style={{ maxWidth: "1240px", margin: "0 auto", padding: "0 32px" }}>
        <figure style={{ margin: "0" }}>
          <Shot name="gc-map" alt="The Food Adulteration Giga Cake: a recipe card of stakeholders and history on the left, a three-tier cake of the supply chain on a plate of outside forces in the centre, five slices of impact, the evolution of Indian food law, and three intervention briefs on the right" decoding="async" width={2400} height={651} style={{ display: "block", width: "100%", height: "auto", borderRadius: "20px", border: "1px solid var(--line)", background: "#FFFFFF", cursor: "zoom-in" }} />
          <figcaption style={{ marginTop: "12px", fontSize: "14px", lineHeight: "1.5", color: "var(--ink3)" }}>The finished Giga Cake. Click to open it at full size.</figcaption>
        </figure>
      </section>
      <div className="gutter wrap" style={{ maxWidth: "1240px", margin: "0 auto", padding: "88px 32px 0", display: "flex", flexWrap: "wrap", gap: "48px 80px", alignItems: "flex-start" }}>
        <nav aria-label="Case study sections" style={{ flex: "1 1 180px", maxWidth: "220px" }}>
          <p style={{ margin: "0 0 12px", fontFamily: "'JetBrains Mono', ui-monospace, monospace", fontSize: "12px", letterSpacing: "0.06em", textTransform: "uppercase", color: "var(--ink3)" }}>The full process</p>
          <ol style={{ margin: "0", padding: "0", listStyle: "none", display: "flex", flexDirection: "column", borderLeft: "1px solid var(--line)" }}>
            {SECTIONS.map(([id, label], i) => (
              <li key={id}>
                {i === 0 ? (
                  <HashLink to={id} style={{ display: "flex", alignItems: "center", minHeight: "36px", paddingLeft: "16px", marginLeft: "-1px", borderLeft: "2px solid var(--ink)", fontSize: "15px", textDecoration: "none", color: "var(--ink)" }}>{label}</HashLink>
                ) : (
                  <HashLink className="toc-link" to={id}>{label}</HashLink>
                )}
              </li>
            ))}
          </ol>
        </nav>
        <main style={{ flex: "999 1 640px", minWidth: "0", maxWidth: "860px" }}>
          <section id="role">
            <p className="eyebrow">01 · My role</p>
            <h2 className="section-title h2-sm">One of four designers, mapping a system none of us could see whole.</h2>
            <p className="body-lead">A systems design studio project in the Department of Industrial Design at Woxsen University, mentored by Prof. Mrudul Chilmulwar and Prof. Vidyadhar.</p>
            <div style={{ marginTop: "24px", display: "flex", flexWrap: "wrap", gap: "8px" }}>
              <span style={{ padding: "8px 14px", borderRadius: "999px", background: "var(--surface)", border: "1px solid var(--line2)", fontSize: "14px" }}>Dedeepya</span>
              <span style={{ padding: "8px 14px", borderRadius: "999px", background: "var(--surface)", border: "1px solid var(--line2)", fontSize: "14px" }}>Falaq</span>
              <span style={{ padding: "8px 14px", borderRadius: "999px", background: "var(--ink)", color: "var(--on-ink)", fontSize: "14px" }}>Koushik</span>
              <span style={{ padding: "8px 14px", borderRadius: "999px", background: "var(--surface)", border: "1px solid var(--line2)", fontSize: "14px" }}>Sanjana</span>
            </div>
          </section>
          <section className="case-section" id="brief">
            <p className="eyebrow">02 · The brief</p>
            <h2 className="section-title h2-sm">A crime to punish, or a system to redesign?</h2>
            <div className="stack-sm" style={{ marginTop: "28px", display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "12px" }}>
              <div className="panel">
                <p className="tag">Situation</p>
                <p style={{ margin: "10px 0 0", fontSize: "16px", lineHeight: "1.6" }}>Adulteration runs through India’s staples, from milk and oils to spices and pulses, even with a national regulator, accredited labs and published home tests in place.</p>
              </div>
              <div className="panel">
                <p className="tag">Challenge</p>
                <p style={{ margin: "10px 0 0", fontSize: "16px", lineHeight: "1.6" }}>Find the points of leakage that let it persist, map who is involved and why, and propose interventions that work on causes rather than symptoms.</p>
              </div>
            </div>
            <CaseGrid cols={3}>
              <CaseCol lead tag="Question 01" title="How aware are people?" text="Of adulteration, its risks, and how common it is in everyday staples." />
              <CaseCol tag="Question 02" title="Why does it happen?" text="The economic, regulatory and psychological reasons people and firms adulterate." />
              <CaseCol tag="Question 03" title="Where can design act?" text="The systemic, technological or policy moves that detect, prevent and reduce it." />
            </CaseGrid>
          </section>
          <section className="case-section" id="process">
            <p className="eyebrow">03 · Process</p>
            <h2 className="section-title h2-sm">From a pile of findings to one cake.</h2>
            <ol className="grid-6" style={{ margin: "32px 0 0", padding: "0", listStyle: "none", display: "grid", gridTemplateColumns: "repeat(6, minmax(0, 1fr))", gap: "8px" }}>
              {PROCESS_STEPS.map((step, i) => {
                const last = i === PROCESS_STEPS.length - 1
                return (
                  <li key={step} style={last ? { padding: "16px 14px", borderRadius: "12px", background: "var(--ink)", color: "var(--bg)" } : { padding: "16px 14px", borderRadius: "12px", background: "var(--surface)", border: "1px solid var(--line)" }}>
                    <p style={{ margin: "0", fontFamily: "'JetBrains Mono', ui-monospace, monospace", fontSize: "11px", color: last ? "var(--band-muted2)" : "var(--ink3)" }}>{String(i + 1).padStart(2, "0")}</p>
                    <p style={{ margin: "8px 0 0", fontSize: "15px", lineHeight: "1.35" }}>{step}</p>
                  </li>
                )
              })}
              <li style={{ padding: "16px 14px", borderRadius: "12px", background: "var(--surface)", border: "2px solid var(--accent)" }}>
                <p style={{ margin: "0", fontFamily: "'JetBrains Mono', ui-monospace, monospace", fontSize: "11px", color: "var(--accent)" }}>06</p>
                <p style={{ margin: "8px 0 0", fontSize: "15px", lineHeight: "1.35" }}>Three briefs</p>
              </li>
            </ol>
          </section>
          <section className="case-section" id="history">
            <p className="eyebrow">04 · History</p>
            <h2 className="section-title h2-sm">As old as trade, and it grew with every middleman.</h2>
            <p className="body-lead">We traced adulteration back before we looked forward. Each time producers and eaters moved further apart, there was more room to cheat, and the response was always a new regulator.</p>
            <PhaseTimeline
              steps={[
                { label: "Prehistoric", title: "Food eaten as harvested" },
                { label: "6th century AD", title: "Oils and grains adulterated in India and China" },
                { label: "15th–18th c.", title: "Cheap herbs cut into spices for Europe" },
                { label: "Industrial era", title: "Middlemen; 1858 Bradford sweets poisoning" },
                { label: "Today", title: "FSSAI, FDA, Codex, and processed food everywhere" },
              ]}
            />
          </section>
          <section className="case-section" id="research">
            <p className="eyebrow">05 · Research</p>
            <h2 className="section-title h2-sm">Awareness stops at what you can see.</h2>
            <ol style={{ margin: "28px 0 0", padding: "0", listStyle: "none", borderTop: "1px solid var(--line)" }}>
              <li style={{ display: "flex", gap: "20px", padding: "16px 0", borderBottom: "1px solid var(--line)" }}>
                <span style={{ flex: "0 0 32px", fontFamily: "'JetBrains Mono', ui-monospace, monospace", fontSize: "13px", color: "var(--accent)" }}>01</span>
                <span style={{ fontSize: "16px", lineHeight: "1.5" }}>A Google Forms survey of students, staff, friends and family, with 100+ responses</span>
              </li>
              <li style={{ display: "flex", gap: "20px", padding: "16px 0", borderBottom: "1px solid var(--line)" }}>
                <span style={{ flex: "0 0 32px", fontFamily: "'JetBrains Mono', ui-monospace, monospace", fontSize: "13px", color: "var(--accent)" }}>02</span>
                <span style={{ fontSize: "16px", lineHeight: "1.5" }}>More than 80 interviews with stakeholders, including the head of Food & Beverage on campus on how compliance actually runs</span>
              </li>
              <li style={{ display: "flex", gap: "20px", padding: "16px 0", borderBottom: "1px solid var(--line)" }}>
                <span style={{ flex: "0 0 32px", fontFamily: "'JetBrains Mono', ui-monospace, monospace", fontSize: "13px", color: "var(--accent)" }}>03</span>
                <span style={{ fontSize: "16px", lineHeight: "1.5" }}>Desk research: FSSAI regulations, global scandals from melamine milk to the Maggi recall, and detection methods from home tests to the lab</span>
              </li>
            </ol>
            <div className="stack-sm" style={{ marginTop: "32px", display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "12px" }}>
              <div style={{ padding: "24px", borderRadius: "12px", background: "var(--ink)", color: "var(--bg)" }}>
                <p style={{ margin: "0", fontSize: "20px", lineHeight: "1.35" }}>Water in milk and starch in paneer: widely recognised</p>
                <p style={{ margin: "10px 0 0", fontSize: "15px", lineHeight: "1.5", color: "var(--band-muted)" }}>The adulteration people can see, taste or have been warned about.</p>
              </div>
              <div style={{ padding: "24px", borderRadius: "12px", background: "var(--surface)", border: "2px solid var(--accent)" }}>
                <p style={{ margin: "0", fontSize: "20px", lineHeight: "1.35" }}>Spices, rice and pulses: largely unknown</p>
                <p style={{ margin: "10px 0 0", fontSize: "15px", lineHeight: "1.5", color: "var(--ink2)" }}>Dyes, fillers and look-alike grains are invisible at the point of sale.</p>
              </div>
              <div className="card">
                <p className="stat-lg">50+</p>
                <p style={{ margin: "10px 0 0", fontSize: "15px", lineHeight: "1.5", color: "var(--ink2)" }}>DIY tests in FSSAI’s DART book. Familiarity among the people we asked was minimal.</p>
              </div>
              <div className="card">
                <p style={{ margin: "0", fontSize: "20px", lineHeight: "1.35" }}>Economic pressure and gaps in inspection keep it going</p>
                <p style={{ margin: "10px 0 0", fontSize: "15px", lineHeight: "1.5", color: "var(--ink2)" }}>Thin margins upstream, too few inspectors and labs downstream.</p>
              </div>
            </div>
            <div className="stack-sm" style={{ marginTop: "16px", display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "16px" }}>
              <Figure name="gc-interview" alt="Two team members sitting on the floor during an interview about food adulteration" width={1400} height={788}>Interviews were informal, wherever people had time.</Figure>
              <Figure name="gc-label" alt="A packaged snack showing its FSSAI licence number, barcode and storage instructions" width={1400} height={1050}>The label is often the only evidence a shopper has. We collected and read them.</Figure>
            </div>
          </section>
          <section className="case-section" id="stakeholders">
            <p className="eyebrow">06 · Stakeholders</p>
            <h2 className="section-title h2-sm">Eighteen groups, in three rings around the problem.</h2>
            <p className="body-lead">On the map they’re the ingredients. Each was written up with its role, motivations, pain points, and how money, trust, information and product flow through it.</p>
            <CaseGrid cols={3}>
              {RINGS.map((r, i) => (
                <CaseCol key={r.ring} lead={i === 0} tag={r.ring} accentTag={i === 0} title={r.note}>
                  <ul className="cs-col-list">
                    {r.groups.map((g) => (
                      <li key={g}>{g}</li>
                    ))}
                  </ul>
                </CaseCol>
              ))}
            </CaseGrid>
            <div className="cs-callouts">
              <div className="cs-callout is-accent">
                <p className="tag-accent">Example · Farmers</p>
                <p className="cs-callout-text" style={{ marginTop: "8px" }}>Pressed to sell cheap, without storage or testing. A source of pesticide residue by accident, and diluted milk under pressure.</p>
              </div>
              <div className="cs-callout">
                <p className="tag">Example · Regulators</p>
                <p className="cs-callout-text" style={{ marginTop: "8px" }}>Touch every node through standards and raids, but short of inspectors and outpaced by new food technology.</p>
              </div>
            </div>
          </section>
          <section className="case-section" id="loops">
            <p className="eyebrow">07 · Loops and archetypes</p>
            <h2 className="section-title h2-sm">One loop rewards it. The other only holds it back for a while.</h2>
            <div style={{ marginTop: "32px", display: "flex", flexDirection: "column", gap: "12px" }}>
              <div className="panel">
                <p className="tag-accent">Reinforcing loop · R+</p>
                <p className="cs-chain" style={{ marginTop: "14px" }}>
                  <span>Adulteration lifts margins</span>
                  <span className="cs-chain-arrow">→</span>
                  <span>more sellers join</span>
                  <span className="cs-chain-arrow">→</span>
                  <span>the market normalises it</span>
                  <span className="cs-chain-arrow">→</span>
                  <span className="cs-chain-end">detection stays low</span>
                </p>
              </div>
              <div className="panel">
                <p className="tag">Balancing loop · B−</p>
                <p className="cs-chain" style={{ marginTop: "14px" }}>
                  <span>Inspections rise</span>
                  <span className="cs-chain-arrow">→</span>
                  <span>offenders are fined</span>
                  <span className="cs-chain-arrow">→</span>
                  <span>rates fall</span>
                  <span className="cs-chain-arrow">→</span>
                  <span>inspections ease</span>
                  <span className="cs-chain-arrow">→</span>
                  <span className="cs-chain-end">loopholes return</span>
                </p>
              </div>
            </div>
            <p style={{ margin: "20px 0 0", fontSize: "16px", lineHeight: "1.6", color: "var(--ink2)", maxWidth: "62ch" }}>The system swings between control and corruption. The design job is to weaken the first loop and make the second one stick.</p>
            <div className="cs-rows" style={{ marginTop: "32px" }}>
              <div className="cs-row">
                <p className="cs-row-lead">Fixes that fail</p>
                <p className="cs-row-text">Bigger fines without better monitoring cut offences for a season, until corruption adapts.</p>
              </div>
              <div className="cs-row">
                <p className="cs-row-lead">Shifting the burden</p>
                <p className="cs-row-text">Awareness campaigns ease pressure on the system while poverty and weak regulation stay untouched.</p>
              </div>
              <div className="cs-row">
                <p className="cs-row-lead">Success to the successful</p>
                <p className="cs-row-text">Big brands can afford testing and certification; small sellers cut corners to compete, and the gap widens.</p>
              </div>
              <div className="cs-row">
                <p className="cs-row-lead">Tragedy of the commons</p>
                <p className="cs-row-text">Each vendor gains a little by adulterating, and everyone loses the shared resource: trust in food.</p>
              </div>
            </div>
          </section>
          <section className="case-section" id="insights">
            <p className="eyebrow">08 · Insights</p>
            <h2 className="section-title h2-sm">Below the event, a belief: “they won’t know the difference.”</h2>
            <p className="body-lead">We ran each finding down the iceberg. Milk adulterated with detergent was the clearest case.</p>
            <div className="cs-rows" style={{ marginTop: "28px" }}>
              <div className="cs-row">
                <p className="cs-row-lead">
                  <span className="tag" style={{ display: "block", marginBottom: "6px" }}>Event</span>
                  Local milk found with detergent
                </p>
                <p className="cs-row-text">The headline, the raid, the recall. What everyone reacts to.</p>
              </div>
              <div className="cs-row">
                <p className="cs-row-lead">
                  <span className="tag" style={{ display: "block", marginBottom: "6px" }}>Pattern</span>
                  Dilution across vendors, rising for years
                </p>
                <p className="cs-row-text">Not one bad batch: a regular practice.</p>
              </div>
              <div className="cs-row">
                <p className="cs-row-lead">
                  <span className="tag" style={{ display: "block", marginBottom: "6px" }}>Structure</span>
                  Unorganised dairy chains, no routine checks
                </p>
                <p className="cs-row-text">Middlemen run procurement, and nobody tests between the cow and the cup.</p>
              </div>
              <div className="cs-row">
                <p className="cs-row-lead">
                  <span className="tag-accent" style={{ display: "block", marginBottom: "6px" }}>Mental model</span>
                  “Consumers won’t know the difference”
                </p>
                <p className="cs-row-text">The belief the whole thing rests on, and the one place every brief had to reach.</p>
              </div>
            </div>
            <div className="stack-sm" style={{ marginTop: "28px", display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "12px" }}>
              <div style={{ padding: "24px", borderRadius: "14px", background: "var(--ink)", color: "var(--bg)" }}>
                <p style={{ margin: "0", fontFamily: "'JetBrains Mono', ui-monospace, monospace", fontSize: "11px", textTransform: "uppercase", letterSpacing: "0.06em", color: "var(--band-muted2)" }}>Problem</p>
                <p style={{ margin: "10px 0 0", fontSize: "17px", lineHeight: "1.5" }}>Adulteration persists because the system rewards it: buyers can’t tell, regulators can’t see, and labels don’t say.</p>
              </div>
              <div style={{ padding: "24px", borderRadius: "14px", background: "var(--surface)", border: "2px solid var(--accent)" }}>
                <p className="tag-accent">Hypothesis</p>
                <p style={{ margin: "10px 0 0", fontSize: "17px", lineHeight: "1.5" }}>If information reaches shoppers, inspectors and the label between them, “they won’t know” stops being true.</p>
              </div>
            </div>
          </section>
          <section className="case-section" id="map">
            <p className="eyebrow">09 · The Giga Cake</p>
            <h2 className="section-title h2-sm">A recipe for disaster, baked in layers.</h2>
            <p className="body-lead">A giga map can drown its reader. A cake gave ours an order anyone already knows: what goes in, how it’s built, what it sits on, and who gets a slice.</p>
            <div className="stack-sm" style={{ marginTop: "28px", display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "16px" }}>
              <Figure name="gc-sketch" alt="Hand-drawn early maps: the food system as a chain of stages, and a first circular sketch of the cake" width={1269} height={1430}>First sketches: the supply chain as a line, then as rings.</Figure>
              <Figure name="gc-wall" alt="A pin board of research summaries headed Why adulteration happens and Food prevention" width={1400} height={776}>Research summaries pinned up beside an early causal sketch.</Figure>
            </div>
            <div className="cs-rows" style={{ marginTop: "40px" }}>
              <div className="cs-row">
                <p className="cs-row-lead">The recipe card</p>
                <p className="cs-row-text">Stakeholders as ingredients, types and methods of adulteration, the history as directions, and stats for nerds.</p>
              </div>
              <div className="cs-row">
                <p className="cs-row-lead">Three tiers</p>
                <p className="cs-row-text">Primary production; processing and manufacturing; packaging, storage and distribution, with lines tracing who touches what.</p>
              </div>
              <div className="cs-row">
                <p className="cs-row-lead">The plate</p>
                <p className="cs-row-text">Eight outside forces: globalisation, government institutions, testing labs, education, production technology, social and cultural factors, news and media, consumer awareness.</p>
              </div>
              <div className="cs-row">
                <p className="cs-row-lead">Five slices</p>
                <p className="cs-row-text">Who pays: market and economy, regulators, producers and vendors, society, and health and the environment.</p>
              </div>
              <div className="cs-row">
                <p className="cs-row-lead">On the side</p>
                <p className="cs-row-text">Intentional and unintentional adulteration, the SDGs it undermines (2, 3, 6 and 12), and how Indian food law evolved into the FSSAI.</p>
              </div>
            </div>
            <div className="stack-sm" style={{ marginTop: "32px", display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "16px", alignItems: "start" }}>
              <Figure name="gc-recipe" alt="The recipe card: stakeholder rings as ingredients, types and methods of adulteration, and a history timeline as directions" width={1400} height={1900}>The recipe card.</Figure>
              <Figure name="gc-slices" alt="Five cake slices on plates, labelled market and economy, regulatory and government, producers vendors and farmers, social impacts, and health and environmental impacts" width={1400} height={1727}>The five slices of impact.</Figure>
              <Figure name="gc-regs" alt="A flowchart of the evolution of food safety regulations in India, ending with the FSSAI" width={1120} height={2171}>How Indian food law evolved.</Figure>
            </div>
            <figure style={{ margin: "32px 0 0" }}>
              <Shot name="gc-cake" alt="The cake: three tiers of the supply chain on a plate divided into outside forces, with lines connecting stakeholders across tiers" loading="lazy" decoding="async" width={1400} height={1101} style={{ display: "block", width: "100%", height: "auto", borderRadius: "14px", border: "1px solid var(--line)", background: "#FFFFFF", cursor: "zoom-in" }} />
              <figcaption style={{ marginTop: "10px", fontSize: "14px", lineHeight: "1.5", color: "var(--ink2)" }}>The centrepiece. Lines trace how stakeholders connect across the tiers and the plate.</figcaption>
            </figure>
            <blockquote style={{ margin: "32px 0 0", padding: "2px 0 2px 24px", borderLeft: "3px solid var(--accent)", fontSize: "20px", lineHeight: "1.5", color: "var(--ink)" }}>
              “This Giga-cake is one that everyone takes a bite of, whether they know it or not. The goal isn’t to stop eating, but to understand what goes into the batter, who stirs it, and how we can bake a fairer, safer food system together.”
              <span style={{ display: "block", marginTop: "10px", fontFamily: "'JetBrains Mono', ui-monospace, monospace", fontSize: "12px", letterSpacing: "0.06em", textTransform: "uppercase", color: "var(--ink3)" }}>Chef’s note, on the map</span>
            </blockquote>
          </section>
          <section className="case-section" id="leverage">
            <p className="eyebrow">10 · Leverage points</p>
            <h2 className="section-title h2-sm">Push where a small change moves the whole cake.</h2>
            <p className="body-lead">Donella Meadows’ leverage points gave us a test for every idea on the affinity wall: does it change how information flows, what the system is for, or what people believe?</p>
            <CaseGrid cols={3}>
              <CaseCol lead tag="Information flows" accentTag title="Make test results visible" text="Who knows what, and when. The cheapest and most direct lever." />
              <CaseCol tag="System goals" title="Profit balanced with health" text="Reward compliance instead of only punishing failure." />
              <CaseCol tag="Mental models" title="“They won’t know” stops being true" text="The belief at the bottom of the iceberg." />
            </CaseGrid>
            <figure style={{ margin: "36px 0 0" }}>
              <Shot name="gc-affinity" alt="The affinity wall: sticky notes and printed findings clustered on a pin board" loading="lazy" decoding="async" width={1400} height={646} style={{ display: "block", width: "100%", height: "auto", borderRadius: "14px", border: "1px solid var(--line)", background: "#FFFFFF", cursor: "zoom-in" }} />
              <figcaption style={{ marginTop: "10px", fontSize: "14px", lineHeight: "1.5", color: "var(--ink2)" }}>The affinity wall the three briefs came out of.</figcaption>
            </figure>
          </section>
          <section className="case-section" id="briefs">
            <p className="eyebrow">11 · Briefs</p>
            <h2 className="section-title h2-sm">Three briefs: the shopper, the inspector, the label.</h2>
            <div className="cs-rows" style={{ marginTop: "28px" }}>
              <div className="cs-row">
                <p className="cs-row-lead">
                  <span className="tag-accent" style={{ display: "block", marginBottom: "6px" }}>Brief 01 · Consumers</span>
                  A game that teaches children to spot adulteration
                </p>
                <p className="cs-row-text">People don’t know how to recognise or avoid adulterated food. Games build retention through consequence and repetition, and children carry what they learn home.</p>
              </div>
              <div className="cs-row">
                <p className="cs-row-lead">
                  <span className="tag-accent" style={{ display: "block", marginBottom: "6px" }}>Brief 02 · Regulators</span>
                  A smart inspection and vendor mapping system
                </p>
                <p className="cs-row-text">Street food runs largely outside formal regulation, with fragmented data and too few officers. Digital inspection moves the FSSAI from reactive enforcement toward prediction.</p>
              </div>
              <div className="cs-row">
                <p className="cs-row-lead">
                  <span className="tag-accent" style={{ display: "block", marginBottom: "6px" }}>Brief 03 · The label</span>
                  A standard, verifiable food label
                </p>
                <p className="cs-row-text">Vague claims, non-standard units and clutter push shoppers to judge by brand or price. A clear label makes adulteration harder to hide behind marketing.</p>
              </div>
            </div>
            <CaseGrid cols={3}>
              <Flow title="The game" steps={["Navigate seasonal maps of fruit and vegetables", "Use clues and in-game tests to spot adulterants", "Feel the consequence of eating adulterated items", "Battle adversaries that stand for economic and environmental causes"]} />
              <Flow title="The inspection system" steps={["Officers and consumers log hygiene scores with photos", "A GIS dashboard maps vendor density, trends and high-risk zones", "Vendors get automated nudges to fix issues or renew licences"]} />
              <Flow title="The label" steps={["One uniform layout for easy comparison", "A transparency bar: FSSAI ID, colour-coded purity seal, QR to test data", "Standard units, and no vague claims like “pure” or “natural”"]} />
            </CaseGrid>
            <figure style={{ margin: "36px 0 0" }}>
              <Shot name="gc-briefs" alt="The interventions page of the Giga Cake: three briefs with problem statements, solutions and reasoning" loading="lazy" decoding="async" width={1400} height={1767} style={{ display: "block", width: "100%", maxWidth: "560px", height: "auto", borderRadius: "14px", border: "1px solid var(--line)", background: "#FFFFFF", cursor: "zoom-in" }} />
              <figcaption style={{ marginTop: "10px", fontSize: "14px", lineHeight: "1.5", color: "var(--ink2)" }}>The briefs as they sit on the map, drawn as the last page of a notebook.</figcaption>
            </figure>
          </section>
          <section className="case-section" id="tradeoffs">
            <p className="eyebrow">12 · Trade-offs</p>
            <h2 className="section-title h2-sm">What each yes cost.</h2>
            <div style={{ marginTop: "28px", display: "flex", flexDirection: "column", gap: "12px" }}>
              <div className="cell-grid stack-sm">
                <div className="cell">
                  <p className="tag-accent">Yes</p>
                  <p style={{ margin: "8px 0 0", fontSize: "17px", lineHeight: "1.4" }}>A cake, so anyone can read the map.</p>
                </div>
                <div className="cell">
                  <p className="tag">But</p>
                  <p className="body-sm-gap">The metaphor sets the reading order. The feedback loops had to be drawn over it as lines rather than built into its shape.</p>
                </div>
              </div>
              <div className="cell-grid stack-sm">
                <div className="cell">
                  <p className="tag-accent">Yes</p>
                  <p style={{ margin: "8px 0 0", fontSize: "17px", lineHeight: "1.4" }}>Three briefs, not one big solution.</p>
                </div>
                <div className="cell">
                  <p className="tag">But</p>
                  <p className="body-sm-gap">None works alone. Awareness without inspection is exactly the burden-shifting the archetypes warned us about.</p>
                </div>
              </div>
              <div className="cell-grid stack-sm">
                <div className="cell">
                  <p className="tag-accent">Yes</p>
                  <p style={{ margin: "8px 0 0", fontSize: "17px", lineHeight: "1.4" }}>Teach children, through a game.</p>
                </div>
                <div className="cell">
                  <p className="tag">But</p>
                  <p className="body-sm-gap">A slower payoff. It bets on children carrying what they learn back to the family kitchen.</p>
                </div>
              </div>
              <div className="cell-grid stack-sm">
                <div className="cell">
                  <p className="tag-accent">Yes</p>
                  <p style={{ margin: "8px 0 0", fontSize: "17px", lineHeight: "1.4" }}>Digital oversight of street vendors.</p>
                </div>
                <div className="cell">
                  <p className="tag">But</p>
                  <p className="body-sm-gap">Only works if vendors trust it. Clear notifications had to read as help to comply, not a new way to be caught.</p>
                </div>
              </div>
            </div>
          </section>
          <section id="outcome" style={{ marginTop: "112px", paddingBottom: "120px" }}>
            <p className="eyebrow">13 · Outcome and reflection</p>
            <h2 className="section-title h2-sm">One map that made the system arguable, and three places to act.</h2>
            <CaseGrid cols={3}>
              <Stat value="18" note="stakeholder groups on one surface, across three rings" />
              <Stat value="3" note="briefs at three leverage points: shopper, inspector, label" />
              <Stat value="1" note="weekly student blog, Swadisht Scam, linked from the map by QR" />
            </CaseGrid>
            <figure style={{ margin: "40px 0 0" }}>
              <Shot name="gc-crit" alt="The final review: the team’s maps pinned on boards, with reviewers and students in the studio" loading="lazy" decoding="async" width={1400} height={1050} style={{ display: "block", width: "100%", height: "auto", borderRadius: "14px", border: "1px solid var(--line)", background: "#FFFFFF", cursor: "zoom-in" }} />
              <figcaption style={{ marginTop: "10px", fontSize: "14px", lineHeight: "1.5", color: "var(--ink2)" }}>The research walls and the cake, up in the studio.</figcaption>
            </figure>
            <p style={{ margin: "24px 0 0", fontSize: "18px", lineHeight: "1.65", color: "var(--ink2)", maxWidth: "62ch" }}>The tests already exist; the research kept showing that people barely know them. What was missing was never detection on its own. It was information reaching the people who could act on it.</p>
            <p style={{ margin: "16px 0 0", fontSize: "18px", lineHeight: "1.65", color: "var(--ink2)", maxWidth: "62ch" }}>The natural next steps: a larger survey beyond campus, working with food safety officials on the inspection brief, and testing the game with children.</p>
            <div style={{ marginTop: "64px", paddingTop: "32px", borderTop: "1px solid var(--line)", display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "16px" }}>
              <p style={{ margin: "0", fontSize: "22px" }}>The lesson: you can’t test your way out of a system that rewards adulteration.</p>
              <HashLink to="connx-process" style={{ display: "inline-flex", alignItems: "center", minHeight: "48px", padding: "0 24px", borderRadius: "999px", background: "var(--ink)", color: "var(--on-ink)", textDecoration: "none", fontSize: "16px" }}>Next: CONNX →</HashLink>
            </div>
          </section>
        </main>
      </div>
    </div>
  </>;
}
