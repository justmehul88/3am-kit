"use client"

import * as React from "react"
import { useStill, small, c, card, between, num } from "@/registry/3am/lib/kit"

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

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]

export interface HourCityProps {
  /** Heading above the city. */
  title?: string
  /** Word after the numbers. */
  unit?: string
  /** Any number. Changes the sample week. */
  seed?: number
  /** Busiest hour, from 0 to 23. */
  peak?: number
  /** Height of the drawing area in pixels. */
  stageHeight?: number
  /** Extra styles for the outer box. */
  style?: React.CSSProperties
}

/**
 * A week of activity as a small city you can turn.
 *
 * Keyboard and screen readers: Read out as one picture with the total and the busiest hour.
 *
 * When not to use it: The week is sample data. Skip it when people need exact values for every hour.
 *
 * @example
 * <HourCity
 *   title="When the work happens"
 *   unit="commits"
 *   seed={7}
 *   peak={3}
 * />
 */
export function HourCity({
  title = "When the work happens",
  unit = "commits",
  seed = 7,
  peak = 3,
  stageHeight = 320,
  style,
}: HourCityProps) {
  const [at, setAt] = React.useState<number | null>(null)
  const hot = React.useRef<number | null>(null)
  const data = React.useMemo(
    () =>
      Array.from({ length: 7 * 24 }, (_, i) => {
        const d = Math.floor(i / 24),
          h = i % 24,
          noise = Math.abs(Math.sin((i + 1) * 12.9898 * seed) * 43758.5453) % 1
        const near = Math.min(Math.abs(h - peak), 24 - Math.abs(h - peak)),
          work = Math.exp(-Math.pow((h - 15) / 4, 2)) * 0.45
        return Math.round((Math.exp(-Math.pow(near / 2.6, 2)) + work * (d > 4 ? 0.35 : 1)) * (0.45 + noise * 0.55) * 48)
      }),
    [seed, peak]
  )
  const best = data.indexOf(Math.max(...data)),
    total = data.reduce((a, b) => a + b, 0)
  const { host, poke, failed } = useStage(
    ({ THREE, scene, camera, host: el, still, color }) => {
      camera.fov = 18
      const city = new THREE.Group()
      scene.add(city)
      const max = Math.max(1, ...data),
        low = color(c.control),
        high = color(c.arc),
        white = color(c.text),
        tone = new THREE.Color()
      const box = new THREE.BoxGeometry(0.8, 1, 0.8)
      box.translate(0, 0.5, 0)
      const bars = new THREE.InstancedMesh(box, new THREE.MeshLambertMaterial(), data.length)
      const plate = new THREE.Mesh(
        new THREE.BoxGeometry(24.8, 0.12, 7.8),
        new THREE.MeshLambertMaterial({ color: color(c.raised) })
      )
      plate.position.y = -0.07
      city.add(bars, plate)
      scene.add(new THREE.AmbientLight(0xffffff, 1.5))
      const lamp = new THREE.DirectionalLight(0xffffff, 2.4)
      lamp.position.set(-6, 12, 9)
      scene.add(lamp)
      const spot = new THREE.Object3D(),
        ray = new THREE.Raycaster(),
        mouse = new THREE.Vector2()
      const tall = new Float32Array(data.length)
      let ry = -0.5,
        aimY = -0.5,
        born = 0
      const over = (e: PointerEvent) => {
        const r = el.getBoundingClientRect()
        mouse.set(((e.clientX - r.left) / r.width) * 2 - 1, 1 - ((e.clientY - r.top) / r.height) * 2)
        ray.setFromCamera(mouse, camera)
        bars.computeBoundingSphere()
        const id = ray.intersectObject(bars)[0]?.instanceId ?? null
        if (id !== hot.current) {
          hot.current = id
          setAt(id)
          poke.current()
        }
      }
      const out = () => {
        hot.current = null
        setAt(null)
        poke.current()
      }
      el.addEventListener("pointermove", over)
      el.addEventListener("pointerleave", out)
      const off = onDrag(el, (dx) => {
        aimY = Math.max(-1.25, Math.min(1.25, aimY + dx * 0.006))
        poke.current()
      })
      return {
        resize: (w, h) => {
          const far = Math.max(44, 86 * (h / w))
          camera.position.set(0, far * 0.62, far * 0.8)
          camera.lookAt(0, 1.1, 0)
        },
        frame: (t, dt) => {
          born += dt
          ry += (aimY - ry) * (still ? 1 : 1 - Math.exp(-dt * 9))
          city.rotation.y = ry
          for (let i = 0; i < data.length; i++) {
            const h = i % 24,
              d = Math.floor(i / 24),
              v = data[i] / max,
              on = hot.current === i
            const want = born * 1.6 > (h + d * 1.5) * 0.045 || still ? 0.06 + v * 4.6 : 0.02
            tall[i] += (want - tall[i]) * (still ? 1 : 1 - Math.exp(-dt * 7))
            spot.position.set(h - 11.5, 0, d - 3)
            spot.scale.set(1, Math.max(0.02, tall[i]), 1)
            spot.updateMatrix()
            bars.setMatrixAt(i, spot.matrix)
            bars.setColorAt(i, on ? white : tone.copy(low).lerp(high, Math.pow(v, 1.4)))
          }
          bars.instanceMatrix.needsUpdate = true
          if (bars.instanceColor) bars.instanceColor.needsUpdate = true
        },
        drop: () => {
          off()
          el.removeEventListener("pointermove", over)
          el.removeEventListener("pointerleave", out)
        },
      }
    },
    [data]
  )
  const k = at ?? best,
    hour = (h: number) => String(h).padStart(2, "0") + ":00"
  return (
    <div style={{ ...style, ...card }}>
      <div style={{ ...between, flexWrap: "wrap", padding: "20px 20px 0" }}>
        <div>
          <div style={{ color: c.soft }}>{title}</div>
          <div style={{ ...num, fontSize: 28, lineHeight: "1.3em", letterSpacing: "-0.03em" }}>
            {total.toLocaleString("en-US")} <span style={{ ...small, letterSpacing: 0 }}>{unit}</span>
          </div>
        </div>
        <div style={{ textAlign: "right" }}>
          <div style={small}>{at === null ? "Busiest hour" : "Selected"}</div>
          <div style={num}>
            {DAYS[Math.floor(k / 24)]} {hour(k % 24)}, <span style={{ color: c.arc }}>{data[k]}</span>
          </div>
        </div>
      </div>
      <div
        ref={host}
        role="img"
        aria-label={
          title +
          ". " +
          total +
          " " +
          unit +
          " this week. Busiest hour is " +
          DAYS[Math.floor(best / 24)] +
          " at " +
          hour(best % 24) +
          " with " +
          data[best] +
          "."
        }
        style={stageBox(stageHeight)}
      >
        {failed && <NoStage />}
      </div>
      <div style={{ ...between, ...small, padding: "0 20px 16px" }}>
        <span>Seven days, hour by hour</span>
        <span>Drag to turn</span>
      </div>
    </div>
  )
}
