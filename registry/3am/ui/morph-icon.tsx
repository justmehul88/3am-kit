"use client"

import * as React from "react"
import { useStill, path, type, c, button, small, enter } from "@/registry/3am/lib/kit"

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

const MORPHS = [
  { name: "Play", d: "M6 4L20 12L6 20Z" },
  { name: "Pause", d: "M6 4H10V20H6ZM14 4H18V20H14Z" },
  { name: "Stop", d: "M5 5H19V19H5Z" },
  { name: "Done", d: "M9.4 19L3 12.6L5.4 10.2L9.4 14.2L18.6 5L21 7.4Z" },
]

export interface MorphIconProps {
  /** Width in pixels. */
  size?: number
  /** Shape shown at the start. */
  first?: "Play" | "Pause" | "Stop" | "Done"
  /** Runs on every click. */
  onStep?: () => void
  /** Extra styles for the outer box. */
  style?: React.CSSProperties
}

/**
 * One icon that melts into the next.
 *
 * Keyboard and screen readers: A button whose name follows the shape, such as Play or Done.
 *
 * When not to use it: The four shapes are built in. A developer can add more in the code.
 *
 * @example
 * <MorphIcon
 *   size={88}
 *   first="Play"
 * />
 */
export function MorphIcon({ size = 88, first = "Play", onStep, style }: MorphIconProps) {
  const [at, setAt] = React.useState(
    Math.max(
      0,
      MORPHS.findIndex((m) => m.name === first)
    )
  )
  const start = React.useRef(at),
    tools = React.useRef<any>(null)
  const { ref, still } = useGsap(
    ["MorphSVGPlugin"],
    (gsap) => {
      tools.current = gsap
      return () => {
        tools.current = null
      }
    },
    []
  )
  const next = () => {
    const n = (at + 1) % MORPHS.length,
      path = ref.current?.querySelector("path")
    setAt(n)
    onStep?.()
    if (!path) return
    if (still || !tools.current) {
      path.setAttribute("d", MORPHS[n].d)
      return
    }
    const gsap = tools.current
    gsap.to(path, { morphSVG: { shape: MORPHS[n].d, type: "rotational" }, duration: 0.55, ease: "expo.inOut", overwrite: true })
    gsap.fromTo(
      path.parentNode,
      { rotate: -14, scale: 0.86 },
      { rotate: 0, scale: 1, duration: 0.8, ease: "elastic.out(1, .55)", transformOrigin: "50% 50%" }
    )
  }
  return (
    <div
      ref={ref}
      style={{ ...style, ...type, display: "inline-flex", flexDirection: "column", alignItems: "center", gap: 12, color: c.text }}
    >
      <button
        className="kit-btn"
        type="button"
        aria-label={MORPHS[at].name}
        onClick={next}
        style={{ ...button("accent"), width: size, height: size, padding: 0 }}
      >
        <svg
          aria-hidden
          width={size * 0.46}
          height={size * 0.46}
          viewBox="0 0 24 24"
          style={{ display: "block", overflow: "visible" }}
        >
          <path d={MORPHS[start.current].d} fill="currentColor" />
        </svg>
      </button>
      <span key={at} aria-hidden style={{ ...small, ...enter }}>
        {MORPHS[at].name}
      </span>
    </div>
  )
}
