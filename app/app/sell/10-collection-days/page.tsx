"use client"

import * as React from "react"
import { useRouter } from "next/navigation"

import { AssistantMessage, Button, Chip, YourReply } from "@/components/stoop"
import { ChatScreen, Choices } from "@/components/sell/chat-screen"
import { sellHref } from "@/components/sell/flow"
import { useListing } from "@/components/sell/listing"

const DAYS = ["Sat 21", "Sun 22", "Mon 23", "Tue 24", "Wed 25", "Thu 26", "Fri 27", "Sat 28"]

/** 10 Collection days (Figma 22:1483). Days are a multi-select; Next moves on. */
/** The assistant's reply to the sell-by answer on the step before. */
function sellByReply(sellBy: string | null) {
  if (!sellBy) return "Got it. I'll hold out for offers close to your price."
  if (/as soon as possible/i.test(sellBy)) return "Got it. I'll put buyers who can collect soonest first."
  if (/^by /i.test(sellBy)) return `Got it. I'll aim to sell it ${sellBy.replace(/^By/, "by")}.`
  return "Got it. There's time to wait for a good offer."
}

export default function CollectionDaysScreen() {
  const router = useRouter()
  const listing = useListing()
  const [days, setDays] = React.useState<string[]>(["Sat 21", "Sun 22"])
  const toggle = (day: string) =>
    setDays((d) => (d.includes(day) ? d.filter((x) => x !== day) : [...d, day]))

  return (
    <ChatScreen
      backHref={sellHref(10)}
      placeholder="Type a reply"
      action={
        <Button size="medium" disabled={!days.length} onClick={() => router.push(sellHref(12))}>
          Next
        </Button>
      }
    >
      <AssistantMessage state="earlier">When do you want to sell this by?</AssistantMessage>
      <YourReply showChange>Within a month</YourReply>
      <AssistantMessage>{sellByReply(listing.sellBy)}</AssistantMessage>
      <AssistantMessage sub="Optional. Pick the days that suit you in the next 2 weeks. They won't be on the listing: I only share them when a buyer asks when they can collect. If you skip, I'll ask each buyer for a time and check it with you.">
        When can buyers collect it?
      </AssistantMessage>
      <Choices>
        {DAYS.map((day) => (
          <Chip key={day} selected={days.includes(day)} onClick={() => toggle(day)}>
            {day}
          </Chip>
        ))}
      </Choices>
      {/* Skipping this step is the shared Skip chip above the composer (it also passes over the times step). */}
      <Choices>
        <Chip>Weekends only</Chip>
      </Choices>
    </ChatScreen>
  )
}
