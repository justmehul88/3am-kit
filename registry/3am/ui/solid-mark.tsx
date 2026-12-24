"use client"

import * as React from "react"
import { useStill, small, c, card } from "@/registry/3am/lib/kit"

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

const NoStage = () => (
  <div
    style={{ ...small, position: "absolute", inset: 0, display: "grid", placeItems: "center", padding: 20, textAlign: "center" }}
  >
    This browser cannot show 3D.
  </div>
)

export interface SolidMarkProps {
  /** Which symbol to show. */
  shape?: "Clock" | "Bolt" | "Moon" | "Star"
  /** How thick it is. */
  depth?: number
  /** How fast it turns by itself. 0 stops it. */
  speed?: number
  /** Height of the drawing area in pixels. */
  stageHeight?: number
  /** Small line under the symbol. */
  note?: string
  /** Extra styles for the outer box. */
  style?: React.CSSProperties
}

/**
 * A solid 3D symbol you can throw and spin.
 *
 * Keyboard and screen readers: Read out as one picture with the name of the shape.
 *
 * When not to use it: Skip it for your real logo. Use Model Viewer with your own file.
 *
 * @example
 * <SolidMark
 *   shape="Clock"
 *   depth={0.5}
 *   speed={3}
 *   note="Drag it, then let go"
 * />
 */
export function SolidMark({
  shape = "Clock",
  depth = 0.5,
  speed = 3,
  stageHeight = 320,
  note = "Drag it, then let go",
  style,
}: SolidMarkProps) {
  const { host, poke, failed } = useStage(
    ({ THREE, scene, camera, host: el, still, color }) => {
      camera.position.z = 6.2
      const s = new THREE.Shape(),
        poly = (p: number[][]) => p.forEach(([x, y], i) => (i ? s.lineTo(x, y) : s.moveTo(x, y)))
      if (shape === "Bolt") {
        poly([
          [0.25, 1.25],
          [-0.85, -0.2],
          [-0.1, -0.2],
          [-0.3, -1.25],
          [0.85, 0.3],
          [0.08, 0.3],
        ])
        s.closePath()
      } else if (shape === "Moon") {
        s.absarc(0, 0, 1.1, 0.95, 5.65, false)
        s.absarc(0.62, 0.12, 0.86, 5.05, 1.62, true)
        s.closePath()
      } else if (shape === "Star") {
        poly(
          Array.from({ length: 8 }, (_, i) => {
            const r = i % 2 ? 0.36 : 1.25,
              a = (i / 8) * Math.PI * 2 + Math.PI / 2
            return [Math.cos(a) * r, Math.sin(a) * r]
          })
        )
        s.closePath()
      } else {
        poly([
          [-1, -1],
          [1, -1],
          [1, 1],
          [-1, 1],
        ])
        s.closePath()
        const h = new THREE.Path()
        ;[
          [-0.74, -0.74],
          [-0.74, 0.74],
          [-0.1, 0.74],
          [-0.1, -0.02],
          [0.44, -0.02],
          [0.44, -0.26],
          [0.74, -0.26],
          [0.74, -0.74],
        ].forEach(([x, y], i) => (i ? h.lineTo(x, y) : h.moveTo(x, y)))
        h.closePath()
        s.holes.push(h)
      }
      const geo = new THREE.ExtrudeGeometry(s, {
        depth,
        bevelEnabled: true,
        bevelSize: 0.035,
        bevelThickness: 0.035,
        bevelSegments: 1,
        curveSegments: 40,
      })
      geo.center()
      const arc = color(c.arc),
        body = new THREE.Group()
      body.add(
        new THREE.Mesh(
          geo,
          new THREE.MeshStandardMaterial({ color: color(c.strong), roughness: 0.42, metalness: 0.35, flatShading: true })
        )
      )
      body.add(new THREE.LineSegments(new THREE.EdgesGeometry(geo, 28), new THREE.LineBasicMaterial({ color: arc })))
      scene.add(body)
      scene.add(new THREE.AmbientLight(0xffffff, 0.55))
      const key = new THREE.DirectionalLight(0xffffff, 2.6),
        rim = new THREE.PointLight(arc, 34, 14)
      key.position.set(-3, 4, 5)
      rim.position.set(3, -1, 2.5)
      scene.add(key, rim)
      let rx = 0.28,
        ry = -0.55,
        vx = 0,
        vy = 0,
        held = false,
        px = 0,
        py = 0
      const over = (e: PointerEvent) => {
        const r = el.getBoundingClientRect()
        px = ((e.clientX - r.left) / r.width) * 2 - 1
        py = 1 - ((e.clientY - r.top) / r.height) * 2
      }
      el.addEventListener("pointermove", over)
      const off = onDrag(
        el,
        (dx, dy) => {
          ry += dx * 0.011
          rx += dy * 0.009
          vy = dx * 0.65
          vx = dy * 0.5
          poke.current()
        },
        (d) => {
          held = d
          el.style.cursor = d ? "grabbing" : "grab"
        }
      )
      return {
        resize: (w, h) => {
          camera.position.z = w < h ? 6.2 * (h / w) : 6.2
        },
        frame: (t, dt) => {
          if (!held && !still) {
            ry += dt * (speed * 0.12 + vy)
            rx += dt * vx
            const slow = Math.exp(-dt * 1.7)
            vy *= slow
            vx *= slow
            if (Math.abs(vx) < 0.4) rx += (0.28 + py * -0.18 - rx) * (1 - Math.exp(-dt * 2))
          }
          body.rotation.set(rx, ry, 0)
          body.position.y = still ? 0 : Math.sin(t * 1.1) * 0.05
          rim.position.set(px * 3.2, py * 2.2, 2.5)
        },
        drop: () => {
          off()
          el.removeEventListener("pointermove", over)
        },
      }
    },
    [shape, depth, speed]
  )
  return (
    <div style={{ ...style, ...card }}>
      <div ref={host} role="img" aria-label={shape + " in 3D"} style={stageBox(stageHeight)}>
        {failed && <NoStage />}
      </div>
      {note && <div style={{ ...small, padding: "0 20px 16px", textAlign: "center" }}>{note}</div>}
    </div>
  )
}
