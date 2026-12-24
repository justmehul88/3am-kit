"use client"

import * as React from "react"
import { useInView, animate } from "framer-motion"
import { useStill, card, c, between, bare, small, num } from "@/registry/3am/lib/kit"

export interface ImageMakerProps {
  /** What the picture was asked to be. */
  prompt?: string
  /** Picture shown at the end. Leave empty for the drawn sample. */
  image?: { src?: string } | null
  /** How long the making takes in the demo. */
  seconds?: number
  /** Extra styles for the outer box. */
  style?: React.CSSProperties
}

/**
 * A picture that appears tile by tile.
 *
 * Keyboard and screen readers: The picture is described by its prompt.
 *
 * When not to use it: It does not make images. It shows the wait and the result, so connect your own image service.
 *
 * @example
 * <ImageMaker
 *   prompt="A lake at first light"
 *   seconds={4}
 * />
 */
export function ImageMaker({ prompt = "A lake at first light", image, seconds = 4, style }: ImageMakerProps) {
  const still = useStill()
  const ref = React.useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.4 })
  const [pct, setPct] = React.useState(still ? 58 : 0)
  const [run, setRun] = React.useState(0)
  React.useEffect(() => {
    if (still) {
      setPct(58)
      return
    }
    if (!inView) return
    const a = animate(0, 100, { duration: seconds, ease: "linear", onUpdate: setPct })
    return () => a.stop()
  }, [still, inView, run, seconds])
  const cols = 12,
    rows = 8,
    ready = pct >= 100
  const art = image?.src
    ? "center / cover url(" + image.src + ")"
    : "radial-gradient(60% 70% at 72% 28%, #F6E9D8 0%, #E8A98C 22%, transparent 48%), linear-gradient(180deg, #24435A 0%, #5E8FA8 46%, #1C3A38 47%, #0F2322 100%)"
  return (
    <div ref={ref} style={{ ...style, ...card, padding: 12 }}>
      <div
        role="img"
        aria-label={prompt}
        style={{ position: "relative", aspectRatio: "3 / 2", borderRadius: 0, overflow: "hidden", background: art }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "grid",
            gridTemplateColumns: "repeat(" + cols + ", 1fr)",
            gridTemplateRows: "repeat(" + rows + ", 1fr)",
          }}
        >
          {Array.from({ length: cols * rows }, (_, i) => {
            const x = i % cols,
              y = Math.floor(i / cols)
            const turn = (((x * 5 + y * 7) % 13) / 13) * 34 + ((x + y) / (cols + rows)) * 62
            const open = pct > turn
            return (
              <span
                key={i}
                style={{
                  background: (x + y) % 2 ? c.raised : c.control,
                  transform: open ? "scale(0)" : "scale(1.02)",
                  transition: "transform .45s cubic-bezier(.2,.8,.2,1)",
                }}
              />
            )
          })}
        </div>
      </div>
      <div style={{ ...between, padding: "12px 4px 2px" }}>
        <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{prompt}</span>
        {ready ? (
          <button
            className="kit-btn"
            type="button"
            onClick={() => setRun(run + 1)}
            style={{ ...bare, color: c.arc, whiteSpace: "nowrap" }}
          >
            Draw again
          </button>
        ) : (
          <span style={{ ...small, ...num }}>{Math.round(pct)}%</span>
        )}
      </div>
    </div>
  )
}
