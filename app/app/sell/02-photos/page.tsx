"use client"

import * as React from "react"
import { useRouter } from "next/navigation"

import { AssistantMessage, Chip, Notice, TypingIndicator, YourReply } from "@/components/stoop"
import { ChatScreen, Choices } from "@/components/sell/chat-screen"
import { sellHref } from "@/components/sell/flow"
import { setAnalysis, setPhotos, useListingDraft } from "@/components/sell/listing-draft"
import type { AnalyzeResponse } from "@/app/api/analyze/route"
import { resizeImage } from "@/lib/resize-image"

const MAX_PHOTOS = 3
/** How long "This looks like…" stays on screen before moving on. */
const ADVANCE_MS = 1800

type Status = "idle" | "reading" | "analysing" | "done" | "unsure" | "error"

/**
 * 02 Photos (Figma 22:888). The composer's + opens the camera or photo
 * library. The photos are shrunk in the browser, then the assistant looks
 * at them (POST /api/analyze) and the flow moves on to "Is this it?".
 */
export default function PhotosScreen() {
  const router = useRouter()
  const picker = React.useRef<HTMLInputElement>(null)
  const advance = React.useRef<number | undefined>(undefined)
  const draft = useListingDraft()
  const [status, setStatus] = React.useState<Status>("idle")

  React.useEffect(() => () => window.clearTimeout(advance.current), [])

  const choosePhotos = () => picker.current?.click()

  async function onFiles(event: React.ChangeEvent<HTMLInputElement>) {
    const files = [...(event.target.files ?? [])].filter((f) => f.type.startsWith("image/")).slice(0, MAX_PHOTOS)
    event.target.value = "" // so choosing the same photo again still fires
    if (!files.length) return
    window.clearTimeout(advance.current)

    setStatus("reading")
    let photos: string[]
    try {
      photos = await Promise.all(files.map((file) => resizeImage(file)))
    } catch {
      setStatus("error")
      return
    }
    setPhotos(photos)

    setStatus("analysing")
    try {
      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ images: photos }),
      })
      if (!response.ok) throw new Error(`analyze ${response.status}`)
      const data = (await response.json()) as AnalyzeResponse
      setAnalysis({ ...data.analysis, engine: data.engine, fallback: data.fallback })
      if (data.analysis.isFurniture && data.analysis.confidence !== "low") {
        setStatus("done")
        advance.current = window.setTimeout(() => router.push(sellHref(3)), ADVANCE_MS)
      } else {
        setStatus("unsure")
      }
    } catch {
      setStatus("error")
    }
  }

  const analysis = draft.analysis
  const busy = status === "reading" || status === "analysing"

  return (
    <ChatScreen backHref={sellHref(1)} placeholder="Tap + to add photos" onAttach={choosePhotos}>
      <AssistantMessage state="earlier">Hey Marta! What do you want to do today?</AssistantMessage>
      <YourReply showChange>Sell an item</YourReply>
      <AssistantMessage>Great, let&apos;s get it listed.</AssistantMessage>
      <AssistantMessage
        state={draft.photos.length ? "earlier" : "latest"}
        sub="Show the whole item and any marks: it helps me describe it honestly."
      >
        Upload the item pictures
      </AssistantMessage>

      <input
        ref={picker}
        type="file"
        accept="image/*"
        multiple
        hidden
        onChange={onFiles}
        aria-label="Add photos of your item"
      />

      {draft.photos.length ? <YourReply type="photos" photos={draft.photos} /> : null}

      {busy ? (
        <>
          <AssistantMessage>Thanks! Looking at your photos…</AssistantMessage>
          <TypingIndicator />
        </>
      ) : null}

      {status === "done" && analysis ? (
        <div className="flex flex-col items-start gap-2">
          <AssistantMessage sub={analysis.description || undefined}>
            This looks like a {analysis.title.toLowerCase()}.
          </AssistantMessage>
          {analysis.fallback ? (
            <Notice type="warning">The assistant is offline right now, so this is a sample answer.</Notice>
          ) : analysis.engine === "sample" ? (
            <Notice type="info">Sample answer: the photo analysis only runs locally with an OpenRouter key.</Notice>
          ) : null}
        </div>
      ) : null}

      {status === "unsure" || status === "error" ? (
        <div className="flex flex-col items-start gap-3" data-decision="ignore">
          <Notice type={status === "error" ? "error" : "warning"}>
            {status === "error" ? "I couldn't read those photos." : "I couldn't tell what this is."}
          </Notice>
          <AssistantMessage sub="Or carry on, and tell me what it is in the next step.">
            Could you add another photo, in daylight, showing the whole item?
          </AssistantMessage>
          <Choices>
            <Chip onClick={choosePhotos}>Add another photo</Chip>
            <Chip variant="soft" onClick={() => router.push(sellHref(3))}>
              Continue anyway
            </Chip>
          </Choices>
        </div>
      ) : null}
    </ChatScreen>
  )
}
