import { analyzeWithOpenRouter, SAMPLE_ANALYSIS, type PhotoAnalysis } from "@/lib/assistant/vision"

/** Up to 3 photos, each a resized JPEG/PNG/WebP data URL (the browser shrinks them first). */
const MAX_PHOTOS = 3
const MAX_PHOTO_CHARS = 3_000_000
const DATA_URL = /^data:image\/(jpeg|png|webp);base64,/

export type AnalyzeResponse = {
  analysis: PhotoAnalysis
  engine: "openrouter" | "sample"
  /** True when the vision model failed and the sample analysis was used instead. */
  fallback: boolean
}

function bad(error: string) {
  return Response.json({ error }, { status: 400 })
}

/** POST { images: string[] } → { analysis, engine, fallback } */
export async function POST(request: Request) {
  let body: unknown
  try {
    body = await request.json()
  } catch {
    return bad("Send JSON.")
  }
  const images = (body as { images?: unknown })?.images
  if (!Array.isArray(images) || images.length === 0) return bad("Add at least one photo.")
  if (images.length > MAX_PHOTOS) return bad(`Up to ${MAX_PHOTOS} photos.`)
  if (!images.every((i) => typeof i === "string" && DATA_URL.test(i) && i.length <= MAX_PHOTO_CHARS)) {
    return bad("Photos must be JPEG, PNG or WebP images.")
  }

  // Same rule as the chat: the LLM only runs under `next dev` with a key.
  const apiKey = process.env.OPENROUTER_API_KEY?.trim()
  if (process.env.NODE_ENV !== "development" || !apiKey) {
    return Response.json({ analysis: SAMPLE_ANALYSIS, engine: "sample", fallback: false } satisfies AnalyzeResponse)
  }
  try {
    const analysis = await analyzeWithOpenRouter(apiKey, images as string[])
    return Response.json({ analysis, engine: "openrouter", fallback: false } satisfies AnalyzeResponse)
  } catch (error) {
    console.warn("[analyze] falling back to the sample analysis:", error)
    return Response.json({ analysis: SAMPLE_ANALYSIS, engine: "sample", fallback: true } satisfies AnalyzeResponse)
  }
}
