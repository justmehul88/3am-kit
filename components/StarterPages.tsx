import * as React from "react"
import { Countdown, SimpleNavbar, LostPage, SlimFooter } from "./Starter.tsx"

// Two free full pages of the 3AM Kit. Drop one on an empty page and set its width to Fill. MIT license.
const box = (style: any): React.CSSProperties => ({ ...style, width: "100%", background: "var(--token-iHlTtHELG, #141412)" })
/**
 * 404
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 * @framerIntrinsicWidth 1200
 */
export function NotFoundScreen({ style }: any) {
    return (
        <main style={box(style)}>
            <SimpleNavbar brand={"Halfpast"} links={"Product, Teams, Pricing, Field notes"} action={"Start free"} />
            <LostPage />
            <SlimFooter />
        </main>
    )
}
/**
 * Coming soon
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 * @framerIntrinsicWidth 1200
 */
export function ComingSoonScreen({ style }: any) {
    return (
        <main style={box(style)}>
            <Countdown />
        </main>
    )
}
