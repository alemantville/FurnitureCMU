import { dummyEngine, getEngine } from "@/lib/assistant/engine"
import { isKnownSlug, routeTyped } from "@/lib/assistant/steps"
import type { AssistantResponse, Turn } from "@/lib/assistant/types"

const MAX_MESSAGE = 500
const MAX_TURNS = 10

function bad(error: string) {
  return Response.json({ error }, { status: 400 })
}

/** POST { slug, history, message } → { reply, engine, fallback } */
export async function POST(request: Request) {
  let body: unknown
  try {
    body = await request.json()
  } catch {
    return bad("Send JSON.")
  }
  const { slug, history, message, item } = (body ?? {}) as Record<string, unknown>

  if (typeof slug !== "string" || !isKnownSlug(slug)) return bad("Unknown step.")
  if (typeof message !== "string" || !message.trim()) return bad("Type a message.")
  if (message.length > MAX_MESSAGE) return bad(`Keep it under ${MAX_MESSAGE} characters.`)

  const turns: Turn[] = (Array.isArray(history) ? history : [])
    .filter(
      (t): t is Turn =>
        !!t && (t.role === "seller" || t.role === "assistant") && typeof t.text === "string"
    )
    .slice(-MAX_TURNS)
    .map((t) => ({ role: t.role, text: t.text.slice(0, MAX_MESSAGE) }))

  const text = message.trim()
  // A typed answer counts like tapping the step's chip (or Skip): confirm it, then move on.
  const route = routeTyped(slug, text)
  const next = route?.to ?? null
  const input = {
    slug,
    history: turns,
    message: text,
    answered: next !== null,
    skipped: route?.skipped ?? false,
    next,
    item: typeof item === "string" && item.trim() ? item.trim().slice(0, 120) : undefined,
  }
  const engine = getEngine()
  try {
    const reply = await engine.reply(input)
    return Response.json({ reply, engine: engine.name, fallback: false, next } satisfies AssistantResponse)
  } catch (error) {
    console.warn("[assistant] falling back to the dummy engine:", error)
    const reply = await dummyEngine.reply(input)
    return Response.json({ reply, engine: "dummy", fallback: true, next } satisfies AssistantResponse)
  }
}
