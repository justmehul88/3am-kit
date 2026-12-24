import * as React from "react"
import { addPropertyControls } from "framer"
import { c, card, type, row, between, strong, small, num, bare, button, useStill, feel, enter, S, N, L, E, D } from "./Kit.tsx"

// 3D parts. Three.js is loaded only when one of these scrolls into view, and the drawing stops when it scrolls out.

// Framer cannot bundle libraries that load on demand, so they come from jsDelivr with a fixed version.
const fromCdn = (path: string): Promise<any> => import(/* webpackIgnore: true */ /* @vite-ignore */ "https://cdn.jsdelivr.net/npm/" + path)

type Stage = { THREE: any; scene: any; camera: any; renderer: any; host: HTMLElement; still: boolean; draw: () => void; color: (css: string) => any }
type Unit = { frame?: (t: number, dt: number) => void; resize?: (w: number, h: number) => void; drop?: () => void }

function useStage(build: (s: Stage) => Unit, deps: any[]) {
    const host = React.useRef<HTMLDivElement>(null)
    const still = useStill()
    const poke = React.useRef<() => void>(() => {})
    const [failed, setFailed] = React.useState(false)
    React.useEffect(() => {
        const el = host.current
        if (!el || typeof IntersectionObserver === "undefined") return
        let dead = false, seen = false, started = false, raf = 0, last = 0, t = 0
        let go = () => {}
        let clean = () => {}
        const start = async () => {
            started = true
            let THREE: any, renderer: any
            try {
                THREE = await fromCdn("three@0.188.0/+esm")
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
            Object.assign(canvas.style, { position: "absolute", inset: "0", width: "100%", height: "100%", display: "block", opacity: "0", transition: "opacity .6s" })
            el.appendChild(canvas)
            const probe = document.createElement("span")
            el.appendChild(probe)
            const color = (css: string) => {
                probe.style.color = css
                const m = getComputedStyle(probe).color.match(/[\d.]+/g) || ["255", "255", "255"]
                return new THREE.Color("rgb(" + m.slice(0, 3).map((v) => Math.round(Number(v))).join(",") + ")")
            }
            const draw = () => renderer.render(scene, camera)
            const unit = build({ THREE, scene, camera, renderer, host: el, still, draw, color })
            probe.remove()
            const size = () => {
                const w = el.clientWidth, h = el.clientHeight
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
            poke.current = () => { if (still && !dead) { unit.frame?.(0, 0); draw() } }
            clean = () => {
                ro.disconnect()
                unit.drop?.()
                scene.traverse((o: any) => { o.geometry?.dispose?.(); (Array.isArray(o.material) ? o.material : [o.material]).forEach((m: any) => m?.dispose?.()) })
                renderer.dispose()
                renderer.forceContextLoss?.()
                canvas.remove()
            }
            go()
        }
        const io = new IntersectionObserver((e) => {
            seen = e[e.length - 1].isIntersecting
            if (seen && !started) start()
            else if (seen) go()
            else { cancelAnimationFrame(raf); raf = 0 }
        }, { rootMargin: "120px" })
        io.observe(el)
        return () => { dead = true; cancelAnimationFrame(raf); io.disconnect(); poke.current = () => {}; clean() }
    }, [still, ...deps])
    return { host, poke, failed }
}

// Horizontal drags move the scene. Vertical swipes still scroll the page on a phone.
function onDrag(el: HTMLElement, move: (dx: number, dy: number) => void, hold?: (down: boolean) => void) {
    let id = -1, x = 0, y = 0
    const down = (e: PointerEvent) => { if ((e.target as HTMLElement).closest("button")) return; id = e.pointerId; x = e.clientX; y = e.clientY; el.setPointerCapture(id); hold?.(true) }
    const mv = (e: PointerEvent) => { if (e.pointerId !== id) return; move(e.clientX - x, e.clientY - y); x = e.clientX; y = e.clientY }
    const up = (e: PointerEvent) => { if (e.pointerId !== id) return; id = -1; hold?.(false) }
    el.addEventListener("pointerdown", down); el.addEventListener("pointermove", mv); el.addEventListener("pointerup", up); el.addEventListener("pointercancel", up)
    return () => { el.removeEventListener("pointerdown", down); el.removeEventListener("pointermove", mv); el.removeEventListener("pointerup", up); el.removeEventListener("pointercancel", up) }
}
const stageBox = (height: number, grab = true): React.CSSProperties => ({ position: "relative", height, overflow: "hidden", touchAction: "pan-y", cursor: grab ? "grab" : "default", userSelect: "none" })
const chip = (on: boolean): React.CSSProperties => ({ ...button("quiet"), height: 32, padding: "0 12px", fontSize: 12, borderColor: on ? c.arc : c.line, background: on ? c.wash : "transparent", color: on ? c.arc : c.soft })
const NoStage = () => <div style={{ ...small, position: "absolute", inset: 0, display: "grid", placeItems: "center", padding: 20, textAlign: "center" }}>This browser cannot show 3D.</div>

// Land on a 144 by 72 grid, one bit per cell. Made from Natural Earth, which is public domain.
const LAND = "AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPCf//8HAAAAAAAAAAAAAAAAyPzz//8A4AAAAAADAAAAAACAlAnw//8AAAAAB4AfAAAAAADAAywA/P8AAABgAP4fAAEAAQIAPvYH+H8AAABguP//7x8A4P//K9wc+B8AgH+g1///////z////z98+AMC4L/8////////AP///684+AAB8P7///////9/wP///wMGcAAAfP7//////38fgAf+/wd+AAAAfP7//////wEBAAH4/x9+AABAKP//////f8ABAADw/3//AQCw+P///////8AAAADg////AwDA/////////wAAAADA//8vBwDA/////////wAAAADA//8/AACA/6/v////fwAAAADA//8PAACA1wf3////PwIAAADA//8HAADwYW/P////DwEAAACA//8DAADwQPnP//9/BAEAAACA//8DAAAAD+D/////yAAAAAAA/v8BAADgD8D/////IAAAAAAA+n8AAADwf9f/////AQAAAAAA/IMAAADw///3////AQAAAAAA8IEAAAD8/7/P////AAAAAAAA4AEAAAD8/79/+P9/AQAAAAAAwBEAAAD+/3//8OcHAAAAAAAAwBsYAAD8/39/4MMLAAAAAAAAAB4AAAD+//8e4IEHAQAAAAAAAHAAAAD+//8HwIAPAwAAAAAAAAAUAAD8//8JwIAGAAAAAAAAAID+AAD4//8PAIAABAAAAAAAAAD+AQDw/f8PAAEBAAAAAAAAAAD+DwAA8P8HAIBhAAAAAAAAAAD/DwAA8P8DAABzAAAAAAAAAAD/PwAA8P8BAABzMQAAAAAAAAD//wEA8P8AAAACwQMAAAAAAAD//wMA4P8AAAAEgAcAAAAAAAD//wMA4P8AAACABQEAAAAAAAD+/wEA4P8AAAAAAAAAAAAAAAD+/wAA4P8IAAAAMAAAAAAAAAD4/wAA4P8MAAAAfgIAAAAAAADw/wAA4D8MAAAA/gcAAAAAAADw/wAA4D8GAADA/w8AAAAAAADwPwAAwD8GAADg/w8AAAAAAADwHwAAwB8AAADg/x8AAAAAAAD4DwAAgB8AAADA/x8AAAAAAAD4DwAAgA8AAADA/x8AAAAAAAD4BwAAgAMAAADAwx8AAAAAAAD4AQAAAAAAAAAAAA8AAAAAAAD4AAAAAAAAAAAAAARAAAAAAAA8AAAAAAAAAAAAAAQgAAAAAAA4AAAAAAAAAAAAAAAQAAAAAAAcAAAAAAAAAAAAAAAIAAAAAAAcAAAAAAAAAAAAAAAAAAAAAAAMAQAAAAAAAAAAAAAAAAAAAAAYAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA"
function landAt(bits: string, lat: number, lng: number) {
    const x = Math.floor(((lng + 180) / 360) * 144) % 144, y = Math.min(71, Math.floor(((90 - lat) / 180) * 72)), i = y * 144 + x
    return (bits.charCodeAt(i >> 3) >> (i & 7)) & 1
}

/**
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 */
export function NightGlobe(props: any) {
    const { title, places = [], speed, stageHeight, style } = props
    const [at, setAt] = React.useState(0)
    const goal = React.useRef<{ x: number; y: number } | null>(null)
    const key = JSON.stringify(places)
    const { host, poke, failed } = useStage(({ THREE, scene, camera, host: el, still, color }) => {
        camera.position.z = 4.5
        const world = new THREE.Group()
        scene.add(world)
        const rad = Math.PI / 180
        const spot = (lat: number, lng: number, r = 1) => new THREE.Vector3(Math.cos(lat * rad) * Math.sin(lng * rad), Math.sin(lat * rad), Math.cos(lat * rad) * Math.cos(lng * rad)).multiplyScalar(r)
        const sun = new THREE.Vector3(-0.75, 0.45, 0.55).normalize()
        const line = color(c.strong), arc = color(c.arc), page = color(c.surface), soft = color(c.text)
        const ball = new THREE.Mesh(new THREE.SphereGeometry(0.985, 64, 48), new THREE.ShaderMaterial({
            uniforms: { base: { value: page }, rim: { value: line } },
            vertexShader: "varying vec3 n; varying vec3 v; void main(){ n=normalize(normalMatrix*normal); vec4 p=modelViewMatrix*vec4(position,1.); v=normalize(-p.xyz); gl_Position=projectionMatrix*p; }",
            fragmentShader: "uniform vec3 base; uniform vec3 rim; varying vec3 n; varying vec3 v; void main(){ float f=pow(1.-max(dot(n,v),0.),3.5); gl_FragColor=vec4(mix(base,rim,f*.75),1.); \n#include <colorspace_fragment>\n }",
        }))
        world.add(ball)
        const bits = atob(LAND), pts: number[] = []
        for (let lat = -58; lat < 84; lat += 1.7) {
            const count = Math.round(Math.cos(lat * rad) * 212)
            for (let i = 0; i < count; i++) { const lng = -180 + (i / count) * 360; if (landAt(bits, lat, lng)) { const p = spot(lat, lng); pts.push(p.x, p.y, p.z) } }
        }
        const geo = new THREE.BufferGeometry()
        geo.setAttribute("position", new THREE.Float32BufferAttribute(pts, 3))
        const dots = new THREE.ShaderMaterial({
            transparent: true, uniforms: { sun: { value: sun }, day: { value: soft }, night: { value: line }, px: { value: 4 } },
            vertexShader: "uniform vec3 sun; uniform float px; varying float l; void main(){ vec3 w=normalize(mat3(modelMatrix)*position); l=smoothstep(-.2,.55,dot(w,sun)); vec4 p=modelViewMatrix*vec4(position,1.); gl_PointSize=px/-p.z; gl_Position=projectionMatrix*p; }",
            fragmentShader: "uniform vec3 day; uniform vec3 night; varying float l; void main(){ if(length(gl_PointCoord-.5)>.5) discard; gl_FragColor=vec4(mix(night,day,l),mix(.55,.95,l)); \n#include <colorspace_fragment>\n }",
        })
        world.add(new THREE.Points(geo, dots))
        const pins: any[] = [], trails: any[] = []
        places.forEach((p: any, i: number) => {
            const dot = new THREE.Mesh(new THREE.PlaneGeometry(0.036, 0.036), new THREE.MeshBasicMaterial({ color: arc, side: THREE.DoubleSide }))
            const ring = new THREE.Mesh(new THREE.RingGeometry(0.03, 0.036, 32), new THREE.MeshBasicMaterial({ color: arc, transparent: true, side: THREE.DoubleSide }))
            const v = spot(p.lat, p.lng, 1.006)
            for (const m of [dot, ring]) { m.position.copy(v); m.lookAt(v.clone().multiplyScalar(2)); world.add(m) }
            pins.push(ring)
            if (!i) return
            const a = spot(places[0].lat, places[0].lng), b = spot(p.lat, p.lng), far = a.angleTo(b)
            const mid = a.clone().add(b).normalize().multiplyScalar(1 + far * 0.42)
            const mat = new THREE.ShaderMaterial({
                transparent: true, depthWrite: false, uniforms: { t: { value: 0 }, col: { value: arc } },
                vertexShader: "varying float u; void main(){ u=uv.x; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",
                fragmentShader: "uniform float t; uniform vec3 col; varying float u; void main(){ float d=t-u; float tail=d>0.&&d<.45?1.-d/.45:0.; gl_FragColor=vec4(col,.16+tail*.84); \n#include <colorspace_fragment>\n }",
            })
            world.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CubicBezierCurve3(a, a.clone().lerp(mid, 0.75), b.clone().lerp(mid, 0.75), b), 48, 0.0045, 6), mat))
            trails.push(mat)
        })
        let rx = (places[0]?.lat ?? 20) * rad * 0.8, ry = -((places[0]?.lng ?? 0) * rad), vy = 0, held = false, rest = 0
        const off = onDrag(el, (dx, dy) => { goal.current = null; rest = 3; ry += dx * 0.006; rx = Math.max(-1.1, Math.min(1.1, rx + dy * 0.004)); vy = dx * 0.35; if (still) poke.current() }, (d) => { held = d; el.style.cursor = d ? "grabbing" : "grab" })
        return {
            resize: (w, h) => { camera.position.z = w < h ? 4.5 * (h / w) : 4.5; dots.uniforms.px.value = h * Math.min(window.devicePixelRatio || 1, 2) * 0.034 },
            frame: (t, dt) => {
                const g = goal.current
                if (g) {
                    const turn = Math.atan2(Math.sin(g.y - ry), Math.cos(g.y - ry)), k = still ? 1 : 1 - Math.exp(-dt * 4.5)
                    ry += turn * k; rx += (g.x - rx) * k; vy = 0
                    if (Math.abs(turn) < 0.004) { goal.current = null; rest = 0 }
                } else if (!held) { rest += dt; ry += dt * (speed * 0.05 * Math.min(1, Math.max(0, (rest - 4) / 2)) + vy); vy *= Math.exp(-dt * 3) }
                world.rotation.set(rx, ry, 0)
                pins.forEach((r, i) => { const u = still ? 0.4 : (t * 0.5 + i * 0.27) % 1; r.scale.setScalar(1 + u * 2.4); r.material.opacity = 1 - u })
                trails.forEach((m, i) => { m.uniforms.t.value = still ? 0.75 : ((t * 0.32 + i * 0.31) % 1) * 1.5 })
            },
            drop: off,
        }
    }, [key, speed])
    const go = (i: number) => { setAt(i); goal.current = { x: places[i].lat * (Math.PI / 180), y: -places[i].lng * (Math.PI / 180) }; poke.current() }
    return (
        <div style={{ ...style, ...card }}>
            <div style={{ ...between, padding: "16px 20px 0" }}><span style={strong}>{title}</span>{places[at] && <span key={at} style={{ ...small, ...num, ...enter }}>{Math.abs(places[at].lat).toFixed(1)}° {places[at].lat < 0 ? "S" : "N"} {Math.abs(places[at].lng).toFixed(1)}° {places[at].lng < 0 ? "W" : "E"}</span>}</div>
            <div ref={host} style={stageBox(stageHeight)}>{failed && <NoStage />}</div>
            <div role="group" aria-label="Places" style={{ display: "flex", flexWrap: "wrap", gap: 6, padding: "0 20px 20px" }}>{places.map((p: any, i: number) => <button key={i} type="button" aria-pressed={i === at} onClick={() => go(i)} style={chip(i === at)}>{p.name}</button>)}</div>
        </div>
    )
}
addPropertyControls(NightGlobe, D({ title: S("Title", "Who is still awake"), places: L("Places", { name: S("Name", "City"), lat: N("Latitude", 0, -85, 85, 0.1), lng: N("Longitude", 0, -180, 180, 0.1) }, [{ name: "Lisbon", lat: 38.7, lng: -9.1 }, { name: "Nairobi", lat: -1.3, lng: 36.8 }, { name: "Mumbai", lat: 19.1, lng: 72.9 }, { name: "Osaka", lat: 34.7, lng: 135.5 }, { name: "Bogota", lat: 4.7, lng: -74.1 }]), speed: N("Speed", 2, 0, 10), stageHeight: N("Height", 340, 200, 800) }, { title: "Text above the globe.", places: "Cities to mark, with latitude and longitude. The first one sends lines to the others.", speed: "How fast it turns by itself. 0 stops it.", stageHeight: "Height of the globe area in pixels." }))

const CRATERS = [[0.35, 0.45, 0.82, 0.5], [-0.55, 0.1, 0.83, 0.34], [0.2, -0.62, 0.76, 0.3], [-0.3, 0.8, -0.52, 0.42], [0.75, -0.2, -0.63, 0.5], [-0.8, -0.42, -0.43, 0.38]]
const FORMS = ["Moon", "Ring", "Block", "Tide", "Knot"]
function formPoints(kind: string, n: number) {
    const out = new Float32Array(n * 3), gold = Math.PI * (3 - Math.sqrt(5))
    for (let i = 0; i < n; i++) {
        const u = (i + 0.5) / n, r1 = Math.abs(Math.sin(i * 127.1) * 43758.5453) % 1, r2 = Math.abs(Math.sin(i * 311.7) * 24634.6345) % 1
        let x = 0, y = 0, z = 0
        if (kind === "Moon") { y = 1 - 2 * u; const r = Math.sqrt(1 - y * y), a = i * gold; x = Math.cos(a) * r; z = Math.sin(a) * r; let k = 1; for (const [cx, cy, cz, w] of CRATERS) { const g = Math.acos(Math.max(-1, Math.min(1, x * cx + y * cy + z * cz))) / w; if (g < 1) k -= 0.2 * (1 - g * g); else if (g < 1.35) k += 0.07 * (1 - (g - 1) / 0.35) } x *= k; y *= k; z *= k }
        else if (kind === "Ring") { const a = u * Math.PI * 2 * 89, b = r1 * Math.PI * 2; x = (0.82 + 0.28 * Math.cos(b)) * Math.cos(a); y = (0.82 + 0.28 * Math.cos(b)) * Math.sin(a); z = 0.28 * Math.sin(b) }
        else if (kind === "Block") { const f = i % 6, a = (Math.round(r1 * 18) / 18) * 1.44 - 0.72, b = (Math.round(r2 * 18) / 18) * 1.44 - 0.72, s = f % 2 ? 0.72 : -0.72; if (f < 2) { x = s; y = a; z = b } else if (f < 4) { x = a; y = s; z = b } else { x = a; y = b; z = s } }
        else if (kind === "Tide") { const side = Math.ceil(Math.sqrt(n)); x = ((i % side) / side) * 2.5 - 1.25; z = (Math.floor(i / side) / side) * 2.5 - 1.25; y = Math.sin(x * 3.4 + z * 1.2) * 0.2 + Math.cos(z * 4.1) * 0.14 }
        else { const a = u * Math.PI * 2 * 2, r = 0.62 + 0.26 * Math.cos(1.5 * a), b = r1 * Math.PI * 2, w = 0.13 * Math.sqrt(r2); x = r * Math.cos(a) + w * Math.cos(b); y = r * Math.sin(a) + w * Math.sin(b); z = 0.4 * Math.sin(1.5 * a) + w * Math.cos(b * 2) }
        out[i * 3] = x; out[i * 3 + 1] = y; out[i * 3 + 2] = z
    }
    return out
}

/**
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 */
export function ShapeShift(props: any) {
    const { first, count, size, auto, stageHeight, style } = props
    const [form, setForm] = React.useState(Math.max(0, FORMS.indexOf(first)))
    const change = React.useRef<(i: number) => void>(() => {})
    const now = React.useRef(form)
    const { host, poke, failed } = useStage(({ THREE, scene, camera, host: el, still, color }) => {
        camera.position.set(0, 0, 5)
        const a = formPoints(FORMS[now.current], count), b = a.slice(), delay = new Float32Array(count), lit = new Float32Array(count)
        for (let i = 0; i < count; i++) { delay[i] = Math.abs(Math.sin(i * 78.233) * 43758.5453) % 1; lit[i] = Math.abs(Math.sin(i * 39.425) * 9631.13) % 1 < 0.1 ? 1 : 0 }
        const geo = new THREE.BufferGeometry()
        geo.setAttribute("position", new THREE.BufferAttribute(a, 3)); geo.setAttribute("to", new THREE.BufferAttribute(b, 3)); geo.setAttribute("wait", new THREE.BufferAttribute(delay, 1)); geo.setAttribute("lit", new THREE.BufferAttribute(lit, 1))
        const mat = new THREE.ShaderMaterial({
            transparent: true, depthWrite: false,
            uniforms: { mixer: { value: 1 }, time: { value: 0 }, px: { value: 6 }, pointer: { value: new THREE.Vector2(9, 9) }, aspect: { value: 1 }, base: { value: color(c.soft) }, arc: { value: color(c.arc) } },
            vertexShader: "attribute vec3 to; attribute float wait; attribute float lit; uniform float mixer; uniform float time; uniform float px; uniform vec2 pointer; uniform float aspect; varying float vLit; varying float vFar; void main(){ float m=smoothstep(wait*.45,.55+wait*.45,mixer); vec3 p=mix(position,to,m); float mid=m*(1.-m)*4.; p+=normalize(p+.001)*mid*(.25+wait*.5); p+=.012*sin(time*1.4+wait*40.+p.yzx*5.); vec4 q=modelViewMatrix*vec4(p,1.); vec4 s=projectionMatrix*q; vec2 d=(s.xy/s.w-pointer)*vec2(aspect,1.); float k=smoothstep(.42,0.,length(d)); s.xy+=normalize(d+.0001)/vec2(aspect,1.)*k*.16*s.w; vLit=max(lit,k*.9); vFar=smoothstep(6.2,3.9,-q.z); gl_PointSize=px*(.8+vLit*.7)/-q.z; gl_Position=s; }",
            fragmentShader: "uniform vec3 base; uniform vec3 arc; varying float vLit; varying float vFar; void main(){ gl_FragColor=vec4(mix(base,arc,vLit),mix(.12,.9,vFar)); \n#include <colorspace_fragment>\n }",
        })
        const cloud = new THREE.Points(geo, mat)
        cloud.frustumCulled = false
        scene.add(cloud)
        let mix = 1, ry = 0.4, rx = 0.25, vy = 0, held = false, rest = 0
        const ss = (e0: number, e1: number, v: number) => { const x = Math.max(0, Math.min(1, (v - e0) / (e1 - e0))); return x * x * (3 - 2 * x) }
        change.current = (i) => {
            for (let k = 0; k < count; k++) { const m = ss(delay[k] * 0.45, 0.55 + delay[k] * 0.45, mix); for (let j = 0; j < 3; j++) a[k * 3 + j] += (b[k * 3 + j] - a[k * 3 + j]) * m }
            b.set(formPoints(FORMS[i], count))
            geo.attributes.position.needsUpdate = true; geo.attributes.to.needsUpdate = true
            mix = still ? 1 : 0; rest = 0
        }
        const aim = new THREE.Vector2(9, 9)
        const over = (e: PointerEvent) => { if (e.pointerType === "touch") return; const r = el.getBoundingClientRect(); const x = ((e.clientX - r.left) / r.width) * 2 - 1, y = 1 - ((e.clientY - r.top) / r.height) * 2; if (aim.x > 5) mat.uniforms.pointer.value.set(x, y); aim.set(x, y) }
        const out = () => aim.set(9, 9)
        el.addEventListener("pointermove", over); el.addEventListener("pointerleave", out)
        const off = onDrag(el, (dx, dy) => { ry += dx * 0.007; rx += dy * 0.005; vy = dx * 0.4; poke.current() }, (d) => { held = d; el.style.cursor = d ? "grabbing" : "grab" })
        return {
            resize: (w, h) => { camera.position.z = w < h ? 5 * (h / w) : 5; mat.uniforms.aspect.value = w / h; mat.uniforms.px.value = size * 4.4 * Math.min(window.devicePixelRatio || 1, 2) },
            frame: (t, dt) => {
                mix = still ? 1 : Math.min(1, mix + dt / 1.5)
                rest += dt
                if (auto && !still && !held && rest > 5) { const n = (now.current + 1) % FORMS.length; now.current = n; setForm(n); change.current(n) }
                if (!held) { ry += dt * (0.22 + vy); vy *= Math.exp(-dt * 3) }
                cloud.rotation.set(rx, ry, 0)
                mat.uniforms.mixer.value = mix; mat.uniforms.time.value = t
                if (aim.x > 5) mat.uniforms.pointer.value.set(9, 9); else mat.uniforms.pointer.value.lerp(aim, 1 - Math.exp(-dt * 12))
            },
            drop: () => { off(); el.removeEventListener("pointermove", over); el.removeEventListener("pointerleave", out) },
        }
    }, [count, size, auto])
    const pick = (i: number) => { setForm(i); now.current = i; change.current(i); poke.current() }
    return (
        <div style={{ ...style, ...card }}>
            <div ref={host} style={stageBox(stageHeight)}>{failed && <NoStage />}</div>
            <div role="group" aria-label="Shape" style={{ display: "flex", flexWrap: "wrap", gap: 6, padding: "0 20px 20px" }}>{FORMS.map((f, i) => <button key={f} type="button" aria-pressed={i === form} onClick={() => pick(i)} style={chip(i === form)}>{f}</button>)}</div>
        </div>
    )
}
addPropertyControls(ShapeShift, D({ first: E("First shape", ["Moon", "Ring", "Block", "Tide", "Knot"], ["Moon", "Ring", "Block", "Tide", "Knot"], "Moon"), count: N("Points", 5200, 800, 12000, 100), size: N("Point size", 3, 1, 8, 0.5), auto: { type: "boolean" as any, title: "Auto play", defaultValue: true }, stageHeight: N("Height", 340, 200, 800) }, { first: "Shape shown at the start.", count: "Number of points. More points need a faster device.", size: "Size of each point in pixels.", auto: "Moves to the next shape by itself every few seconds.", stageHeight: "Height of the drawing area in pixels." }))

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]

/**
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 */
export function HourCity(props: any) {
    const { title, unit, seed, peak, stageHeight, style } = props
    const [at, setAt] = React.useState<number | null>(null)
    const hot = React.useRef<number | null>(null)
    const data = React.useMemo(() => Array.from({ length: 7 * 24 }, (_, i) => {
        const d = Math.floor(i / 24), h = i % 24, noise = Math.abs(Math.sin((i + 1) * 12.9898 * seed) * 43758.5453) % 1
        const near = Math.min(Math.abs(h - peak), 24 - Math.abs(h - peak)), work = Math.exp(-Math.pow((h - 15) / 4, 2)) * 0.45
        return Math.round((Math.exp(-Math.pow(near / 2.6, 2)) + work * (d > 4 ? 0.35 : 1)) * (0.45 + noise * 0.55) * 48)
    }), [seed, peak])
    const best = data.indexOf(Math.max(...data)), total = data.reduce((a, b) => a + b, 0)
    const { host, poke, failed } = useStage(({ THREE, scene, camera, host: el, still, color }) => {
        camera.fov = 18
        const city = new THREE.Group()
        scene.add(city)
        const max = Math.max(1, ...data), low = color(c.control), high = color(c.arc), white = color(c.text), tone = new THREE.Color()
        const box = new THREE.BoxGeometry(0.8, 1, 0.8)
        box.translate(0, 0.5, 0)
        const bars = new THREE.InstancedMesh(box, new THREE.MeshLambertMaterial(), data.length)
        const plate = new THREE.Mesh(new THREE.BoxGeometry(24.8, 0.12, 7.8), new THREE.MeshLambertMaterial({ color: color(c.raised) }))
        plate.position.y = -0.07
        city.add(bars, plate)
        scene.add(new THREE.AmbientLight(0xffffff, 1.5))
        const lamp = new THREE.DirectionalLight(0xffffff, 2.4)
        lamp.position.set(-6, 12, 9)
        scene.add(lamp)
        const spot = new THREE.Object3D(), ray = new THREE.Raycaster(), mouse = new THREE.Vector2()
        const tall = new Float32Array(data.length)
        let ry = -0.5, aimY = -0.5, born = 0
        const over = (e: PointerEvent) => {
            const r = el.getBoundingClientRect()
            mouse.set(((e.clientX - r.left) / r.width) * 2 - 1, 1 - ((e.clientY - r.top) / r.height) * 2)
            ray.setFromCamera(mouse, camera)
            bars.computeBoundingSphere()
            const id = ray.intersectObject(bars)[0]?.instanceId ?? null
            if (id !== hot.current) { hot.current = id; setAt(id); poke.current() }
        }
        const out = () => { hot.current = null; setAt(null); poke.current() }
        el.addEventListener("pointermove", over); el.addEventListener("pointerleave", out)
        const off = onDrag(el, (dx) => { aimY = Math.max(-1.25, Math.min(1.25, aimY + dx * 0.006)); poke.current() })
        return {
            resize: (w, h) => { const far = Math.max(44, 86 * (h / w)); camera.position.set(0, far * 0.62, far * 0.8); camera.lookAt(0, 1.1, 0) },
            frame: (t, dt) => {
                born += dt
                ry += (aimY - ry) * (still ? 1 : 1 - Math.exp(-dt * 9))
                city.rotation.y = ry
                for (let i = 0; i < data.length; i++) {
                    const h = i % 24, d = Math.floor(i / 24), v = data[i] / max, on = hot.current === i
                    const want = born * 1.6 > (h + d * 1.5) * 0.045 || still ? 0.06 + v * 4.6 : 0.02
                    tall[i] += (want - tall[i]) * (still ? 1 : 1 - Math.exp(-dt * 7))
                    spot.position.set(h - 11.5, 0, d - 3); spot.scale.set(1, Math.max(0.02, tall[i]), 1); spot.updateMatrix()
                    bars.setMatrixAt(i, spot.matrix)
                    bars.setColorAt(i, on ? white : tone.copy(low).lerp(high, Math.pow(v, 1.4)))
                }
                bars.instanceMatrix.needsUpdate = true
                if (bars.instanceColor) bars.instanceColor.needsUpdate = true
            },
            drop: () => { off(); el.removeEventListener("pointermove", over); el.removeEventListener("pointerleave", out) },
        }
    }, [data])
    const k = at ?? best, hour = (h: number) => String(h).padStart(2, "0") + ":00"
    return (
        <div style={{ ...style, ...card }}>
            <div style={{ ...between, flexWrap: "wrap", padding: "20px 20px 0" }}><div><div style={{ color: c.soft }}>{title}</div><div style={{ ...num, fontSize: 28, lineHeight: "1.3em", letterSpacing: "-0.03em" }}>{total.toLocaleString("en-US")} <span style={{ ...small, letterSpacing: 0 }}>{unit}</span></div></div><div style={{ textAlign: "right" }}><div style={small}>{at === null ? "Busiest hour" : "Selected"}</div><div style={num}>{DAYS[Math.floor(k / 24)]} {hour(k % 24)}, <span style={{ color: c.arc }}>{data[k]}</span></div></div></div>
            <div ref={host} role="img" aria-label={title + ". " + total + " " + unit + " this week. Busiest hour is " + DAYS[Math.floor(best / 24)] + " at " + hour(best % 24) + " with " + data[best] + "."} style={stageBox(stageHeight)}>{failed && <NoStage />}</div>
            <div style={{ ...between, ...small, padding: "0 20px 16px" }}><span>Seven days, hour by hour</span><span>Drag to turn</span></div>
        </div>
    )
}
addPropertyControls(HourCity, D({ title: S("Title", "When the work happens"), unit: S("Unit", "commits"), seed: N("Pattern", 7, 1, 999), peak: N("Peak hour", 3, 0, 23), stageHeight: N("Height", 320, 200, 800) }, { title: "Heading above the city.", unit: "Word after the numbers.", seed: "Any number. Changes the sample week.", peak: "Busiest hour, from 0 to 23.", stageHeight: "Height of the drawing area in pixels." }))

/**
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 */
export function SolidMark(props: any) {
    const { shape, depth, speed, stageHeight, note, style } = props
    const { host, poke, failed } = useStage(({ THREE, scene, camera, host: el, still, color }) => {
        camera.position.z = 6.2
        const s = new THREE.Shape(), poly = (p: number[][]) => p.forEach(([x, y], i) => (i ? s.lineTo(x, y) : s.moveTo(x, y)))
        if (shape === "Bolt") { poly([[0.25, 1.25], [-0.85, -0.2], [-0.1, -0.2], [-0.3, -1.25], [0.85, 0.3], [0.08, 0.3]]); s.closePath() }
        else if (shape === "Moon") { s.absarc(0, 0, 1.1, 0.95, 5.65, false); s.absarc(0.62, 0.12, 0.86, 5.05, 1.62, true); s.closePath() }
        else if (shape === "Star") { poly(Array.from({ length: 8 }, (_, i) => { const r = i % 2 ? 0.36 : 1.25, a = (i / 8) * Math.PI * 2 + Math.PI / 2; return [Math.cos(a) * r, Math.sin(a) * r] })); s.closePath() }
        else { poly([[-1, -1], [1, -1], [1, 1], [-1, 1]]); s.closePath(); const h = new THREE.Path(); [[-0.74, -0.74], [-0.74, 0.74], [-0.1, 0.74], [-0.1, -0.02], [0.44, -0.02], [0.44, -0.26], [0.74, -0.26], [0.74, -0.74]].forEach(([x, y], i) => (i ? h.lineTo(x, y) : h.moveTo(x, y))); h.closePath(); s.holes.push(h) }
        const geo = new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: true, bevelSize: 0.035, bevelThickness: 0.035, bevelSegments: 1, curveSegments: 40 })
        geo.center()
        const arc = color(c.arc), body = new THREE.Group()
        body.add(new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: color(c.strong), roughness: 0.42, metalness: 0.35, flatShading: true })))
        body.add(new THREE.LineSegments(new THREE.EdgesGeometry(geo, 28), new THREE.LineBasicMaterial({ color: arc })))
        scene.add(body)
        scene.add(new THREE.AmbientLight(0xffffff, 0.55))
        const key = new THREE.DirectionalLight(0xffffff, 2.6), rim = new THREE.PointLight(arc, 34, 14)
        key.position.set(-3, 4, 5); rim.position.set(3, -1, 2.5)
        scene.add(key, rim)
        let rx = 0.28, ry = -0.55, vx = 0, vy = 0, held = false, px = 0, py = 0
        const over = (e: PointerEvent) => { const r = el.getBoundingClientRect(); px = ((e.clientX - r.left) / r.width) * 2 - 1; py = 1 - ((e.clientY - r.top) / r.height) * 2 }
        el.addEventListener("pointermove", over)
        const off = onDrag(el, (dx, dy) => { ry += dx * 0.011; rx += dy * 0.009; vy = dx * 0.65; vx = dy * 0.5; poke.current() }, (d) => { held = d; el.style.cursor = d ? "grabbing" : "grab" })
        return {
            resize: (w, h) => { camera.position.z = w < h ? 6.2 * (h / w) : 6.2 },
            frame: (t, dt) => {
                if (!held && !still) { ry += dt * (speed * 0.12 + vy); rx += dt * vx; const slow = Math.exp(-dt * 1.7); vy *= slow; vx *= slow; if (Math.abs(vx) < 0.4) rx += (0.28 + py * -0.18 - rx) * (1 - Math.exp(-dt * 2)) }
                body.rotation.set(rx, ry, 0)
                body.position.y = still ? 0 : Math.sin(t * 1.1) * 0.05
                rim.position.set(px * 3.2, py * 2.2, 2.5)
            },
            drop: () => { off(); el.removeEventListener("pointermove", over) },
        }
    }, [shape, depth, speed])
    return <div style={{ ...style, ...card }}><div ref={host} role="img" aria-label={shape + " in 3D"} style={stageBox(stageHeight)}>{failed && <NoStage />}</div>{note && <div style={{ ...small, padding: "0 20px 16px", textAlign: "center" }}>{note}</div>}</div>
}
addPropertyControls(SolidMark, D({ shape: E("Shape", ["Clock", "Bolt", "Moon", "Star"], ["Clock", "Bolt", "Moon", "Star"], "Clock"), depth: N("Depth", 0.5, 0.1, 1.5, 0.05), speed: N("Speed", 3, 0, 10), stageHeight: N("Height", 320, 160, 800), note: S("Note", "Drag it, then let go") }, { shape: "Which symbol to show.", depth: "How thick it is.", speed: "How fast it turns by itself. 0 stops it.", stageHeight: "Height of the drawing area in pixels.", note: "Small line under the symbol." }))

/**
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 */
export function DitherSky(props: any) {
    const { title, text, grain, speed, stageHeight, style } = props
    const { host, failed } = useStage(({ THREE, scene, host: el, still, color }) => {
        const mat = new THREE.ShaderMaterial({
            uniforms: { time: { value: 40 }, res: { value: new THREE.Vector2(1, 1) }, cell: { value: 4 }, moon: { value: new THREE.Vector2(0.72, 0.62) }, a: { value: color(c.page) }, b: { value: color(c.wash) }, d: { value: color(c.arc) } },
            vertexShader: "void main(){ gl_Position=vec4(position.xy,0.,1.); }",
            fragmentShader: "uniform float time; uniform vec2 res; uniform float cell; uniform vec2 moon; uniform vec3 a; uniform vec3 b; uniform vec3 d; float h(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); } float n(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); } float fbm(vec2 p){ float s=0.,w=.5; for(int i=0;i<5;i++){ s+=w*n(p); p=p*2.03+7.1; w*=.5; } return s; } float bayer(vec2 p){ float v=0.,s=.25; for(int i=0;i<3;i++){ vec2 q=mod(floor(p),2.); v+=s*(q.x*2.+q.y*3.-4.*q.x*q.y); s*=.25; p*=.5; } return v; } void main(){ vec2 g=floor(gl_FragCoord.xy/cell); vec2 uv=(g+.5)*cell/res; float asp=res.x/res.y; vec2 p=uv*vec2(asp,1.); vec2 m=moon*vec2(asp,1.); float r=length(p-m); float cloud=fbm(vec2(p.x*1.7-time*.035,p.y*4.6+time*.008)); float disc=smoothstep(.172,.16,r); float glow=exp(-r*2.4)*.72; float veil=smoothstep(.42,.72,cloud)*(1.-uv.y*.55); float light=glow*(.45+cloud*.75)+disc*(1.-veil*.75)+veil*glow*.5; light+=step(.9975,h(g+3.))*step(.3,uv.y)*(.5+.5*sin(time*1.5+h(g)*40.)); float t=bayer(g)*.94+.03; vec3 col=mix(a,b,step(t,light*2.1)); col=mix(col,d,step(t,(light-.36)*1.35)); gl_FragColor=vec4(col,1.); \n#include <colorspace_fragment>\n }",
        })
        const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), mat)
        quad.frustumCulled = false
        scene.add(quad)
        const aim = new THREE.Vector2(0.72, 0.62)
        const over = (e: PointerEvent) => { if (still || e.pointerType === "touch") return; const r = el.getBoundingClientRect(); aim.set(0.72 + ((e.clientX - r.left) / r.width - 0.5) * 0.16, 0.62 + (0.5 - (e.clientY - r.top) / r.height) * 0.16) }
        const out = () => aim.set(0.72, 0.62)
        el.addEventListener("pointermove", over); el.addEventListener("pointerleave", out)
        return {
            resize: (w, h) => { const d = Math.min(window.devicePixelRatio || 1, 2); mat.uniforms.res.value.set(w * d, h * d); mat.uniforms.cell.value = Math.max(1, Math.round(grain * d)) },
            frame: (t, dt) => { mat.uniforms.time.value = 40 + t * speed; mat.uniforms.moon.value.lerp(aim, 1 - Math.exp(-dt * 3)) },
            drop: () => { el.removeEventListener("pointermove", over); el.removeEventListener("pointerleave", out) },
        }
    }, [grain, speed])
    return (
        <div style={{ ...style, ...card, background: c.page }}><div ref={host} style={stageBox(stageHeight, false)}>{failed && <NoStage />}<div style={{ position: "absolute", left: 24, right: 24, bottom: 24, zIndex: 1, pointerEvents: "none" }}><div style={{ fontSize: 32, lineHeight: "1.1em", letterSpacing: "-0.03em", maxWidth: 420, textWrap: "balance" } as React.CSSProperties}>{title}</div>{text && <div style={{ color: c.soft, marginTop: 10, maxWidth: 360 }}>{text}</div>}</div></div></div>
    )
}
addPropertyControls(DitherSky, D({ title: S("Title", "The office is quiet now"), text: S("Text", "A living night sky, drawn with three colors.", true), grain: N("Grain", 2, 1, 10), speed: N("Speed", 1, 0, 5, 0.1), stageHeight: N("Height", 340, 200, 1000) }, { title: "Large text over the sky.", text: "Smaller text under it.", grain: "Size of the dots in pixels.", speed: "How fast the clouds move. 0 stops them.", stageHeight: "Height in pixels." }))

function Flap({ value, still }: { value: string; still: boolean }) {
    const [pair, setPair] = React.useState([value, value])
    if (pair[0] !== value) setPair([value, pair[0]])
    const [now, old] = pair[0] === value ? pair : [value, pair[0]]
    const half = (top: boolean, text: string, extra: React.CSSProperties = {}): React.ReactElement => <span aria-hidden style={{ position: "absolute", left: 0, right: 0, [top ? "top" : "bottom"]: 0, height: "calc(50% - .5px)", overflow: "hidden", background: top ? c.control : c.raised, backfaceVisibility: "hidden", ...extra }}><span style={{ position: "absolute", left: 0, right: 0, [top ? "top" : "bottom"]: 0, height: "calc(200% + 1px)", display: "grid", placeItems: "center" }}>{text}</span></span>
    return (
        <span style={{ position: "relative", display: "block", flex: "1 1 0", minWidth: 0, aspectRatio: "0.68", perspective: "4em", ...num }}>
            {half(true, now)}{half(false, still ? now : old)}
            {!still && now !== old && <React.Fragment key={now + old}>{half(true, old, { transformOrigin: "50% 100%", animation: "flap-a .26s cubic-bezier(.5,0,1,.6) both", zIndex: 2 })}{half(false, now, { transformOrigin: "50% 0%", animation: "flap-b .34s cubic-bezier(.2,.9,.3,1.25) .24s both", zIndex: 2 })}</React.Fragment>}
        </span>
    )
}

/**
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 */
export function FlipClock(props: any) {
    const { mode, start, label, style } = props
    const still = useStill()
    const [clock, setClock] = React.useState(start + ":00")
    React.useEffect(() => {
        const two = (n: number) => String(n).padStart(2, "0")
        const [h, m] = String(start).split(":").map((v) => parseInt(v) || 0), zero = Date.now()
        const read = () => {
            if (mode === "Local time") { const d = new Date(); return two(d.getHours()) + ":" + two(d.getMinutes()) + ":" + two(d.getSeconds()) }
            const s = (h * 3600 + m * 60 + Math.floor((Date.now() - zero) / 1000)) % 86400
            return two(Math.floor(s / 3600)) + ":" + two(Math.floor(s / 60) % 60) + ":" + two(s % 60)
        }
        setClock(read())
        const id = window.setInterval(() => setClock(read()), 250)
        return () => window.clearInterval(id)
    }, [mode, start])
    const seen = React.useRef(clock)
    React.useEffect(() => { if (seen.current !== clock) { seen.current = clock; feel("tick") } }, [clock])
    return (
        <div style={{ ...style, ...card, padding: 20, containerType: "inline-size" } as React.CSSProperties}>
            <style>{"@keyframes flap-a{to{transform:rotateX(-90deg)}}@keyframes flap-b{from{transform:rotateX(90deg)}}"}</style>
            <div role="timer" aria-label={clock.slice(0, 5)} style={{ display: "flex", alignItems: "center", gap: "1.4cqw", fontSize: "15cqw", lineHeight: 1, letterSpacing: "-0.04em" }}>{clock.split("").map((ch, i) => (ch === ":" ? <span aria-hidden key={i} style={{ display: "grid", gap: "2.4cqw", padding: "0 .6cqw" }}>{[0, 1].map((k) => <span key={k} style={{ width: "1.7cqw", height: "1.7cqw", background: c.arc }} />)}</span> : <Flap key={i} value={ch} still={still} />))}</div>
            {label && <div style={{ ...between, ...small, marginTop: 16 }}><span>{label}</span><span>{mode === "Local time" ? "Your time" : "Counting from " + start}</span></div>}
        </div>
    )
}
addPropertyControls(FlipClock, D({ mode: E("Mode", ["Local time", "Count from"], ["Local time", "Count from"], "Local time"), start: S("Count from", "03:00"), label: S("Label", "Go to bed") }, { mode: "Shows the visitor's own time, or counts up from a time you set.", start: "Time to count from, such as 03:00.", label: "Small line under the clock." }))
