"use client"

import * as React from "react"
import { useReveal, card, strong, small, rise, bare, row, c, Icon, num } from "@/registry/3am/lib/kit"

export interface SideNavigationProps {
  /** Name read out for this menu. */
  title?: string
  /** Pages, with an icon, a group and an optional count. */
  items?: Array<{
    label: string
    icon: "home" | "people" | "file" | "gear" | "bell" | "lock" | "chart" | "card" | "star" | "search"
    group: string
    count: number
  }>
  /** Extra styles for the outer box. */
  style?: React.CSSProperties
}

const DEFAULT_SIDE_NAVIGATION_ITEMS: NonNullable<SideNavigationProps["items"]> = [
  { label: "Overview", icon: "home", group: "", count: 0 },
  { label: "Reports", icon: "chart", group: "Work", count: 4 },
  { label: "Documents", icon: "file", group: "Work", count: 0 },
  { label: "Invoices", icon: "card", group: "Work", count: 12 },
  { label: "Team", icon: "people", group: "Office", count: 0 },
  { label: "Settings", icon: "gear", group: "Office", count: 0 },
]

/**
 * Grouped pages with icons and counts.
 *
 * Keyboard and screen readers: A named navigation area. The open page is marked as the current page.
 *
 * When not to use it: Skip it for fewer than four pages. Tabs are lighter.
 *
 * @example
 * <SideNavigation
 *   title="Harbor Office"
 *   items={[
 *     { label: "Overview", icon: "home", group: "", count: 0 },
 *     { label: "Reports", icon: "chart", group: "Work", count: 4 },
 *   ]}
 * />
 */
export function SideNavigation({ title = "Harbor Office", items = DEFAULT_SIDE_NAVIGATION_ITEMS, style }: SideNavigationProps) {
  const [ref, shown] = useReveal()
  const [on, setOn] = React.useState(0)
  let group = ""
  return (
    <nav ref={ref} aria-label={title} style={{ ...style, ...card, padding: 10 }}>
      <div style={{ ...strong, padding: "8px 10px 6px" }}>{title}</div>
      {items.map((i: any, k: number) => {
        const first = i.group && i.group !== group
        group = i.group
        return (
          <React.Fragment key={k}>
            {first && <div style={{ ...small, padding: "14px 10px 4px" }}>{i.group}</div>}
            <div style={rise(k, shown)}>
              <button
                className="kit-btn"
                type="button"
                aria-current={k === on ? "page" : undefined}
                onClick={() => setOn(k)}
                style={{
                  ...bare,
                  ...row,
                  width: "100%",
                  height: 38,
                  padding: "0 10px",
                  boxSizing: "border-box",
                  borderRadius: 0,
                  background: k === on ? c.control : "transparent",
                  color: k === on ? c.text : c.soft,
                }}
              >
                <Icon name={i.icon} color={k === on ? c.arc : "currentColor"} />
                <span style={{ flex: 1 }}>{i.label}</span>
                {i.count > 0 && <span style={{ ...small, ...num }}>{i.count}</span>}
              </button>
            </div>
          </React.Fragment>
        )
      })}
    </nav>
  )
}
