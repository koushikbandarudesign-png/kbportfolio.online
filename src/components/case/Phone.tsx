import type { ReactNode } from "react"
import { Shot } from "../Shot"

interface PhoneProps {
  /** Shot name under src/assets/shots. */
  name: string
  alt: string
  /** Small label above the title, e.g. "01 · Save". */
  step: string
  title: string
  children?: ReactNode
}

/** A phone-sized screen with a step label, title and note, laid out by .cs-phones. */
export function Phone({ name, alt, step, title, children }: PhoneProps) {
  return (
    <figure className="cs-phone">
      <Shot name={name} alt={alt} loading="lazy" decoding="async" width={393} height={852} />
      <figcaption>
        <span className="cs-phone-step">{step}</span>
        <span className="cs-phone-title">{title}</span>
        {children}
      </figcaption>
    </figure>
  )
}
