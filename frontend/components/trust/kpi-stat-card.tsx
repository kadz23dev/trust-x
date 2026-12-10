import type { LucideIcon } from "lucide-react"
import { cn } from "@/lib/utils"

export function KPIStatCard({
  label,
  value,
  suffix,
  icon: Icon,
  accent = "neutral",
  hint,
}: {
  label: string
  value: string | number
  suffix?: string
  icon: LucideIcon
  accent?: "neutral" | "fast-track" | "verify" | "human-review"
  hint?: string
}) {
  const accentMap = {
    neutral: "text-primary bg-secondary",
    "fast-track": "text-fast-track bg-fast-track-bg",
    verify: "text-verify bg-verify-bg",
    "human-review": "text-human-review bg-human-review-bg",
  } as const

  return (
    <div className="rounded-lg border border-border bg-card p-4">
      <div className="flex items-start justify-between gap-2">
        <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">{label}</span>
        <span className={cn("flex size-8 items-center justify-center rounded-md", accentMap[accent])}>
          <Icon className="size-4" aria-hidden />
        </span>
      </div>
      <div className="mt-3 flex items-baseline gap-1">
        <span className="text-3xl font-semibold tracking-tight tabular-nums text-navy">{value}</span>
        {suffix && <span className="text-sm text-muted-foreground">{suffix}</span>}
      </div>
      {hint && <p className="mt-1 text-xs text-muted-foreground">{hint}</p>}
    </div>
  )
}
