import { SELL_SCREENS, sellHref } from "@/components/sell/flow"

/** The buy screen: the furniture for sale. Reached from the start step. */
export const BUY_SLUG = "buy"
export const BUY_HREF = "/buy"

/** Every slug the chat knows: the sell steps plus the buy screen. */
export function isKnownSlug(slug: string) {
  return slug === BUY_SLUG || SELL_SCREENS.some((s) => s.slug === slug)
}

/**
 * When something typed answers a step's question, the same way tapping one
 * of its chips would. Simple rules, not the LLM, so the flow behaves the
 * same with or without a key and can't be thrown off by a busy model.
 * A rule with `to` leads somewhere other than the next step.
 */
type Rule = RegExp | { test: RegExp; to: string }

const YES = /\b(yes|yeah|yep|yup|correct|right|exactly|sure|ok|okay|that'?s it|that'?s right)\b/i
const MONEY = /(€|eur|euros?)\s*\d+|\d+\s*(€|eur|euros?)|^\s*\d{1,5}\s*$/i
const DAYS = /\b(mon|tue|wed|thu|fri|sat|sun)[a-z]*\b|\bweekends?\b|\bweekdays?\b|\bany day\b|\bevery day\b/i
/** Typed "skip" on a step that can be skipped. */
const SKIP = /\b(skip|pass|not now|later|don'?t know|no idea)\b/i

const ANSWERS: Record<string, Rule[]> = {
  "01-start": [
    { test: /\b(buy|buying|purchase|shop|shopping|browse|looking for)\b/i, to: BUY_HREF },
    /\bsell(ing)?\b/i,
  ],
  "03-is-this-it": [YES],
  "04-any-damage": [
    /\b(no|none|nothing)\b.*\b(damage|marks?|scratch(es)?|problems?)\b/i,
    /\b(good|great|perfect|fine) (shape|condition)\b/i,
    /\b(scratch(es|ed)?|marks?|stains?|cracks?|dents?|chips?|tears?|broken|wear|worn|damaged?)\b/i,
  ],
  "05-back-of-the-chair": [YES],
  "06-price": [MONEY, /\bfree\b/i, /\bgive it away\b/i],
  "07-lowest-offer": [MONEY, /\bfixed( price)?\b/i, /\bno offers?\b/i],
  // Any typed place name (a statement, not a question) counts as the area.
  location: [/^(?!.*\?)\s*\p{L}[\p{L}\p{N}\s,.'’-]{1,80}$/u],
  "08-your-listing": [/\b(all good|looks good|looks great|perfect|fine)\b/i, YES],
  "09-sell-by": [
    /\b(asap|soon|quickly|no rush|whenever|today|tomorrow|this week|next week|weeks?|months?|end of)\b/i,
    DAYS,
  ],
  "10-collection-days": [DAYS],
  "11-collection-times": [
    /\b(mornings?|afternoons?|evenings?|nights?|any ?time|lunch|midday|noon)\b/i,
    /\b\d{1,2}(:\d{2})?\s*(am|pm|h)\b/i,
    /\b\d{1,2}\s*[-–]\s*\d{1,2}\b/,
  ],
}

/** Where a typed answer leads: the next screen in the flow, or null at the end. */
export function nextHref(slug: string) {
  const index = SELL_SCREENS.findIndex((s) => s.slug === slug)
  if (index < 0 || index + 1 >= SELL_SCREENS.length) return null
  return sellHref(index + 2)
}

/** Where skipping this step leads, or null when it can't be skipped. */
export function skipHref(slug: string) {
  const to = SELL_SCREENS.find((s) => s.slug === slug)?.skipTo
  return to ? sellHref(to) : null
}

/**
 * What the typed text does: answers the step (go to `to`), skips it, or
 * neither (null, so it's just a chat message).
 */
export function routeTyped(slug: string, text: string): { to: string; skipped: boolean } | null {
  const skip = skipHref(slug)
  if (skip && SKIP.test(text)) return { to: skip, skipped: true }
  for (const rule of ANSWERS[slug] ?? []) {
    const test = rule instanceof RegExp ? rule : rule.test
    if (!test.test(text)) continue
    const to = rule instanceof RegExp ? nextHref(slug) : rule.to
    return to ? { to, skipped: false } : null
  }
  return null
}
