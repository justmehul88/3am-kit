"use client"

import * as React from "react"
import { button } from "@/registry/3am/lib/kit"

export interface KitButtonProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "style"> {
  /** Text on the button. */
  label?: string
  /** Primary for the main action, secondary for the rest. */
  variant?: "primary" | "secondary"
  /** Renders a link instead of a button. */
  href?: string
  style?: React.CSSProperties
}

/** Two weights with hover and press states included. Named KitButton so it never overwrites your own button file. */
export function KitButton({
  label = "Browse components",
  variant = "primary",
  href,
  children,
  className = "",
  style,
  ...props
}: KitButtonProps) {
  const css: React.CSSProperties = { ...button(variant === "primary" ? "main" : "quiet"), textDecoration: "none", ...style }
  const content = children ?? label
  if (href)
    return (
      <a href={href} className={"kit-btn " + className} style={css}>
        {content}
      </a>
    )
  return (
    <button type="button" className={"kit-btn " + className} style={css} {...props}>
      {content}
    </button>
  )
}
