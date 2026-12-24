"use client"

import * as React from "react"
import { useStill, button, c, small, card } from "@/registry/3am/lib/kit"

type Stage = {
  THREE: any
  scene: any
  camera: any
  renderer: any
  host: HTMLElement
  still: boolean
  draw: () => void
  color: (css: string) => any
}

type Unit = { frame?: (t: number, dt: number) => void; resize?: (w: number, h: number) => void; drop?: () => void }

function useStage(build: (s: Stage) => Unit, deps: any[]) {
  const host = React.useRef<HTMLDivElement>(null)
  const still = useStill()
  const poke = React.useRef<() => void>(() => {})
  const [failed, setFailed] = React.useState(false)
  React.useEffect(() => {
    const el = host.current
    if (!el || typeof IntersectionObserver === "undefined") return
    let dead = false,
      seen = false,
      started = false,
      raf = 0,
      last = 0,
      t = 0
    let go = () => {}
    let clean = () => {}
    const start = async () => {
      started = true
      let THREE: any, renderer: any
      try {
        THREE = await import("three")
        if (dead) return
        renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "low-power" })
      } catch {
        if (!dead) setFailed(true)
        return
      }
      const scene = new THREE.Scene()
      const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100)
      const canvas = renderer.domElement as HTMLCanvasElement
      canvas.setAttribute("aria-hidden", "true")
      Object.assign(canvas.style, {
        position: "absolute",
        inset: "0",
        width: "100%",
        height: "100%",
        display: "block",
        opacity: "0",
        transition: "opacity .6s",
      })
      el.appendChild(canvas)
      const probe = document.createElement("span")
      el.appendChild(probe)
      const color = (css: string) => {
        probe.style.color = css
        const m = getComputedStyle(probe).color.match(/[\d.]+/g) || ["255", "255", "255"]
        return new THREE.Color(
          "rgb(" +
            m
              .slice(0, 3)
              .map((v) => Math.round(Number(v)))
              .join(",") +
            ")"
        )
      }
      const draw = () => renderer.render(scene, camera)
      const unit = build({ THREE, scene, camera, renderer, host: el, still, draw, color })
      probe.remove()
      const size = () => {
        const w = el.clientWidth,
          h = el.clientHeight
        if (!w || !h) return
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
        renderer.setSize(w, h, false)
        camera.aspect = w / h
        camera.updateProjectionMatrix()
        unit.resize?.(w, h)
        if (still) unit.frame?.(0, 0)
        draw()
      }
      const ro = new ResizeObserver(size)
      ro.observe(el)
      size()
      canvas.style.opacity = "1"
      const tick = (now: number) => {
        raf = 0
        const dt = Math.min(0.05, (now - last) / 1000)
        last = now
        t += dt
        unit.frame?.(t, dt)
        draw()
        if (seen && !dead) raf = requestAnimationFrame(tick)
      }
      go = () => {
        if (still || raf || !seen || dead) return
        last = performance.now()
        raf = requestAnimationFrame(tick)
      }
      poke.current = () => {
        if (still && !dead) {
          unit.frame?.(0, 0)
          draw()
        }
      }
      clean = () => {
        ro.disconnect()
        unit.drop?.()
        scene.traverse((o: any) => {
          o.geometry?.dispose?.()
          ;(Array.isArray(o.material) ? o.material : [o.material]).forEach((m: any) => m?.dispose?.())
        })
        renderer.dispose()
        renderer.forceContextLoss?.()
        canvas.remove()
      }
      go()
    }
    const io = new IntersectionObserver(
      (e) => {
        seen = e[e.length - 1].isIntersecting
        if (seen && !started) start()
        else if (seen) go()
        else {
          cancelAnimationFrame(raf)
          raf = 0
        }
      },
      { rootMargin: "120px" }
    )
    io.observe(el)
    return () => {
      dead = true
      cancelAnimationFrame(raf)
      io.disconnect()
      poke.current = () => {}
      clean()
    }
  }, [still, ...deps])
  return { host, poke, failed }
}

function onDrag(el: HTMLElement, move: (dx: number, dy: number) => void, hold?: (down: boolean) => void) {
  let id = -1,
    x = 0,
    y = 0
  const down = (e: PointerEvent) => {
    if ((e.target as HTMLElement).closest("button")) return
    id = e.pointerId
    x = e.clientX
    y = e.clientY
    el.setPointerCapture(id)
    hold?.(true)
  }
  const mv = (e: PointerEvent) => {
    if (e.pointerId !== id) return
    move(e.clientX - x, e.clientY - y)
    x = e.clientX
    y = e.clientY
  }
  const up = (e: PointerEvent) => {
    if (e.pointerId !== id) return
    id = -1
    hold?.(false)
  }
  el.addEventListener("pointerdown", down)
  el.addEventListener("pointermove", mv)
  el.addEventListener("pointerup", up)
  el.addEventListener("pointercancel", up)
  return () => {
    el.removeEventListener("pointerdown", down)
    el.removeEventListener("pointermove", mv)
    el.removeEventListener("pointerup", up)
    el.removeEventListener("pointercancel", up)
  }
}

const stageBox = (height: number, grab = true): React.CSSProperties => ({
  position: "relative",
  height,
  overflow: "hidden",
  touchAction: "pan-y",
  cursor: grab ? "grab" : "default",
  userSelect: "none",
})

const chip = (on: boolean): React.CSSProperties => ({
  ...button("quiet"),
  height: 32,
  padding: "0 12px",
  fontSize: 12,
  borderColor: on ? c.arc : c.line,
  background: on ? c.wash : "transparent",
  color: on ? c.arc : c.soft,
})

const NoStage = () => (
  <div
    style={{ ...small, position: "absolute", inset: 0, display: "grid", placeItems: "center", padding: 20, textAlign: "center" }}
  >
    This browser cannot show 3D.
  </div>
)

const CRATERS = [
  [0.35, 0.45, 0.82, 0.5],
  [-0.55, 0.1, 0.83, 0.34],
  [0.2, -0.62, 0.76, 0.3],
  [-0.3, 0.8, -0.52, 0.42],
  [0.75, -0.2, -0.63, 0.5],
  [-0.8, -0.42, -0.43, 0.38],
]

const FORMS = ["Moon", "Ring", "Block", "Tide", "Knot"]

function formPoints(kind: string, n: number) {
  const out = new Float32Array(n * 3),
    gold = Math.PI * (3 - Math.sqrt(5))
  for (let i = 0; i < n; i++) {
    const u = (i + 0.5) / n,
      r1 = Math.abs(Math.sin(i * 127.1) * 43758.5453) % 1,
      r2 = Math.abs(Math.sin(i * 311.7) * 24634.6345) % 1
    let x = 0,
      y = 0,
      z = 0
    if (kind === "Moon") {
      y = 1 - 2 * u
      const r = Math.sqrt(1 - y * y),
        a = i * gold
      x = Math.cos(a) * r
      z = Math.sin(a) * r
      let k = 1
      for (const [cx, cy, cz, w] of CRATERS) {
        const g = Math.acos(Math.max(-1, Math.min(1, x * cx + y * cy + z * cz))) / w
        if (g < 1) k -= 0.2 * (1 - g * g)
        else if (g < 1.35) k += 0.07 * (1 - (g - 1) / 0.35)
      }
      x *= k
      y *= k
      z *= k
    } else if (kind === "Ring") {
      const a = u * Math.PI * 2 * 89,
        b = r1 * Math.PI * 2
      x = (0.82 + 0.28 * Math.cos(b)) * Math.cos(a)
      y = (0.82 + 0.28 * Math.cos(b)) * Math.sin(a)
      z = 0.28 * Math.sin(b)
    } else if (kind === "Block") {
      const f = i % 6,
        a = (Math.round(r1 * 18) / 18) * 1.44 - 0.72,
        b = (Math.round(r2 * 18) / 18) * 1.44 - 0.72,
        s = f % 2 ? 0.72 : -0.72
      if (f < 2) {
        x = s
        y = a
        z = b
      } else if (f < 4) {
        x = a
        y = s
        z = b
      } else {
        x = a
        y = b
        z = s
      }
    } else if (kind === "Tide") {
      const side = Math.ceil(Math.sqrt(n))
      x = ((i % side) / side) * 2.5 - 1.25
      z = (Math.floor(i / side) / side) * 2.5 - 1.25
      y = Math.sin(x * 3.4 + z * 1.2) * 0.2 + Math.cos(z * 4.1) * 0.14
    } else {
      const a = u * Math.PI * 2 * 2,
        r = 0.62 + 0.26 * Math.cos(1.5 * a),
        b = r1 * Math.PI * 2,
        w = 0.13 * Math.sqrt(r2)
      x = r * Math.cos(a) + w * Math.cos(b)
      y = r * Math.sin(a) + w * Math.sin(b)
      z = 0.4 * Math.sin(1.5 * a) + w * Math.cos(b * 2)
    }
    out[i * 3] = x
    out[i * 3 + 1] = y
    out[i * 3 + 2] = z
  }
  return out
}

export interface ShapeShiftProps {
  /** Shape shown at the start. */
  first?: "Moon" | "Ring" | "Block" | "Tide" | "Knot"
  /** Number of points. More points need a faster device. */
  count?: number
  /** Size of each point in pixels. */
  size?: number
  /** Moves to the next shape by itself every few seconds. */
  auto?: boolean
  /** Height of the drawing area in pixels. */
  stageHeight?: number
  /** Extra styles for the outer box. */
  style?: React.CSSProperties
}

/**
 * Thousands of points that rebuild themselves into new shapes.
 *
 * Keyboard and screen readers: Shapes are chosen with buttons that say which one is on.
 *
 * When not to use it: Use one per page. Two of them make older phones warm.
 *
 * @example
 * <ShapeShift
 *   first="Moon"
 *   count={5200}
 *   size={3}
 * />
 */
export function ShapeShift({ first = "Moon", count = 5200, size = 3, auto = true, stageHeight = 340, style }: ShapeShiftProps) {
  const [form, setForm] = React.useState(Math.max(0, FORMS.indexOf(first)))
  const change = React.useRef<(i: number) => void>(() => {})
  const now = React.useRef(form)
  const { host, poke, failed } = useStage(
    ({ THREE, scene, camera, host: el, still, color }) => {
      camera.position.set(0, 0, 5)
      const a = formPoints(FORMS[now.current], count),
        b = a.slice(),
        delay = new Float32Array(count),
        lit = new Float32Array(count)
      for (let i = 0; i < count; i++) {
        delay[i] = Math.abs(Math.sin(i * 78.233) * 43758.5453) % 1
        lit[i] = Math.abs(Math.sin(i * 39.425) * 9631.13) % 1 < 0.1 ? 1 : 0
      }
      const geo = new THREE.BufferGeometry()
      geo.setAttribute("position", new THREE.BufferAttribute(a, 3))
      geo.setAttribute("to", new THREE.BufferAttribute(b, 3))
      geo.setAttribute("wait", new THREE.BufferAttribute(delay, 1))
      geo.setAttribute("lit", new THREE.BufferAttribute(lit, 1))
      const mat = new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        uniforms: {
          mixer: { value: 1 },
          time: { value: 0 },
          px: { value: 6 },
          pointer: { value: new THREE.Vector2(9, 9) },
          aspect: { value: 1 },
          base: { value: color(c.soft) },
          arc: { value: color(c.arc) },
        },
        vertexShader:
          "attribute vec3 to; attribute float wait; attribute float lit; uniform float mixer; uniform float time; uniform float px; uniform vec2 pointer; uniform float aspect; varying float vLit; varying float vFar; void main(){ float m=smoothstep(wait*.45,.55+wait*.45,mixer); vec3 p=mix(position,to,m); float mid=m*(1.-m)*4.; p+=normalize(p+.001)*mid*(.25+wait*.5); p+=.012*sin(time*1.4+wait*40.+p.yzx*5.); vec4 q=modelViewMatrix*vec4(p,1.); vec4 s=projectionMatrix*q; vec2 d=(s.xy/s.w-pointer)*vec2(aspect,1.); float k=smoothstep(.42,0.,length(d)); s.xy+=normalize(d+.0001)/vec2(aspect,1.)*k*.16*s.w; vLit=max(lit,k*.9); vFar=smoothstep(6.2,3.9,-q.z); gl_PointSize=px*(.8+vLit*.7)/-q.z; gl_Position=s; }",
        fragmentShader:
          "uniform vec3 base; uniform vec3 arc; varying float vLit; varying float vFar; void main(){ gl_FragColor=vec4(mix(base,arc,vLit),mix(.12,.9,vFar)); \n#include <colorspace_fragment>\n }",
      })
      const cloud = new THREE.Points(geo, mat)
      cloud.frustumCulled = false
      scene.add(cloud)
      let mix = 1,
        ry = 0.4,
        rx = 0.25,
        vy = 0,
        held = false,
        rest = 0
      const ss = (e0: number, e1: number, v: number) => {
        const x = Math.max(0, Math.min(1, (v - e0) / (e1 - e0)))
        return x * x * (3 - 2 * x)
      }
      change.current = (i) => {
        for (let k = 0; k < count; k++) {
          const m = ss(delay[k] * 0.45, 0.55 + delay[k] * 0.45, mix)
          for (let j = 0; j < 3; j++) a[k * 3 + j] += (b[k * 3 + j] - a[k * 3 + j]) * m
        }
        b.set(formPoints(FORMS[i], count))
        geo.attributes.position.needsUpdate = true
        geo.attributes.to.needsUpdate = true
        mix = still ? 1 : 0
        rest = 0
      }
      const aim = new THREE.Vector2(9, 9)
      const over = (e: PointerEvent) => {
        if (e.pointerType === "touch") return
        const r = el.getBoundingClientRect()
        const x = ((e.clientX - r.left) / r.width) * 2 - 1,
          y = 1 - ((e.clientY - r.top) / r.height) * 2
        if (aim.x > 5) mat.uniforms.pointer.value.set(x, y)
        aim.set(x, y)
      }
      const out = () => aim.set(9, 9)
      el.addEventListener("pointermove", over)
      el.addEventListener("pointerleave", out)
      const off = onDrag(
        el,
        (dx, dy) => {
          ry += dx * 0.007
          rx += dy * 0.005
          vy = dx * 0.4
          poke.current()
        },
        (d) => {
          held = d
          el.style.cursor = d ? "grabbing" : "grab"
        }
      )
      return {
        resize: (w, h) => {
          camera.position.z = w < h ? 5 * (h / w) : 5
          mat.uniforms.aspect.value = w / h
          mat.uniforms.px.value = size * 4.4 * Math.min(window.devicePixelRatio || 1, 2)
        },
        frame: (t, dt) => {
          mix = still ? 1 : Math.min(1, mix + dt / 1.5)
          rest += dt
          if (auto && !still && !held && rest > 5) {
            const n = (now.current + 1) % FORMS.length
            now.current = n
            setForm(n)
            change.current(n)
          }
          if (!held) {
            ry += dt * (0.22 + vy)
            vy *= Math.exp(-dt * 3)
          }
          cloud.rotation.set(rx, ry, 0)
          mat.uniforms.mixer.value = mix
          mat.uniforms.time.value = t
          if (aim.x > 5) mat.uniforms.pointer.value.set(9, 9)
          else mat.uniforms.pointer.value.lerp(aim, 1 - Math.exp(-dt * 12))
        },
        drop: () => {
          off()
          el.removeEventListener("pointermove", over)
          el.removeEventListener("pointerleave", out)
        },
      }
    },
    [count, size, auto]
  )
  const pick = (i: number) => {
    setForm(i)
    now.current = i
    change.current(i)
    poke.current()
  }
  return (
    <div style={{ ...style, ...card }}>
      <div ref={host} style={stageBox(stageHeight)}>
        {failed && <NoStage />}
      </div>
      <div role="group" aria-label="Shape" style={{ display: "flex", flexWrap: "wrap", gap: 6, padding: "0 20px 20px" }}>
        {FORMS.map((f, i) => (
          <button
            className="kit-btn"
            key={f}
            type="button"
            aria-pressed={i === form}
            onClick={() => pick(i)}
            style={chip(i === form)}
          >
            {f}
          </button>
        ))}
      </div>
    </div>
  )
}
