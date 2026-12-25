"use client"

import * as React from "react"
import { c, type, row, between, bare, button } from "@/registry/3am/lib/kit"
import { Ico, Btn, Mark, curve, line, words, spring, up, useWidth, motion, MotionConfig, linkOf } from "@/registry/3am/lib/base"

export interface SimpleNavbarProps {
  /** Brand. */
  brand?: string
  /** Links. */
  links?: string
  /** Login. */
  login?: string
  /** Action. */
  action?: string
  /** Home. */
  home?: string
  /** Login Href. */
  loginHref?: string
  /** Href. */
  href?: string
  /** Extra styles for the outer box. */
  style?: React.CSSProperties
}

/**
 * Logo, links and a button. Folds into a full menu on small screens.
 *
 * @example
 * <SimpleNavbar />
 */
export function SimpleNavbar({
  brand = "Halfpast",
  links = "Product, Teams, Pricing, Field notes",
  login = "Log in",
  action = "Start free",
  home = "/",
  loginHref = "",
  href = "",
  style,
}: SimpleNavbarProps) {
  const [ref, w] = useWidth(1200),
    [open, setOpen] = React.useState(false),
    slim = w < 760,
    list = words(links),
    [hot, setHot] = React.useState(-1),
    id = React.useId()
  React.useEffect(() => {
    if (!slim) setOpen(false)
  }, [slim])
  return (
    <MotionConfig reducedMotion="user">
      <header
        ref={ref}
        style={{
          ...style,
          ...type,
          width: "100%",
          position: "relative",
          background: c.page,
          color: c.text,
          borderBottom: line,
          colorScheme: "dark",
        }}
      >
        <div style={{ ...between, height: 68, padding: "0 clamp(20px, 4%, 48px)" }}>
          <a href={home || "/"} aria-label={brand + " home"} style={{ textDecoration: "none" }}>
            <Mark name={brand} />
          </a>
          {!slim && (
            <nav aria-label="Main" onPointerLeave={() => setHot(-1)} style={{ display: "flex" }}>
              {list.map((l, i) => (
                <a
                  key={l}
                  {...linkOf(l).to}
                  onPointerEnter={() => setHot(i)}
                  className="kp-nav"
                  style={{
                    position: "relative",
                    padding: "10px 16px",
                    color: hot === i ? c.text : c.soft,
                    textDecoration: "none",
                  }}
                >
                  {hot === i && (
                    <motion.span
                      layoutId={id}
                      transition={spring}
                      style={{ position: "absolute", inset: 0, background: c.control }}
                    />
                  )}
                  <span style={{ position: "relative" }}>{linkOf(l).label}</span>
                </a>
              ))}
            </nav>
          )}
          {slim ? (
            <button
              type="button"
              className="kit-btn"
              aria-expanded={open}
              aria-label="Menu"
              onClick={() => setOpen(!open)}
              style={{ ...bare, width: 44, height: 44, marginRight: -12, position: "relative" }}
            >
              {[-4, 4].map((y) => (
                <span
                  key={y}
                  style={{
                    position: "absolute",
                    left: 12,
                    width: 20,
                    height: 1.5,
                    top: 21,
                    background: c.text,
                    transform: open ? "rotate(" + (y > 0 ? -45 : 45) + "deg)" : "translateY(" + y + "px)",
                    transition: "transform .35s " + curve,
                  }}
                />
              ))}
            </button>
          ) : (
            <div style={{ ...row, gap: 16 }}>
              {login && (
                <a
                  href={loginHref || "#"}
                  onClick={loginHref ? undefined : (e) => e.preventDefault()}
                  className="kp-nav"
                  style={{ color: c.soft, textDecoration: "none", padding: "10px 0" }}
                >
                  {login}
                </a>
              )}
              {action && (
                <Btn size={40} href={href}>
                  {action}
                </Btn>
              )}
            </div>
          )}
        </div>
        <div style={{ display: "grid", gridTemplateRows: open ? "1fr" : "0fr", transition: "grid-template-rows .4s " + curve }}>
          <div style={{ overflow: "hidden", visibility: open ? "visible" : "hidden", transition: "visibility .4s" }}>
            <nav aria-label="Menu" style={{ padding: "8px 20px 24px", borderTop: line }}>
              {list.map((l, i) => (
                <a
                  key={l}
                  {...linkOf(l).to}
                  style={{
                    ...between,
                    padding: "16px 0",
                    borderBottom: line,
                    fontSize: 24,
                    lineHeight: "30px",
                    letterSpacing: "-0.02em",
                    color: c.text,
                    textDecoration: "none",
                    ...up(i, open, 12),
                  }}
                >
                  {linkOf(l).label}
                  <Ico name="right" color={c.dim} />
                </a>
              ))}
              <div style={{ display: "flex", gap: 8, marginTop: 20 }}>
                {login && (
                  <Btn kind="quiet" full href={loginHref}>
                    {login}
                  </Btn>
                )}
                {action && (
                  <Btn kind="solid" full href={href}>
                    {action}
                  </Btn>
                )}
              </div>
            </nav>
          </div>
        </div>
      </header>
    </MotionConfig>
  )
}
