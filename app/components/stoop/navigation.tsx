import {
  ArrowLeftIcon,
  BookmarkIcon,
  ChatBubbleLeftIcon,
  HomeIcon,
  PlusIcon,
  UserIcon,
  XMarkIcon,
} from "@heroicons/react/24/outline"

import { cn } from "@/lib/utils"

import { IconButton } from "./icon-button"
import { Avatar } from "./tag"

export type TopBarProps = Omit<React.ComponentProps<"header">, "title"> & {
  /** Home: the STOOP. wordmark and your avatar. Centered: back or close, a centred title, actions. */
  type?: "home" | "centered"
  /** Home: your initial for the avatar. */
  initial?: string
  /** Centered: the title. */
  title?: React.ReactNode
  /** Centered: a sub-line under the title (“Estrela · 1.5 km”). */
  sub?: React.ReactNode
  /** Centered: a step under the title (“Step 3 of 5”). */
  step?: React.ReactNode
  /** Centered: Back (arrow) inside a flow, or Close (x) to leave it. */
  leading?: "back" | "close"
  onLeading?: () => void
  /** Centered: up to two Soft icon buttons on the right. */
  actions?: React.ReactNode
}

/** Stoop Top bar (Figma "Top bar", 38:83). The top of every screen. */
export function TopBar({
  type = "centered",
  initial = "M",
  title,
  sub,
  step,
  leading = "back",
  onLeading,
  actions,
  className,
  ...props
}: TopBarProps) {
  if (type === "home") {
    return (
      <header
        data-slot="top-bar"
        className={cn("flex h-[52px] shrink-0 items-center justify-between px-page py-1.5", className)}
        {...props}
      >
        <span className="type-wordmark text-fg-primary">Stoop.</span>
        <Avatar initial={initial} />
      </header>
    )
  }
  return (
    <header
      data-slot="top-bar"
      className={cn("flex h-14 shrink-0 items-center gap-2 px-3 py-1.5", className)}
      {...props}
    >
      <div className="flex w-24 shrink-0 items-center gap-2">
        <IconButton
          variant="soft"
          icon={leading === "back" ? ArrowLeftIcon : XMarkIcon}
          label={leading === "back" ? "Back" : "Close"}
          onClick={onLeading}
        />
      </div>
      <div className="flex min-w-0 flex-1 flex-col items-center gap-0.5 text-center">
        <h1 className="type-h6 text-fg-primary">{title}</h1>
        {sub ? <p className="type-caption text-fg-secondary">{sub}</p> : null}
        {step ? <p className="type-overline text-fg-secondary">{step}</p> : null}
      </div>
      <div className="flex w-24 shrink-0 items-center justify-end gap-2">{actions}</div>
    </header>
  )
}

const TABS = [
  { id: "home", label: "Home", Icon: HomeIcon },
  { id: "picks", label: "Boxie’s picks", Icon: BookmarkIcon },
  { id: "chats", label: "Chats", Icon: ChatBubbleLeftIcon },
  { id: "you", label: "You", Icon: UserIcon },
] as const

export type BottomNavTab = (typeof TABS)[number]["id"]

export type BottomNavProps = React.ComponentProps<"nav"> & {
  active: BottomNavTab
  onTab?: (tab: BottomNavTab) => void
  /** The ink Sell button in the middle. */
  onSell?: () => void
}

/**
 * Stoop Bottom nav (Figma "Bottom nav", 38:189). The main tabs: Home, Boxie’s
 * picks, Sell (the ink button), Chats and You. The active tab is text/primary
 * with a terracotta dot.
 */
export function BottomNav({ active, onTab, onSell, className, ...props }: BottomNavProps) {
  const tab = (item: (typeof TABS)[number]) => {
    const isActive = item.id === active
    return (
      <button
        key={item.id}
        type="button"
        aria-label={item.label}
        aria-current={isActive ? "page" : undefined}
        onClick={() => onTab?.(item.id)}
        className={cn(
          "flex size-12 cursor-pointer flex-col items-center justify-center gap-1.5 rounded-full outline-none focus-visible:focus-ring",
          isActive ? "text-fg-primary" : "text-fg-tertiary hover:text-fg-secondary"
        )}
      >
        <item.Icon aria-hidden className="size-[22px]" />
        <span aria-hidden className={cn("size-1 rounded-full", isActive ? "bg-fg-accent" : "bg-transparent")} />
      </button>
    )
  }
  return (
    <nav
      data-slot="bottom-nav"
      className={cn(
        "flex h-22 shrink-0 items-start justify-between border-t border-edge-subtle bg-page px-5 pt-3 pb-6",
        className
      )}
      {...props}
    >
      {tab(TABS[0])}
      {tab(TABS[1])}
      <span className="flex size-12 items-center justify-center">
        <IconButton variant="primary" icon={PlusIcon} label="Sell something" onClick={onSell} />
      </span>
      {tab(TABS[2])}
      {tab(TABS[3])}
    </nav>
  )
}

export type ScreenProps = React.ComponentProps<"div">

/**
 * Stoop Screen (Figma "Screen", 39:114). The bottom layer of a screen. On a
 * phone it fills the viewport; from the md breakpoint it is shown as the
 * Phone mockup (390 × 844, radius/4xl, shadow/phone) on bg/surface, pinned to
 * the Responsive Mobile mode like the Figma frame.
 */
export function Screen({ className, children, ...props }: ScreenProps) {
  return (
    <div className="flex min-h-dvh justify-center bg-page md:items-center md:bg-surface md:py-6">
      <div
        data-slot="screen"
        data-responsive="mobile"
        className={cn(
          "relative flex h-dvh w-full max-w-[430px] flex-col overflow-hidden bg-page pt-[env(safe-area-inset-top)]",
          "md:h-[min(844px,calc(100dvh-48px))] md:w-[390px] md:rounded-4xl md:pt-11 md:shadow-phone",
          className
        )}
        {...props}
      >
        {children}
      </div>
    </div>
  )
}
