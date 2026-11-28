import type { Metadata } from "next"

import { BrowseListings } from "@/components/browse/browse-listings"
import { findListings } from "@/lib/listings"

export const metadata: Metadata = { title: "For sale · Stoop" }

/** Items for sale: the available listings from the dummy database. */
export default function BrowsePage() {
  return <BrowseListings listings={findListings()} />
}
