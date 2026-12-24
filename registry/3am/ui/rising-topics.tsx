"use client"

import * as React from "react"
import { useReveal, card, strong, series, row, c, rise, small, bare } from "@/registry/3am/lib/kit"

export interface RisingTopicsProps {
  /** Heading above the list. */
  title?: string
  /** Topics with a short note. */
  items?: Array<{ name: string; note: string }>
  /** Extra styles for the outer box. */
  style?: React.CSSProperties
}

const DEFAULT_RISING_TOPICS_ITEMS: NonNullable<RisingTopicsProps["items"]> = [
  { name: "Night trains", note: "840 new questions" },
  { name: "Home batteries", note: "615 new questions" },
  { name: "Sea temperature", note: "402 new questions" },
  { name: "Paper maps", note: "188 new questions" },
]

/**
 * What people started asking about today.
 *
 * Keyboard and screen readers: Following is a button that says whether it is on.
 *
 * When not to use it: The small bars are decoration. Skip it if readers expect exact numbers.
 *
 * @example
 * <RisingTopics
 *   title="People are asking about"
 *   items={[
 *     { name: "Night trains", note: "840 new questions" },
 *     { name: "Home batteries", note: "615 new questions" },
 *   ]}
 * />
 */
export function RisingTopics({
  title = "People are asking about",
  items = DEFAULT_RISING_TOPICS_ITEMS,
  style,
}: RisingTopicsProps) {
  const [ref, shown] = useReveal()
  const [follow, setFollow] = React.useState<number[]>([])
  return (
    <div ref={ref} style={{ ...style, ...card, padding: "18px 20px 10px" }}>
      <div style={{ ...strong, marginBottom: 6 }}>{title}</div>
      {items.map((i: any, k: number) => {
        const s = series(k * 3 + 5, 9, 20 + k * 2, 12),
          m = Math.max(...s),
          on = follow.includes(k)
        return (
          <div
            key={k}
            className="kit-row"
            style={{ ...row, height: 56, gap: 14, borderTop: k ? "1px solid " + c.line : 0, ...rise(k, shown) }}
          >
            <span style={{ flex: 1, minWidth: 0 }}>
              <span style={{ display: "block", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                {i.name}
              </span>
              <span style={small}>{i.note}</span>
            </span>
            <span aria-hidden style={{ display: "flex", alignItems: "flex-end", gap: 2, height: 22 }}>
              {s.map((v, j) => (
                <span
                  key={j}
                  style={{
                    width: 4,
                    height: shown ? Math.max(3, (v / m) * 22) : 3,
                    transition: "height .5s cubic-bezier(.2,.8,.2,1) " + (k * 60 + j * 30) + "ms",
                    borderRadius: 0,
                    background: j > 6 ? c.arc : c.control,
                  }}
                />
              ))}
            </span>
            <button
              className="kit-btn"
              type="button"
              aria-pressed={on}
              onClick={() => setFollow(on ? follow.filter((f) => f !== k) : [...follow, k])}
              style={{ ...bare, minHeight: 32, width: 62, textAlign: "right", color: on ? c.arc : c.soft }}
            >
              {on ? "Following" : "Follow"}
            </button>
          </div>
        )
      })}
    </div>
  )
}
