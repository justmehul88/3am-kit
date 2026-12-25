"use client"

import * as React from "react"
import { motion, MotionConfig } from "framer-motion"
import { c, type, button, small, useStill } from "@/registry/3am/lib/kit"

// Shared pieces of the free 3AM Kit site parts: buttons, icons, text sizes and pictures drawn in code. MIT license.
export const mono: React.CSSProperties = {
  fontFamily: '"JetBrains Mono", ui-monospace, monospace',
  fontSize: 13,
  letterSpacing: "0.04em",
  textTransform: "uppercase",
  fontWeight: 400,
}
export const curve = "cubic-bezier(.2,.8,.2,1)"
export const spring = { type: "spring", stiffness: 420, damping: 38, mass: 0.9 } as any
export const soft = { type: "spring", stiffness: 180, damping: 26 } as any
export const line = "1px solid " + c.line
export const hair = "1px solid " + c.strong
export const mix = (col: string, pct: number) => "color-mix(in srgb, " + col + " " + pct + "%, transparent)"
export const nums = (s: any): number[] =>
  Array.isArray(s)
    ? s
    : String(s ?? "")
        .split(",")
        .map((x) => parseFloat(x))
        .filter((x) => isFinite(x))
export const words = (s: any): string[] =>
  Array.isArray(s)
    ? s
    : String(s ?? "")
        .split(",")
        .map((x) => x.trim())
        .filter(Boolean)
// "Pricing /pricing" is a name with an address. A name alone stays a sample link that goes nowhere.
export const linkOf = (s: string) => {
  const m = /^(.+?)\s+((?:\/|#|https?:|mailto:|tel:)\S*)$/.exec(s),
    to = m ? m[2] : ""
  return { label: m ? m[1] : s, to: { href: to || "#", onClick: to ? undefined : (e: any) => e.preventDefault() } }
}
const glyph: Record<string, string> = {
  plus: "M8 3v10M3 8h10",
  minus: "M3 8h10",
  x: "M4 4l8 8M12 4l-8 8",
  check: "M3 8.5l3.2 3.2L13 5",
  right: "M3 8h10M9 4l4 4-4 4",
  left: "M13 8H3M7 4L3 8l4 4",
  up: "M8 13V3M4 7l4-4 4 4",
  down: "M8 3v10M4 9l4 4 4-4",
  out: "M5 11l6-6M6 5h5v5",
  chevron: "M4 6l4 4 4-4",
  next: "M6 4l4 4-4 4",
  prev: "M10 4L6 8l4 4",
  sort: "M5 6l3-3 3 3M5 10l3 3 3-3",
  search: "M7 12A5 5 0 1 0 7 2a5 5 0 0 0 0 10zM11 11l3 3",
  star: "M8 2l1.8 3.9 4.2.5-3.1 2.9.8 4.2L8 11.4l-3.7 2.1.8-4.2L2 6.4l4.2-.5z",
  home: "M2.5 7.5L8 3l5.5 4.5V13h-11z",
  people: "M6 8a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5zM2 13c0-2.2 1.8-3.5 4-3.5s4 1.3 4 3.5M11 8.5c1.8 0 3 1.2 3 3",
  file: "M4 2h5l3 3v9H4zM9 2v3h3",
  gear: "M2 5h7M12 5h2M2 11h2M7 11h7M10.5 3.5v3M5.5 9.5v3",
  bell: "M4 11V7a4 4 0 0 1 8 0v4l1 1H3zM7 14h2",
  lock: "M4 7.5h8V13H4zM5.5 7.5V5.5a2.5 2.5 0 0 1 5 0v2",
  chart: "M3 13V8M8 13V3M13 13V6",
  card: "M2 4h12v8H2zM2 7h12",
  eye: "M2 8c1.5-2.7 3.5-4 6-4s4.5 1.3 6 4c-1.5 2.7-3.5 4-6 4s-4.5-1.3-6-4zM8 9.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3z",
  again: "M13 8a5 5 0 1 1-1.5-3.5M13 2.5V5h-2.5",
  hide: "M2 8c1.5-2.7 3.5-4 6-4s4.5 1.3 6 4c-1.5 2.7-3.5 4-6 4s-4.5-1.3-6-4zM3 13L13 3",
  menu: "M2.5 5h11M2.5 11h11",
  grid: "M3 3h4v4H3zM9 3h4v4H9zM3 9h4v4H3zM9 9h4v4H9z",
  list: "M5.5 4H14M5.5 8H14M5.5 12H14M2.5 4h.01M2.5 8h.01M2.5 12h.01",
  mail: "M2 4h12v8.5H2zM2 4.5l6 4.5 6-4.5",
  phone:
    "M4 2.5h2.2l1 3-1.5 1.2a8 8 0 0 0 3.6 3.6L10.500 8.800l3 1V12a1.500 1.500 0 0 1-1.700 1.500C6.800 13 3 9.200 2.500 4.200A1.500 1.500 0 0 1 4 2.500z",
  pin: "M8 14s4.500-4 4.500-7.500a4.500 4.500 0 0 0-9 0C3.500 10 8 14 8 14zM8 8a1.500 1.500 0 1 0 0-3 1.500 1.500 0 0 0 0 3z",
  day: "M2.500 4h11v9.500h-11zM2.500 7h11M5.500 2.500v3M10.500 2.500v3",
  clock: "M8 14A6 6 0 1 0 8 2a6 6 0 0 0 0 12zM8 4.500V8l2.500 1.500",
  bolt: "M9 2L4 9h4l-1 5 5-7H8z",
  heart: "M8 13.500S2.500 10 2.500 6.200A2.900 2.900 0 0 1 8 5a2.900 2.900 0 0 1 5.500 1.200C13.500 10 8 13.500 8 13.500z",
  bag: "M3 5.500h10l.700 8H2.300zM5.500 7V4.500a2.500 2.500 0 0 1 5 0V7",
  trash: "M3 4.500h10M6 4.500V2.500h4v2M4.500 4.500l.500 9h6l.500-9",
  copy: "M5.500 5.500h8v8h-8zM10.500 5.500v-3h-8v8h3",
  more: "M3.500 8h.01M8 8h.01M12.500 8h.01",
  moon: "M13 9.500A5.500 5.500 0 0 1 6.500 3 5.500 5.500 0 1 0 13 9.500z",
  code: "M5.500 4.500L2 8l3.500 3.500M10.500 4.500L14 8l-3.500 3.500",
  globe: "M8 14A6 6 0 1 0 8 2a6 6 0 0 0 0 12zM2 8h12M8 2c2 2 2.500 4 2.500 6S10 12 8 14c-2-2-2.500-4-2.500-6S6 4 8 2z",
  play: "M5 3.500l7 4.500-7 4.500z",
  pause: "M5.500 3.500v9M10.500 3.500v9",
  warn: "M8 2.500L14.500 13.500h-13zM8 6.500v3M8 11.500h.01",
  info: "M8 14A6 6 0 1 0 8 2a6 6 0 0 0 0 12zM8 7.500V11M8 5h.01",
  filter: "M2.500 3.500h11L9.500 8.500V13l-3-1.500v-3z",
  layers: "M8 2l6 3.500L8 9 2 5.500zM2 8.500L8 12l6-3.500M2 11l6 3.500 6-3.500",
  drag: "M6 4h.01M10 4h.01M6 8h.01M10 8h.01M6 12h.01M10 12h.01",
  upload: "M8 10.500V3M5 5.500L8 2.500l3 3M3 10v3h10v-3",
  tag: "M2.500 2.500h5.500l5.500 5.500-5.500 5.500-5.500-5.500zM5.500 5.500h.01",
  send: "M14 2L7 9M14 2L9.500 14 7 9 2 6.500z",
  bookmark: "M4 2.500h8v11L8 10.500 4 13.500z",
  server: "M2.500 3h11v4h-11zM2.500 9h11v4h-11zM5 5h.01M5 11h.01",
}
export const icons = Object.keys(glyph)
export function Ico({
  name,
  size = 16,
  color = "currentColor",
  style,
}: {
  name: string
  size?: number
  color?: string
  style?: React.CSSProperties
}) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      stroke={color}
      strokeWidth={size > 22 ? 1 : 1.4}
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{ flex: "none", display: "block", ...style }}
    >
      <path d={glyph[name] || glyph.plus} />
    </svg>
  )
}
// ---------- Dithered art. Draws a small scene in code, so no picture files are needed. The light follows the pointer. ----------
const BAYER = [
  0, 32, 8, 40, 2, 34, 10, 42, 48, 16, 56, 24, 50, 18, 58, 26, 12, 44, 4, 36, 14, 46, 6, 38, 60, 28, 52, 20, 62, 30, 54, 22, 3,
  35, 11, 43, 1, 33, 9, 41, 51, 19, 59, 27, 49, 17, 57, 25, 15, 47, 7, 39, 13, 45, 5, 37, 63, 31, 55, 23, 61, 29, 53, 21,
]
const hash = (a: number, b = 0) => {
  const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453
  return s - Math.floor(s)
}
const noise = (x: number, y: number) => {
  const i = Math.floor(x),
    j = Math.floor(y),
    u = x - i,
    v = y - j,
    a = u * u * (3 - 2 * u),
    b = v * v * (3 - 2 * v)
  return (hash(i, j) * (1 - a) + hash(i + 1, j) * a) * (1 - b) + (hash(i, j + 1) * (1 - a) + hash(i + 1, j + 1) * a) * b
}
const fbm = (x: number, y: number) => noise(x, y) * 0.55 + noise(x * 2.1 + 7, y * 2.1) * 0.3 + noise(x * 4.3, y * 4.3 + 3) * 0.15
const HOT = 10
const cl = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v)
type Scene = (x: number, y: number, t: number, s: number, lx: number, ly: number) => number
const ball = (x: number, y: number, r: number, lx: number, ly: number) => {
  const d = (x * x + y * y) / (r * r)
  if (d > 1) return -1
  const z = Math.sqrt(1 - d),
    q = Math.hypot(lx, ly, 0.75)
  return Math.max(0, ((x / r) * lx + (y / r) * ly + z * 0.75) / q)
}
const scenes: Record<string, Scene> = {
  moon: (x, y, t, s, lx, ly) => {
    const far = 0.38 - fbm(x * 1.3 + s * 3, 1) * 0.5 + 0.12,
      near = 0.72 - fbm(x * 1.9 + s * 7, 9) * 0.5 + 0.1
    if (y > near) return 0.05 + (y - near) * 0.18
    if (y > far) return 0.2 + fbm(x * 6, y * 6) * 0.16 - (y - far) * 0.3
    const mx = -0.25 + hash(s) * 0.7,
      b = ball(x - mx, y + 0.28, 0.42, lx, ly)
    if (b >= 0) return HOT + b * (0.72 + fbm(x * 5 + s, y * 5) * 0.5) + 0.08
    return hash(Math.round(x * 70), Math.round(y * 70) + s) > 0.994
      ? 0.9
      : cl(0.16 - Math.hypot(x - mx, y + 0.28) * 0.16) + cl(y * 0.12)
  },
  clouds: (x, y, t, s, lx) => {
    const v = fbm(x * 1.7 + s * 9 + t * 0.06, y * 2.6),
      w = fbm(x * 1.7 + s * 9 + t * 0.06 - lx * 0.12, y * 2.6 - 0.14)
    return cl((v - 0.4) * 2.3 + (v - w) * 2.6 + 0.08)
  },
  halo: (x, y, t, s, lx, ly) => {
    const d = Math.hypot(x, y),
      r = 0.8,
      e = Math.hypot(x - lx * 0.05, y - ly * 0.05)
    if (d < r) return e > r - 0.022 ? HOT + 1 : 0
    const ray = fbm(Math.atan2(y, x) * 4 + s + 9, d * 1.6 - t * 0.15)
    return cl(Math.exp(-(d - r) * 3.4) * (0.5 + ray * 0.95)) + (d < r + 0.01 ? HOT : 0)
  },
  object: (x, y, t, s, lx) => {
    const k = Math.floor(s) % 6,
      yy = (y + 0.72) / 1.36
    if (yy >= 0 && yy <= 1) {
      const R = [
        0.16 + 0.26 * Math.sin(yy * 2.7 + 0.25) * (yy > 0.18 ? 1 : 0.35),
        yy < 0.52 ? 0.12 + yy * 0.72 : yy < 0.93 ? 0.035 : 0.26,
        0.3 + 0.05 * Math.sin(yy * 22),
        yy < 0.22 ? 0.1 : yy < 0.36 ? 0.1 + (yy - 0.22) * 1.6 : 0.32,
        0.36 * Math.sqrt(Math.max(0, 1 - Math.pow(yy * 2 - 1, 2))) + 0.04,
        0.22 + 0.17 * Math.abs(Math.cos(yy * 9.4)),
      ][k]
      if (Math.abs(x) < R) {
        const n = x / R,
          z = Math.sqrt(1 - n * n),
          l = Math.max(-0.8, Math.min(0.8, lx * 1.45)),
          b = cl(n * l + z * 0.55)
        if (k === 1 && yy < 0.52) return HOT + 0.35 + z * 0.6
        return cl(Math.pow(b, 1.4) * 1.1 + (Math.abs(n) > 0.93 ? 0.22 : 0.04))
      }
    }
    const sh = Math.hypot((x + lx * 0.4) / 0.62, (y - 0.68) / 0.07)
    return y > 0.42 ? cl(0.34 - (y - 0.42) * 0.12 - cl(1.15 - sh) * 0.4) : cl(0.16 - Math.hypot(x, y) * 0.07)
  },
}
export const artNames = Object.keys(scenes)
export function Art({
  scene = "moon",
  seed = 1,
  px = 3,
  live = false,
  plain = false,
  shift = 0,
  style,
}: {
  shift?: number
  scene?: string
  seed?: number
  px?: number
  live?: boolean
  plain?: boolean
  style?: React.CSSProperties
}) {
  const ref = React.useRef<HTMLCanvasElement>(null)
  const still = useStill()
  React.useEffect(() => {
    const cv = ref.current,
      box = cv?.parentElement
    if (!cv || !box) return
    const g = cv.getContext("2d")
    if (!g) return
    const f = scenes[scene] || scenes.moon
    let img: ImageData | null = null,
      W = 0,
      H = 0,
      raf = 0,
      last = 0,
      seen = false,
      lx = 0.55,
      ly = -0.45,
      ax = lx,
      ay = ly,
      t = seed * 3
    const rgb = (v: string) => {
      cv.style.color = v
      const m = getComputedStyle(cv).color.match(/[\d.]+/g) || ["200", "200", "200"]
      return m.slice(0, 3).map(Number)
    }
    const lo = rgb(c.strong),
      hi = rgb(c.text),
      hot = rgb(c.arc),
      warm = rgb(c.wash)
    const draw = () => {
      if (!W || !H) return
      if (!img) img = g.createImageData(W, H)
      const small = box.clientWidth < 640,
        d = img.data,
        k = 2 / Math.min(H, W * 1.15) / (small && scene === "halo" ? 1.5 : 1),
        cx = W * (0.5 + shift * Math.min(1, (box.clientWidth - 500) / 700)),
        cy = H * (small && shift ? 0.66 : 0.5)
      for (let j = 0; j < H; j++)
        for (let i = 0; i < W; i++) {
          let v = f((i - cx) * k, (j - cy) * k, t, seed, lx, ly)
          const isHot = v >= HOT
          if (isHot) v -= HOT
          if (plain) {
            const o = (j * W + i) * 4,
              z = cl(Math.round(v * 5) / 5)
            d[o] = hi[0]
            d[o + 1] = hi[1]
            d[o + 2] = hi[2]
            d[o + 3] = 255 * z * z * 0.96 + 10
            continue
          }
          const q = v * 2,
            base = Math.floor(q),
            up = q - base > (BAYER[(j & 7) * 8 + (i & 7)] + 0.5) / 64 ? 1 : 0,
            lvl = Math.min(2, base + up),
            o = (j * W + i) * 4
          const col = isHot ? (lvl === 2 ? hot : lvl === 1 ? hot : warm) : lvl === 2 ? hi : lo
          d[o] = col[0]
          d[o + 1] = col[1]
          d[o + 2] = col[2]
          d[o + 3] = lvl === 0 ? (isHot ? 255 : 0) : lvl === 1 && isHot ? 190 : 255
        }
      g.putImageData(img, 0, 0)
    }
    const fit = () => {
      const w = Math.max(8, Math.round(box.clientWidth / px)),
        h = Math.max(8, Math.round(box.clientHeight / px))
      if (w === W && h === H) return
      W = cv.width = w
      H = cv.height = h
      img = null
      draw()
    }
    const loop = (now: number) => {
      raf = 0
      if (!seen) return
      const moving = Math.abs(ax - lx) + Math.abs(ay - ly) > 0.01
      if (now - last > 60) {
        last = now
        lx += (ax - lx) * 0.22
        ly += (ay - ly) * 0.22
        if (live) t += 0.06
        draw()
      }
      if (live || moving) raf = requestAnimationFrame(loop)
    }
    const go = () => {
      if (!raf && !still) raf = requestAnimationFrame(loop)
    }
    const move = (e: PointerEvent) => {
      const r = box.getBoundingClientRect()
      ax = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width) * 2 - 1))
      ay = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height) * 2 - 1))
      go()
    }
    const leave = () => {
      ax = 0.55
      ay = -0.45
      go()
    }
    const host = (box.closest("[data-art]") as HTMLElement) || box
    const ro = new ResizeObserver(fit)
    ro.observe(box)
    const io = new IntersectionObserver((e) => {
      seen = e[0].isIntersecting
      if (seen && live) go()
    })
    io.observe(cv)
    if (!still) {
      host.addEventListener("pointermove", move)
      host.addEventListener("pointerleave", leave)
    }
    fit()
    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      host.removeEventListener("pointermove", move)
      host.removeEventListener("pointerleave", leave)
    }
  }, [scene, seed, px, live, still, plain, shift])
  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%", imageRendering: "pixelated", ...style }}
    />
  )
}
// A picture if one is set, code-drawn art if not.
export function Pic({ image, alt = "", scene, seed, px, live, shift, ratio = "4 / 3", style, children }: any) {
  const src = typeof image === "string" ? image : image?.src
  return (
    <div style={{ position: "relative", overflow: "hidden", aspectRatio: ratio, background: c.page, ...style }}>
      <div className="kp-zoom" style={{ position: "absolute", inset: 0 }}>
        {src ? (
          <img
            src={src}
            srcSet={image?.srcSet}
            alt={image?.alt || alt}
            loading="lazy"
            style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
          />
        ) : (
          <Art scene={scene} seed={seed} px={px} live={live} shift={shift} />
        )}
      </div>
      {children}
    </div>
  )
}
export function Face({ name, seed = 1, image, size = 40, style }: any) {
  const src = typeof image === "string" ? image : image?.src
  return (
    <span
      role="img"
      aria-label={name || "Person"}
      style={{
        position: "relative",
        display: "block",
        flex: "none",
        width: size,
        height: size,
        overflow: "hidden",
        background: c.control,
        ...style,
      }}
    >
      {src ? (
        <img src={src} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      ) : (
        <Art scene="portrait" seed={seed} px={size > 90 ? 2.5 : size > 70 ? 2 : 0.5} plain={size <= 70} />
      )}
    </span>
  )
}
// ---------- Layout and motion helpers ----------
export const up = (i: number, on: boolean, y = 20): React.CSSProperties => ({
  opacity: on ? 1 : 0,
  transform: on ? "none" : "translateY(" + y + "px)",
  transition: "opacity .7s " + curve + " " + i * 70 + "ms, transform .8s " + curve + " " + i * 70 + "ms",
})
export const fit = (min: number, gap: number | string = 1): React.CSSProperties => ({
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, " + min + "px), 1fr))",
  gap,
})
export const H1 = "clamp(38px, 7.2cqw, 88px)",
  H2 = "clamp(30px, 4.6cqw, 56px)",
  H3 = "clamp(21px, 2.2cqw, 26px)"
export const head = (size: string | number = H2): React.CSSProperties =>
  ({
    ...type,
    margin: 0,
    fontSize: size,
    lineHeight: size === H1 ? 1.02 : size === H2 ? 1.08 : 1.25,
    letterSpacing: size === H3 ? "-0.015em" : "-0.035em",
    fontWeight: 400,
    color: c.text,
    textWrap: "balance",
  }) as any
export const lead: React.CSSProperties = {
  ...type,
  margin: 0,
  fontSize: "clamp(16px, 1.5cqw, 18px)",
  lineHeight: 1.55,
  color: c.soft,
  textWrap: "pretty",
} as any
export const Sect = React.forwardRef(function Sect(
  { children, style, pad = true, wide = false, as = "section", inner, ...rest }: any,
  ref: any,
) {
  const Tag = as as any
  return (
    <Tag
      ref={ref}
      {...rest}
      style={{
        ...type,
        position: "relative",
        width: "100%",
        boxSizing: "border-box",
        background: c.page,
        color: c.text,
        colorScheme: "dark",
        containerType: "inline-size",
        ["--kit-sect" as any]: 1,
        ...style,
      }}
    >
      <MotionConfig reducedMotion="user">
        <div
          style={{
            boxSizing: "border-box",
            maxWidth: wide ? undefined : 1280,
            margin: "0 auto",
            padding: pad ? "clamp(64px, 9cqw, 128px) clamp(20px, 5cqw, 72px)" : 0,
            ...inner,
          }}
        >
          {children}
        </div>
      </MotionConfig>
    </Tag>
  )
})
export function Words({
  text,
  on,
  as = "h2",
  size = H2,
  delay = 0,
  style,
}: {
  text: string
  on: boolean
  as?: any
  size?: any
  delay?: number
  style?: React.CSSProperties
}) {
  const Tag = as
  return (
    <Tag style={{ ...head(size), ...style }}>
      {String(text)
        .split(" ")
        .map((w, i) => (
          <React.Fragment key={i}>
            {i > 0 && " "}
            <span
              style={{
                display: "inline-block",
                overflow: "hidden",
                verticalAlign: "top",
                padding: "0 .04em .14em",
                margin: "0 -.04em -.14em",
              }}
            >
              <span
                style={{
                  display: "inline-block",
                  transform: on ? "none" : "translateY(110%)",
                  transition: "transform .9s " + curve + " " + (delay + i * 45) + "ms",
                }}
              >
                {w}
              </span>
            </span>
          </React.Fragment>
        ))}
    </Tag>
  )
}
export function Btn({ children, kind = "main", href, onClick, icon, size = 44, full, style, submit, ...rest }: any) {
  const s: React.CSSProperties = {
    ...button(kind),
    height: size,
    padding: size > 40 ? "0 20px" : "0 14px",
    width: full ? "100%" : undefined,
    textDecoration: "none",
    ...(kind === "solid" ? { background: c.arc, color: c.ink, border: "1px solid " + c.arc } : {}),
    ...style,
  }
  const inner = (
    <>
      <span className="kp-roll" style={{ display: "block", height: 20, lineHeight: "20px", overflow: "hidden" }}>
        <span style={{ display: "block" }}>
          {children}
          <span aria-hidden="true" style={{ display: "block" }}>
            {children}
          </span>
        </span>
      </span>
      {icon && <Ico name={icon} size={14} style={{ transition: "transform .3s " + curve }} />}
    </>
  )
  return href ? (
    <a className="kit-btn kp-btn" href={href} onClick={onClick} style={s} {...rest}>
      {inner}
    </a>
  ) : (
    <button className="kit-btn kp-btn" type={submit ? "submit" : "button"} onClick={onClick} style={s} {...rest}>
      {inner}
    </button>
  )
}
export function Roll({ value, style }: { value: string; style?: React.CSSProperties }) {
  const parts = String(value).split("")
  return (
    <span style={{ position: "relative", display: "inline-flex", fontVariantNumeric: "tabular-nums", lineHeight: 1.1, ...style }}>
      <span style={{ position: "absolute", width: 1, height: 1, overflow: "hidden", clipPath: "inset(50%)" }}>{value}</span>
      {parts.map((d, i) =>
        /\d/.test(d) ? (
          <span
            key={parts.length - i}
            aria-hidden="true"
            style={{ display: "inline-block", height: "1.1em", overflow: "hidden" }}
          >
            <span
              style={{
                display: "block",
                transform: "translateY(" + -Number(d) * 1.1 + "em)",
                transition: "transform .6s " + curve + " " + i * 30 + "ms",
              }}
            >
              {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
                <span key={n} style={{ display: "block", height: "1.1em" }}>
                  {n}
                </span>
              ))}
            </span>
          </span>
        ) : (
          <span key={"s" + (parts.length - i)} aria-hidden="true">
            {d}
          </span>
        ),
      )}
    </span>
  )
}
export function Mark({ name = "Halfpast", size = 20 }: { name?: string; size?: number }) {
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 10,
        fontSize: size * 0.85,
        letterSpacing: "-0.02em",
        color: c.text,
        whiteSpace: "nowrap",
      }}
    >
      <svg aria-hidden="true" width={size} height={size} viewBox="0 0 20 20" fill="none">
        <path d="M1 1h18v18H1z" stroke={c.text} strokeWidth="1.6" />
        <path d="M10 5v5h4" stroke={c.arc} strokeWidth="1.8" />
      </svg>
      {name}
    </span>
  )
}
export function Tag({ children, tone = "plain", style }: any) {
  const col = tone === "good" ? c.good : tone === "bad" ? c.bad : tone === "warn" ? c.warn : tone === "hot" ? c.arc : c.soft
  return (
    <span
      style={{
        ...mono,
        fontSize: 12,
        lineHeight: "16px",
        display: "inline-flex",
        alignItems: "center",
        gap: 6,
        padding: "3px 8px",
        color: col,
        background: tone === "plain" ? c.control : mix(col, 12),
        whiteSpace: "nowrap",
        ...style,
      }}
    >
      {children}
    </span>
  )
}
export function useWidth(first = 600): [React.RefObject<any>, number] {
  const ref = React.useRef<any>(null)
  const [w, setW] = React.useState(first)
  React.useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    const read = () => setW(el.clientWidth || first)
    read()
    const ro = new ResizeObserver(read)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])
  return [ref, w]
}
export { motion, MotionConfig }
