import * as React from "react"

export interface LoaderProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Which of the four movements to show. */
  kind?: "squares" | "relay" | "latch" | "tumble"
  /** Size in pixels. */
  size?: number
  /** Seconds for one full loop. */
  duration?: number
  /** What screen readers hear. */
  label?: string
}

const ACCENT = "var(--kit-accent,#FFD400)"
const TRACK = "var(--kit-track,rgba(255,255,255,.22))"

/** Squares: one lit square steps along four. Relay: three dots pass a bounce along. Latch: two brackets slide together. Tumble: a hollow square turns over. */
export function Loader({
  kind = "squares",
  size = 48,
  duration = 0.8,
  label = "Loading",
  className = "",
  style,
  ...props
}: LoaderProps) {
  const dot = size / 6
  const d = size * 0.22
  return (
    <div
      role="status"
      aria-label={label}
      className={"relative flex items-center justify-center " + className}
      style={{ width: size, height: size, ...style }}
      {...props}
    >
      <style>{`
        @keyframes kit-lit{0%,25%{background:${ACCENT}}25.01%,100%{background:${TRACK}}}
        @keyframes kit-hop{0%,100%{transform:translateY(0);background:${TRACK}}50%{transform:translateY(-${(dot * 1.4).toFixed(1)}px);background:${ACCENT}}}
        @keyframes kit-latch-a{0%,100%{transform:translateX(-${d.toFixed(1)}px)}50%{transform:translateX(0)}}
        @keyframes kit-latch-b{0%,100%{transform:translateX(${d.toFixed(1)}px)}50%{transform:translateX(0)}}
        @keyframes kit-tumble{0%{transform:rotate(0)}50%{transform:rotate(90deg)}100%{transform:rotate(180deg)}}
        @media (prefers-reduced-motion:reduce){.kit-loader,.kit-loader *{animation:none !important}}
      `}</style>
      {(kind === "squares" || kind === "relay") && (
        <div className="kit-loader flex" style={{ gap: dot * (kind === "squares" ? 0.6 : 0.8) }}>
          {Array.from({ length: kind === "squares" ? 4 : 3 }, (_, i) => (
            <span
              key={i}
              style={{
                width: dot * (kind === "squares" ? 1.1 : 1),
                height: dot * (kind === "squares" ? 1.1 : 1),
                background: i === 0 && kind === "squares" ? ACCENT : TRACK,
                animation:
                  kind === "squares"
                    ? `kit-lit ${duration}s steps(1) infinite ${(i * duration) / 4}s`
                    : `kit-hop ${duration * 1.5}s ease-in-out infinite ${(i * duration * 1.5) / 5}s`,
              }}
            />
          ))}
        </div>
      )}
      {kind === "latch" &&
        [0, 1].map((i) => (
          <span
            key={i}
            className="kit-loader"
            style={{
              position: "absolute",
              width: size * 0.26,
              height: size * 0.6,
              boxSizing: "border-box",
              border: "2px solid " + ACCENT,
              borderRight: i ? "2px solid " + ACCENT : 0,
              borderLeft: i ? 0 : "2px solid " + ACCENT,
              left: i ? "50%" : undefined,
              right: i ? undefined : "50%",
              marginLeft: i ? size * 0.1 : undefined,
              marginRight: i ? undefined : size * 0.1,
              animation: `${i ? "kit-latch-b" : "kit-latch-a"} ${duration * 1.5}s ease-in-out infinite`,
            }}
          />
        ))}
      {kind === "tumble" && (
        <span
          className="kit-loader"
          style={{
            width: size * 0.5,
            height: size * 0.5,
            boxSizing: "border-box",
            border: "2px solid " + ACCENT,
            animation: `kit-tumble ${duration * 1.5}s ease-in-out infinite`,
          }}
        />
      )}
    </div>
  )
}
