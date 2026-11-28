/** One turn of the typed conversation on a step. */
export type Turn = { role: "seller" | "assistant"; text: string }

export type ReplyInput = {
  /** The step the seller is on, a slug from SELL_SCREENS (e.g. "06-price"). */
  slug: string
  /** Earlier typed turns on this step, oldest first. */
  history: Turn[]
  /** What the seller just typed. */
  message: string
  /** True when the message answers the step's question, so the app moves on. */
  answered: boolean
  /** True when the seller asked to skip the step (answered is true too). */
  skipped?: boolean
  /** Where the app goes after this reply, when answered (e.g. "/buy"). */
  next?: string | null
  /** What the seller is selling, from the photo analysis (e.g. "Rattan armchair"), if known. */
  item?: string
}

/**
 * Something that answers what the seller types. Server only: engines may
 * read secrets from the environment.
 */
export type AssistantEngine = {
  name: "openrouter" | "dummy"
  reply(input: ReplyInput): Promise<string>
}

/** What POST /api/assistant sends back. */
export type AssistantResponse = {
  reply: string
  engine: AssistantEngine["name"]
  /** True when the LLM failed and the dummy engine answered instead. */
  fallback: boolean
  /** Where to go next when the message answered the step (like tapping a chip), else null. */
  next: string | null
}
