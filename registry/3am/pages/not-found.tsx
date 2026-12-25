import { SimpleNavbar } from "@/registry/3am/ui/simple-navbar"
import { LostPage } from "@/registry/3am/ui/lost-page"
import { SlimFooter } from "@/registry/3am/ui/slim-footer"

/** 404. Every word can be changed here. */
export default function NotFoundScreen() {
  return (
    <main style={{ background: "var(--kit-page, #141412)" }}>
      <SimpleNavbar brand={"Halfpast"} links={"Product, Teams, Pricing, Field notes"} action={"Start free"} />
      <LostPage />
      <SlimFooter />
    </main>
  )
}
