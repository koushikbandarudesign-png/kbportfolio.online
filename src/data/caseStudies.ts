import telmyPoster from '../assets/telmy-poster.jpg'
import { SHOTS } from '../lib/images'
import type { Route } from '../routes'

export interface CaseStudy {
  /** Stable key; also the summary page's route. */
  id: string
  name: string
  /** One line on what the project is. */
  summary: string
  /** Area shown after the number, e.g. "Enterprise · Leoforce". */
  discipline: string
  cover: { src: string; alt: string }
  /** Recruiter view: role, timeline, team. */
  facts: string
  /** Designer view: the option that was chosen in the hard decision. */
  decision: string
  /** Recruiter summary page. */
  route: Route
  /** Designer full-process page. */
  processRoute: Route
  /** Featured case studies get a full row on the home page. */
  featured: boolean
}

/**
 * Every case study, in the order they are numbered, listed and linked ("Next: …").
 * To add one: build its two pages, add its routes, then add an entry here.
 */
export const CASE_STUDIES: readonly CaseStudy[] = [
  {
    id: 'connx',
    name: 'CONNX',
    summary: 'A communication layer between the ATS and the recruiter’s day.',
    discipline: 'Enterprise · Leoforce',
    cover: { src: SHOTS['dashboard'], alt: 'CONNX recruiter dashboard: today’s call stats, a prioritised action plan and a LEO Assist suggestion' },
    facts: 'Sole designer · 6 months · Prototyped',
    decision: 'One platform between the ATS and the day',
    route: 'connx',
    processRoute: 'connx-process',
    featured: true,
  },
  {
    id: 'telmy',
    name: 'Telmy',
    summary: 'An assistant that answers the call when you can’t, and drafts what it hears into your calendar.',
    discipline: 'AI · Mobile',
    cover: { src: telmyPoster, alt: 'Telmy promo film still' },
    facts: 'Project lead · 3 months · Six designers',
    decision: 'Listen-in: transcribe and draft',
    route: 'telmy',
    processRoute: 'telmy-process',
    featured: true,
  },
  {
    id: 'spacez',
    name: 'Spacez',
    summary: 'Group trips for a villa rental app: one live list a group decides from, without leaving WhatsApp.',
    discipline: 'Product design · Travel',
    cover: { src: SHOTS['sz-hero'], alt: 'Three Spacez phone screens: a friend voting from a shared link, the group’s live trip, and the sheet shown when the favourite villa sells out' },
    facts: 'Product designer · Design assignment · Solo',
    decision: 'Invite on WhatsApp, vote in the browser',
    route: 'spacez',
    processRoute: 'spacez-process',
    featured: true,
  },
  {
    id: 'gigacake',
    name: 'Giga Cake',
    summary: 'A systems map of why food adulteration persists in India, and where design can act on it.',
    discipline: 'Systems design · Public health',
    cover: { src: SHOTS['gc-cake'], alt: 'The Giga Cake: three tiers of India’s food supply chain on a plate of outside forces' },
    facts: 'Systems designer · 2 months · Four designers',
    decision: 'Map the whole system, then pick leverage points',
    route: 'gigacake',
    processRoute: 'gigacake-process',
    featured: false,
  },
]

function indexOf(id: string): number {
  const i = CASE_STUDIES.findIndex((c) => c.id === id)
  if (i < 0) throw new Error(`Unknown case study: ${id}`)
  return i
}

/** Two-digit position in the list, e.g. "03". */
export function caseNumber(id: string): string {
  return String(indexOf(id) + 1).padStart(2, '0')
}

/** The case study after this one, looping back to the first. */
export function nextCaseStudy(id: string): CaseStudy {
  return CASE_STUDIES[(indexOf(id) + 1) % CASE_STUDIES.length]
}
