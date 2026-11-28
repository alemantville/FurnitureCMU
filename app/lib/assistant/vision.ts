import { callOpenRouter, type Message } from "./openrouter"

/** What the assistant saw in the seller's photos. */
export type PhotoAnalysis = {
  /** False when the photos don't show a piece of furniture. */
  isFurniture: boolean
  /** Short listing title, e.g. "Rattan armchair". */
  title: string
  category: string
  colour: string
  condition: string
  /** One or two honest sentences, mentioning visible marks. */
  description: string
  confidence: "high" | "medium" | "low"
}

export const CATEGORIES = [
  "Armchairs",
  "Chairs",
  "Sofas",
  "Tables",
  "Desks",
  "Storage",
  "Beds",
  "Lighting",
  "Outdoor",
  "Decoration",
  "Other",
] as const

const CONDITIONS = ["Like new", "Good, light wear", "Fair, visible wear", "Worn"] as const

/** Used in production and without a key: the example armchair the scripted flow is built around. */
export const SAMPLE_ANALYSIS: PhotoAnalysis = {
  isFurniture: true,
  title: "Wooden armchair with beige cushions",
  category: "Armchairs",
  colour: "Brown, beige",
  condition: "Good, light wear",
  description: "Solid wood armchair with removable beige cushions. Sturdy frame, light wear on the armrests.",
  confidence: "high",
}

/** Vision-capable free models, best first (OpenRouter allows 3 per request). */
const VISION_MODEL = "google/gemma-4-31b-it:free"
const VISION_FALLBACKS = ["google/gemma-4-26b-a4b-it:free", "nvidia/nemotron-3.5-super-vl:free"]

const INSTRUCTIONS = `You help a seller list second-hand furniture. Look at their photos and describe the item for the listing.
Reply with JSON only, no other text:
{"isFurniture": true or false, "title": "short listing title, 2 to 5 words", "category": one of ${JSON.stringify(CATEGORIES)}, "colour": "main colours, e.g. Brown, beige", "condition": one of ${JSON.stringify(CONDITIONS)}, "description": "one or two honest sentences, mentioning any visible marks or wear", "confidence": "high", "medium" or "low"}
Use "low" confidence when the item is cut off, blurry, too dark or hard to identify. If the photos don't show furniture, set isFurniture to false.`

/** Pulls the JSON object out of a model reply (models sometimes wrap it in ``` fences or add a sentence). */
function parse(text: string): PhotoAnalysis {
  const start = text.indexOf("{")
  const end = text.lastIndexOf("}")
  if (start < 0 || end <= start) throw new Error(`No JSON in the vision reply: ${text.slice(0, 120)}`)
  const raw = JSON.parse(text.slice(start, end + 1)) as Partial<PhotoAnalysis>
  const str = (v: unknown, fallback: string) => (typeof v === "string" && v.trim() ? v.trim().slice(0, 200) : fallback)
  return {
    isFurniture: raw.isFurniture !== false,
    title: str(raw.title, "Piece of furniture"),
    category: CATEGORIES.includes(raw.category as (typeof CATEGORIES)[number]) ? (raw.category as string) : "Other",
    colour: str(raw.colour, "Not sure"),
    condition: CONDITIONS.includes(raw.condition as (typeof CONDITIONS)[number]) ? (raw.condition as string) : "Good, light wear",
    description: str(raw.description, ""),
    confidence: raw.confidence === "high" || raw.confidence === "medium" ? raw.confidence : "low",
  }
}

/** Asks a free vision model on OpenRouter. Throws on any failure, so the route can fall back. */
export async function analyzeWithOpenRouter(apiKey: string, images: string[]): Promise<PhotoAnalysis> {
  const content: Message["content"] = [
    { type: "text", text: INSTRUCTIONS },
    ...images.map((url) => ({ type: "image_url" as const, image_url: { url } })),
  ]
  const result = await callOpenRouter({
    apiKey,
    model: process.env.OPENROUTER_VISION_MODEL?.trim() || VISION_MODEL,
    fallbacks: VISION_FALLBACKS,
    messages: [{ role: "user", content }],
    temperature: 0.2,
    timeoutMs: 45_000,
  })
  if (!result.text) throw new Error(result.error)
  return parse(result.text)
}
