import {
  CheckCircleIcon,
  ExclamationCircleIcon,
  InformationCircleIcon,
  XCircleIcon,
} from "@heroicons/react/24/solid"

import { cn } from "@/lib/utils"

const notices = {
  info: {
    overline: "Info",
    className: "bg-info",
    icon: "text-info-icon",
    title: "text-info-title",
    body: "text-info-fg",
    Icon: InformationCircleIcon,
  },
  success: {
    overline: "Done",
    className: "bg-success",
    icon: "text-success-icon",
    title: "text-success-title",
    body: "text-success-fg",
    Icon: CheckCircleIcon,
  },
  warning: {
    overline: "Please check",
    className: "bg-warning",
    icon: "text-warning-icon",
    title: "text-warning-title",
    body: "text-warning-fg",
    Icon: ExclamationCircleIcon,
  },
  error: {
    overline: "Something went wrong",
    className: "bg-error",
    icon: "text-error-icon",
    title: "text-error-title",
    body: "text-error-fg",
    Icon: XCircleIcon,
  },
} as const

export type NoticeProps = Omit<React.ComponentProps<"div">, "title"> & {
  /**
   * Info reassures, Success confirms, Warning asks the person to check, Error
   * is the fallback state (PR H-04) and must offer a way forward in `actions`.
   */
  type?: keyof typeof notices
  /** The overline label; defaults to the type’s name. */
  overline?: React.ReactNode
  title: React.ReactNode
  showIcon?: boolean
  /** Small buttons: a Primary (“Try again”) and/or a Raised one (“Continue anyway”). */
  actions?: React.ReactNode
}

/** Stoop Notice (Figma "Notice", 28:52). Boxie’s message card. Body goes in `children`. */
export function Notice({
  type = "info",
  overline,
  title,
  showIcon = true,
  actions,
  className,
  children,
  ...props
}: NoticeProps) {
  const tone = notices[type]
  return (
    <div
      data-slot="notice"
      role={type === "error" ? "alert" : "status"}
      className={cn("flex w-full items-start gap-3 rounded-xl p-3", tone.className, className)}
      {...props}
    >
      {showIcon ? <tone.Icon aria-hidden className={cn("size-8 shrink-0", tone.icon)} /> : null}
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <p className={cn("type-overline", tone.title)}>{overline ?? tone.overline}</p>
        <p className="type-h6 text-fg-primary">{title}</p>
        {children ? <div className={cn("type-body-sm", tone.body)}>{children}</div> : null}
        {actions ? <div className="flex flex-wrap gap-1.5 pt-1.5">{actions}</div> : null}
      </div>
    </div>
  )
}
