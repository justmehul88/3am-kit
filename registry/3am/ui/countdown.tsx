"use client"

import * as React from "react"
import { c, type, row, between, field, enter, useReveal } from "@/registry/3am/lib/kit"
import { Ico, Btn, Pic, Sect, Words, Mark, Roll, hair, mix, up, H1, lead } from "@/registry/3am/lib/base"

export interface CountdownProps {
  /** Brand. */
  brand?: string
  /** Title. */
  title?: string
  /** Text. */
  text?: string
  /** Date. */
  date?: string
  /** Hint. */
  hint?: string
  /** Action. */
  action?: string
  /** Done. */
  done?: string
  /** Scene. */
  scene?: string
  /** Seed. */
  seed?: number
  /** Image. */
  image?: string
  /** Full. */
  full?: boolean
  /** Extra styles for the outer box. */
  style?: React.CSSProperties
}

/**
 * Coming soon: days, hours and minutes that roll, and one email box.
 *
 * @example
 * <Countdown />
 */
export function Countdown({
  brand = "Halfpast",
  title = "Opening at 3 AM",
  text = "Leave your email. We will wake you, gently.",
  date = "2027-03-09T03:00:00Z",
  hint = "Your email",
  action = "Wake me",
  done = "Good night. We will write.",
  scene = "moon",
  seed = 4,
  image = "",
  full = true,
  style,
}: CountdownProps) {
  const [ref, on] = useReveal(),
    [now, setNow] = React.useState(0),
    [ok, setOk] = React.useState(false),
    left = now ? Math.max(0, new Date(date).getTime() - now) / 1000 : 0,
    two = (n: number) => String(Math.floor(n)).padStart(2, "0")
  React.useEffect(() => {
    setNow(Date.now())
    const t = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(t)
  }, [])
  return (
    <Sect ref={ref} data-art="" wide pad={false} style={{ ...style, overflow: "hidden" }}>
      <div
        style={{
          position: "relative",
          minHeight: full ? "max(100svh, 600px)" : 520,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "clamp(20px, 3cqw, 40px)",
          boxSizing: "border-box",
        }}
      >
        <Pic
          image={image}
          scene={scene}
          seed={seed}
          px={4}
          live
          shift={0.22}
          ratio="auto"
          style={{ position: "absolute", inset: 0 }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(90deg, " +
              mix(c.page, 88) +
              ", transparent 62%), linear-gradient(0deg, " +
              c.page +
              " 10%, transparent 45%)",
          }}
        />
        <div style={{ position: "relative" }}>
          <Mark name={brand} />
        </div>
        <div style={{ position: "relative" }}>
          <Words as="h1" text={title} on={on} size={H1} style={{ maxWidth: "7em" }} />
          <p style={{ ...lead, margin: "18px 0 24px", ...up(3, on) }}>{text}</p>
          <div style={{ minHeight: 52, maxWidth: 440, ...up(4, on) }}>
            {ok ? (
              <div role="status" style={{ ...enter, ...row, height: 52, color: c.arc }}>
                <Ico name="check" />
                {done}
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault()
                  setOk(true)
                }}
                style={{ display: "flex", flexWrap: "wrap", gap: 8 }}
              >
                <input
                  type="email"
                  required
                  className="kit-field"
                  aria-label={hint}
                  placeholder={hint}
                  style={{ ...field, flex: "1 1 200px", width: "auto", height: 52, fontSize: 16 }}
                />
                <Btn submit kind="solid" size={52} style={{ flex: "1 0 auto" }}>
                  {action}
                </Btn>
              </form>
            )}
          </div>
          <div
            role="timer"
            style={{
              display: "flex",
              gap: "clamp(18px, 4cqw, 56px)",
              marginTop: "clamp(36px, 6cqw, 72px)",
              borderTop: hair,
              paddingTop: 20,
            }}
          >
            {[
              ["days", left / 86400],
              ["hours", (left % 86400) / 3600],
              ["minutes", (left % 3600) / 60],
              ["seconds", left % 60],
            ].map(([l, v]: any) => (
              <span key={l}>
                <span style={{ display: "block", fontSize: "clamp(32px, 6cqw, 76px)", letterSpacing: "-0.04em" }}>
                  <Roll value={two(v)} />
                </span>
                <span style={{ color: c.dim }}>{l}</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </Sect>
  )
}
