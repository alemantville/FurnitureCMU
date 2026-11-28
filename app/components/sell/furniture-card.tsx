import type { CatalogItem } from "@/lib/catalog"
import { cn } from "@/lib/utils"

/** "€180" */
export function formatPrice(euros: number) {
  return `€${euros}`
}

/**
 * One piece of furniture for sale: photo, category, name, price and
 * description. Used by the catalogue page and the buy screen.
 */
export function FurnitureCard({
  item,
  compact = false,
  className,
}: {
  item: CatalogItem
  /** Shorter card for the chat: smaller photo, no photo credit. */
  compact?: boolean
  className?: string
}) {
  return (
    <article className={cn("flex flex-col overflow-hidden rounded-2xl bg-surface shadow-card", className)}>
      {/* Plain img: the photos are local and already sized. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={item.image}
        alt={item.name}
        loading="lazy"
        className={cn("w-full bg-tile object-cover", compact ? "aspect-[16/9]" : "aspect-[4/3]")}
      />
      <div className="flex flex-col gap-1 p-4">
        <p className="type-caption text-fg-secondary">{item.category}</p>
        <div className="flex items-baseline justify-between gap-3">
          <h2 className="type-h6 text-fg-primary">{item.name}</h2>
          <p className="type-h6 shrink-0 text-fg-primary">{formatPrice(item.price)}</p>
        </div>
        <p className="type-body-sm text-fg-secondary">{item.description}</p>
        {compact ? null : (
          <a
            href={item.source}
            target="_blank"
            rel="noreferrer"
            className="type-caption mt-2 w-fit text-fg-secondary underline underline-offset-2"
          >
            Photo: CC0, WordPress Photo Directory
          </a>
        )}
      </div>
    </article>
  )
}
