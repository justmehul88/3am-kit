"use client"

import * as React from "react"
import { c, type, row, between, num } from "@/registry/3am/lib/kit"
import { Mark, line, words, linkOf } from "@/registry/3am/lib/base"

export interface SlimFooterProps {
  /** Brand. */
  brand?: string
  /** Links. */
  links?: string
  /** City. */
  city?: string
  /** Zone. */
  zone?: string
  /** Extra styles for the outer box. */
  style?: React.CSSProperties
}

/**
 * One line for small sites: name, links and a live clock.
 *
 * @example
 * <SlimFooter />
 */
export function SlimFooter({
  brand = "Halfpast",
  links = "Privacy, Terms, X, GitHub",
  city = "Lisbon",
  zone = "Europe/Lisbon",
  style,
}: SlimFooterProps) {
  const [now, setNow] = React.useState("")
  React.useEffect(() => {
    const f = () => {
      try {
        setNow(new Date().toLocaleTimeString("en-US", { timeZone: zone, hour: "numeric", minute: "2-digit" }))
      } catch {
        setNow("")
      }
    }
    f()
    const t = setInterval(f, 5000)
    return () => clearInterval(t)
  }, [zone])
  return (
    <footer
      style={{
        ...style,
        ...type,
        width: "100%",
        boxSizing: "border-box",
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        justifyContent: "space-between",
        gap: "12px 32px",
        padding: "24px clamp(20px, 4%, 48px)",
        background: c.page,
        borderTop: line,
        color: c.soft,
      }}
    >
      <Mark name={brand} size={18} />
      <nav aria-label="Footer" style={{ display: "flex", flexWrap: "wrap", gap: "4px 24px" }}>
        {words(links).map((l) => (
          <a key={l} {...linkOf(l).to} className="kp-nav" style={{ color: c.dim, textDecoration: "none", padding: "6px 0" }}>
            {linkOf(l).label}
          </a>
        ))}
      </nav>
      <span style={{ ...row, gap: 8, ...num }}>
        <span style={{ width: 6, height: 6, background: c.arc, animation: "kp-blink 2s steps(2) infinite" }} />
        {city} {now}
      </span>
    </footer>
  )
}
