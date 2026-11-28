"use client"

import * as React from "react"
import { MapPinIcon } from "@heroicons/react/20/solid"
import { useRouter } from "next/navigation"

import { AssistantMessage, Chip, Notice, TypingIndicator, YourReply } from "@/components/stoop"
import { ChatScreen, Choices } from "@/components/sell/chat-screen"
import { recordDecision } from "@/components/sell/chat-history"
import { sellHref } from "@/components/sell/flow"
import { useListing } from "@/components/sell/listing"
import { setLocation } from "@/components/sell/listing-draft"

const QUESTION = "Where can buyers collect it?"
/** Nearby areas to pick from without sharing a location. */
const AREAS = ["Gràcia, Barcelona", "Eixample, Barcelona", "Sant Antoni, Barcelona"]

type Status = "idle" | "locating" | "error"

/**
 * Location: where the item is collected from, for selling (and donating
 * later). "Use my location" asks the browser for the position and turns it
 * into a neighbourhood (GET /api/geocode); the seller can also pick an area
 * or type one. Buyers only ever see the area, never the street.
 */
export default function LocationScreen() {
  const router = useRouter()
  const listing = useListing()
  const [status, setStatus] = React.useState<Status>("idle")

  function choose(area: string) {
    setLocation(area)
    recordDecision("location", area, QUESTION)
    router.push(sellHref(9))
  }

  function useMyLocation() {
    if (!navigator.geolocation) {
      setStatus("error")
      return
    }
    setStatus("locating")
    navigator.geolocation.getCurrentPosition(
      async ({ coords }) => {
        try {
          const response = await fetch(`/api/geocode?lat=${coords.latitude}&lon=${coords.longitude}`)
          const data = (await response.json()) as { area?: string }
          if (!response.ok || !data.area) throw new Error("no area")
          choose(data.area)
        } catch {
          setStatus("error")
        }
      },
      () => setStatus("error"),
      { enableHighAccuracy: false, timeout: 10_000, maximumAge: 300_000 }
    )
  }

  return (
    <ChatScreen backHref={sellHref(7)} placeholder="Or type your area, e.g. Gràcia, Barcelona">
      <AssistantMessage state="earlier">How low are you willing to go?</AssistantMessage>
      <YourReply showChange>{listing.lowestOffer ?? "No offers, fixed price"}</YourReply>
      <AssistantMessage>
        {listing.lowestOffer
          ? `Done. I'll accept offers from ${listing.lowestOffer} and counter anything lower.`
          : "Done. It's a fixed price, so I won't take offers."}
      </AssistantMessage>
      <AssistantMessage sub="Buyers only see the neighbourhood, never your street.">{QUESTION}</AssistantMessage>

      {/* These taps are saved by hand (with the area found), so the automatic capture skips them. */}
      <div className="flex flex-col items-start gap-3" data-decision="ignore">
        <Chip icon={MapPinIcon} onClick={useMyLocation} disabled={status === "locating"}>
          Use my current location
        </Chip>
        {status === "locating" ? (
          <div className="flex items-center gap-2">
            <TypingIndicator />
            <span className="type-body-sm text-fg-secondary">Finding your area…</span>
          </div>
        ) : null}
        {status === "error" ? (
          <Notice type="warning">I couldn&apos;t find your area. Pick one below or type it.</Notice>
        ) : null}
        <Choices>
          {AREAS.map((area) => (
            <Chip key={area} onClick={() => choose(area)}>
              {area}
            </Chip>
          ))}
        </Choices>
      </div>
    </ChatScreen>
  )
}
