import type { CSSProperties } from "react"
import { CaseCol, CaseGrid, Stat } from "../components/case/CaseGrid"
import { OptionCard } from "../components/case/OptionCard"
import { Phone } from "../components/case/Phone"
import { HashLink } from "../components/HashLink"
import { PrototypeButton } from "../components/PrototypeButton"
import { Shot } from "../components/Shot"
import { NextCaseLink } from "../components/case/NextCaseLink"
import { caseNumber } from "../data/caseStudies"

/** Sets the column count read by the .cs-phones grid. */
const cols = (n: number) => ({ "--cs-cols": n }) as CSSProperties

/** The final screens, in the order the trip happens: [shot, step, title, note]. */
const SCREENS: [string, string, string, string][] = [
  ["sz-save", "Save", "Tap the heart, start a group trip", "A new option sits beside My wishlist and existing trips."],
  ["sz-create", "Create", "Dates and guests are filled in", "One tap invites the group on WhatsApp."],
  ["sz-friend", "Friend joins", "Neha opens the link, no app needed", "She sees the trip, and that Riya will book once the group decides."],
  ["sz-otp", "Friend votes", "A phone number once, to vote", "Reuses Spacez’s own sign-in sheet."],
  ["sz-trip", "Decide", "The group favourite, live", "Votes, who’s still to vote, real prices per person."],
  ["sz-prices", "Change", "Riya changes the group to 10", "Everyone sees new prices, and older votes are marked."],
  ["sz-voted", "Decided", "Everyone has voted", "The group’s pick, ready to book."],
  ["sz-soldout", "Failure", "It sells out as Riya books", "Votes kept, next favourite one tap away."],
  ["sz-review", "Review", "Everyone on the booking first", "Split shown, cancellation clear."],
  ["sz-booked", "Booked", "A clear, happy ending", "Booking ID, check-in, and the split to share."],
  ["sz-wishlist", "Home", "Trips live in Wishlist", "Who’s leading, who’s voted, or booked."],
]

/** What goes wrong when a group plans in its chat: [problem, detail]. */
const PROBLEMS: [string, string][] = [
  ["A screenshot freezes a price that’s already wrong", "Spacez prices change with dates and group size. The ₹16,000 Riya shared was for her own search, not for eight people."],
  ["Everyone compares different numbers", "Each friend opens the link with their own dates and headcount, so nobody is looking at the same price."],
  ["Opinions get buried", "Votes, “maybes” and objections scroll away in a busy chat. Nobody can say where the group stands."],
  ["Slow decisions lose villas", "While the group talks, someone else books. They start over, and Spacez risks losing them to another app."],
  ["One person carries all of it", "The organiser searches, chases replies, pays for everyone and collects money afterwards. Friends join only after payment."],
]

/** Design principles: [principle, detail]. */
const PRINCIPLES: [string, string][] = [
  ["One trip, one set of dates and guests", "Every price is real for this group, with a per-person figure, because that is how friends compare."],
  ["I’m in / Maybe / I’m out", "Three states tell “not keen” apart from “not seen”. The villa with the most “I’m in” votes leads."],
  ["Invite through WhatsApp, open in the browser", "Friends look without the app and vote with a phone number once. The group never leaves its chat."],
  ["Honest signals only", "“Price up ₹1,200 since saved” and “booked 4 times this week”. Urgency that’s true."],
  ["Recovery from saved votes", "When the favourite sells out, the next favourite is one tap away, with the price difference."],
  ["Everyone on the booking before payment", "Friends get details straight away, fixing the brief’s “join after paying” problem."],
]

/** Left out on purpose: [idea, reason]. */
const PARKED: [string, string][] = [
  ["Split payments, each friend pays", "The right end state, but drop-out and refund rules need business input I didn’t have."],
  ["A short paid hold", "A fair version of holding a villa, if the business can support it."],
  ["A voting deadline", "Helps a stalled group. Useful, but not needed to prove the core idea."],
]

/** Section index for the sticky contents list: [id, label]. */
const SECTIONS: [string, string][] = [
  ["role", "01 My role"],
  ["brief", "02 The brief"],
  ["problem", "03 The problem"],
  ["people", "04 Who it’s for"],
  ["insight", "05 The insight"],
  ["focus", "06 Where to focus"],
  ["ideas", "07 Ideas"],
  ["principles", "08 Principles"],
  ["screens", "09 Final screens"],
  ["failure", "10 The failure moment"],
  ["prototype", "11 Prototype"],
  ["critique", "12 Self-critique"],
  ["outcome", "13 Outcome"],
]

export default function SpacezProcess() {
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
                <HashLink to="spacez" style={{ display: "inline-flex", alignItems: "center", minHeight: "36px", padding: "0 16px", borderRadius: "999px", fontSize: "14px", textDecoration: "none", color: "var(--ink2)" }}>
                  Recruiter
                </HashLink>
                <span aria-current="true" style={{ display: "inline-flex", alignItems: "center", minHeight: "36px", padding: "0 16px", borderRadius: "999px", fontSize: "14px", background: "var(--ink)", color: "var(--on-ink)" }}>
                  Designer
                </span>
              </div>
            </div>
          </div>
        </header>
        <section className="gutter wrap" style={{ maxWidth: "1240px", margin: "0 auto", padding: "80px 32px 40px" }}>
          <p className="eyebrow">Case study {caseNumber("spacez")} · Product design · Travel · Design assignment</p>
          <h1 style={{ margin: "18px 0 0", fontSize: "clamp(56px, 8vw, 120px)", lineHeight: "0.95", letterSpacing: "-0.045em", fontWeight: "500" }}>Spacez</h1>
          <p style={{ margin: "14px 0 0", fontFamily: "'JetBrains Mono', ui-monospace, monospace", fontSize: "13px", letterSpacing: "0.04em", textTransform: "uppercase", color: "var(--ink2)" }}>Group trips for a villa rental app</p>
          <p style={{ margin: "28px 0 0", maxWidth: "30ch", fontSize: "clamp(24px, 2.4vw, 34px)", lineHeight: "1.25", letterSpacing: "-0.015em" }}>
            Eight friends. One villa. Zero screenshots. <span style={{ color: "var(--ink3)" }}>Group trips that decide from one live list, without leaving WhatsApp.</span>
          </p>
          <dl className="stack-sm" style={{ margin: "48px 0 0", display: "grid", gridTemplateColumns: "repeat(4, minmax(0, 1fr))", gap: "24px", borderTop: "1px solid var(--line)", paddingTop: "24px" }}>
            <div>
              <dt className="label">Role</dt>
              <dd className="meta-value">Sole product designer</dd>
            </div>
            <div>
              <dt className="label">Context</dt>
              <dd className="meta-value">Associate Product Designer assignment</dd>
            </div>
            <div>
              <dt className="label">Timeline</dt>
              <dd className="meta-value">December 2026</dd>
            </div>
            <div>
              <dt className="label">Methods</dt>
              <dd className="meta-value">Problem reframing · idea scoring · prototyping · heuristic review</dd>
            </div>
          </dl>
        </section>
        <section className="gutter wrap" style={{ maxWidth: "1240px", margin: "0 auto", padding: "0 32px" }}>
          <figure style={{ margin: "0" }}>
            <Shot
              name="sz-hero"
              alt="Three Spacez screens: a friend’s browser view of the trip, the organiser’s live group trip with votes and per-person prices, and the sheet that appears when the group’s favourite villa sells out"
              decoding="async"
              width={2400}
              height={1500}
              style={{ display: "block", width: "100%", height: "auto", borderRadius: "20px", border: "1px solid var(--line)", background: "#F3E9E1", cursor: "zoom-in" }}
            />
            <figcaption style={{ marginTop: "12px", fontSize: "14px", lineHeight: "1.5", color: "var(--ink3)" }}>The friend’s view, the live trip and the sell-out. Click to open at full size.</figcaption>
          </figure>
        </section>
        <div className="gutter wrap" style={{ maxWidth: "1240px", margin: "0 auto", padding: "88px 32px 0", display: "flex", flexWrap: "wrap", gap: "48px 80px", alignItems: "flex-start" }}>
          <nav aria-label="Case study sections" style={{ flex: "1 1 180px", maxWidth: "220px" }}>
            <p style={{ margin: "0 0 12px", fontFamily: "'JetBrains Mono', ui-monospace, monospace", fontSize: "12px", letterSpacing: "0.06em", textTransform: "uppercase", color: "var(--ink3)" }}>The full process</p>
            <ol style={{ margin: "0", padding: "0", listStyle: "none", display: "flex", flexDirection: "column", borderLeft: "1px solid var(--line)" }}>
              {SECTIONS.map(([e, t], s) => (
                <li key={e}>
                  {s === 0 ? (
                    <HashLink to={e} style={{ display: "flex", alignItems: "center", minHeight: "36px", paddingLeft: "16px", marginLeft: "-1px", borderLeft: "2px solid var(--ink)", fontSize: "15px", textDecoration: "none", color: "var(--ink)" }}>
                      {t}
                    </HashLink>
                  ) : (
                    <HashLink className="toc-link" to={e}>
                      {t}
                    </HashLink>
                  )}
                </li>
              ))}
            </ol>
          </nav>
          <main style={{ flex: "999 1 640px", minWidth: "0", maxWidth: "860px" }}>
            <section id="role">
              <p className="eyebrow">01 · My role</p>
              <h2 className="section-title h2-sm">Every part of it, from the problem choice to the prototype.</h2>
              <p className="body-lead">A take-home assignment for an Associate Product Designer role at Spacez. I chose the brief, reframed the problem, scored the ideas, designed the screens inside Spacez’s existing visual language, built a clickable prototype and then reviewed my own work.</p>
              <div style={{ marginTop: "24px", display: "flex", flexWrap: "wrap", gap: "8px" }}>
                {["Problem framing", "Interaction design", "UI in an existing system", "Prototyping", "Heuristic review"].map((e) => (
                  <span key={e} style={{ padding: "8px 14px", borderRadius: "999px", background: "var(--surface)", border: "1px solid var(--line2)", fontSize: "14px" }}>
                    {e}
                  </span>
                ))}
              </div>
            </section>
            <section className="case-section" id="brief">
              <p className="eyebrow">02 · The brief</p>
              <h2 className="section-title h2-sm">Three problems on the table. I picked the one with the most at stake.</h2>
              <CaseGrid cols={3} className="cs-options">
                <OptionCard label="Problem 1" status="chosen" statusText="Picked" title="Choosing a villa as a group">
                  Most bookings are groups. Today they decide in WhatsApp with screenshots, and friends only join after one person pays.
                </OptionCard>
                <OptionCard label="Problem 2" status="rejected" statusText="Passed" title="Refer and earn">
                  A ₹500 referral code sits unused on the profile, and nobody knows why. Improve it or replace it.
                </OptionCard>
                <OptionCard label="Problem 3" status="rejected" statusText="Passed" title="Your own pick">
                  Use Spacez as a real traveller, find one thing that gets in the way, and fix it.
                </OptionCard>
              </CaseGrid>
              <CaseGrid cols={4}>
                <CaseCol lead title="It’s where the money is" text="Group stays are most of Spacez’s bookings, so a better decision flow moves real revenue." />
                <CaseCol title="Failure is built in" text="Prices shift with dates and headcount, and villas sell out mid-decision." />
                <CaseCol title="A product problem" text="Several people, roles and a decision. It tests thinking more than polish." />
                <CaseCol title="Real screens exist" text="I could design inside Spacez’s real language from the start." />
              </CaseGrid>
            </section>
            <section className="case-section" id="problem">
              <p className="eyebrow">03 · The problem</p>
              <h2 className="section-title h2-sm">The group already has a tool for deciding. It just can’t see the truth.</h2>
              <p className="body-lead">One friend searches Spacez, then the decision moves to the group chat. Here’s a typical thread, numbered where it goes wrong.</p>
              <ol className="cs-chat" aria-label="Example group chat">
                <li className="cs-chat-head">College gang · 8 people</li>
                <li className="cs-msg is-me">Found this one! Namma Woodland · ₹16,000 for 2 nights</li>
                <li className="cs-msg">
                  <span className="cs-msg-who">Arjun</span>
                  for how many of us though?
                  <span className="cs-msg-n">1</span>
                </li>
                <li className="cs-msg">
                  <span className="cs-msg-who">Kavya</span>
                  I’m seeing ₹19,600??
                  <span className="cs-msg-n">2</span>
                </li>
                <li className="cs-msg">
                  <span className="cs-msg-who">Meera</span>
                  what about the glass one from yesterday
                </li>
                <li className="cs-msg">
                  <span className="cs-msg-who">Sahil</span>
                  which glass one
                  <span className="cs-msg-n">3</span>
                </li>
                <li className="cs-msg is-me">
                  guys it’s gone. someone booked it
                  <span className="cs-msg-n">4</span>
                </li>
                <li className="cs-msg">
                  <span className="cs-msg-who">Arjun</span>
                  Riya you just book something, we’ll pay you back
                  <span className="cs-msg-n">5</span>
                </li>
              </ol>
              <div className="cs-rows" style={{ marginTop: "32px" }}>
                {PROBLEMS.map(([e, t], s) => (
                  <div key={e} className="cs-row">
                    <p className="cs-row-lead">
                      <span style={{ color: "var(--accent)" }}>
                        {s + 1}
                        {" · "}
                      </span>
                      {e}
                    </p>
                    <p className="cs-row-text">{t}</p>
                  </div>
                ))}
              </div>
              <div className="cs-callouts">
                <div className="cs-callout is-accent">
                  <p className="cs-tag is-accent">Reframed problem</p>
                  <p className="cs-callout-text" style={{ marginTop: "8px" }}>
                    The problem isn’t saving villas together. A group can’t reach a confident decision fast enough, because nobody shares one live, accurate view.
                  </p>
                </div>
                <div className="cs-callout">
                  <p className="cs-tag">The brief said</p>
                  <p className="cs-callout-text" style={{ marginTop: "8px" }}>
                    Add shared wishlists so a group can save, agree and book.
                  </p>
                </div>
              </div>
            </section>
            <section className="case-section" id="people">
              <p className="eyebrow">04 · Who it’s for</p>
              <h2 className="section-title h2-sm">Two kinds of people in every trip, and a business in the middle.</h2>
              <div className="cs-trip" aria-label="An example trip: one organiser and seven friends">
                <div className="cs-trip-faces" aria-hidden="true">
                  <span className="cs-face is-lead">R</span>
                  {["A", "K", "M", "S", "P", "D", "N"].map((e) => (
                    <span key={e} className={e === "N" ? "cs-face is-friend is-picked" : "cs-face is-friend"}>
                      {e}
                    </span>
                  ))}
                </div>
                <p className="cs-trip-note">
                  {"Riya’s birthday weekend: "}
                  <strong>1 organiser</strong>
                  {" and "}
                  <strong>7 friends</strong>. Typical trips run 3 to 10 friends.
                </p>
              </div>
              <div className="cs-people">
                {[
                  { face: "R", lead: true, name: "Riya, the organiser", meta: "1 per trip", where: "In the Spacez app", wants: "Everyone to agree quickly, without doing all the chasing herself.", fears: "Paying for eight people, then the plan changing." },
                  { face: "N", lead: false, name: "Neha, a friend", meta: "3 to 10 per trip", where: "From a WhatsApp link, often no app", wants: "A say in seconds, from the chat, without installing anything.", fears: "Being outvoted silently, or sent a bill she didn’t agree to." },
                ].map((e) => (
                  <article key={e.name} className="cs-person">
                    <header className="cs-person-head">
                      <span className={e.lead ? "cs-face is-lead is-lg" : "cs-face is-friend is-lg"} aria-hidden="true">
                        {e.face}
                      </span>
                      <div>
                        <h3 className="cs-person-name">{e.name}</h3>
                        <p className="cs-person-meta">{e.meta}</p>
                      </div>
                    </header>
                    <p className="cs-chip">{e.where}</p>
                    <dl className="cs-needs">
                      <div>
                        <dt className="is-want">Wants</dt>
                        <dd>{e.wants}</dd>
                      </div>
                      <div>
                        <dt>Fears</dt>
                        <dd>{e.fears}</dd>
                      </div>
                    </dl>
                  </article>
                ))}
              </div>
              <div className="cs-business">
                <p className="cs-business-name">
                  <span className="cs-face is-biz" aria-hidden="true">
                    S
                  </span>
                  Spacez, in the middle
                </p>
                <dl className="cs-needs is-row">
                  <div>
                    <dt className="is-want">Wants</dt>
                    <dd>More group trips that end in a booking, on Spacez.</dd>
                  </div>
                  <div>
                    <dt>Loses today</dt>
                    <dd>Bookings to slow decisions, sell-outs and other apps.</dd>
                  </div>
                </dl>
              </div>
            </section>
            <section className="case-section" id="insight">
              <p className="eyebrow">05 · The insight</p>
              <h2 className="section-title h2-sm">Don’t replace WhatsApp. Plug into it.</h2>
              <p className="body-lead">Asking eight friends to install an app and move their conversation would fail before it started. So I left the chat where it is, and gave the group the one thing it was missing: the truth about price and availability.</p>
              <div style={{ marginTop: "32px", padding: "28px", borderRadius: "14px", background: "var(--surface)", border: "1px solid var(--line)" }}>
                <p className="cs-tag">The loop</p>
                <p className="cs-chain" style={{ marginTop: "14px" }}>
                  <span>Riya shares a trip link in the chat</span>
                  <span className="cs-chain-arrow">→</span>
                  <span>friends open it in the browser</span>
                  <span className="cs-chain-arrow">→</span>
                  <span>everyone votes on live prices</span>
                  <span className="cs-chain-arrow">→</span>
                  <span className="cs-chain-end">updates come back to the chat</span>
                </p>
              </div>
              <div className="cs-callouts">
                <div className="cs-callout is-accent">
                  <p className="cs-callout-text">What I’m not building: a chat inside Spacez. The best feature in this project is the one I left out.</p>
                </div>
              </div>
            </section>
            <section className="case-section" id="focus">
              <p className="eyebrow">06 · Where to focus</p>
              <h2 className="section-title h2-sm">Four steps in a group booking. I went deep on one.</h2>
              <p className="body-lead">Deciding is where WhatsApp fails hardest, where shifting prices and sell-outs actually hurt, and where the brief’s required failure moment lives naturally.</p>
              <ol className="cs-timeline" data-cols={4} style={cols(4)}>
                {[
                  ["Step 1 · kept light", "Create", "Start a trip from a villa, lock dates and guests, invite."],
                  ["Step 2 · kept light", "Collect", "Friends add villas they find."],
                  ["Step 3 · deep focus", "Decide", "Vote, see where the group stands, recover when things change."],
                  ["Step 4 · light, splits later", "Book", "Everyone on the booking before paying. Split shared, not collected."],
                ].map(([e, t, s], r) => (
                  <li key={t} className={r === 2 ? "cs-step is-current" : "cs-step"}>
                    <p className="cs-step-label">{e}</p>
                    <p className="cs-step-title">{t}</p>
                    <p className="cs-step-text">{s}</p>
                  </li>
                ))}
              </ol>
            </section>
            <section className="case-section" id="ideas">
              <p className="eyebrow">07 · Ideas</p>
              <h2 className="section-title h2-sm">Thirteen ideas. Six made it.</h2>
              <ul className="cs-axes">
                <li className="cs-axes-label">Every idea asked</li>
                <li>Does it help the group decide faster?</li>
                <li>Does it work without the app?</li>
                <li>Is it honest?</li>
              </ul>
              <p className="cs-tag is-accent" style={{ marginTop: "40px" }}>
                Kept · 6
              </p>
              <div className="cs-rows" style={{ marginTop: "12px" }}>
                {PRINCIPLES.map(([e, t]) => (
                  <div key={e} className="cs-row">
                    <p className="cs-row-lead">{e}</p>
                    <p className="cs-row-text">{t}</p>
                  </div>
                ))}
              </div>
              <p className="cs-tag" style={{ marginTop: "40px" }}>
                Rejected · 4
              </p>
              <CaseGrid cols={2} className="cs-options" style={{ marginTop: "12px" }}>
                <OptionCard label="Idea" status="rejected" title="A group chat inside Spacez">
                  It competes with WhatsApp, which the group already uses. Two conversations means neither works.
                </OptionCard>
                <OptionCard label="Idea" status="rejected" title="Heart or like voting">
                  Silence is ambiguous: did Arjun dislike it, or never see it? No way to say “maybe”.
                </OptionCard>
                <OptionCard label="Idea" status="rejected" title="Countdown timers and “3 people looking”">
                  Fake urgency wears down trust in a premium brand. I kept only signals that are true.
                </OptionCard>
                <OptionCard label="Idea" status="rejected" title="A free hold while the group votes">
                  It blocks villas for other guests, and I can’t assume Spacez’s business allows it.
                </OptionCard>
              </CaseGrid>
              <p className="cs-tag" style={{ marginTop: "40px" }}>
                Later · 3
              </p>
              <div className="cs-rows" style={{ marginTop: "12px" }}>
                {PARKED.map(([e, t]) => (
                  <div key={e} className="cs-row">
                    <p className="cs-row-lead">{e}</p>
                    <p className="cs-row-text">{t}</p>
                  </div>
                ))}
              </div>
            </section>
            <section className="case-section" id="principles">
              <p className="eyebrow">08 · Principles</p>
              <h2 className="section-title h2-sm">Three rules I held every screen to.</h2>
              <CaseGrid cols={3}>
                <CaseCol lead tag="01" title="Real numbers only" text="One set of dates and guests per trip, so every price is true for this group. Per-person prices, because that’s how friends compare. When prices change, everyone is told." />
                <CaseCol tag="02" title="Meet the group where it is" text="Invites, nudges and updates live in the chat. Friends look without the app and vote with a phone number. Spacez is the source of truth, not a new place to talk." />
                <CaseCol tag="03" title="Never a dead end" text="A sold-out villa, a group that’s too big, a missing vote: each state says what happened and offers the next step, with the group’s votes kept." />
              </CaseGrid>
            </section>
            <section className="case-section" id="screens">
              <p className="eyebrow">09 · Final screens</p>
              <h2 className="section-title h2-sm">From one heart tap to a group booking.</h2>
              <p className="body-lead">Built inside Spacez’s own language: Kalnia for villa names, Figtree for prices, Lexend for everything else, and their terracotta for one main action per screen. Scroll sideways, or click a screen to enlarge it.</p>
              <div className="cs-rail" tabIndex={0} aria-label="Final screens, scroll sideways">
                {SCREENS.map(([e, t, s, r], i) => (
                  <Phone key={e} name={e} alt={s} step={`${String(i + 1).padStart(2, "0")} · ${t}`} title={s}>
                    {r}
                  </Phone>
                ))}
              </div>
            </section>
            <section className="case-section" id="failure">
              <p className="eyebrow">10 · The failure moment</p>
              <h2 className="section-title h2-sm">The favourite sells out, just as Riya taps Book.</h2>
              <p className="body-lead">The brief asked for one moment where things break. I designed it first, because it decides what the rest of the system has to remember.</p>
              <div className="cs-phones" style={cols(3)}>
                <Phone name="sz-voted" alt="Everyone has voted, Namma Woodland is the group’s pick" step="Before" title="The group has decided">
                  All eight voted. Riya books the group’s pick.
                </Phone>
                <Phone name="sz-soldout" alt="Sheet explaining Namma Woodland just got booked, with the next favourite offered" step="The moment" title="It’s gone, and nothing is lost">
                  What happened, in plain words. The votes are kept, so the next favourite is one tap away, with the price difference shown.
                </Phone>
                <Phone name="sz-review" alt="Review screen for Billionaires Glasshouse with all friends added" step="Recovered" title="Booked in under a minute">
                  Everyone is on the booking before payment, and the group chat hears about it.
                </Phone>
              </div>
              <CaseGrid cols={4}>
                <CaseCol title="No blame" text="“Another guest booked it”, not “you were too slow”." />
                <CaseCol title="Votes survive" text="Nobody votes again from scratch." />
                <CaseCol title="Group consent" text="Book and tell the group, or ask them first with a 2-minute poll." />
                <CaseCol title="Other ways out" text="Same villa on nearby free dates, or similar villas." />
              </CaseGrid>
            </section>
            <section className="case-section" id="prototype">
              <p className="eyebrow">11 · Prototype</p>
              <h2 className="section-title h2-sm">The whole flow, live. Tap inside the phone.</h2>
              <ul className="cs-axes">
                <li className="cs-axes-label">Try</li>
                <li>Tap the heart to start</li>
                <li>Switch to Neha to vote</li>
                <li>Change guests to 13</li>
                <li>Tap Nudge</li>
                <li>Book the favourite</li>
              </ul>
              <iframe className="cs-proto" src="spacez-prototype.html" title="Spacez group trips clickable prototype" loading="lazy" />
              <PrototypeButton src="spacez-prototype.html" title="Spacez group trips clickable prototype" style={{ marginTop: "12px", display: "inline-flex", alignItems: "center", minHeight: "44px", fontSize: "15px", color: "var(--accent)", textDecoration: "none" }}>
                Open the prototype full screen →
              </PrototypeButton>
            </section>
            <section className="case-section" id="critique">
              <p className="eyebrow">12 · Self-critique</p>
              <h2 className="section-title h2-sm">Then I tried to break it.</h2>
              <p className="body-lead">I tapped through every path in the prototype and reviewed every screen against Nielsen’s ten heuristics, UX laws like Fitts’s and Hick’s, and WCAG contrast. Then I fixed what I found.</p>
              <CaseGrid cols={4}>
                <Stat lead value="3" note="major issues found and fixed" />
                <Stat value="13" note="moderate issues fixed" />
                <Stat value="7" note="bugs found by testing every path" />
                <Stat value="44px" note="minimum tap target, everywhere" />
              </CaseGrid>
              <div style={{ marginTop: "40px", display: "flex", flexDirection: "column", gap: "12px" }}>
                {[
                  ["Friends had no view of their own", "Everyone saw “Book for the group” and could edit dates.", "A browser view for friends that votes only, with “Riya will book once the group decides”."],
                  ["Trips could get lost", "Close the app and the trip had no home.", "Group trips sit at the top of the Wishlist tab, with who’s leading and who’s voted."],
                  ["Changes happened silently", "Going from 8 to 10 guests shifted every price with no notice.", "Everyone sees “prices updated”, and earlier votes are marked."],
                  ["The failure moment could be skipped", "It only fired for one villa, so different votes avoided it.", "The first booking attempt always meets it, whichever villa leads."],
                ].map(([e, t, s]) => (
                  <div key={e} className="cell-grid stack-sm">
                    <div className="cell">
                      <p className="tag">
                        {"Was · "}
                        {e}
                      </p>
                      <p className="body-sm-gap">{t}</p>
                    </div>
                    <div className="cell">
                      <p className="tag-accent">Now</p>
                      <p style={{ margin: "8px 0 0", fontSize: "17px", lineHeight: "1.4" }}>{s}</p>
                    </div>
                  </div>
                ))}
              </div>
              <p style={{ margin: "24px 0 0", fontSize: "16px", lineHeight: "1.6", color: "var(--ink2)", maxWidth: "62ch" }}>I kept Spacez’s exact brand colours. Their grey text and white-on-terracotta button sit at 3.9:1, just under WCAG AA for small text, which I’d raise with their team.</p>
            </section>
            <section id="outcome" style={{ marginTop: "112px", paddingBottom: "120px" }}>
              <p className="eyebrow">13 · Outcome and reflection</p>
              <h2 className="section-title h2-sm">How we’d know it worked, and what I learned.</h2>
              <CaseGrid cols={2}>
                <CaseCol lead tag="Signals of success">
                  <ul className="cs-col-list">
                    <li>Group trips that end in a booking, at least the solo wishlist rate</li>
                    <li>Time from creating a trip to booking</li>
                    <li>Friends who open the link, and who vote</li>
                    <li>Groups whose favourite sold out, who still booked on Spacez</li>
                    <li>Guests added before payment</li>
                  </ul>
                </CaseCol>
                <CaseCol tag="What I’d do next">
                  <ul className="cs-col-list">
                    <li>Real split payments, with drop-out and refund rules</li>
                    <li>A short paid hold, if the business can support it</li>
                    <li>Test the link with real groups: do friends vote without the app?</li>
                    <li>A voting deadline, with reminders in the chat</li>
                  </ul>
                </CaseCol>
              </CaseGrid>
              <div className="cs-rows" style={{ marginTop: "48px" }}>
                <div className="cs-row">
                  <p className="cs-row-lead">Start from the failure, not the happy path</p>
                  <p className="cs-row-text">Designing the sell-out first told me what the system had to remember: votes, a ranked runner-up, who to tell. The happy path got simpler because of it.</p>
                </div>
                <div className="cs-row">
                  <p className="cs-row-lead">The best feature was the one I didn’t build</p>
                  <p className="cs-row-text">Leaving out an in-app chat and leaning on WhatsApp made the product smaller, cheaper to build, and far more likely to be used.</p>
                </div>
                <div className="cs-row">
                  <p className="cs-row-lead">Critique your work like a stranger would</p>
                  <p className="cs-row-text">Testing every path found my biggest gap: friends never had a view of their own. A polished screen hid it until I tried to break it.</p>
                </div>
                <div className="cs-row">
                  <p className="cs-row-lead">Constraints are design material</p>
                  <p className="cs-row-text">One set of dates and guests per trip felt limiting at first. It’s what makes every price on the screen true for the group.</p>
                </div>
              </div>
              <div style={{ marginTop: "64px", paddingTop: "32px", borderTop: "1px solid var(--line)", display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "16px" }}>
                <p style={{ margin: "0", fontSize: "22px" }}>The lesson: start from the failure, not the happy path.</p>
                <NextCaseLink from="spacez" view="process" />
              </div>
            </section>
          </main>
        </div>
      </div>
    </>
  )
}
