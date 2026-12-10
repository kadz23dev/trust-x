import { FileCheck, ShieldCheck, Brain, GitBranch, ChevronRight } from "lucide-react"
import { RouteBadge } from "@/components/trust/route-badge"
import type { Route } from "@/lib/mock-data"

export function PipelineFlow({ route }: { route: Route }) {
  const stages = [
    { icon: FileCheck, label: "Evidence", detail: "Ingested & hashed", done: true },
    { icon: ShieldCheck, label: "Verification", detail: "Deterministic checks", done: true },
    { icon: Brain, label: "AI + Challenger", detail: "Claim & counter-claim", done: true },
    { icon: GitBranch, label: "Route Decision", detail: "Policy-gated", done: true },
  ]

  return (
    <div className="flex flex-col gap-3 lg:flex-row lg:items-stretch">
      {stages.map((s, i) => {
        const Icon = s.icon
        const isLast = i === stages.length - 1
        return (
          <div key={s.label} className="flex flex-1 items-center gap-3">
            <div className="flex flex-1 items-center gap-3 rounded-lg border border-border bg-card p-3">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-md bg-secondary text-primary">
                <Icon className="size-4" aria-hidden />
              </span>
              <div className="min-w-0">
                <div className="text-sm font-semibold text-navy">{s.label}</div>
                <div className="text-[11px] text-muted-foreground">
                  {isLast ? <RouteBadge route={route} size="sm" /> : s.detail}
                </div>
              </div>
            </div>
            {!isLast && (
              <ChevronRight className="hidden size-5 shrink-0 text-muted-foreground lg:block" aria-hidden />
            )}
          </div>
        )
      })}
    </div>
  )
}
