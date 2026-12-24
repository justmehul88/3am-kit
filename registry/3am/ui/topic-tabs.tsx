"use client"

import * as React from "react"
import { type, c, bare } from "@/registry/3am/lib/kit"

export interface TopicTabsProps {
  /** Names of the tabs. */
  items?: Array<{ label: string }>
  /** Extra styles for the outer box. */
  style?: React.CSSProperties
}

const DEFAULT_TOPIC_TABS_ITEMS: NonNullable<TopicTabsProps["items"]> = [
  { label: "For you" },
  { label: "Weather" },
  { label: "Science" },
  { label: "Film" },
  { label: "Travel" },
  { label: "Food" },
  { label: "Space" },
]

/**
 * A row of topics that scrolls on small screens.
 *
 * Keyboard and screen readers: A labeled group of buttons with the current one marked. It scrolls sideways when space runs out.
 *
 * When not to use it: Skip it when the choices change a setting. Segmented Control fits that.
 *
 * @example
 * <TopicTabs
 *   items={[
 *     { label: "For you" },
 *     { label: "Weather" },
 *   ]}
 * />
 */
export function TopicTabs({ items = DEFAULT_TOPIC_TABS_ITEMS, style }: TopicTabsProps) {
  const [on, setOn] = React.useState(0)
  const box = React.useRef<HTMLDivElement>(null)
  const [bar, setBar] = React.useState({ x: 0, w: 0 })
  React.useEffect(() => {
    const root = box.current
    if (!root) return
    const fit = () => {
      const b = root.querySelectorAll("button")[on]
      if (b) setBar({ x: b.offsetLeft, w: b.offsetWidth })
    }
    fit()
    if (typeof ResizeObserver === "undefined") return
    const ro = new ResizeObserver(fit)
    ro.observe(root)
    return () => ro.disconnect()
  }, [on, items])
  const list = items.map((i: any) => i.label)
  return (
    <div
      ref={box}
      role="group"
      aria-label="Topics"
      style={{
        ...style,
        ...type,
        position: "relative",
        width: "100%",
        display: "flex",
        gap: 22,
        overflowX: "auto",
        borderBottom: "1px solid " + c.line,
        scrollbarWidth: "none",
      }}
    >
      {list.map((t: string, i: number) => (
        <button
          className="kit-btn"
          key={i}
          type="button"
          aria-pressed={i === on}
          onClick={() => setOn(i)}
          style={{
            ...bare,
            height: 44,
            whiteSpace: "nowrap",
            flex: "none",
            transition: "color .2s cubic-bezier(.2,.8,.2,1)",
            color: i === on ? c.text : c.soft,
            fontWeight: 400,
          }}
        >
          {t}
        </button>
      ))}
      <span
        aria-hidden
        style={{
          position: "absolute",
          left: 0,
          bottom: 0,
          height: 2,
          width: bar.w,
          background: c.arc,
          transform: "translateX(" + bar.x + "px)",
          transition: "transform .3s cubic-bezier(.2,.8,.2,1), width .3s cubic-bezier(.2,.8,.2,1)",
        }}
      />
    </div>
  )
}
