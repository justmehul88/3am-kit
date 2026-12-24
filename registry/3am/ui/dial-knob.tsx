"use client"

import * as React from "react"
import { useStill, feel, card, c, num, small } from "@/registry/3am/lib/kit"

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

export interface DialKnobProps {
  /** What the knob changes. */
  label?: string
  /** Word under the number. */
  unit?: string
  /** Lowest value. */
  low?: number
  /** Highest value. */
  high?: number
  /** Size of one step. */
  step?: number
  /** Value at the start. */
  start?: number
  /** Extra styles for the outer box. */
  style?: React.CSSProperties
}

/**
 * A knob you can turn, throw and snap.
 *
 * Keyboard and screen readers: A real slider: arrow keys move one step, Page Up and Page Down move five, Home and End jump to the ends.
 *
 * When not to use it: Skip it for exact numbers. Add a number field next to it.
 *
 * @example
 * <DialKnob
 *   label="Screen warmth"
 *   unit="percent"
 *   low={0}
 *   high={100}
 * />
 */
export function DialKnob({
  label = "Screen warmth",
  unit = "percent",
  low = 0,
  high = 100,
  step = 2,
  start = 64,
  style,
}: DialKnobProps) {
  const span = Math.max(step, high - low),
    count = Math.round(span / step),
    fit = (v: number) => Math.max(low, Math.min(high, low + Math.round((v - low) / step) * step))
  const [value, setValue] = React.useState(fit(start))
  const turn = (v: number) => ((v - low) / span) * 270 - 135
  const live = React.useRef(value),
    tools = React.useRef<any>(null)
  const { ref, still } = useGsap(
    ["Draggable", "InertiaPlugin"],
    (gsap, { Draggable }, el) => {
      const knob = el.querySelector("[data-knob]"),
        read = (deg: number) => {
          const v = fit(low + ((deg + 135) / 270) * span)
          if (v !== live.current) {
            live.current = v
            setValue(v)
            feel("tick")
          }
        }
      gsap.set(knob, { rotation: turn(live.current) })
      const drag = Draggable.create(knob, {
        type: "rotation",
        inertia: true,
        bounds: { minRotation: -135, maxRotation: 135 },
        snap: (deg: number) => turn(fit(low + ((deg + 135) / 270) * span)),
        onDrag() {
          read(this.rotation)
        },
        onThrowUpdate() {
          read(this.rotation)
        },
        onPress() {
          knob.focus({ preventScroll: true })
        },
      })[0]
      tools.current = { gsap, knob, drag }
      return () => {
        tools.current = null
        drag.kill()
      }
    },
    [low, high, step]
  )
  const to = (v: number) => {
    const n = fit(v)
    if (n !== live.current) feel("tick")
    live.current = n
    setValue(n)
    const t = tools.current
    if (t)
      t.gsap.to(t.knob, {
        rotation: turn(n),
        duration: 0.45,
        ease: "back.out(2.2)",
        overwrite: true,
        onComplete: () => t.drag.update(),
      })
  }
  const keys = (e: React.KeyboardEvent) => {
    const k: Record<string, number> = {
      ArrowUp: value + step,
      ArrowRight: value + step,
      ArrowDown: value - step,
      ArrowLeft: value - step,
      PageUp: value + step * 5,
      PageDown: value - step * 5,
      Home: low,
      End: high,
    }
    if (e.key in k) {
      e.preventDefault()
      to(k[e.key])
    }
  }
  const ticks = Math.min(54, count)
  return (
    <div ref={ref} style={{ ...style, ...card, padding: 20, display: "flex", flexDirection: "column", alignItems: "center" }}>
      <div style={{ position: "relative", width: "100%", maxWidth: 220, aspectRatio: "1" }}>
        <svg aria-hidden viewBox="0 0 200 200" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
          {Array.from({ length: ticks + 1 }, (_, i) => {
            const a = -135 + (i / ticks) * 270,
              on = a <= turn(value) + 0.5
            return (
              <line
                key={i}
                x1={100}
                x2={100}
                y1={4}
                y2={on ? 17 : 12}
                stroke={on ? c.arc : c.strong}
                strokeWidth={2.5}
                transform={"rotate(" + a.toFixed(2) + " 100 100)"}
                style={{ transition: "stroke .16s" }}
              />
            )
          })}
        </svg>
        <div
          data-knob
          role="slider"
          tabIndex={0}
          aria-label={label}
          aria-valuemin={low}
          aria-valuemax={high}
          aria-valuenow={value}
          aria-valuetext={value + " " + unit}
          onKeyDown={keys}
          className="kit-knob"
          style={{
            position: "absolute",
            inset: "16%",
            borderRadius: "50%",
            background: c.control,
            border: "1px solid " + c.strong,
            cursor: "grab",
            touchAction: "none",
            transform: still ? "rotate(" + turn(value) + "deg)" : undefined,
          }}
        >
          <span
            aria-hidden
            style={{ position: "absolute", left: "50%", top: "7%", width: 4, height: "17%", marginLeft: -2, background: c.arc }}
          />
        </div>
        <div
          aria-hidden
          style={{
            position: "absolute",
            inset: 0,
            display: "grid",
            placeItems: "center",
            pointerEvents: "none",
            textAlign: "center",
          }}
        >
          <span>
            <span style={{ ...num, display: "block", fontSize: 34, lineHeight: 1.1, letterSpacing: "-0.03em" }}>
              {+value.toFixed(2)}
            </span>
            <span style={small}>{unit}</span>
          </span>
        </div>
      </div>
      <div style={{ color: c.soft, marginTop: 2 }}>{label}</div>
    </div>
  )
}
