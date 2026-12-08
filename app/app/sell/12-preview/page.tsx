import { redirect } from "next/navigation"

import { sellHref } from "@/components/sell/flow"

/** Old Stoop 1.0 route: sends you to its Screens 2.0 counterpart. Safe to delete. */
export default function OldRoute() {
  redirect(sellHref(10))
}
