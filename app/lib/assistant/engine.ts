import { dummyEngine } from "./dummy"
import { openRouterEngine } from "./openrouter"
import type { AssistantEngine } from "./types"

/**
 * Which engine answers. The LLM only runs under `next dev` with a key set
 * (the key lives in app/.env.development.local, which Next loads only in
 * development). Production builds always use the dummy engine.
 */
export function getEngine(): AssistantEngine {
  const apiKey = process.env.OPENROUTER_API_KEY?.trim()
  if (process.env.NODE_ENV === "development" && apiKey) {
    return openRouterEngine(apiKey, process.env.OPENROUTER_MODEL?.trim() || undefined)
  }
  return dummyEngine
}

export { dummyEngine }
