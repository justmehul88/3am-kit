"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { type, bare, c, Icon } from "@/registry/3am/lib/kit"

export interface IconButtonsProps {
  /** Buttons, each with a label and an icon. */
  items?: Array<{ label: string; icon: "plus" | "up" | "down" | "swap" | "card" | "search" | "star" | "people" }>
  /** Extra styles for the outer box. */
  style?: React.CSSProperties
}

const DEFAULT_ICON_BUTTONS_ITEMS: NonNullable<IconButtonsProps["items"]> = [
  { label: "Add", icon: "plus" },
  { label: "Send", icon: "up" },
  { label: "Receive", icon: "down" },
  { label: "Convert", icon: "swap" },
]

/**
 * Four clear actions under a balance.
 *
 * Keyboard and screen readers: Labels stay visible, so nobody has to guess the icon.
 *
 * When not to use it: Skip it for your one main action. Use Button.
 *
 * @example
 * <IconButtons
 *   items={[
 *     { label: "Add", icon: "plus" },
 *     { label: "Send", icon: "up" },
 *   ]}
 * />
 */
export function IconButtons({ items = DEFAULT_ICON_BUTTONS_ITEMS, style }: IconButtonsProps) {
  return (
    <div style={{ ...style, ...type, display: "flex", gap: 20, width: "max-content" }}>
      {items.map((i: any, k: number) => (
        <motion.button
          className="kit-btn"
          key={k}
          type="button"
          style={{ ...bare, display: "flex", flexDirection: "column", alignItems: "center", gap: 8, color: c.soft, fontSize: 13 }}
        >
          <span
            style={{
              width: 52,
              height: 52,
              borderRadius: 0,
              display: "grid",
              placeItems: "center",
              background: k === 0 ? c.wash : c.control,
              color: k === 0 ? c.arc : c.text,
              boxShadow: "none",
            }}
          >
            <Icon name={i.icon} size={20} />
          </span>
          {i.label}
        </motion.button>
      ))}
    </div>
  )
}
