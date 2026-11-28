import { findListings } from "@/lib/listings"

/**
 * The furniture catalogue for /buy, /catalog and the assistant: every item
 * for sale in the app's one furniture list (app/data/listings.json, through
 * lib/listings.ts). Edit that JSON to add or change pieces.
 *
 * Photos are in public/catalog/. All are CC0 (free to use, no attribution
 * required) from the WordPress Photo Directory; `source` links to each one.
 * Items without a photo show a placeholder.
 */
export type CatalogItem = {
  id: string
  name: string
  description: string
  /** Path under public/, e.g. "/catalog/armchair-yellow.jpg". Missing when there's no photo yet. */
  image?: string
  /** Top category, e.g. "Armchairs". */
  category: string
  /** Asking price in euros (second-hand). 0 means free. */
  price: number
  /** Where the photo comes from (all CC0). Missing when there's no photo. */
  source?: string
}

/** Available items only, newest first (the pieces with photos are the newest). */
export const CATALOG: CatalogItem[] = findListings().map((listing) => ({
  id: listing.id,
  name: listing.title,
  description: listing.description,
  image: listing.image,
  category: listing.category.split(" › ")[0],
  price: listing.price,
  source: listing.imageSource,
}))
