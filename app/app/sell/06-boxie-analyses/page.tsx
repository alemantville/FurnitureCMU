"use client"

import { useRouter } from "next/navigation"
import { ArrowLeftIcon } from "@heroicons/react/24/outline"

import { BoxieOrbit, IconButton, NotesField, Screen } from "@/components/stoop"
import { ITEM, sellHref } from "@/components/sell/flow"

/** 06 Boxie analyses (Figma 5:376). Boxie writes the listing; the seller can add notes. */
export default function BoxieAnalyses() {
  const router = useRouter()
  return (
    <Screen>
      <div className="px-3.5 pt-2">
        <IconButton variant="soft" icon={ArrowLeftIcon} label="Back" onClick={() => router.push(sellHref(5))} />
      </div>
      <main className="flex min-h-0 flex-1 flex-col items-center justify-center gap-6 overflow-y-auto pb-4">
        <BoxieOrbit src={ITEM.photo} alt={ITEM.alt} className="shrink-0" />
        <div className="flex flex-col gap-2 px-6 text-center">
          <h2 className="type-h2 text-fg-primary">Boxie’s on it</h2>
          <p className="type-body-md text-fg-secondary">
            Analysing your item and writing
            <br />
            your listing. Just check it over.
          </p>
        </div>
      </main>
      <div className="shrink-0 px-4 pb-[max(26px,env(safe-area-inset-bottom))]">
        <NotesField onSubmitNote={() => router.push(sellHref(7))} />
      </div>
    </Screen>
  )
}
