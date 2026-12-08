"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { CheckIcon, MapPinIcon } from "@heroicons/react/16/solid"

import { ActionTray, BoxieMessage, Bubble, Chip, DayPill, Tag } from "@/components/stoop"
import { SellScreen, TrayDock } from "@/components/sell/chat-screen"
import { sellHref } from "@/components/sell/flow"

const GONE_BY = ["ASAP", "This weekend", "Before I move", "No rush"]
const DAYS = [
  ["M", "16"],
  ["T", "17"],
  ["W", "18"],
  ["T", "19"],
  ["F", "20"],
  ["S", "21"],
  ["S", "22"],
] as const

/** 08 Availability / gone by (Figma 6:467). */
export default function Availability() {
  const router = useRouter()
  const [goneBy, setGoneBy] = React.useState("This weekend")
  const [days, setDays] = React.useState<string[]>(["21", "22"])
  const toggle = (d: string) => setDays((s) => (s.includes(d) ? s.filter((x) => x !== d) : [...s, d]))
  return (
    <SellScreen
      title="Sell an item"
      leadingHref={sellHref(7)}
      className="gap-4 px-page py-4"
      dock={
        <TrayDock>
          <ActionTray
            hint="Gone by Sun 22 · Sat & Sun"
            action="Pick times"
            actionDisabled={days.length === 0}
            onAction={() => router.push(sellHref(9))}
          />
        </TrayDock>
      }
    >
      <Bubble icon={CheckIcon} className="self-end">Confirm</Bubble>
      <BoxieMessage>
        Lovely. When are you around for buyers to collect it? Or tell me when you need it gone.
      </BoxieMessage>
      <section className="flex flex-col gap-2">
        <p className="type-overline text-fg-secondary">I need it gone…</p>
        <div className="flex flex-wrap gap-1.5">
          {GONE_BY.map((g) => (
            <Chip key={g} size="medium" selected={goneBy === g} onClick={() => setGoneBy(g)}>
              {g}
            </Chip>
          ))}
        </div>
      </section>
      <section className="flex flex-col gap-2">
        <p className="type-overline text-fg-secondary">I’m around on</p>
        <div className="flex gap-2">
          {DAYS.map(([day, date]) => (
            <DayPill key={date} day={day} date={date} selected={days.includes(date)} onClick={() => toggle(date)} />
          ))}
        </div>
      </section>
      <BoxieMessage state="earlier">
        Got it: gone by Sun 22. If it hasn’t sold by Saturday, I’ll suggest a small price drop or offer it free to
        a neighbour.
      </BoxieMessage>
      <Tag tone="mint" icon={MapPinIcon} className="self-start">Buyers only see Estrela, Lisbon</Tag>
    </SellScreen>
  )
}
