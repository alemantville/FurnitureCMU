"use client"

import * as React from "react"
import { useRouter } from "next/navigation"

import { AssistantMessage, Chip, YourReply } from "@/components/stoop"
import { ChatScreen, Choices } from "@/components/sell/chat-screen"
import { sellHref } from "@/components/sell/flow"
import { recordDecision } from "@/components/sell/chat-history"
import { setSellBy } from "@/components/sell/listing-draft"

/** The next 7 days, matching the collection days on the next step. */
const WEEK = ["Sat 21", "Sun 22", "Mon 23", "Tue 24", "Wed 25", "Thu 26", "Fri 27"]

/**
 * 09 Sell by (Figma 22:1428). Every answer moves on and is saved for the
 * listing; "Within a week" first asks which day.
 */
export default function SellByScreen() {
  const router = useRouter()
  const [askDay, setAskDay] = React.useState(false)

  function answer(value: string) {
    setSellBy(value)
    router.push(sellHref(11))
  }

  return (
    <ChatScreen backHref={sellHref(9)} placeholder="Or tell me when">
      <AssistantMessage state="earlier">Thanks! Here&apos;s your listing.</AssistantMessage>
      <YourReply showChange>All good</YourReply>
      <AssistantMessage
        state={askDay ? "earlier" : "latest"}
        sub="This helps me plan collection and how I handle offers."
      >
        When do you want to sell this by?
      </AssistantMessage>
      <Choices>
        <Chip onClick={() => answer("As soon as possible")}>As soon as possible</Chip>
        <span data-decision="ignore" className="contents">
          <Chip selected={askDay} onClick={() => setAskDay(true)}>
            Within a week
          </Chip>
        </span>
        <Chip onClick={() => answer("Within a month")}>Within a month</Chip>
        <Chip onClick={() => answer("No rush")}>No rush</Chip>
      </Choices>

      {askDay ? (
        <>
          <AssistantMessage sub="I'll plan collection and offers around it.">By which day?</AssistantMessage>
          {/* Saved by hand as "By Fri 27", so the chat reads clearly; the automatic capture skips these. */}
          <div data-decision="ignore">
            <Choices>
              {WEEK.map((day) => (
                <Chip
                  key={day}
                  onClick={() => {
                    recordDecision("09-sell-by", `By ${day}`, "When do you want to sell this by?")
                    answer(`By ${day}`)
                  }}
                >
                  {day}
                </Chip>
              ))}
            </Choices>
          </div>
        </>
      ) : null}
    </ChatScreen>
  )
}
