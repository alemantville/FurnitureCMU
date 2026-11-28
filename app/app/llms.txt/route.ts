import { findListings, formatPrice, type Listing } from "@/lib/listings"

/**
 * GET /llms.txt — a public, read-only page for AI assistants (the llms.txt
 * convention: plain Markdown an AI can read). It describes Stoop and lists
 * every item currently for sale from the dummy listings database.
 * Nothing here is private: no addresses, no sellers, no lowest offers.
 */
export function GET(request: Request) {
  const origin = new URL(request.url).origin
  const items = findListings()

  const body = `# Stoop

> Stoop is a prototype app for buying, selling and donating second-hand furniture in Barcelona. This page lists the items for sale right now. It is read-only test data: every item is made up.

## How to use this page

- Every item below is available. Reserved and sold items are left out.
- Prices are in euros. "Free" means the seller is giving it away.
- "Open to offers" means the buyer can offer less; "Fixed price" means they can't. A seller's lowest acceptable price is never shared.
- Locations are neighbourhoods only, never addresses.
- For the same data as JSON, use ${origin}/api/listings (filters: q, category, maxPrice, free=1) and ${origin}/api/listings?id=<id> for one item.
- To buy, sell or donate, people use the app at ${origin}. AIs can read but not make changes.

## Items for sale (${items.length})

${items.map(describe).join("\n")}

Updated ${new Date().toISOString().slice(0, 10)}.
`

  return new Response(body, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Cache-Control": "public, max-age=300",
    },
  })
}

function describe(listing: Listing): string {
  const price =
    listing.price === 0
      ? "Free"
      : `${formatPrice(listing.price)}, ${listing.acceptsOffers ? "open to offers" : "fixed price"}`
  const condition = listing.conditionNote
    ? `${listing.condition} (${listing.conditionNote.toLowerCase()})`
    : listing.condition
  return `- **${listing.title}** (id ${listing.id}): ${price}. ${listing.category}, ${listing.colour.toLowerCase()}. Condition: ${condition}. ${listing.neighbourhood}. ${listing.description}`
}
