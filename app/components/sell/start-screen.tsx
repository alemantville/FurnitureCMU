"use client"

import { useRouter } from "next/navigation"

import { BottomNav, Composer, ItemCard, Screen, TopBar, type ItemCardProps } from "@/components/stoop"
import { sellHref } from "@/components/sell/flow"

const FINDS: ItemCardProps[][] = [
  [
    { tile: "bg-tile-sky", price: "€34", src: "/sell/wicker-chair.jpg", alt: "Wicker chair" },
    { tile: "bg-tile-lavender", price: "€23", illustration: "cabinet" },
    { tile: "bg-tile-blush", price: "€80", src: "/sell/mirror.jpg", alt: "Floor mirror" },
  ],
  [
    { tile: "bg-tile-sage", price: "€14", illustration: "chair" },
    { tile: "bg-tile-mint", price: "€300", src: "/sell/desk.jpg", alt: "Wooden desk" },
    { tile: "bg-tile-butter", price: "€55", src: "/sell/baby-seat.jpg", alt: "Baby car seat" },
  ],
  [
    { tile: "bg-tile-sage", price: "€14", illustration: "chair" },
    { tile: "bg-tile-mint", price: "€300", src: "/sell/desk.jpg", alt: "Wooden desk" },
    { tile: "bg-tile-butter", price: "€55", src: "/sell/baby-seat.jpg", alt: "Baby car seat" },
  ],
]

/** 1 · Home (Figma 4:910). Good finds near you, Ask Boxie, and the tabs. */
export function HomeScreen() {
  const router = useRouter()
  const toBoxie = () => router.push(sellHref(2))
  return (
    <Screen>
      <TopBar type="home" initial="M" />
      <main className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto px-page py-4">
        <h2 className="type-h2 text-fg-primary">
          Good finds, <span className="text-fg-tertiary">near you.</span>
        </h2>
        <Composer onAttach={toBoxie} onSend={toBoxie} onDictate={toBoxie} className="shrink-0" />
        <div className="flex shrink-0 flex-col gap-1 overflow-hidden rounded-2xl">
          {FINDS.map((row, r) => (
            <div key={r} className="grid h-[165px] grid-cols-3 gap-1">
              {row.map((item, i) => (
                <ItemCard key={i} {...item} />
              ))}
            </div>
          ))}
        </div>
      </main>
      <BottomNav active="home" onSell={toBoxie} />
    </Screen>
  )
}
