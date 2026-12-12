import type { CSSProperties } from "react"
import { CaseGrid, Stat } from "../components/case/CaseGrid"
import { OptionCard } from "../components/case/OptionCard"
import { Phone } from "../components/case/Phone"
import { HashLink } from "../components/HashLink"
import { PrototypeButton } from "../components/PrototypeButton"
import { Shot } from "../components/Shot"
import { useLensView } from "../context/SiteContext"
import { NextCaseLink } from "../components/case/NextCaseLink"
import { caseNumber } from "../data/caseStudies"

/** Sets the column count read by the .cs-phones grid. */
const cols = (n: number) => ({ "--cs-cols": n }) as CSSProperties

export default function Spacez() {
  const v = useLensView()
  return (
    <>
      <div className="page">
        <header style={{ borderBottom: "1px solid var(--line)" }}>
          <div className="header-bar gutter wrap">
            <HashLink to="home" style={{ display: "inline-flex", alignItems: "center", minHeight: "44px", fontSize: "15px", textDecoration: "none", color: "var(--ink2)" }}>
              ← Koushik Bandaru
            </HashLink>
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <span className="label">Reading as</span>
              <div role="group" aria-label="Choose your view" style={{ display: "flex", padding: "4px", border: "1px solid var(--line2)", borderRadius: "999px", background: "var(--surface)" }}>
                <button onClick={v.setRec} aria-pressed={v.isRec} style={v.recBtn} type="button">
                  Recruiter
                </button>
                <HashLink to="spacez-process" style={{ display: "inline-flex", alignItems: "center", minHeight: "36px", padding: "0 16px", borderRadius: "999px", fontSize: "14px", fontWeight: "500", textDecoration: "none", color: "var(--ink2)" }}>
                  Designer
                </HashLink>
              </div>
            </div>
          </div>
        </header>
        <section className="gutter wrap" style={{ maxWidth: "1240px", margin: "0 auto", padding: "80px 32px 48px" }}>
          <p className="eyebrow">Case study {caseNumber("spacez")} · Product design · Travel · Mobile</p>
          <h1 style={{ margin: "18px 0 0", fontSize: "clamp(56px, 8vw, 120px)", lineHeight: "0.95", letterSpacing: "-0.045em", fontWeight: "500" }}>Spacez</h1>
          <p style={{ margin: "28px 0 0", maxWidth: "30ch", fontSize: "clamp(24px, 2.4vw, 34px)", lineHeight: "1.25", letterSpacing: "-0.015em" }}>
            Eight friends. One villa. Zero screenshots. <span style={{ color: "var(--ink3)" }}>Group trips that decide from one live list, without leaving WhatsApp.</span>
          </p>
        </section>
        <section className="gutter wrap" style={{ maxWidth: "1240px", margin: "0 auto", padding: "0 32px" }}>
          {v.showSummary && (
            <>
              <div style={{ borderRadius: "16px", background: "var(--surface)", border: "1px solid var(--line)", padding: "32px", display: "flex", flexWrap: "wrap", gap: "24px 48px" }}>
                <div style={{ flex: "1 1 100%", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "16px" }}>
                  <p style={{ margin: "0", fontFamily: "'JetBrains Mono', ui-monospace, monospace", fontSize: "12px", letterSpacing: "0.06em", textTransform: "uppercase", color: "var(--accent)" }}>The 30-second summary</p>
                  {v.isDes && (
                    <>
                      <button onClick={v.toggleSummary} type="button" style={{ minHeight: "44px", padding: "0 16px", borderRadius: "999px", border: "1px solid var(--line3)", background: "transparent", fontFamily: "inherit", fontSize: "14px", color: "var(--ink)", cursor: "pointer" }}>
                        Hide summary
                      </button>
                    </>
                  )}
                </div>
                <dl className="stack-sm" style={{ flex: "1 1 100%", margin: "0", display: "grid", gridTemplateColumns: "repeat(5, minmax(0, 1fr))", gap: "24px" }}>
                  <div>
                    <dt className="label">Problem</dt>
                    <dd className="meta-value">Groups pick villas in WhatsApp from screenshots with prices that are already wrong.</dd>
                  </div>
                  <div>
                    <dt className="label">My role</dt>
                    <dd className="meta-value">Sole product designer, on an Associate Product Designer assignment.</dd>
                  </div>
                  <div>
                    <dt className="label">What I did</dt>
                    <dd className="meta-value">Reframed the brief, weighed 13 ideas, designed the flow and a clickable prototype.</dd>
                  </div>
                  <div>
                    <dt className="label">Outcome</dt>
                    <dd className="meta-value">A WhatsApp-first group trip flow with a designed sell-out recovery. Concept, not shipped.</dd>
                  </div>
                  <div>
                    <dt className="label">Timeline</dt>
                    <dd className="meta-value">December 2026 · solo</dd>
                  </div>
                </dl>
                {v.isRec && (
                  <>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "8px 24px" }}>
                      <HashLink to="outcome" style={{ display: "inline-flex", alignItems: "center", minHeight: "44px", fontSize: "15px", color: "var(--accent)", textDecoration: "none" }}>
                        Skip to the outcome →
                      </HashLink>
                      <PrototypeButton src="spacez-prototype.html" title="Spacez group trips clickable prototype" style={{ display: "inline-flex", alignItems: "center", minHeight: "44px", fontSize: "15px", color: "var(--accent)", textDecoration: "none" }}>
                        Play the prototype →
                      </PrototypeButton>
                    </div>
                  </>
                )}
              </div>
            </>
          )}
          {v.hideSummary && (
            <>
              <div style={{ borderRadius: "999px", background: "var(--surface)", border: "1px solid var(--line)", padding: "8px 8px 8px 24px", display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "12px" }}>
                <p style={{ margin: "0", fontSize: "16px", color: "var(--ink2)" }}>Solo · Spacez assignment · Mobile app · Clickable prototype</p>
                <button onClick={v.toggleSummary} type="button" style={{ minHeight: "44px", padding: "0 18px", borderRadius: "999px", border: "0", background: "var(--ink)", fontFamily: "inherit", fontSize: "14px", color: "var(--on-ink)", cursor: "pointer" }}>
                  Show summary
                </button>
              </div>
            </>
          )}
        </section>
        <section className="gutter wrap" style={{ maxWidth: "1240px", margin: "0 auto", padding: "40px 32px 0" }}>
          <figure style={{ margin: "0" }}>
            <Shot
              name="sz-hero"
              alt="Three Spacez screens: a friend’s browser view of the trip, the organiser’s live group trip with votes and per-person prices, and the sheet that appears when the group’s favourite villa sells out"
              decoding="async"
              width={2400}
              height={1500}
              style={{ display: "block", width: "100%", height: "auto", borderRadius: "20px", border: "1px solid var(--line)", background: "#F3E9E1", cursor: "zoom-in" }}
            />
            <figcaption style={{ marginTop: "12px", fontSize: "14px", lineHeight: "1.5", color: "var(--ink3)" }}>A friend votes from the link, the organiser sees where the group stands, and the sell-out has a way forward.</figcaption>
          </figure>
        </section>
        <div className="gutter wrap" style={{ maxWidth: "1240px", margin: "0 auto", padding: "88px 32px 0", display: "flex", flexWrap: "wrap", gap: "48px 80px", alignItems: "flex-start" }}>
          <nav aria-label="Case study sections" style={{ flex: "1 1 180px", maxWidth: "220px" }}>
            <p style={{ margin: "0 0 12px", fontFamily: "'JetBrains Mono', ui-monospace, monospace", fontSize: "12px", letterSpacing: "0.06em", textTransform: "uppercase", color: "var(--ink3)" }}>On this page</p>
            <ol style={{ margin: "0", padding: "0", listStyle: "none", display: "flex", flexDirection: "column", borderLeft: "1px solid var(--line)" }}>
              <li>
                <HashLink to="situation" style={{ display: "flex", alignItems: "center", minHeight: "40px", paddingLeft: "16px", marginLeft: "-1px", borderLeft: "2px solid var(--ink)", fontSize: "15px", textDecoration: "none", color: "var(--ink)" }}>
                  Situation
                </HashLink>
              </li>
              <li>
                <HashLink className="toc-link-lg" to="problem">
                  The problem
                </HashLink>
              </li>
              <li>
                <HashLink className="toc-link-lg" to="decision">
                  The decision
                </HashLink>
              </li>
              <li>
                <HashLink className="toc-link-lg" to="tradeoffs">
                  Trade-offs
                </HashLink>
              </li>
              <li>
                <HashLink className="toc-link-lg" to="solution">
                  Solution
                </HashLink>
              </li>
              <li>
                <HashLink className="toc-link-lg" to="outcome">
                  Outcome
                </HashLink>
              </li>
            </ol>
          </nav>
          <main style={{ flex: "999 1 640px", minWidth: "0", maxWidth: "860px" }}>
            <section id="situation">
              <p className="eyebrow">01 · Situation</p>
              <h2 className="section-title h2-sm">Three problems on the table. I picked the one with the most at stake.</h2>
              <p className="body-lead">Spacez rents villas, and most of its bookings are groups. The assignment offered three briefs: shared wishlists for groups, a referral code nobody uses, or a problem of my own. I took the group one. It’s where the revenue is, and it has real failure built in: prices move with dates and headcount, and villas sell out mid-decision.</p>
              <div style={{ marginTop: "32px", padding: "28px", borderRadius: "14px", background: "var(--surface)", border: "1px solid var(--line)", display: "flex", flexWrap: "wrap", gap: "24px 40px" }}>
                <div style={{ flex: "1 1 220px" }}>
                  <p className="tag">Designing for</p>
                  <p style={{ margin: "10px 0 0", fontSize: "26px", letterSpacing: "-0.015em" }}>Every trip</p>
                  <p style={{ margin: "6px 0 0", fontSize: "15px", lineHeight: "1.5", color: "var(--ink2)" }}>Two kinds of people, and a business in the middle</p>
                </div>
                <div className="stack-sm" style={{ flex: "2 1 340px", display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "16px" }}>
                  <div>
                    <p style={{ margin: "0", fontSize: "15px" }}>The organiser</p>
                    <p style={{ margin: "6px 0 0", fontSize: "14px", lineHeight: "1.5", color: "var(--ink2)" }}>One per trip, has the app. Wants agreement without doing all the chasing.</p>
                  </div>
                  <div>
                    <p style={{ margin: "0", fontSize: "15px" }}>The friends</p>
                    <p style={{ margin: "6px 0 0", fontSize: "14px", lineHeight: "1.5", color: "var(--ink2)" }}>Three to ten, often no app. Want a say in seconds, from the chat.</p>
                  </div>
                  <div>
                    <p style={{ margin: "0", fontSize: "15px" }}>Spacez</p>
                    <p style={{ margin: "6px 0 0", fontSize: "14px", lineHeight: "1.5", color: "var(--ink2)" }}>Loses bookings today to slow decisions, sell-outs and other apps.</p>
                  </div>
                </div>
              </div>
            </section>
            <section id="problem" style={{ marginTop: "96px" }}>
              <p className="eyebrow">02 · The problem</p>
              <h2 className="section-title h2-sm">The group already has a tool for deciding. It just can’t see the truth.</h2>
              <p className="body-lead">One friend searches Spacez, then the decision moves to the group chat. A screenshot freezes a price meant for one person’s search, everyone opens the link with different dates, votes scroll away, and the villa sells while they talk.</p>
              <CaseGrid cols={3}>
                <Stat lead value="5" note="ways a typical group thread breaks, from stale prices to one person paying for everyone" />
                <Stat value="4" note="steps in a group booking: create, collect, decide, book. I went deep on deciding" />
                <Stat value="0" note="new apps for friends to install. They look in the browser and vote with a phone number" />
              </CaseGrid>
              {v.isDes && (
                <>
                  <div className="cs-callouts">
                    <div className="cs-callout is-accent">
                      <p className="cs-tag is-accent">Reframed problem</p>
                      <p className="cs-callout-text" style={{ marginTop: "8px" }}>
                        A group can’t reach a confident decision fast enough, because nobody shares one live, accurate view.
                      </p>
                    </div>
                    <div className="cs-callout">
                      <p className="cs-tag">The brief said</p>
                      <p className="cs-callout-text" style={{ marginTop: "8px" }}>
                        Add shared wishlists so a group can save, agree and book.
                      </p>
                    </div>
                  </div>
                </>
              )}
            </section>
            <section id="decision" style={{ marginTop: "96px" }}>
              <p className="eyebrow">03 · The decision</p>
              <h2 className="section-title h2-sm">Don’t replace WhatsApp. Plug into it.</h2>
              <p className="body-lead">Thirteen ideas, each tested against three questions: does it help the group decide faster, does it work for friends without the app, and is it honest with them? Six made it.</p>
              <CaseGrid cols={2} className="cs-options">
                <OptionCard label="Idea A" status="rejected" title="A group chat inside Spacez">
                  It competes with the WhatsApp group they already use. Two conversations means neither works.
                </OptionCard>
                <OptionCard label="Idea B" status="rejected" title="Countdown timers and “3 people looking”">
                  Fake urgency wears down trust in a premium brand. Only true signals stayed, like “booked 4 times this week”.
                </OptionCard>
                <OptionCard label="Idea C" status="chosen" title="Invite on WhatsApp, vote in the browser">
                  Friends look without the app and confirm a phone number once to vote. Updates go back to the chat.
                </OptionCard>
                <OptionCard label="Idea D" status="chosen" title="One trip, one set of dates and guests">
                  Every price is true for this group, shown per person, and everyone is told when it changes.
                </OptionCard>
              </CaseGrid>
            </section>
            {v.isDes && (
              <>
                <section id="tradeoffs" style={{ marginTop: "96px" }}>
                  <p className="eyebrow">04 · Trade-offs</p>
                  <h2 className="section-title h2-sm">What each yes cost.</h2>
                  <div style={{ marginTop: "32px", display: "flex", flexDirection: "column", gap: "12px" }}>
                    <div className="cell-grid stack-sm">
                      <div className="cell">
                        <p className="tag-accent">Yes</p>
                        <p style={{ margin: "8px 0 0", fontSize: "17px", lineHeight: "1.4" }}>Lean on WhatsApp instead of building chat.</p>
                      </div>
                      <div className="cell">
                        <p className="tag">But</p>
                        <p className="body-sm-gap">Spacez can only post into the chat, not read it. Objections raised there never reach the trip.</p>
                      </div>
                    </div>
                    <div className="cell-grid stack-sm">
                      <div className="cell">
                        <p className="tag-accent">Yes</p>
                        <p style={{ margin: "8px 0 0", fontSize: "17px", lineHeight: "1.4" }}>One set of dates and guests per trip.</p>
                      </div>
                      <div className="cell">
                        <p className="tag">But</p>
                        <p className="body-sm-gap">A group torn between two weekends has to pick one first, or start a second trip.</p>
                      </div>
                    </div>
                    <div className="cell-grid stack-sm">
                      <div className="cell">
                        <p className="tag-accent">Yes</p>
                        <p style={{ margin: "8px 0 0", fontSize: "17px", lineHeight: "1.4" }}>No free hold while the group votes.</p>
                      </div>
                      <div className="cell">
                        <p className="tag">But</p>
                        <p className="body-sm-gap">Villas can still sell out mid-vote. So the sell-out had to be designed as a real moment, not an error.</p>
                      </div>
                    </div>
                  </div>
                </section>
              </>
            )}
            <section id="solution" style={{ marginTop: "96px" }}>
              <p className="eyebrow">05 · Solution</p>
              <h2 className="section-title h2-sm">One live list, and a plan for the moment it breaks.</h2>
              <p className="body-lead">The favourite sells out just as the organiser taps Book. I designed that moment first, because it decides what the rest of the system has to remember: the votes, a ranked runner-up and who to tell.</p>
              <div className="cs-phones" style={cols(3)}>
                <Phone name="sz-trip" alt="The group trip: dates and guests, who has voted, the group favourite with I’m in, Maybe and I’m out buttons, and per-person prices" step="Decide" title="The group favourite, live">
                  Votes, who’s still to vote, and real prices per person.
                </Phone>
                <Phone name="sz-soldout" alt="A sheet explaining Namma Woodland was just booked by another guest, offering the group’s next favourite with the price difference" step="Failure" title="It sells out as Riya books">
                  Votes kept, and the next favourite is one tap away.
                </Phone>
                <Phone name="sz-review" alt="Review screen for Billionaires Glasshouse with all eight friends added to the booking and the split shown" step="Recovered" title="Everyone on the booking first">
                  Friends are added before payment, with the split shown.
                </Phone>
              </div>
              <PrototypeButton src="spacez-prototype.html" title="Spacez group trips clickable prototype" style={{ marginTop: "32px", display: "inline-flex", alignItems: "center", minHeight: "48px", padding: "0 22px", borderRadius: "999px", border: "1px solid var(--line3)", fontSize: "16px", color: "var(--ink)", textDecoration: "none" }}>
                Play the clickable prototype →
              </PrototypeButton>
            </section>
            <section id="outcome" style={{ marginTop: "96px", paddingBottom: "120px" }}>
              <p className="eyebrow">06 · Outcome</p>
              <h2 className="section-title h2-sm">A flow a group can finish, tested by trying to break it.</h2>
              <div className="stack-sm" style={{ marginTop: "32px", display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "12px" }}>
                <div className="card">
                  <p className="stat">11</p>
                  <p style={{ margin: "10px 0 0", fontSize: "15px", lineHeight: "1.5", color: "var(--ink2)" }}>final screens in Spacez’s own type and colour, plus a playable prototype</p>
                </div>
                <div className="card">
                  <p className="stat">16</p>
                  <p style={{ margin: "10px 0 0", fontSize: "15px", lineHeight: "1.5", color: "var(--ink2)" }}>issues found and fixed in a heuristic self-critique: 3 major, 13 moderate</p>
                </div>
                <div className="card">
                  <p className="stat">7</p>
                  <p style={{ margin: "10px 0 0", fontSize: "15px", lineHeight: "1.5", color: "var(--ink2)" }}>bugs caught by tapping through every path in the prototype</p>
                </div>
              </div>
              <p style={{ margin: "24px 0 0", fontSize: "16px", lineHeight: "1.6", color: "var(--ink2)", maxWidth: "62ch" }}>To know it worked: group trips that end in a booking, time from trip to booking, how many friends open the link and vote, and how many groups still book on Spacez after their favourite sells out.</p>
              <div style={{ marginTop: "64px", paddingTop: "32px", borderTop: "1px solid var(--line)", display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "16px" }}>
                <p style={{ margin: "0", fontSize: "22px" }}>The lesson: start from the failure, not the happy path.</p>
                <NextCaseLink from="spacez" view="summary" />
              </div>
            </section>
          </main>
        </div>
      </div>
    </>
  )
}
