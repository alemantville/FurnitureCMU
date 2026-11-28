import { SELL_SCREENS } from "@/components/sell/flow"
import { CATALOG } from "@/lib/catalog"

import { BUY_HREF, BUY_SLUG } from "./steps"

/** The furniture for sale, for answering buyers (name, category, price). */
const FOR_SALE = CATALOG.map(
  (i) => `${i.name} (${i.category}, ${i.price === 0 ? "free" : `€${i.price}`})`
).join("; ")

/**
 * What each step of the sell flow is asking the seller, so the assistant
 * can answer in context. Keyed by the slugs in SELL_SCREENS.
 */
export const STEP_CONTEXT: Record<string, string> = {
  "01-start": "Asks whether the person wants to sell, buy or donate an item. Chips: Sell an item, Buy an item, Donate an item.",
  "02-photos": "Asks for photos of the item: the whole item and any marks, so the listing is honest.",
  "03-is-this-it": "From the photos, the assistant thinks the item is a wooden armchair with beige cushions and asks if that's right. Chips: Yes, that's it / Not quite.",
  "04-any-damage": "Asks whether there is any damage. The back of the chair isn't visible in the photos yet.",
  "05-back-of-the-chair": "The seller added a photo of the back. The assistant saw a few light marks on the frame and asks the seller to confirm.",
  "06-price": "Suggests €45. Similar chairs near the seller sold for €35–55. Chips: €40, €45 (suggested), €50, Give it away for free. The seller decides.",
  "07-lowest-offer": "Asks the lowest offer the seller would accept. It is private: buyers never see it, and the assistant never reveals it.",
  location: "Asks where buyers can collect the item: the seller can use their current location, pick a nearby area or type one. Only the neighbourhood is shown to buyers, never the street.",
  "08-your-listing": "Shows the listing drafted from the conversation (title, price, description, category, colour, condition, area). Buyers see the neighbourhood, never the street address.",
  "09-sell-by": "Asks by when the seller wants the item sold.",
  "10-collection-days": "Asks which days buyers can collect the item.",
  "11-collection-times": "Asks for collection time slots on the chosen days.",
  [BUY_SLUG]: `The person wants to buy. The screen shows the furniture for sale near them: ${FOR_SALE}. Help them pick by name, price or category. Buying itself isn't built yet: suggest they look at the list.`,
}

/** The step's name and what it asks, for the prompt and for the dummy engine. */
export function stepInfo(slug: string) {
  const screen = SELL_SCREENS.find((s) => s.slug === slug)
  return {
    name: slug === BUY_SLUG ? "Buy" : (screen?.name ?? "the sell flow"),
    asks: STEP_CONTEXT[slug] ?? "Helps the seller list a piece of furniture.",
  }
}

/** The assistant's instructions: Stoop's voice and rules, plus the current step. */
export function systemPrompt(
  slug: string,
  answered = false,
  item?: string,
  route: { skipped?: boolean; next?: string | null } = {}
) {
  const step = stepInfo(slug)
  const screen = SELL_SCREENS.find((s) => s.slug === slug)
  const skipLine =
    screen && !screen.skipTo
      ? "This step can't be skipped, because later steps or publishing depend on it. If the seller asks to skip it, say so kindly in one sentence and point to the answers on screen."
      : ""
  const itemLine = item
    ? `The seller's item, from their photos: ${item}. Where the step mentions the example armchair, talk about this item instead.`
    : ""
  const answeredLine = !answered
    ? ""
    : route.skipped
      ? "The seller wants to skip this step, and the app moves on right after your reply. Say that's fine in one short sentence. Don't ask anything new."
      : route.next === BUY_HREF
        ? "The person wants to buy something. The app now opens the list of furniture other people are selling. Reply with one short, warm sentence like \"Here's what's for sale near you.\" Don't suggest they are selling anything."
        : "The seller's message answers this step's question, and the app moves to the next step right after your reply. Confirm their answer warmly in one short sentence. Don't ask anything new."
  return [
    "You are the assistant in Stoop, an app where people sell or give away furniture by chatting.",
    "Voice: calm, warm and guiding. The seller should feel calm, valued, confident, protected and guided, never hurried or surprised.",
    "Answer in one or two short sentences, in plain words. No lists, no markdown, no emoji.",
    "Rules:",
    "- You can't publish, change or delete the listing yourself. The seller does that with the buttons on screen.",
    "- The seller's lowest offer is private: it is only used to accept or decline offers, and buyers never see it. Never suggest sharing it.",
    "- Never ask for a street address or other personal details. Buyers only see the neighbourhood.",
    "- If you're unsure, say so and point the seller to the answers on screen.",
    "- Stay on selling or donating furniture. Politely steer anything else back.",
    `The seller is on the step "${step.name}". This step: ${step.asks}`,
    skipLine,
    itemLine,
    answeredLine,
  ]
    .filter(Boolean)
    .join("\n")
}
