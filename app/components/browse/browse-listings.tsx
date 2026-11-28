"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { PhotoIcon } from "@heroicons/react/24/outline"
import { MapPinIcon } from "@heroicons/react/16/solid"

import { ShareWithAI } from "@/components/browse/share-with-ai"
import { Background, Chip, Pill, TopBar } from "@/components/stoop"
import { formatPrice, type Listing } from "@/lib/listings"

/** Filter chips: "All", each top category in the data, then "Free". */
type Filter = { id: string; label: string; test: (listing: Listing) => boolean }

function filtersFor(listings: Listing[]): Filter[] {
  const tops = [...new Set(listings.map((listing) => listing.category.split(" › ")[0]))].sort()
  return [
    { id: "all", label: "All", test: () => true },
    ...tops.map((top) => ({
      id: top,
      label: top,
      test: (listing: Listing) => listing.category.startsWith(`${top} › `),
    })),
    { id: "free", label: "Free", test: (listing: Listing) => listing.price === 0 },
  ]
}

/**
 * Items for sale: every available listing in the dummy database, newest
 * first, with category chips to narrow it down. Photos are placeholders.
 */
export function BrowseListings({ listings }: { listings: Listing[] }) {
  const router = useRouter()
  const filters = React.useMemo(() => filtersFor(listings), [listings])
  const [active, setActive] = React.useState("all")
  const filter = filters.find((f) => f.id === active) ?? filters[0]
  const shown = listings.filter(filter.test)

  return (
    <Background type="screen" className="flex justify-center">
      <div className="flex w-full max-w-[720px] flex-col pb-10">
        <TopBar
          showBack
          onBack={() => router.push("/")}
          pill={<Pill>{listings.length} items for sale</Pill>}
        />

        <div className="flex flex-col gap-4 px-page pt-2">
          <h1 className="type-h1 text-fg-primary">For sale near you</h1>

          <ShareWithAI />

          <div role="group" aria-label="Filter by category" className="-mx-page flex gap-2 overflow-x-auto px-page pb-1 [scrollbar-width:none] [&amp;::-webkit-scrollbar]:hidden">
            {filters.map((f) => (
              <Chip key={f.id} selected={f.id === active} onClick={() => setActive(f.id)}>
                {f.label}
              </Chip>
            ))}
          </div>

          <p className="type-body-sm text-fg-secondary" aria-live="polite">
            {filter.id === "free"
              ? `${shown.length} free ${shown.length === 1 ? "item" : "items"}`
              : `${shown.length} ${shown.length === 1 ? "item" : "items"}${
                  filter.id === "all" ? "" : ` in ${filter.label}`
                }`}
          </p>

          {shown.length === 0 ? (
            <p className="type-body-md text-fg-secondary">
              Nothing here right now. Try another category.
            </p>
          ) : (
            <ul className="grid grid-cols-2 gap-gutter md:grid-cols-3">
              {shown.map((listing) => (
                <li key={listing.id}>
                  <ListingTile listing={listing} />
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </Background>
  )
}

function ListingTile({ listing }: { listing: Listing }) {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-xl bg-surface shadow-card">
      <div className="relative flex aspect-[4/3] items-center justify-center bg-tile text-fg-tertiary">
        {listing.image ? (
          // Plain img: the photos are local and already sized.
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={listing.image}
            alt={listing.title}
            loading="lazy"
            className="absolute inset-0 size-full object-cover"
          />
        ) : (
          <PhotoIcon role="img" aria-label={`${listing.title}: no photo yet`} className="size-7" />
        )}
        {listing.price === 0 ? (
          <span className="type-tag absolute top-2 left-2 rounded-full bg-tag-checked px-2 py-0.5 text-tag-checked-fg">
            Free
          </span>
        ) : null}
      </div>
      <div className="flex flex-1 flex-col gap-1 p-3">
        <p className="type-label text-fg-primary">
          {formatPrice(listing.price)}
          {listing.price > 0 && listing.acceptsOffers ? (
            <span className="type-caption ml-1.5 text-fg-secondary">· Offers</span>
          ) : null}
        </p>
        <h2 className="type-body-sm line-clamp-2 text-fg-primary">{listing.title}</h2>
        <p className="type-caption mt-auto flex items-center gap-1 pt-1 text-fg-secondary">
          <MapPinIcon aria-hidden className="size-3.5 shrink-0" />
          <span className="truncate">{listing.neighbourhood.replace(", Barcelona", "")}</span>
          <span aria-hidden>·</span>
          <span className="shrink-0">{listing.condition}</span>
        </p>
      </div>
    </article>
  )
}
