import { Cpu, Brain, ShieldCheck, User, type LucideIcon } from "lucide-react"
import { cn } from "@/lib/utils"
import type { AuditEvent } from "@/lib/mock-data"

const KIND: Record<AuditEvent["kind"], { Icon: LucideIcon; className: string }> = {
  system: { Icon: Cpu, className: "bg-secondary text-slate-deep" },
  ai: { Icon: Brain, className: "bg-navy text-white" },
  policy: { Icon: ShieldCheck, className: "bg-verify-bg text-verify" },
  human: { Icon: User, className: "bg-primary text-primary-foreground" },
}

export function AuditTimeline({ events }: { events: AuditEvent[] }) {
  return (
    <ol className="relative flex flex-col">
      {events.map((e, i) => {
        const k = KIND[e.kind]
        const Icon = k.Icon
        const last = i === events.length - 1
        return (
          <li key={i} className="relative flex gap-4 pb-5 last:pb-0">
            {!last && <span className="absolute left-[15px] top-8 h-full w-px bg-border" aria-hidden />}
            <span className={cn("relative z-10 flex size-8 shrink-0 items-center justify-center rounded-full", k.className)}>
              <Icon className="size-4" aria-hidden />
            </span>
            <div className="min-w-0 flex-1 pt-1">
              <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
                <span className="text-sm font-medium text-navy">{e.action}</span>
                <span className="font-mono text-xs text-muted-foreground tabular-nums">{e.time}</span>
              </div>
              <div className="text-xs text-muted-foreground">{e.actor}</div>
              {e.detail && <p className="mt-1 text-xs text-slate-deep text-pretty">{e.detail}</p>}
              <div className="mt-1 flex flex-wrap gap-x-3 gap-y-0.5 text-[11px] text-muted-foreground">
                {e.evidence && <span>Evidence: <span className="font-mono text-primary">{e.evidence}</span></span>}
                {e.modelVersion && <span>Model: <span className="font-medium">{e.modelVersion}</span></span>}
                {e.policyVersion && <span>Policy: <span className="font-medium">{e.policyVersion}</span></span>}
              </div>
            </div>
          </li>
        )
      })}
    </ol>
  )
}
