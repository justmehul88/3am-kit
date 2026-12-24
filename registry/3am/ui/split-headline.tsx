"use client"

import * as React from "react"
import { useStill, type, c, bare, row, Icon } from "@/registry/3am/lib/kit"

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

export interface SplitHeadlineProps {
  /** The headline. */
  text?: string
  /** What moves: letters, words or whole lines. */
  by?: "Letters" | "Words" | "Lines"
  /** Heading level for search engines and screen readers. Use h1 once per page. */
  tag?: "h1" | "h2" | "h3" | "p"
  /** Size of the text in pixels. */
  size?: number
  /** Shows a button that plays it again. */
  replay?: boolean
  /** Extra styles for the outer box. */
  style?: React.CSSProperties
}

/**
 * A headline that rises letter by letter.
 *
 * Keyboard and screen readers: Read out as one sentence, not letter by letter.
 *
 * When not to use it: Use it once per page, for the line that matters most.
 *
 * @example
 * <SplitHeadline
 *   text="Nobody ships at noon. The good commits land after three."
 *   by="Letters"
 *   tag="p"
 *   size={40}
 * />
 */
export function SplitHeadline({
  text = "Nobody ships at noon. The good commits land after three.",
  by = "Letters",
  tag = "p",
  size = 40,
  replay = true,
  style,
}: SplitHeadlineProps) {
  const [run, setRun] = React.useState(0)
  const { ref, ready } = useGsap(
    ["SplitText"],
    (gsap, { SplitText }, el) => {
      const line = el.querySelector("[data-line]")
      const split = SplitText.create(line, {
        type: by === "Letters" ? "words,chars" : by === "Words" ? "words" : "lines",
        mask: by === "Letters" ? "words" : by === "Words" ? "words" : "lines",
      })
      split.masks?.forEach((m: HTMLElement) => {
        m.style.paddingBottom = "0.16em"
        m.style.marginBottom = "-0.16em"
      })
      const bits = by === "Letters" ? split.chars : by === "Words" ? split.words : split.lines
      gsap.from(bits, {
        yPercent: 115,
        rotate: by === "Lines" ? 2 : 7,
        transformOrigin: "0% 100%",
        duration: 0.95,
        ease: "expo.out",
        stagger: by === "Letters" ? 0.022 : by === "Words" ? 0.07 : 0.12,
      })
      gsap.fromTo(el.querySelector("[data-bar]"), { scaleX: 0 }, { scaleX: 1, duration: 1.1, ease: "expo.inOut" })
      return () => split.revert()
    },
    [text, by, tag, run]
  )
  const Tag = tag as any
  return (
    <div ref={ref} style={{ ...style, ...type, width: "100%", color: c.text }}>
      <Tag
        key={text + by}
        data-line
        style={{
          margin: 0,
          fontWeight: 400,
          fontSize: size,
          lineHeight: 1.08,
          letterSpacing: "-0.035em",
          textWrap: "balance",
          visibility: ready ? "visible" : "hidden",
        }}
      >
        {text}
      </Tag>
      <span
        data-bar
        aria-hidden
        style={{ display: "block", height: 2, marginTop: 20, background: c.arc, transformOrigin: "0 50%" }}
      />
      {replay && (
        <button
          className="kit-btn"
          type="button"
          onClick={() => setRun(run + 1)}
          style={{ ...bare, ...row, gap: 8, minHeight: 40, marginTop: 8, color: c.dim }}
        >
          <Icon name="again" />
          Replay
        </button>
      )}
    </div>
  )
}
