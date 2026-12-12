import { nextCaseStudy } from '../../data/caseStudies'
import { HashLink } from '../HashLink'

interface NextCaseLinkProps {
  /** The case study this link sits at the end of. */
  from: string
  /** Summary pages link to the next summary; process pages to the next process page. */
  view: 'summary' | 'process'
}

/** "Next: …" button at the end of a case study, following the order in CASE_STUDIES. */
export function NextCaseLink({ from, view }: NextCaseLinkProps) {
  const next = nextCaseStudy(from)
  return (
    <HashLink to={view === 'summary' ? next.route : next.processRoute} style={{ display: "inline-flex", alignItems: "center", minHeight: "48px", padding: "0 24px", borderRadius: "999px", background: "var(--ink)", color: "var(--on-ink)", textDecoration: "none", fontSize: "16px" }}>
      Next: {next.name} →
    </HashLink>
  )
}
