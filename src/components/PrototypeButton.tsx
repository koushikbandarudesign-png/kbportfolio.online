import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react"

interface PrototypeButtonProps {
  /** Page served from /public, e.g. "spacez-prototype.html". */
  src: string
  /** Accessible name for the dialog and its iframe. */
  title: string
  style?: CSSProperties
  children: ReactNode
}

/** A button that opens a clickable prototype full-screen; Escape, the × or the backdrop closes it. */
export function PrototypeButton({ src, title, style, children }: PrototypeButtonProps) {
  const [isOpen, setIsOpen] = useState(false)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!isOpen) return
    const trigger = triggerRef.current
    document.body.style.overflow = "hidden"
    closeRef.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false)
    }
    document.addEventListener("keydown", onKey)
    return () => {
      document.removeEventListener("keydown", onKey)
      document.body.style.overflow = ""
      trigger?.focus()
    }
  }, [isOpen])

  return (
    <>
      <button ref={triggerRef} type="button" onClick={() => setIsOpen(true)} style={{ fontFamily: "inherit", cursor: "pointer", background: "transparent", border: 0, padding: 0, ...style }}>
        {children}
      </button>
      {isOpen && (
        <div className="proto-overlay" role="dialog" aria-modal="true" aria-label={title} onClick={() => setIsOpen(false)}>
          <button ref={closeRef} type="button" className="proto-close" aria-label="Close prototype">
            ×
          </button>
          <iframe src={src} title={title} onClick={(e) => e.stopPropagation()} />
        </div>
      )}
    </>
  )
}
