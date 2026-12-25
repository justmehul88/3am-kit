"use client"

import * as React from "react"
import { c, type, between, num, button } from "@/registry/3am/lib/kit"
import { Ico, Tag, Pic, curve } from "@/registry/3am/lib/base"

const t18: React.CSSProperties = { fontSize: 18, lineHeight: "24px", letterSpacing: "-0.01em" }

export interface ProductCardProps {
  /** Name. */
  name?: string
  /** Note. */
  note?: string
  /** Price. */
  price?: string
  /** Tag. */
  tag?: string
  /** Action. */
  action?: string
  /** Done. */
  done?: string
  /** Image. */
  image?: string
  /** Scene. */
  scene?: string
  /** Seed. */
  seed?: number
  /** Extra styles for the outer box. */
  style?: React.CSSProperties
}

/**
 * The bag button slides up on hover and ticks when added.
 *
 * @example
 * <ProductCard />
 */
export function ProductCard({
  name = "Low lamp",
  note = "Powder-coated steel",
  price = "$148",
  tag = "New",
  action = "Add to bag",
  done = "In your bag",
  image = "",
  scene = "object",
  seed = 1,
  style,
}: ProductCardProps) {
  const [on, setOn] = React.useState(false),
    [hot, setHot] = React.useState(false),
    [touch, setTouch] = React.useState(false),
    show = hot || on || touch
  React.useEffect(() => setTouch(window.matchMedia("(hover: none)").matches), [])
  return (
    <div
      data-art=""
      onPointerEnter={() => setHot(true)}
      onPointerLeave={() => setHot(false)}
      style={{ ...style, ...type, color: c.text, width: "100%" }}
    >
      <Pic image={image} alt={name} scene={scene} seed={seed} px={2.5} ratio="4 / 5">
        <div style={{ position: "absolute", left: 12, top: 12 }}>
          {tag && (
            <Tag tone="hot" style={{ background: c.wash }}>
              {tag}
            </Tag>
          )}
        </div>
        <div style={{ position: "absolute", left: 12, right: 12, bottom: 12 }}>
          <button
            type="button"
            className="kit-btn"
            aria-pressed={on}
            onFocus={() => setHot(true)}
            onBlur={() => setHot(false)}
            onClick={() => setOn(!on)}
            style={{
              ...button("main"),
              width: "100%",
              height: 44,
              background: on ? c.wash : c.arc,
              color: on ? c.arc : c.ink,
              transform: show ? "none" : "translateY(12px)",
              opacity: show ? 1 : 0,
              transition: "transform .4s " + curve + ", opacity .25s, background-color .25s",
            }}
          >
            <Ico name={on ? "check" : "bag"} size={14} />
            {on ? done : action}
          </button>
        </div>
      </Pic>
      <div style={{ ...between, alignItems: "flex-start", padding: "14px 0 0" }}>
        <span>
          <span style={{ ...t18, display: "block" }}>{name}</span>
          <span style={{ color: c.dim }}>{note}</span>
        </span>
        <span style={{ ...t18, ...num }}>{price}</span>
      </div>
    </div>
  )
}
