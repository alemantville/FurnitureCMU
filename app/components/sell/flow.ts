/**
 * The sell flow (Figma "Stoop — Screens 2.0", EsFnoSZdWbQBea9Gtfe7oL,
 * section "Sell flow" 4:909). One entry per screen, in order. `note` is the
 * screen's Service note: the external service behind that step.
 */
export type SellScreen = {
  slug: string
  name: string
  /** Figma frame node id */
  node: string
  note: { service: string; text: string }
}

export const SELL_SCREENS: SellScreen[] = [
  {
    slug: "01-home",
    name: "Home",
    node: "4:910",
    note: {
      service: "Supabase",
      text: "Database with PostGIS: finds the items for sale near the person for the Good finds mosaic.",
    },
  },
  {
    slug: "02-chat-with-boxie",
    name: "Chat with Boxie",
    node: "4:1018",
    note: {
      service: "Claude API",
      text: "Runs the Boxie conversation: understands what the person types or picks (Sell, Find, Give).",
    },
  },
  {
    slug: "03-boxie-thinking",
    name: "Boxie thinking…",
    node: "4:1083",
    note: {
      service: "Claude API",
      text: "Works out what the person wants to sell from their message, while the Thinking indicator shows (H-02).",
    },
  },
  {
    slug: "04-add-photos",
    name: "Sell: add photos",
    node: "4:1130",
    note: {
      service: "Cloudinary",
      text: "Receives the uploaded photos, converts HEIC to JPEG, compresses them, strips GPS location data and serves them through a CDN.",
    },
  },
  {
    slug: "05-camera",
    name: "Camera",
    node: "5:320",
    note: {
      service: "Claude API",
      text: "Vision: finds the item in the viewfinder (“Sideboard · found it”) and notes clutter to hide when staging.",
    },
  },
  {
    slug: "06-boxie-analyses",
    name: "Boxie analyses",
    node: "5:376",
    note: {
      service: "Claude API",
      text: "Vision: identifies the item, its colour, materials and condition, and writes the listing as structured data.",
    },
  },
  {
    slug: "07-review",
    name: "Review Boxie’s suggestions",
    node: "5:435",
    note: {
      service: "Supabase",
      text: "Database with pgvector + PostGIS: finds visually similar items sold nearby to suggest €140 and draw the price range.",
    },
  },
  {
    slug: "08-availability",
    name: "Availability / gone by",
    node: "6:467",
    note: {
      service: "Supabase",
      text: "Saves the gone-by date and the days the seller is around, and runs scheduled jobs (pg_cron) to suggest a price drop before the deadline.",
    },
  },
  {
    slug: "09-time-slots",
    name: "Time slots",
    node: "6:596",
    note: {
      service: "Supabase",
      text: "Stores the time slots for each day and makes sure two buyers can’t book the same slot.",
    },
  },
  {
    slug: "10-preview",
    name: "Preview + upload",
    node: "6:702",
    note: {
      service: "Google Maps Geocoding API",
      text: "Turns the seller’s location into a neighbourhood name (Estrela, Lisbon), so buyers see the area but never the exact address.",
    },
  },
  {
    slug: "11-item-uploaded",
    name: "Item uploaded!",
    node: "6:779",
    note: {
      service: "OneSignal",
      text: "Sends push notifications to neighbours looking for storage when the item goes live, and to the seller when offers arrive.",
    },
  },
]

/** Route of screen `n` (1-based). Screen 01 is the homepage; out of range goes home too. */
export function sellHref(n: number) {
  const screen = SELL_SCREENS[n - 1]
  return screen && n > 1 ? `/sell/${screen.slug}` : "/"
}

/** The seller's item: the sage sideboard, used across the flow. */
export const ITEM = {
  photo: "/sell/sideboard.jpg",
  alt: "A sage green sideboard with brass handles in a bright hallway",
  name: "Sage sideboard",
  title: "Sage sideboard, brass handles",
  price: 140,
} as const
