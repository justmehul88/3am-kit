"use client"

import * as React from "react"
import { c, card, small, Icon, useStill, label as labelStyle } from "@/registry/3am/lib/kit"

export interface UploadItem {
  name: string
  icon?: "image" | "file"
  status: "done" | "uploading" | "failed"
  /** 0 to 100, shown while uploading. */
  progress?: number
  detail?: string
}

export interface UploadQueueProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "style"> {
  /** Files with their size, state and progress. */
  items?: UploadItem[]
  style?: React.CSSProperties
}

const DEFAULT_ITEMS: UploadItem[] = [
  { name: "cover-final.png", icon: "image", status: "done", detail: "2.4 MB" },
  { name: "walkthrough.mp4", icon: "file", status: "uploading", progress: 64 },
  { name: "release-notes.pdf", icon: "file", status: "failed", detail: "Connection dropped. Try again." },
]

/** Files with their own state each: done, uploading with a progress bar, or failed. */
export function UploadQueue({ items = DEFAULT_ITEMS, style, ...props }: UploadQueueProps) {
  const still = useStill()
  return (
    <div style={{ ...card, padding: "8px 16px", ...style }} role="list" {...props}>
      {items.map((f, i) => {
        const tone = f.status === "done" ? c.good : f.status === "failed" ? c.bad : c.arc
        const word = f.status === "done" ? "Done" : f.status === "failed" ? "Failed" : Math.round(f.progress ?? 0) + "%"
        return (
          <div
            key={f.name + i}
            role="listitem"
            style={{
              display: "flex",
              alignItems: "center",
              gap: 14,
              padding: "14px 0",
              borderTop: i ? "1px solid " + c.line : 0,
            }}
          >
            <span style={{ color: c.soft, display: "grid" }}>
              <Icon name={f.icon === "image" ? "image" : "file"} size={18} />
            </span>
            <div style={{ flex: 1, minWidth: 0, display: "grid", gap: 8 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <span
                  style={{
                    ...labelStyle,
                    flex: 1,
                    minWidth: 0,
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    whiteSpace: "nowrap",
                  }}
                >
                  {f.name}
                </span>
                <span style={{ ...small, color: tone }}>{word}</span>
              </div>
              {f.status === "uploading" ? (
                <div
                  role="progressbar"
                  aria-valuenow={f.progress ?? 0}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  style={{ height: 3, background: c.control }}
                >
                  <div
                    style={{
                      height: 3,
                      width: (f.progress ?? 0) + "%",
                      background: still
                        ? c.arc
                        : "linear-gradient(90deg, " +
                          c.arc +
                          " 30%, color-mix(in srgb, " +
                          c.arc +
                          " 55%, white) 50%, " +
                          c.arc +
                          " 70%) 0 0 / 200% 100%",
                      animation: still ? undefined : "kit-shine 1.8s linear infinite",
                      transition: "width .24s linear",
                    }}
                  />
                </div>
              ) : (
                f.detail && <div style={small}>{f.detail}</div>
              )}
            </div>
          </div>
        )
      })}
    </div>
  )
}
