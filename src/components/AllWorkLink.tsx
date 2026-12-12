import { CASE_STUDIES } from '../data/caseStudies'
import { HashLink } from './HashLink'

/** The home page's way into the full list, under the featured case studies. */
export function AllWorkLink() {
  return (
    <HashLink to="all-work" className="all-work-link">
      <span>
        <span className="all-work-link-count">{CASE_STUDIES.length} case studies</span>
        <span className="all-work-link-title" style={{ display: "block", marginTop: "8px" }}>
          See all work
        </span>
      </span>
      <span className="all-work-link-arrow" aria-hidden="true">
        →
      </span>
    </HashLink>
  )
}
