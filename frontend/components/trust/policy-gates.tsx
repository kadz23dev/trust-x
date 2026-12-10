import { Lock } from "lucide-react"
import { GateStatusPill } from "@/components/trust/status-pills"
import { cn } from "@/lib/utils"
import type { PolicyGate } from "@/lib/mock-data"

export function PolicyGates({ gates }: { gates: PolicyGate[] }) {
  return (
    <ul className="flex flex-col divide-y divide-border">
      {gates.map((gate) => (
        <li key={gate.id} className="flex items-start justify-between gap-4 py-3 first:pt-0 last:pb-0">
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium text-navy">{gate.label}</span>
              {gate.hard && (
                <span
                  className={cn(
                    "inline-flex items-center gap-1 rounded border border-border bg-secondary px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide",
                    gate.status === "TRIGGERED" ? "text-human-review" : "text-slate-deep",
                  )}
                >
                  <Lock className="size-2.5" aria-hidden />
                  Hard gate
                </span>
              )}
            </div>
            <p className="mt-0.5 text-xs text-muted-foreground text-pretty">{gate.detail}</p>
          </div>
          <GateStatusPill status={gate.status} />
        </li>
      ))}
    </ul>
  )
}
