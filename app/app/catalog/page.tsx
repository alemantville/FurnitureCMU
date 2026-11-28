import type { Metadata } from "next"

import { Background } from "@/components/stoop"
import { FurnitureCard } from "@/components/sell/furniture-card"
import { CATALOG } from "@/lib/catalog"

export const metadata: Metadata = {
  title: "Catalogue · Stoop",
  description: "Every piece of furniture for sale on Stoop, with a name, description, price and photo.",
}

/** The furniture catalogue: every available piece (lib/catalog.ts, from data/listings.json). */
export default function CatalogPage() {
  return (
    <Background type="screen" className="flex justify-center">
      <main className="flex w-full max-w-[1080px] flex-col gap-6 px-page py-8">
        <header className="flex flex-col gap-1">
          <p className="type-overline text-fg-secondary">Catalogue</p>
          <h1 className="type-h3 text-fg-primary">Furniture</h1>
          <p className="type-body-md text-fg-secondary">{CATALOG.length} pieces you could find on Stoop.</p>
        </header>
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {CATALOG.map((item) => (
            <li key={item.id}>
              <FurnitureCard item={item} className="h-full" />
            </li>
          ))}
        </ul>
      </main>
    </Background>
  )
}
