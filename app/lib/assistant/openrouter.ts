import { systemPrompt } from "./prompt"
import type { AssistantEngine, ReplyInput } from "./types"

const ENDPOINT = "https://openrouter.ai/api/v1/chat/completions"
/** A free model for prototyping. Override with OPENROUTER_MODEL in app/.env.development.local. */
export const DEFAULT_MODEL = "google/gemma-4-31b-it:free"
/**
 * Free models are shared and often busy (429). OpenRouter tries these in
 * order when the main model can't answer, in the same request. OpenRouter
 * allows 3 models per request: the main one plus these two.
 */
// Not NVIDIA Nemotron Lightning: it's a reasoning model and often spends every token thinking (empty reply).
const FREE_FALLBACKS = ["google/gemma-4-26b-a4b-it:free", "baidu/ernie-5.5-flash-preview:free"]

type Content = string | ({ type: "text"; text: string } | { type: "image_url"; image_url: { url: string } })[]
export type Message = { role: "system" | "user" | "assistant"; content: Content }

/**
 * One request to OpenRouter. Returns the model's text, or throws with
 * OpenRouter's own message, so callers can fall back to the dummy engine.
 */
export async function callOpenRouter({
  apiKey,
  model,
  fallbacks = FREE_FALLBACKS,
  messages,
  maxTokens = 1000,
  temperature = 0.4,
  timeoutMs = 20_000,
}: {
  apiKey: string
  model: string
  fallbacks?: string[]
  messages: Message[]
  maxTokens?: number
  temperature?: number
  timeoutMs?: number
}): Promise<{ status: number; text?: string; error?: string }> {
  const response = await fetch(ENDPOINT, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
      "HTTP-Referer": "http://localhost:3000",
      "X-Title": "Stoop",
    },
    body: JSON.stringify({
      model,
      // Only fall back to other free models, so a prototype never costs money.
      models: model.endsWith(":free")
        ? [model, ...fallbacks.filter((m) => m !== model)].slice(0, 3)
        : undefined,
      messages,
      // Room for reasoning models (some backups think before answering); prompts keep answers short.
      max_tokens: maxTokens,
      reasoning: { effort: "low", exclude: true },
      temperature,
    }),
    signal: AbortSignal.timeout(timeoutMs),
  })
  if (!response.ok) {
    // OpenRouter's own message (e.g. "rate limited" vs "daily free limit") for the server log.
    const detail = (await response.text().catch(() => "")).slice(0, 300)
    return { status: response.status, error: `OpenRouter ${response.status}: ${detail}` }
  }
  const data = await response.json()
  const choice = data?.choices?.[0]
  const text: unknown = choice?.message?.content
  if (typeof text !== "string" || !text.trim()) {
    return {
      status: response.status,
      error:
        `OpenRouter sent an empty reply (model ${data?.model}, finish ${choice?.finish_reason}, ` +
        `fields ${Object.keys(choice?.message ?? {}).join(",")})`,
    }
  }
  return { status: response.status, text: text.trim() }
}

function messages(
  { slug, history, message, answered, item, skipped, next }: ReplyInput,
  withSystemRole: boolean
): Message[] {
  const turns: Message[] = history.map((t) => ({
    role: t.role === "seller" ? "user" : "assistant",
    content: t.text,
  }))
  turns.push({ role: "user", content: message })
  const prompt = systemPrompt(slug, answered, item, { skipped, next })
  if (withSystemRole) return [{ role: "system", content: prompt }, ...turns]
  // Some free models refuse a system message: put the instructions in the first user turn instead.
  const [first, ...rest] = turns
  return [{ role: "user", content: `${prompt}\n\nSeller: ${first.content}` }, ...rest]
}

/** Answers with a model on OpenRouter. Throws on any failure, so the route can fall back. */
export function openRouterEngine(apiKey: string, model = DEFAULT_MODEL): AssistantEngine {
  return {
    name: "openrouter",
    async reply(input) {
      let result = await callOpenRouter({ apiKey, model, messages: messages(input, true) })
      if (result.status === 400) result = await callOpenRouter({ apiKey, model, messages: messages(input, false) })
      if (!result.text) throw new Error(result.error)
      return result.text
    },
  }
}
