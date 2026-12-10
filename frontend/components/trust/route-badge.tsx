import { CheckCircle2, AlertTriangle, UserCheck, type LucideIcon } from "lucide-react"
import { cn } from "@/lib/utils"
import type { Route } from "@/lib/mock-data"

const CONFIG: Record<
  Route,
  { label: string; Icon: LucideIcon; className: string; dot: string }
> = {
  FAST_TRACK: {
    label: "FAST TRACK",
    Icon: CheckCircle2,
    className: "bg-fast-track-bg text-fast-track border-fast-track/25",
    dot: "bg-fast-track",
  },
  VERIFY: {
    label: "VERIFY",
    Icon: AlertTriangle,
    className: "bg-verify-bg text-verify border-verify/25",
    dot: "bg-verify",
  },
  HUMAN_REVIEW: {
    label: "HUMAN REVIEW",
    Icon: UserCheck,
    className: "bg-human-review-bg text-human-review border-human-review/25",
    dot: "bg-human-review",
  },
}

export function RouteBadge({
  route,
  size = "sm",
  withIcon = true,
  className,
}: {
  route: Route
  size?: "sm" | "md"
  withIcon?: boolean
  className?: string
}) {
  const c = CONFIG[route]
  const Icon = c.Icon
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-md border font-semibold uppercase tracking-wide",
        size === "sm" ? "px-2 py-0.5 text-[11px]" : "px-2.5 py-1 text-xs",
        c.className,
        className,
      )}
    >
      {withIcon && <Icon className={size === "sm" ? "size-3" : "size-3.5"} aria-hidden />}
      {c.label}
    </span>
  )
}

export { CONFIG as ROUTE_BADGE_CONFIG }
