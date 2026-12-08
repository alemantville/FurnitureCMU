"use client"

import * as React from "react"
import { useRouter } from "next/navigation"

import { ActionTray, BoxieMessage, Bubble, Chip } from "@/components/stoop"
import { SellScreen, TrayDock } from "@/components/sell/chat-screen"
import { sellHref } from "@/components/sell/flow"

const SLOTS = ["Morning · 9–12", "Lunch · 12–15", "Afternoon · 15–18", "Evening · 18–21"]
const DAYS = ["Saturday 21", "Sunday 22"]

/** 09 Time slots (Figma 6:596). Slots toggle; the tray counts them. */
export default function TimeSlots() {
  const router = useRouter()
  const [picked, setPicked] = React.useState<string[]>([
    "Saturday 21/Lunch · 12–15",
    "Sunday 22/Lunch · 12–15",
    "Sunday 22/Afternoon · 15–18",
  ])
  const toggle = (k: string) => setPicked((s) => (s.includes(k) ? s.filter((x) => x !== k) : [...s, k]))
  const pickAll = (match: (slot: string) => boolean) =>
    setPicked(DAYS.flatMap((d) => SLOTS.filter(match).map((s) => `${d}/${s}`)))
  const n = picked.length
  return (
    <SellScreen
      title="Sell an item"
      leadingHref={sellHref(8)}
      className="gap-4 px-page py-4"
      dock={
        <TrayDock>
          <ActionTray
            hint={`${n} ${n === 1 ? "slot" : "slots"} picked`}
            action="See preview"
            actionDisabled={n === 0}
            onAction={() => router.push(sellHref(10))}
          />
        </TrayDock>
      }
    >
      <Bubble className="self-end">This weekend · Sat 21, Sun 22</Bubble>
      <BoxieMessage sub="Pick at least one per day. I’ll make sure two buyers never book the same slot.">
        Which times suit you on those days?
      </BoxieMessage>
      {DAYS.map((day) => (
        <section key={day} className="flex flex-col gap-2">
          <p className="type-overline text-fg-secondary">{day}</p>
          <div className="grid grid-cols-2 gap-2">
            {SLOTS.map((slot) => {
              const k = `${day}/${slot}`
              return (
                <Chip key={k} size="large" selected={picked.includes(k)} onClick={() => toggle(k)}>
                  {slot}
                </Chip>
              )
            })}
          </div>
        </section>
      ))}
      <div className="flex gap-1.5">
        <Chip variant="soft" size="medium" onClick={() => pickAll(() => true)}>
          Any time
        </Chip>
        <Chip variant="soft" size="medium" onClick={() => pickAll((s) => s.startsWith("Evening"))}>
          Evenings only
        </Chip>
      </div>
    </SellScreen>
  )
}
