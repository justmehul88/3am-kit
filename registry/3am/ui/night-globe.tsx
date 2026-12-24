"use client"

import * as React from "react"
import { useStill, button, c, small, card, between, strong, num, enter } from "@/registry/3am/lib/kit"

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

const LAND =
  "AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPCf//8HAAAAAAAAAAAAAAAAyPzz//8A4AAAAAADAAAAAACAlAnw//8AAAAAB4AfAAAAAADAAywA/P8AAABgAP4fAAEAAQIAPvYH+H8AAABguP//7x8A4P//K9wc+B8AgH+g1///////z////z98+AMC4L/8////////AP///684+AAB8P7///////9/wP///wMGcAAAfP7//////38fgAf+/wd+AAAAfP7//////wEBAAH4/x9+AABAKP//////f8ABAADw/3//AQCw+P///////8AAAADg////AwDA/////////wAAAADA//8vBwDA/////////wAAAADA//8/AACA/6/v////fwAAAADA//8PAACA1wf3////PwIAAADA//8HAADwYW/P////DwEAAACA//8DAADwQPnP//9/BAEAAACA//8DAAAAD+D/////yAAAAAAA/v8BAADgD8D/////IAAAAAAA+n8AAADwf9f/////AQAAAAAA/IMAAADw///3////AQAAAAAA8IEAAAD8/7/P////AAAAAAAA4AEAAAD8/79/+P9/AQAAAAAAwBEAAAD+/3//8OcHAAAAAAAAwBsYAAD8/39/4MMLAAAAAAAAAB4AAAD+//8e4IEHAQAAAAAAAHAAAAD+//8HwIAPAwAAAAAAAAAUAAD8//8JwIAGAAAAAAAAAID+AAD4//8PAIAABAAAAAAAAAD+AQDw/f8PAAEBAAAAAAAAAAD+DwAA8P8HAIBhAAAAAAAAAAD/DwAA8P8DAABzAAAAAAAAAAD/PwAA8P8BAABzMQAAAAAAAAD//wEA8P8AAAACwQMAAAAAAAD//wMA4P8AAAAEgAcAAAAAAAD//wMA4P8AAACABQEAAAAAAAD+/wEA4P8AAAAAAAAAAAAAAAD+/wAA4P8IAAAAMAAAAAAAAAD4/wAA4P8MAAAAfgIAAAAAAADw/wAA4D8MAAAA/gcAAAAAAADw/wAA4D8GAADA/w8AAAAAAADwPwAAwD8GAADg/w8AAAAAAADwHwAAwB8AAADg/x8AAAAAAAD4DwAAgB8AAADA/x8AAAAAAAD4DwAAgA8AAADA/x8AAAAAAAD4BwAAgAMAAADAwx8AAAAAAAD4AQAAAAAAAAAAAA8AAAAAAAD4AAAAAAAAAAAAAARAAAAAAAA8AAAAAAAAAAAAAAQgAAAAAAA4AAAAAAAAAAAAAAAQAAAAAAAcAAAAAAAAAAAAAAAIAAAAAAAcAAAAAAAAAAAAAAAAAAAAAAAMAQAAAAAAAAAAAAAAAAAAAAAYAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA"

function landAt(bits: string, lat: number, lng: number) {
  const x = Math.floor(((lng + 180) / 360) * 144) % 144,
    y = Math.min(71, Math.floor(((90 - lat) / 180) * 72)),
    i = y * 144 + x
  return (bits.charCodeAt(i >> 3) >> (i & 7)) & 1
}

export interface NightGlobeProps {
  /** Text above the globe. */
  title?: string
  /** Cities to mark, with latitude and longitude. The first one sends lines to the others. */
  places?: Array<{ name: string; lat: number; lng: number }>
  /** How fast it turns by itself. 0 stops it. */
  speed?: number
  /** Height of the globe area in pixels. */
  stageHeight?: number
  /** Extra styles for the outer box. */
  style?: React.CSSProperties
}

const DEFAULT_NIGHT_GLOBE_PLACES: NonNullable<NightGlobeProps["places"]> = [
  { name: "Lisbon", lat: 38.7, lng: -9.1 },
  { name: "Nairobi", lat: -1.3, lng: 36.8 },
  { name: "Mumbai", lat: 19.1, lng: 72.9 },
  { name: "Osaka", lat: 34.7, lng: 135.5 },
  { name: "Bogota", lat: 4.7, lng: -74.1 },
]

/**
 * A turning globe that flies to the place you pick.
 *
 * Keyboard and screen readers: Every place is also a button under the globe, so dragging is never needed.
 *
 * When not to use it: Skip it to give directions. It shows where, not how to get there.
 *
 * @example
 * <NightGlobe
 *   title="Who is still awake"
 *   places={[
 *     { name: "Lisbon", lat: 38.7, lng: -9.1 },
 *     { name: "Nairobi", lat: -1.3, lng: 36.8 },
 *   ]}
 *   speed={2}
 * />
 */
export function NightGlobe({
  title = "Who is still awake",
  places = DEFAULT_NIGHT_GLOBE_PLACES,
  speed = 2,
  stageHeight = 340,
  style,
}: NightGlobeProps) {
  const [at, setAt] = React.useState(0)
  const goal = React.useRef<{ x: number; y: number } | null>(null)
  const key = JSON.stringify(places)
  const { host, poke, failed } = useStage(
    ({ THREE, scene, camera, host: el, still, color }) => {
      camera.position.z = 4.5
      const world = new THREE.Group()
      scene.add(world)
      const rad = Math.PI / 180
      const spot = (lat: number, lng: number, r = 1) =>
        new THREE.Vector3(
          Math.cos(lat * rad) * Math.sin(lng * rad),
          Math.sin(lat * rad),
          Math.cos(lat * rad) * Math.cos(lng * rad)
        ).multiplyScalar(r)
      const sun = new THREE.Vector3(-0.75, 0.45, 0.55).normalize()
      const line = color(c.strong),
        arc = color(c.arc),
        page = color(c.surface),
        soft = color(c.text)
      const ball = new THREE.Mesh(
        new THREE.SphereGeometry(0.985, 64, 48),
        new THREE.ShaderMaterial({
          uniforms: { base: { value: page }, rim: { value: line } },
          vertexShader:
            "varying vec3 n; varying vec3 v; void main(){ n=normalize(normalMatrix*normal); vec4 p=modelViewMatrix*vec4(position,1.); v=normalize(-p.xyz); gl_Position=projectionMatrix*p; }",
          fragmentShader:
            "uniform vec3 base; uniform vec3 rim; varying vec3 n; varying vec3 v; void main(){ float f=pow(1.-max(dot(n,v),0.),3.5); gl_FragColor=vec4(mix(base,rim,f*.75),1.); \n#include <colorspace_fragment>\n }",
        })
      )
      world.add(ball)
      const bits = atob(LAND),
        pts: number[] = []
      for (let lat = -58; lat < 84; lat += 1.7) {
        const count = Math.round(Math.cos(lat * rad) * 212)
        for (let i = 0; i < count; i++) {
          const lng = -180 + (i / count) * 360
          if (landAt(bits, lat, lng)) {
            const p = spot(lat, lng)
            pts.push(p.x, p.y, p.z)
          }
        }
      }
      const geo = new THREE.BufferGeometry()
      geo.setAttribute("position", new THREE.Float32BufferAttribute(pts, 3))
      const dots = new THREE.ShaderMaterial({
        transparent: true,
        uniforms: { sun: { value: sun }, day: { value: soft }, night: { value: line }, px: { value: 4 } },
        vertexShader:
          "uniform vec3 sun; uniform float px; varying float l; void main(){ vec3 w=normalize(mat3(modelMatrix)*position); l=smoothstep(-.2,.55,dot(w,sun)); vec4 p=modelViewMatrix*vec4(position,1.); gl_PointSize=px/-p.z; gl_Position=projectionMatrix*p; }",
        fragmentShader:
          "uniform vec3 day; uniform vec3 night; varying float l; void main(){ if(length(gl_PointCoord-.5)>.5) discard; gl_FragColor=vec4(mix(night,day,l),mix(.55,.95,l)); \n#include <colorspace_fragment>\n }",
      })
      world.add(new THREE.Points(geo, dots))
      const pins: any[] = [],
        trails: any[] = []
      places.forEach((p: any, i: number) => {
        const dot = new THREE.Mesh(
          new THREE.PlaneGeometry(0.036, 0.036),
          new THREE.MeshBasicMaterial({ color: arc, side: THREE.DoubleSide })
        )
        const ring = new THREE.Mesh(
          new THREE.RingGeometry(0.03, 0.036, 32),
          new THREE.MeshBasicMaterial({ color: arc, transparent: true, side: THREE.DoubleSide })
        )
        const v = spot(p.lat, p.lng, 1.006)
        for (const m of [dot, ring]) {
          m.position.copy(v)
          m.lookAt(v.clone().multiplyScalar(2))
          world.add(m)
        }
        pins.push(ring)
        if (!i) return
        const a = spot(places[0].lat, places[0].lng),
          b = spot(p.lat, p.lng),
          far = a.angleTo(b)
        const mid = a
          .clone()
          .add(b)
          .normalize()
          .multiplyScalar(1 + far * 0.42)
        const mat = new THREE.ShaderMaterial({
          transparent: true,
          depthWrite: false,
          uniforms: { t: { value: 0 }, col: { value: arc } },
          vertexShader: "varying float u; void main(){ u=uv.x; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",
          fragmentShader:
            "uniform float t; uniform vec3 col; varying float u; void main(){ float d=t-u; float tail=d>0.&&d<.45?1.-d/.45:0.; gl_FragColor=vec4(col,.16+tail*.84); \n#include <colorspace_fragment>\n }",
        })
        world.add(
          new THREE.Mesh(
            new THREE.TubeGeometry(
              new THREE.CubicBezierCurve3(a, a.clone().lerp(mid, 0.75), b.clone().lerp(mid, 0.75), b),
              48,
              0.0045,
              6
            ),
            mat
          )
        )
        trails.push(mat)
      })
      let rx = (places[0]?.lat ?? 20) * rad * 0.8,
        ry = -((places[0]?.lng ?? 0) * rad),
        vy = 0,
        held = false,
        rest = 0
      const off = onDrag(
        el,
        (dx, dy) => {
          goal.current = null
          rest = 3
          ry += dx * 0.006
          rx = Math.max(-1.1, Math.min(1.1, rx + dy * 0.004))
          vy = dx * 0.35
          if (still) poke.current()
        },
        (d) => {
          held = d
          el.style.cursor = d ? "grabbing" : "grab"
        }
      )
      return {
        resize: (w, h) => {
          camera.position.z = w < h ? 4.5 * (h / w) : 4.5
          dots.uniforms.px.value = h * Math.min(window.devicePixelRatio || 1, 2) * 0.034
        },
        frame: (t, dt) => {
          const g = goal.current
          if (g) {
            const turn = Math.atan2(Math.sin(g.y - ry), Math.cos(g.y - ry)),
              k = still ? 1 : 1 - Math.exp(-dt * 4.5)
            ry += turn * k
            rx += (g.x - rx) * k
            vy = 0
            if (Math.abs(turn) < 0.004) {
              goal.current = null
              rest = 0
            }
          } else if (!held) {
            rest += dt
            ry += dt * (speed * 0.05 * Math.min(1, Math.max(0, (rest - 4) / 2)) + vy)
            vy *= Math.exp(-dt * 3)
          }
          world.rotation.set(rx, ry, 0)
          pins.forEach((r, i) => {
            const u = still ? 0.4 : (t * 0.5 + i * 0.27) % 1
            r.scale.setScalar(1 + u * 2.4)
            r.material.opacity = 1 - u
          })
          trails.forEach((m, i) => {
            m.uniforms.t.value = still ? 0.75 : ((t * 0.32 + i * 0.31) % 1) * 1.5
          })
        },
        drop: off,
      }
    },
    [key, speed]
  )
  const go = (i: number) => {
    setAt(i)
    goal.current = { x: places[i].lat * (Math.PI / 180), y: -places[i].lng * (Math.PI / 180) }
    poke.current()
  }
  return (
    <div style={{ ...style, ...card }}>
      <div style={{ ...between, padding: "16px 20px 0" }}>
        <span style={strong}>{title}</span>
        {places[at] && (
          <span key={at} style={{ ...small, ...num, ...enter }}>
            {Math.abs(places[at].lat).toFixed(1)}° {places[at].lat < 0 ? "S" : "N"} {Math.abs(places[at].lng).toFixed(1)}°{" "}
            {places[at].lng < 0 ? "W" : "E"}
          </span>
        )}
      </div>
      <div ref={host} style={stageBox(stageHeight)}>
        {failed && <NoStage />}
      </div>
      <div role="group" aria-label="Places" style={{ display: "flex", flexWrap: "wrap", gap: 6, padding: "0 20px 20px" }}>
        {places.map((p: any, i: number) => (
          <button className="kit-btn" key={i} type="button" aria-pressed={i === at} onClick={() => go(i)} style={chip(i === at)}>
            {p.name}
          </button>
        ))}
      </div>
    </div>
  )
}
