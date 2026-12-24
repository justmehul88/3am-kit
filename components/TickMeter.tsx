import * as React from "react"
import { addPropertyControls, ControlType, useIsStaticRenderer } from "framer"
import { animate, useInView, useReducedMotion } from "framer-motion"

interface Props { label: string; value: number; max: number; unit: string; ticks: number; warnAt: number; text: string; muted: string; track: string; accent: string; warning: string; font: any; style?: React.CSSProperties }

/**
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 */
export default function TickMeter(props: Props) {
    const { label, value, max, unit, ticks, warnAt, text, muted, track, accent, warning, font, style } = props
    const isStatic = useIsStaticRenderer()
    const reduced = useReducedMotion()
    const ref = React.useRef<HTMLDivElement>(null)
    const inView = useInView(ref, { once: true, amount: 0.6 })
    const still = isStatic || reduced
    const [now, setNow] = React.useState(value)
    React.useEffect(() => {
        if (still) { setNow(value); return }
        if (!inView) { setNow(0); return }
        const c = animate(0, value, { duration: 1.1, ease: [0.2, 0.8, 0.2, 1], onUpdate: setNow })
        return () => c.stop()
    }, [still, inView, value])
    const share = max > 0 ? Math.min(1, now / max) : 0
    const color = (max > 0 ? value / max : 0) * 100 >= warnAt ? warning : accent
    return (
        <div ref={ref} role="meter" aria-label={label} aria-valuemin={0} aria-valuemax={max} aria-valuenow={value} style={{ ...style, width: "100%", ...font }}>
            <div style={{ display: "flex", justifyContent: "space-between", gap: 12, color: text, marginBottom: 10 }}>
                <span>{label}</span>
                <span style={{ color: muted, fontVariantNumeric: "tabular-nums" }}><span style={{ color: text }}>{Math.round(now)}</span> of {max}{unit ? " " + unit : ""}</span>
            </div>
            <div aria-hidden style={{ display: "flex", gap: 3, height: 18 }}>
                {Array.from({ length: ticks }, (_, i) => <span key={i} style={{ flex: 1, borderRadius: 0, background: (i + 0.5) / ticks <= share ? color : track }} />)}
            </div>
        </div>
    )
}

addPropertyControls(TickMeter, {
    label: { type: ControlType.String, title: "Label", defaultValue: "Exports" , description: "What is being measured." },
    value: { type: ControlType.Number, title: "Value", defaultValue: 34, min: 0, max: 100000, step: 1 , description: "Current value." },
    max: { type: ControlType.Number, title: "Max", defaultValue: 50, min: 1, max: 100000, step: 1 , description: "Highest value." },
    unit: { type: ControlType.String, title: "Unit", defaultValue: "" , description: "Word after the numbers." },
    ticks: { type: ControlType.Number, title: "Ticks", defaultValue: 40, min: 8, max: 80, step: 1 , description: "Number of small bars." },
    warnAt: { type: ControlType.Number, title: "Warn At", defaultValue: 90, min: 1, max: 101, step: 1, unit: "%" , description: "Percent at which it turns to the warning color." },
    font: { type: ControlType.Font, title: "Font", controls: "extended", defaultFontType: "sans-serif", defaultValue: { fontFamily: "Inter Display", variant: "Regular", fontSize: 14, lineHeight: "1.4em" } as any , description: "Typeface and size." },
    text: { type: ControlType.Color, title: "Text", defaultValue: "var(--token-G8nDZuBz7, #F5F3EE)" , description: "Color of the numbers." },
    muted: { type: ControlType.Color, title: "Muted", defaultValue: "var(--token-h9L8YjGoJ, #A19C90)" , description: "Color of the label." },
    track: { type: ControlType.Color, title: "Track", defaultValue: "var(--token-cjVv6gJXV, rgba(255,255,255,0.1))" , description: "Color of empty bars." },
    accent: { type: ControlType.Color, title: "Accent", defaultValue: "var(--token-iX7vfXGBH, #FFD400)" , description: "Color of filled bars." },
    warning: { type: ControlType.Color, title: "Warning", defaultValue: "var(--token-iTVo46HCh, #FF6B57)" , description: "Color after the warning point." },
})
