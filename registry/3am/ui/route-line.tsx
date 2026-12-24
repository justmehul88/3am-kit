"use client"

import * as React from "react"
import { useStill, path, card, between, strong, small, enter, c, row, button, Icon } from "@/registry/3am/lib/kit"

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

export interface RouteLineProps {
  /** Name of the trip. */
  title?: string
  /** Stops with a name and a short note. */
  stops?: Array<{ name: string; note: string }>
  /** Time for the full route. */
  seconds?: number
  /** Extra styles for the outer box. */
  style?: React.CSSProperties
}

const DEFAULT_ROUTE_LINE_STOPS: NonNullable<RouteLineProps["stops"]> = [
  { name: "Depot", note: "Left at 03:02" },
  { name: "Bridge", note: "Crossed the river" },
  { name: "Old town", note: "Two streets away" },
  { name: "Your door", note: "Delivered" },
]

/**
 * A route that draws itself from stop to stop.
 *
 * Keyboard and screen readers: Play and pause are one button, and the slider works with arrow keys. The current stop is announced.
 *
 * When not to use it: The path is drawn, not a real map.
 *
 * @example
 * <RouteLine
 *   title="Parcel 0317"
 *   stops={[
 *     { name: "Depot", note: "Left at 03:02" },
 *     { name: "Bridge", note: "Crossed the river" },
 *   ]}
 *   seconds={4}
 * />
 */
export function RouteLine({ title = "Parcel 0317", stops = DEFAULT_ROUTE_LINE_STOPS, seconds = 4, style }: RouteLineProps) {
  const [at, setAt] = React.useState(0),
    [on, setOn] = React.useState(false)
  const line = React.useRef<any>(null),
    lib = React.useRef<any>(null),
    run = React.useRef<any>(null),
    slider = React.useRef<HTMLInputElement>(null)
  const n = Math.max(2, stops.length),
    W = 600,
    H = 170
  const pts = React.useMemo(
    () =>
      Array.from({ length: n }, (_, i) => [
        24 + (i / (n - 1)) * (W - 48),
        i === 0 ? H - 34 : i === n - 1 ? 34 : i % 2 ? 48 : H - 48,
      ]),
    [n]
  )
  const d = pts
    .map(([x, y], i) => {
      if (!i) return "M" + x + " " + y
      const [a, b] = pts[i - 1],
        m = (a + x) / 2
      return "C" + m + " " + b + " " + m + " " + y + " " + x + " " + y
    })
    .join(" ")
  const { ref, still } = useGsap(
    ["DrawSVGPlugin", "MotionPathPlugin"],
    (gsap, _p, el) => {
      const path = el.querySelector("[data-path]") as SVGPathElement,
        total = path.getTotalLength()
      const marks = pts.map(([x]) => {
        let lo = 0,
          hi = total
        for (let k = 0; k < 24; k++) {
          const m = (lo + hi) / 2
          if (path.getPointAtLength(m).x < x) lo = m
          else hi = m
        }
        return hi / total
      })
      const tl = gsap.timeline({
        paused: true,
        defaults: { duration: seconds, ease: "none" },
        onUpdate: () => {
          const p = tl.progress()
          if (slider.current) slider.current.value = String(p * 100)
          setAt(marks.filter((m) => p >= m - 0.004).length - 1)
        },
      })
      tl.fromTo(path, { drawSVG: "0%" }, { drawSVG: "100%" }, 0).to(
        el.querySelector("[data-dot]"),
        { motionPath: { path, align: path, alignOrigin: [0.5, 0.5], autoRotate: true } },
        0
      )
      line.current = tl
      lib.current = gsap
      setOn(true)
      run.current = gsap.to(tl, { progress: 1, duration: seconds, ease: "power2.inOut", onComplete: () => setOn(false) })
      return () => {
        run.current?.kill()
        line.current = null
      }
    },
    [d, seconds]
  )
  const scrub = (v: number) => {
    run.current?.kill()
    setOn(false)
    line.current?.progress(v / 100)
  }
  const play = () => {
    const tl = line.current
    if (!tl) return
    run.current?.kill()
    if (on) {
      setOn(false)
      return
    }
    const from = tl.progress() > 0.99 ? 0 : tl.progress()
    tl.progress(from)
    setOn(true)
    run.current = lib.current.to(tl, {
      progress: 1,
      duration: Math.max(0.4, seconds * (1 - from)),
      ease: from ? "power2.out" : "power2.inOut",
      onComplete: () => setOn(false),
    })
  }
  const last = still ? n - 1 : at
  return (
    <div ref={ref} style={{ ...style, ...card, padding: 20 }}>
      <div style={{ ...between, minHeight: 24 }}>
        <span style={strong}>{title}</span>
        <span key={last} role="status" style={{ ...small, ...enter, color: last === n - 1 ? c.good : c.arc }}>
          {stops[last]?.note}
        </span>
      </div>
      <svg
        aria-hidden
        viewBox={"0 0 " + W + " " + H}
        style={{ display: "block", width: "100%", margin: "10px 0", overflow: "visible" }}
      >
        <path d={d} fill="none" stroke={c.line} strokeWidth={2} strokeDasharray="4 6" />
        <path data-path d={d} fill="none" stroke={c.arc} strokeWidth={3} />
        {pts.map(([x, y], i) => (
          <rect
            key={i}
            x={x - 7}
            y={y - 7}
            width={14}
            height={14}
            fill={i <= last ? c.arc : c.surface}
            stroke={i <= last ? c.arc : c.strong}
            strokeWidth={2}
            style={{
              transformBox: "fill-box",
              transformOrigin: "center",
              transform: i === last ? "rotate(45deg) scale(1.15)" : "none",
              transition: "transform .4s cubic-bezier(.2,.8,.2,1), fill .2s, stroke .2s",
            }}
          />
        ))}
        <path data-dot d="M0 -8L20 0L0 8Z" fill={c.text} style={{ visibility: still ? "hidden" : "visible" }} />
      </svg>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(" + n + ", minmax(0, 1fr))", gap: 8 }}>
        {stops.map((s: any, i: number) => (
          <span
            key={i}
            style={{
              fontSize: 13,
              textAlign: i === 0 ? "left" : i === n - 1 ? "right" : "center",
              color: i <= last ? c.text : c.dim,
              transition: "color .3s",
            }}
          >
            {s.name}
          </span>
        ))}
      </div>
      {!still && (
        <div style={{ ...row, marginTop: 14 }}>
          <button
            className="kit-btn"
            type="button"
            aria-label={on ? "Pause" : "Play"}
            onClick={play}
            style={{ ...button("quiet"), width: 40, height: 40, padding: 0 }}
          >
            <Icon name={on ? "stop" : "play"} />
          </button>
          <input
            className="kit-field"
            ref={slider}
            aria-label="Move along the route"
            type="range"
            min={0}
            max={100}
            step={0.1}
            defaultValue={0}
            onChange={(e) => scrub(Number(e.target.value))}
            style={{ flex: 1, minWidth: 0, height: 40, margin: 0, accentColor: c.arc } as React.CSSProperties}
          />
        </div>
      )}
    </div>
  )
}
