"use client"

import { useRouter } from "next/navigation"

import { BoxieMark, Composer, PickerOption } from "@/components/stoop"
import { ComposerDock, SellScreen } from "@/components/sell/chat-screen"
import { sellHref } from "@/components/sell/flow"

/** 02 Chat with Boxie (Figma 4:1018). Pick what to do today. */
export default function ChatWithBoxie() {
  const router = useRouter()
  const sell = () => router.push(sellHref(3))
  return (
    <SellScreen
      title="Boxie"
      leading="close"
      leadingHref={sellHref(1)}
      className="gap-6 pb-4"
      dock={
        <ComposerDock>
          <Composer onSend={sell} />
        </ComposerDock>
      }
    >
      <div className="flex flex-1 flex-col items-center justify-center gap-6 px-6 text-center">
        <BoxieMark size="large" />
        <div className="flex flex-col gap-2">
          <h3 className="type-h3 text-fg-primary">
            What do you want
            <br />
            to do today, Marta?
          </h3>
          <p className="type-body-sm text-fg-secondary">I’m Boxie. I’ll handle the boring bits.</p>
        </div>
      </div>
      <div className="flex flex-col gap-2 px-4">
        <PickerOption tone="sell" onClick={sell}>Sell something</PickerOption>
        <PickerOption tone="find">Find something</PickerOption>
        <PickerOption tone="give">Give something away</PickerOption>
      </div>
    </SellScreen>
  )
}
