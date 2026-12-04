import type { ReactNode } from 'react'
import { CaseGrid, Stat } from '../components/case/CaseGrid'
import { OptionCard } from '../components/case/OptionCard'
import { HashLink } from '../components/HashLink'
import { Shot } from '../components/Shot'
import { useLensView } from '../context/SiteContext'

/** Screen with a caption, sized for a three-up row. */
interface FigureProps {
  name: string
  alt: string
  width: number
  height: number
  children: ReactNode
}

function Figure({ name, alt, width, height, children }: FigureProps) {
  return (
    <figure style={{ margin: "0" }}>
      <Shot name={name} alt={alt} loading="lazy" decoding="async" width={width} height={height} style={{ display: "block", width: "100%", height: "auto", borderRadius: "14px", border: "1px solid var(--line)", background: "#FFFFFF", cursor: "zoom-in" }} />
      <figcaption style={{ marginTop: "12px", fontSize: "15px", lineHeight: "1.5", color: "var(--ink2)" }}>{children}</figcaption>
    </figure>
  )
}
export default function GigaCake() {
  const v = useLensView()
  return <>
    <div className="page">
      <header style={{ borderBottom: "1px solid var(--line)" }}>
        <div className="header-bar gutter wrap">
          <HashLink to="home" style={{ display: "inline-flex", alignItems: "center", minHeight: "44px", fontSize: "15px", textDecoration: "none", color: "var(--ink2)" }}>← Koushik Bandaru</HashLink>
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <span className="label">Reading as</span>
            <div role="group" aria-label="Choose your view" style={{ display: "flex", padding: "4px", border: "1px solid var(--line2)", borderRadius: "999px", background: "var(--surface)" }}>
              <button onClick={v.setRec} aria-pressed={v.isRec} style={v.recBtn} type="button">Recruiter</button>
              <HashLink to="gigacake-process" style={{ display: "inline-flex", alignItems: "center", minHeight: "36px", padding: "0 16px", borderRadius: "999px", fontSize: "14px", fontWeight: "500", textDecoration: "none", color: "var(--ink2)" }}>Designer</HashLink>
            </div>
          </div>
        </div>
      </header>
      <section className="gutter wrap" style={{ maxWidth: "1240px", margin: "0 auto", padding: "80px 32px 48px" }}>
        <p className="eyebrow">Case study 03 · Systems design · Public health</p>
        <h1 style={{ margin: "18px 0 0", fontSize: "clamp(56px, 8vw, 120px)", lineHeight: "0.95", letterSpacing: "-0.045em", fontWeight: "500" }}>Giga Cake</h1>
        <p style={{ margin: "28px 0 0", maxWidth: "30ch", fontSize: "clamp(24px, 2.4vw, 34px)", lineHeight: "1.25", letterSpacing: "-0.015em" }}>
          Food adulteration isn’t one dishonest vendor.
          {" "}
          <span style={{ color: "var(--ink3)" }}>It’s a recipe the whole system follows.</span>
        </p>
      </section>
      <section className="gutter wrap" style={{ maxWidth: "1240px", margin: "0 auto", padding: "0 32px" }}>
        {v.showSummary && <>
            <div style={{ borderRadius: "16px", background: "var(--surface)", border: "1px solid var(--line)", padding: "32px", display: "flex", flexWrap: "wrap", gap: "24px 48px" }}>
              <div style={{ flex: "1 1 100%", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "16px" }}>
                <p style={{ margin: "0", fontFamily: "'JetBrains Mono', ui-monospace, monospace", fontSize: "12px", letterSpacing: "0.06em", textTransform: "uppercase", color: "var(--accent)" }}>The 30-second summary</p>
                {v.isDes && <>
                    <button onClick={v.toggleSummary} type="button" style={{ minHeight: "44px", padding: "0 16px", borderRadius: "999px", border: "1px solid var(--line3)", background: "transparent", fontFamily: "inherit", fontSize: "14px", color: "var(--ink)", cursor: "pointer" }}>Hide summary</button>
                  </>}
              </div>
              <dl className="stack-sm" style={{ flex: "1 1 100%", margin: "0", display: "grid", gridTemplateColumns: "repeat(5, minmax(0, 1fr))", gap: "24px" }}>
                <div>
                  <dt className="label">Problem</dt>
                  <dd className="meta-value">Adulteration persists in India despite laws, labs and tests that already exist.</dd>
                </div>
                <div>
                  <dt className="label">My role</dt>
                  <dd className="meta-value">Systems designer in a four-person team.</dd>
                </div>
                <div>
                  <dt className="label">What we did</dt>
                  <dd className="meta-value">80+ stakeholder interviews, surveys and desk research, mapped as one system.</dd>
                </div>
                <div>
                  <dt className="label">Outcome</dt>
                  <dd className="meta-value">The Giga Cake map, three intervention briefs and a student-led blog.</dd>
                </div>
                <div>
                  <dt className="label">Timeline</dt>
                  <dd className="meta-value">Sep to Oct 2025 · team of four</dd>
                </div>
              </dl>
              {v.isRec && <>
                  <HashLink to="outcome" style={{ display: "inline-flex", alignItems: "center", minHeight: "44px", fontSize: "15px", color: "var(--accent)", textDecoration: "none" }}>Skip to the outcome →</HashLink>
                </>}
            </div>
          </>}
        {v.hideSummary && <>
            <div style={{ borderRadius: "999px", background: "var(--surface)", border: "1px solid var(--line)", padding: "8px 8px 8px 24px", display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "12px" }}>
              <p style={{ margin: "0", fontSize: "16px", color: "var(--ink2)" }}>Team of four · Woxsen University · Systems design · Giga map</p>
              <button onClick={v.toggleSummary} type="button" style={{ minHeight: "44px", padding: "0 18px", borderRadius: "999px", border: "0", background: "var(--ink)", fontFamily: "inherit", fontSize: "14px", color: "var(--on-ink)", cursor: "pointer" }}>Show summary</button>
            </div>
          </>}
      </section>
      <section className="gutter wrap" style={{ maxWidth: "1240px", margin: "0 auto", padding: "40px 32px 0" }}>
        <figure style={{ margin: "0" }}>
          <Shot name="gc-map" alt="The Food Adulteration Giga Cake: a recipe card of stakeholders and history on the left, a three-tier cake of the supply chain on a plate of outside forces in the centre, five slices of impact, the evolution of Indian food law, and three intervention briefs on the right" decoding="async" width={2400} height={651} style={{ display: "block", width: "100%", height: "auto", borderRadius: "20px", border: "1px solid var(--line)", background: "#FFFFFF", cursor: "zoom-in" }} />
          <figcaption style={{ marginTop: "12px", fontSize: "14px", lineHeight: "1.5", color: "var(--ink3)" }}>The Giga Cake, read left to right: recipe, cake, slices, regulation, interventions. Click to open it at full size.</figcaption>
        </figure>
      </section>
      <div className="gutter wrap" style={{ maxWidth: "1240px", margin: "0 auto", padding: "88px 32px 0", display: "flex", flexWrap: "wrap", gap: "48px 80px", alignItems: "flex-start" }}>
        <nav aria-label="Case study sections" style={{ flex: "1 1 180px", maxWidth: "220px" }}>
          <p style={{ margin: "0 0 12px", fontFamily: "'JetBrains Mono', ui-monospace, monospace", fontSize: "12px", letterSpacing: "0.06em", textTransform: "uppercase", color: "var(--ink3)" }}>On this page</p>
          <ol style={{ margin: "0", padding: "0", listStyle: "none", display: "flex", flexDirection: "column", borderLeft: "1px solid var(--line)" }}>
            <li>
              <HashLink to="situation" style={{ display: "flex", alignItems: "center", minHeight: "40px", paddingLeft: "16px", marginLeft: "-1px", borderLeft: "2px solid var(--ink)", fontSize: "15px", textDecoration: "none", color: "var(--ink)" }}>Situation</HashLink>
            </li>
            <li>
              <HashLink className="toc-link-lg" to="research">Research</HashLink>
            </li>
            <li>
              <HashLink className="toc-link-lg" to="decision">The decision</HashLink>
            </li>
            <li>
              <HashLink className="toc-link-lg" to="tradeoffs">Trade-offs</HashLink>
            </li>
            <li>
              <HashLink className="toc-link-lg" to="solution">Solution</HashLink>
            </li>
            <li>
              <HashLink className="toc-link-lg" to="outcome">Outcome</HashLink>
            </li>
          </ol>
        </nav>
        <main style={{ flex: "999 1 640px", minWidth: "0", maxWidth: "860px" }}>
          <section id="situation">
            <p className="eyebrow">01 · Situation</p>
            <h2 className="section-title h2-sm">India already has the laws, the labs and the home tests.</h2>
            <p className="body-lead">The FSSAI sets the standards, runs the labs and publishes DART, a book of more than 50 do-it-yourself tests for milk, oils, grains and spices. Adulteration carries on anyway. Our systems design brief was to work out why, and where a designer could actually move it.</p>
            <div style={{ marginTop: "32px", padding: "28px", borderRadius: "14px", background: "var(--surface)", border: "1px solid var(--line)", display: "flex", flexWrap: "wrap", gap: "24px 40px" }}>
              <div style={{ flex: "1 1 220px" }}>
                <p className="tag">Mapping for</p>
                <p style={{ margin: "10px 0 0", fontSize: "26px", letterSpacing: "-0.015em" }}>Three readers</p>
                <p style={{ margin: "6px 0 0", fontSize: "15px", lineHeight: "1.5", color: "var(--ink2)" }}>One map, read by officials, newcomers and the public</p>
              </div>
              <div className="stack-sm" style={{ flex: "2 1 340px", display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "16px" }}>
                <div>
                  <p style={{ margin: "0", fontSize: "15px" }}>Officials</p>
                  <p style={{ margin: "6px 0 0", fontSize: "14px", lineHeight: "1.5", color: "var(--ink2)" }}>See the weak links and where coordination breaks.</p>
                </div>
                <div>
                  <p style={{ margin: "0", fontSize: "15px" }}>Newcomers</p>
                  <p style={{ margin: "6px 0 0", fontSize: "14px", lineHeight: "1.5", color: "var(--ink2)" }}>Find who does what, and who to contact.</p>
                </div>
                <div>
                  <p style={{ margin: "0", fontSize: "15px" }}>The public</p>
                  <p style={{ margin: "6px 0 0", fontSize: "14px", lineHeight: "1.5", color: "var(--ink2)" }}>Understand why it persists, and where they can act.</p>
                </div>
              </div>
            </div>
          </section>
          <section id="research" style={{ marginTop: "96px" }}>
            <p className="eyebrow">02 · Research</p>
            <h2 className="section-title h2-sm">People know about the water in the milk. Not the dye in the turmeric.</h2>
            {v.isDes && <>
                <p className="body-lead">Surveys of students, staff and families, interviews with the head of Food & Beverage on campus and with stakeholders across the chain, and desk research from Kautilya’s Arthashastra to the 2015 Maggi recall.</p>
              </>}
            <CaseGrid cols={3}>
              <Stat lead value="80+" note="interviews with stakeholders at different levels of the food system" />
              <Stat value="50+" note="FSSAI home tests in DART, yet most people we asked barely knew them" />
              <Stat value="3" note="staples where adulteration went unrecognised: spices, rice and pulses" />
            </CaseGrid>
            {v.isDes && <>
                <div className="cs-visuals">
                  <figure className="cs-photo">
                    <Shot name="gc-interview" alt="Two team members sitting on the floor during an interview about food adulteration" loading="lazy" decoding="async" width={1400} height={788} />
                  </figure>
                  <figure className="cs-photo">
                    <Shot name="gc-affinity" alt="The affinity wall: sticky notes and printed findings clustered on a pin board" loading="lazy" decoding="async" width={1400} height={646} />
                  </figure>
                </div>
                <p style={{ margin: "16px 0 0", fontSize: "15px", lineHeight: "1.55", color: "var(--ink2)" }}>Interviews on campus, then every finding pinned and clustered on one wall.</p>
              </>}
          </section>
          <section id="decision" style={{ marginTop: "96px" }}>
            <p className="eyebrow">03 · The decision</p>
            <h2 className="section-title h2-sm">Map the whole system before choosing where to push.</h2>
            <p className="body-lead">The obvious responses each treat one symptom. Systems thinking gave us names for why they stall, so we mapped first and picked leverage points second.</p>
            <CaseGrid cols={2} className="cs-options">
              <OptionCard label="Route A" status="rejected" title="Heavier fines and more raids">A “fix that fails”: offences dip, then corruption adapts and adulteration returns more sophisticated.</OptionCard>
              <OptionCard label="Route B" status="folded" title="A consumer awareness campaign">Alone, it “shifts the burden” onto shoppers while enforcement stays weak. Kept as one of three briefs, not the answer.</OptionCard>
              <OptionCard label="Route C" status="chosen" title="A giga map of the whole system">Stakeholders, supply chain, outside forces and impacts on one surface, so the weak links show themselves.</OptionCard>
              <OptionCard label="Route D" status="chosen" statusText="Chosen as its follow-through" title="Three briefs at three leverage points">One for consumers, one for regulators, one for the label between them. Each one changes how information flows.</OptionCard>
            </CaseGrid>
          </section>
          {v.isDes && <>
              <section id="tradeoffs" style={{ marginTop: "96px" }}>
                <p className="eyebrow">04 · Trade-offs</p>
                <h2 className="section-title h2-sm">What each yes cost.</h2>
                <div style={{ marginTop: "32px", display: "flex", flexDirection: "column", gap: "12px" }}>
                  <div className="cell-grid stack-sm">
                    <div className="cell">
                      <p className="tag-accent">Yes</p>
                      <p style={{ margin: "8px 0 0", fontSize: "17px", lineHeight: "1.4" }}>A cake, so anyone can read the map.</p>
                    </div>
                    <div className="cell">
                      <p className="tag">But</p>
                      <p className="body-sm-gap">The metaphor sets the reading order. The feedback loops had to be drawn over it as lines, not built into it.</p>
                    </div>
                  </div>
                  <div className="cell-grid stack-sm">
                    <div className="cell">
                      <p className="tag-accent">Yes</p>
                      <p style={{ margin: "8px 0 0", fontSize: "17px", lineHeight: "1.4" }}>Three briefs, not one big solution.</p>
                    </div>
                    <div className="cell">
                      <p className="tag">But</p>
                      <p className="body-sm-gap">None of them works alone. Awareness without inspection is the burden-shifting we set out to avoid.</p>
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
                </div>
              </section>
            </>}
          <section id="solution" style={{ marginTop: "96px" }}>
            <p className="eyebrow">05 · Solution</p>
            <h2 className="section-title h2-sm">A recipe, a cake, its slices, and what to change.</h2>
            <div className="stack-sm" style={{ marginTop: "32px", display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "16px", alignItems: "start" }}>
              <Figure name="gc-recipe" alt="The recipe card: stakeholder rings as ingredients, types and methods of adulteration, and a history timeline as directions" width={1400} height={1900}>The recipe: stakeholders as ingredients, history as the directions.</Figure>
              <Figure name="gc-cake" alt="The cake: three tiers of the supply chain on a plate divided into outside forces, with lines connecting stakeholders across tiers" width={1400} height={1101}>The cake: three tiers of supply chain on a plate of outside forces.</Figure>
              <Figure name="gc-briefs" alt="The interventions page: three briefs with problem statements and solutions" width={1400} height={1767}>The interventions: three briefs, each with its reasoning.</Figure>
            </div>
          </section>
          <section id="outcome" style={{ marginTop: "96px", paddingBottom: "120px" }}>
            <p className="eyebrow">06 · Outcome</p>
            <h2 className="section-title h2-sm">One map that made the system arguable, and three places to act.</h2>
            <div className="stack-sm" style={{ marginTop: "32px", display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "12px" }}>
              <div className="card">
                <p className="stat">1</p>
                <p style={{ margin: "10px 0 0", fontSize: "15px", lineHeight: "1.5", color: "var(--ink2)" }}>giga map linking 18 stakeholder groups, 3 supply-chain stages and 5 impacts</p>
              </div>
              <div className="card">
                <p className="stat">3</p>
                <p style={{ margin: "10px 0 0", fontSize: "15px", lineHeight: "1.5", color: "var(--ink2)" }}>briefs: a children’s game, a vendor inspection system, a transparent label</p>
              </div>
              <div className="card">
                <p className="stat">1</p>
                <p style={{ margin: "10px 0 0", fontSize: "15px", lineHeight: "1.5", color: "var(--ink2)" }}>weekly student-led blog, Swadisht Scam, linked from the map by QR code</p>
              </div>
            </div>
            <div style={{ marginTop: "64px", paddingTop: "32px", borderTop: "1px solid var(--line)", display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "16px" }}>
              <p style={{ margin: "0", fontSize: "22px" }}>The lesson: you can’t test your way out of a system that rewards adulteration.</p>
              <HashLink to="gigacake-process" style={{ display: "inline-flex", alignItems: "center", minHeight: "48px", padding: "0 24px", borderRadius: "999px", background: "var(--ink)", color: "var(--on-ink)", textDecoration: "none", fontSize: "16px" }}>Read the full process →</HashLink>
            </div>
          </section>
        </main>
      </div>
    </div>
  </>;
}
