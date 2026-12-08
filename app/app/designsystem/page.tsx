import type { Metadata } from "next"
import Link from "next/link"

import { Showcase } from "@/components/showcase"

export const metadata: Metadata = {
  title: "Design system · Stoop",
  description: "Stoop Design System 2.0 components, built on shadcn/ui",
}

/** The Stoop Design System showcase: tokens, components and a sample screen. */
export default function DesignSystemPage() {
  return (
    <>
      <nav className="flex flex-wrap justify-center gap-6 bg-surface px-page py-3">
        <Link
          href="/"
          className="type-label-sm rounded-full text-fg-secondary underline outline-none focus-visible:focus-ring"
        >
          ← Back to the app
        </Link>
        <Link
          href="/flow"
          className="type-label-sm rounded-full text-fg-secondary underline outline-none focus-visible:focus-ring"
        >
          Flow overview
        </Link>
      </nav>
      <Showcase />
    </>
  )
}
