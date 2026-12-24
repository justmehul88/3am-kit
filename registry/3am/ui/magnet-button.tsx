"use client"

import * as React from "react"
import { useStill, button, c, row, Icon } from "@/registry/3am/lib/kit"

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

export interface MagnetButtonProps {
  /** Text on the button. */
  label?: string
  /** Where it leads. Leave empty for a plain button. */
  link?: string
  /** Style of the button: outlined, solid or quiet. */
  look?: "Outlined" | "Solid" | "Quiet"
  /** Light that follows the pointer inside the button. */
  glow?: boolean
  /** Space around the button that attracts it, in pixels. */
  reach?: number
  /** How far it leans toward the pointer, in percent. */
  pull?: number
  /** Runs on click. */
  onPress?: () => void
  /** Extra styles for the outer box. */
  style?: React.CSSProperties
}

/**
 * A button that leans toward the pointer.
 *
 * Keyboard and screen readers: A real button or link. It stays still on touch screens and for reduced motion.
 *
 * When not to use it: Use it once per page. If everything leans, nothing stands out.
 *
 * @example
 * <MagnetButton
 *   label="Stay up late"
 *   look="Outlined"
 *   reach={40}
 *   pull={32}
 * />
 */
export function MagnetButton({
  label = "Stay up late",
  link,
  look = "Outlined",
  glow = true,
  reach = 40,
  pull = 32,
  onPress,
  style,
}: MagnetButtonProps) {
  const { ref } = useGsap(
    [],
    (gsap, _p, el) => {
      if (!window.matchMedia("(hover: hover)").matches) return
      const btn = el.querySelector("[data-btn]"),
        txt = el.querySelector("[data-txt]"),
        o = { duration: 0.9, ease: "elastic.out(1, .45)" }
      const bx = gsap.quickTo(btn, "x", o),
        by = gsap.quickTo(btn, "y", o),
        tx = gsap.quickTo(txt, "x", o),
        ty = gsap.quickTo(txt, "y", o)
      const sx = gsap.quickTo(btn, "scaleX", { duration: 0.35, ease: "power3.out" }),
        sy = gsap.quickTo(btn, "scaleY", { duration: 0.35, ease: "power3.out" }),
        arrow = el.querySelector("[data-arrow]"),
        turn = gsap.quickTo(arrow, "rotation", { duration: 0.5, ease: "power3.out" })
      const move = (e: PointerEvent) => {
        const r = el.getBoundingClientRect(),
          x = e.clientX - (r.left + r.width / 2),
          y = e.clientY - (r.top + r.height / 2),
          k = pull / 100
        bx(x * k)
        by(y * k)
        tx(x * k * 0.45)
        ty(y * k * 0.45)
        const near = Math.max(0, 1 - Math.hypot(x / r.width, y / r.height) * 1.4)
        sx(1 + near * 0.05 + (Math.abs(x) / r.width) * k * 0.18)
        sy(1 + near * 0.05 - (Math.abs(x) / r.width) * k * 0.12)
        turn(Math.max(-35, Math.min(35, (y / r.height) * 90)))
        btn.style.setProperty("--mx", e.clientX - btn.getBoundingClientRect().left + "px")
        btn.style.setProperty("--my", e.clientY - btn.getBoundingClientRect().top + "px")
        btn.style.setProperty("--mo", "1")
      }
      const out = () => {
        bx(0)
        by(0)
        tx(0)
        ty(0)
        sx(1)
        sy(1)
        turn(0)
        btn.style.setProperty("--mo", "0")
      }
      el.addEventListener("pointermove", move)
      el.addEventListener("pointerleave", out)
      return () => {
        el.removeEventListener("pointermove", move)
        el.removeEventListener("pointerleave", out)
      }
    },
    [pull, reach, look]
  )
  const solid = look === "Solid",
    face: React.CSSProperties = {
      ...button(look === "Quiet" ? "quiet" : "accent"),
      ...(solid ? { background: c.arc, color: c.ink } : {}),
      position: "relative",
      overflow: "hidden",
      height: 52,
      padding: "0 26px",
      textDecoration: "none",
      transition: "none",
    }
  const inside = (
    <>
      <span
        aria-hidden
        style={
          {
            position: "absolute",
            inset: 0,
            opacity: glow ? "var(--mo, 0)" : 0,
            transition: "opacity .3s",
            background:
              "radial-gradient(90px circle at var(--mx, 50%) var(--my, 50%), color-mix(in srgb, " +
              (solid ? c.text : c.arc) +
              " " +
              (solid ? 70 : 38) +
              "%, transparent), transparent)",
          } as React.CSSProperties
        }
      />
      <span data-txt style={{ ...row, position: "relative" }}>
        {label}
        <span data-arrow style={{ display: "block" }}>
          <Icon name="right" />
        </span>
      </span>
    </>
  )
  return (
    <div ref={ref} style={{ ...style, display: "inline-block", padding: reach }}>
      {link ? (
        <a data-btn href={link} onClick={onPress} style={face}>
          {inside}
        </a>
      ) : (
        <button className="kit-btn" data-btn type="button" onClick={onPress} style={face}>
          {inside}
        </button>
      )}
    </div>
  )
}
