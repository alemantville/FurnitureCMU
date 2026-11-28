import { BUY_HREF, BUY_SLUG } from "./steps"
import type { AssistantEngine } from "./types"

/**
 * Canned, step-aware replies. Used in production and whenever there's no
 * OpenRouter key, so the prototype always answers without an LLM.
 */
const REPLIES: Record<string, string> = {
  "01-start": "I can help you sell, buy or give away a piece of furniture. Tap one of the options to start.",
  "02-photos": "Add a few photos in daylight that show the whole item and any marks. Tap + to add them.",
  "03-is-this-it": "From your photos it looks like a wooden armchair with beige cushions. If that's not right, tap Not quite.",
  "04-any-damage": "I can't see the back of the chair yet. A photo of it helps me describe its condition honestly.",
  "05-back-of-the-chair": "I spotted a few light marks on the back of the frame. Mentioning them protects you from disputes later.",
  "06-price": "Similar chairs near you sold for €35–55, so €45 is a fair start. Tap a price, or type your own.",
  "07-lowest-offer": "Your lowest offer stays private: buyers never see it. I only use it to accept or decline offers for you.",
  location: "Tap Use my current location, pick an area, or type your neighbourhood. Buyers only see the area, never your street.",
  "08-your-listing": "This is your listing as buyers will see it. Buyers see your neighbourhood, never your street.",
  "09-sell-by": "Pick a date that suits you. If it doesn't sell by then, I'll suggest what to do next.",
  "10-collection-days": "Choose the days that work for you. Buyers can only book collection on those days.",
  "11-collection-times": "Pick time slots for each day. Two buyers can never book the same slot.",
}

const GENERIC = "I'm a sample assistant in this prototype. Use the answers on screen to carry on."

/** Short confirmations when the typed message answered the step. */
const CONFIRMS: Record<string, string> = {
  "01-start": "Great, let's get it listed.",
  "03-is-this-it": "Great, I'll keep that.",
  "04-any-damage": "Thanks for being upfront. I've added that to the condition.",
  "05-back-of-the-chair": "Great, I've added the marks to the condition.",
  "06-price": "Got it, I've set your price.",
  "07-lowest-offer": "Got it. That stays private.",
  location: "Got it. Buyers will only see that area.",
  "08-your-listing": "Great, your listing is ready.",
  "09-sell-by": "Got it, I'll plan around that.",
  "10-collection-days": "Got it, I've saved those days.",
  "11-collection-times": "Got it, I've saved those times.",
}

export const dummyEngine: AssistantEngine = {
  name: "dummy",
  async reply({ slug, answered, skipped, next }) {
    if (answered && skipped) return "No problem, let's skip that."
    if (answered && next === BUY_HREF) return "Here's what's for sale near you."
    if (answered) return CONFIRMS[slug] ?? "Got it."
    if (slug === BUY_SLUG) return "Everything for sale is listed above, with its price and a short description."
    return REPLIES[slug] ?? GENERIC
  },
}
