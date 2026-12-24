"use client"

import * as React from "react"
import { useStill, card, button, c, num, small } from "@/registry/3am/lib/kit"

function useGsap(plugins: string[], play: (gsap: any, plugin: any, el: any) => void | (() => void), deps: any[]) {
  const ref = React.useRef<any>(null)
  const still = useStill()
  const [ready, setReady] = React.useState(false)
  React.useEffect(() => {
    const el = ref.current
    if (!el) return
    if (still || typeof IntersectionObserver === "undefined") {
      setReady(true)
      return
    }
    let dead = false,
      ctx: any,
      undo: any
    const io = new IntersectionObserver(
      async (e) => {
        if (!e[0].isIntersecting) return
        io.disconnect()
        try {
          const load: Record<string, () => Promise<any>> = {
            SplitText: () => import("gsap/SplitText"),
            Flip: () => import("gsap/Flip"),
            DrawSVGPlugin: () => import("gsap/DrawSVGPlugin"),
            MotionPathPlugin: () => import("gsap/MotionPathPlugin"),
            MorphSVGPlugin: () => import("gsap/MorphSVGPlugin"),
            Draggable: () => import("gsap/Draggable"),
            InertiaPlugin: () => import("gsap/InertiaPlugin"),
          }
          const [core, ...mods] = await Promise.all([import("gsap") as Promise<any>, ...plugins.map((p) => load[p]())])
          if (plugins.includes("SplitText")) await document.fonts?.ready
          if (dead) return
          const gsap = core.gsap || core.default,
            plugin: any = {}
          plugins.forEach((p, i) => {
            plugin[p] = mods[i][p] || mods[i].default
            gsap.registerPlugin(plugin[p])
          })
          ctx = gsap.context(() => {
            undo = play(gsap, plugin, el)
          }, el)
        } catch (err) {
          console.warn("GSAP did not load", err)
        }
        if (!dead) setReady(true)
      },
      { threshold: 0.2 }
    )
    io.observe(el)
    return () => {
      dead = true
      io.disconnect()
      undo?.()
      ctx?.revert()
    }
  }, [still, ...deps])
  return { ref, still, ready }
}

export interface FilterGridProps {
  /** Tiles with a label and a group. Groups become the filter buttons. */
  items?: Array<{ label: string; group: string }>
  /** Extra styles for the outer box. */
  style?: React.CSSProperties
}

const DEFAULT_FILTER_GRID_ITEMS: NonNullable<FilterGridProps["items"]> = [
  { label: "Night bus", group: "City" },
  { label: "Desk lamp", group: "Home" },
  { label: "Cold noodles", group: "Food" },
  { label: "Rooftop", group: "City" },
  { label: "Kettle", group: "Home" },
  { label: "Toast", group: "Food" },
  { label: "Underpass", group: "City" },
  { label: "Blanket", group: "Home" },
  { label: "Cereal", group: "Food" },
]

/**
 * Tiles that glide to their new place when you filter.
 *
 * Keyboard and screen readers: Filters are buttons that say which one is on and how many tiles each has.
 *
 * When not to use it: Skip more than about 40 tiles. Moving them all at once gets slow.
 *
 * @example
 * <FilterGrid
 *   items={[
 *     { label: "Night bus", group: "City" },
 *     { label: "Desk lamp", group: "Home" },
 *   ]}
 * />
 */
export function FilterGrid({ items = DEFAULT_FILTER_GRID_ITEMS, style }: FilterGridProps) {
  const [group, setGroup] = React.useState("All")
  const tools = React.useRef<any>(null),
    before = React.useRef<any>(null)
  const { ref } = useGsap(
    ["Flip"],
    (gsap, { Flip }) => {
      tools.current = { gsap, Flip }
      return () => {
        tools.current = null
      }
    },
    []
  )
  const groups: string[] = ["All", ...Array.from(new Set<string>(items.map((i: any) => i.group)))]
  const pick = (g: string) => {
    if (g === group) return
    const grid = ref.current?.querySelector("[data-grid]") as HTMLElement | null
    if (grid) {
      grid.style.minHeight = Math.max(grid.offsetHeight, parseFloat(grid.style.minHeight) || 0) + "px"
      if (tools.current) before.current = tools.current.Flip.getState(grid.children, { props: "opacity" })
    }
    setGroup(g)
  }
  React.useEffect(() => {
    if (!before.current || !tools.current) return
    const { gsap, Flip } = tools.current
    const move = Flip.from(before.current, {
      duration: 0.65,
      ease: "expo.out",
      stagger: 0.02,
      absoluteOnLeave: true,
      onEnter: (e: any) => gsap.fromTo(e, { opacity: 0, scale: 0.8 }, { opacity: 1, scale: 1, duration: 0.5, ease: "expo.out" }),
      onLeave: (e: any) => gsap.to(e, { opacity: 0, scale: 0.85, duration: 0.22 }),
    })
    before.current = null
    return () => {
      move.progress(1)
    }
  }, [group])
  return (
    <div ref={ref} style={{ ...style, ...card, padding: 16 }}>
      <div role="group" aria-label="Filter" style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 14 }}>
        {groups.map((g) => {
          const on = g === group,
            n = g === "All" ? items.length : items.filter((i: any) => i.group === g).length
          return (
            <button
              className="kit-btn"
              key={g}
              type="button"
              aria-pressed={on}
              onClick={() => pick(g)}
              style={{
                ...button("quiet"),
                height: 32,
                padding: "0 12px",
                fontSize: 12,
                borderColor: on ? c.arc : c.line,
                background: on ? c.wash : "transparent",
                color: on ? c.arc : c.soft,
              }}
            >
              {g}
              <span style={{ ...num, opacity: 0.7 }}>{n}</span>
            </button>
          )
        })}
      </div>
      <div
        data-grid
        style={{
          position: "relative",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(104px, 1fr))",
          gap: 8,
          alignContent: "start",
        }}
      >
        {items.map((i: any, k: number) => (
          <div
            key={k}
            data-flip-id={"t" + k}
            style={{
              display: group === "All" || group === i.group ? "flex" : "none",
              flexDirection: "column",
              justifyContent: "space-between",
              minHeight: 84,
              padding: 12,
              boxSizing: "border-box",
              background: c.raised,
              border: "1px solid " + c.line,
            }}
          >
            <span
              aria-hidden
              style={{
                width: 10,
                height: 10,
                background: [c.arc, c.good, c.bad, c.soft][Math.max(0, groups.indexOf(i.group) - 1) % 4],
              }}
            />
            <span>
              <span style={{ display: "block" }}>{i.label}</span>
              <span style={small}>{i.group}</span>
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
