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

export interface DitherSkyProps {
  /** Large text over the sky. */
  title?: string
  /** Smaller text under it. */
  text?: string
  /** Size of the dots in pixels. */
  grain?: number
  /** How fast the clouds move. 0 stops them. */
  speed?: number
  /** Height in pixels. */
  stageHeight?: number
  /** Extra styles for the outer box. */
  style?: React.CSSProperties
}

/**
 * A moving night sky drawn in three colors.
 *
 * Keyboard and screen readers: The text is normal text, and the sky is hidden from screen readers.
 *
 * When not to use it: Skip long text on top. The dots make small letters hard to read.
 *
 * @example
 * <DitherSky
 *   title="The office is quiet now"
 *   text="A living night sky, drawn with three colors."
 *   grain={2}
 *   speed={1}
 * />
 */
export function DitherSky({
  title = "The office is quiet now",
  text = "A living night sky, drawn with three colors.",
  grain = 2,
  speed = 1,
  stageHeight = 340,
  style,
}: DitherSkyProps) {
  const { host, failed } = useStage(
    ({ THREE, scene, host: el, still, color }) => {
      const mat = new THREE.ShaderMaterial({
        uniforms: {
          time: { value: 40 },
          res: { value: new THREE.Vector2(1, 1) },
          cell: { value: 4 },
          moon: { value: new THREE.Vector2(0.72, 0.62) },
          a: { value: color(c.page) },
          b: { value: color(c.wash) },
          d: { value: color(c.arc) },
        },
        vertexShader: "void main(){ gl_Position=vec4(position.xy,0.,1.); }",
        fragmentShader:
          "uniform float time; uniform vec2 res; uniform float cell; uniform vec2 moon; uniform vec3 a; uniform vec3 b; uniform vec3 d; float h(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); } float n(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); } float fbm(vec2 p){ float s=0.,w=.5; for(int i=0;i<5;i++){ s+=w*n(p); p=p*2.03+7.1; w*=.5; } return s; } float bayer(vec2 p){ float v=0.,s=.25; for(int i=0;i<3;i++){ vec2 q=mod(floor(p),2.); v+=s*(q.x*2.+q.y*3.-4.*q.x*q.y); s*=.25; p*=.5; } return v; } void main(){ vec2 g=floor(gl_FragCoord.xy/cell); vec2 uv=(g+.5)*cell/res; float asp=res.x/res.y; vec2 p=uv*vec2(asp,1.); vec2 m=moon*vec2(asp,1.); float r=length(p-m); float cloud=fbm(vec2(p.x*1.7-time*.035,p.y*4.6+time*.008)); float disc=smoothstep(.172,.16,r); float glow=exp(-r*2.4)*.72; float veil=smoothstep(.42,.72,cloud)*(1.-uv.y*.55); float light=glow*(.45+cloud*.75)+disc*(1.-veil*.75)+veil*glow*.5; light+=step(.9975,h(g+3.))*step(.3,uv.y)*(.5+.5*sin(time*1.5+h(g)*40.)); float t=bayer(g)*.94+.03; vec3 col=mix(a,b,step(t,light*2.1)); col=mix(col,d,step(t,(light-.36)*1.35)); gl_FragColor=vec4(col,1.); \n#include <colorspace_fragment>\n }",
      })
      const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), mat)
      quad.frustumCulled = false
      scene.add(quad)
      const aim = new THREE.Vector2(0.72, 0.62)
      const over = (e: PointerEvent) => {
        if (still || e.pointerType === "touch") return
        const r = el.getBoundingClientRect()
        aim.set(0.72 + ((e.clientX - r.left) / r.width - 0.5) * 0.16, 0.62 + (0.5 - (e.clientY - r.top) / r.height) * 0.16)
      }
      const out = () => aim.set(0.72, 0.62)
      el.addEventListener("pointermove", over)
      el.addEventListener("pointerleave", out)
      return {
        resize: (w, h) => {
          const d = Math.min(window.devicePixelRatio || 1, 2)
          mat.uniforms.res.value.set(w * d, h * d)
          mat.uniforms.cell.value = Math.max(1, Math.round(grain * d))
        },
        frame: (t, dt) => {
          mat.uniforms.time.value = 40 + t * speed
          mat.uniforms.moon.value.lerp(aim, 1 - Math.exp(-dt * 3))
        },
        drop: () => {
          el.removeEventListener("pointermove", over)
          el.removeEventListener("pointerleave", out)
        },
      }
    },
    [grain, speed]
  )
  return (
    <div style={{ ...style, ...card, background: c.page }}>
      <div ref={host} style={stageBox(stageHeight, false)}>
        {failed && <NoStage />}
        <div style={{ position: "absolute", left: 24, right: 24, bottom: 24, zIndex: 1, pointerEvents: "none" }}>
          <div
            style={
              {
                fontSize: 32,
                lineHeight: "1.1em",
                letterSpacing: "-0.03em",
                maxWidth: 420,
                textWrap: "balance",
              } as React.CSSProperties
            }
          >
            {title}
          </div>
          {text && <div style={{ color: c.soft, marginTop: 10, maxWidth: 360 }}>{text}</div>}
        </div>
      </div>
    </div>
  )
}
