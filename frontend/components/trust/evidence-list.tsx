import Link from "next/link"
import { FileText, Database, Globe, ChevronRight, type LucideIcon } from "lucide-react"
import { VerificationBadge } from "@/components/trust/status-pills"
import { cn } from "@/lib/utils"
import type { EvidenceItem } from "@/lib/mock-data"

const CATEGORY: Record<EvidenceItem["category"], { Icon: LucideIcon; label: string }> = {
  document: { Icon: FileText, label: "Document" },
  structured: { Icon: Database, label: "Structured" },
  external: { Icon: Globe, label: "External" },
}

export function EvidenceList({ evidence, caseId }: { evidence: EvidenceItem[]; caseId: string }) {
  return (
    <div className="overflow-hidden rounded-lg border border-border bg-card">
      <ul className="divide-y divide-border">
        {evidence.map((ev) => {
          const cat = CATEGORY[ev.category]
          const Icon = cat.Icon
          return (
            <li key={ev.id}>
              <Link
                href={`/cases/${caseId}/evidence/${ev.id}`}
                className="flex items-center gap-3 px-4 py-3 transition-colors hover:bg-secondary/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
              >
                <span className="flex size-9 shrink-0 items-center justify-center rounded-md bg-secondary text-slate-deep">
                  <Icon className="size-4" aria-hidden />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-[11px] text-primary">{ev.id}</span>
                    <span className="text-sm font-medium text-navy">{ev.field}</span>
                  </div>
                  <div className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-muted-foreground">
                    <span className="font-mono text-slate-deep">{ev.value}</span>
                    <span aria-hidden>·</span>
                    <span>{ev.source}</span>
                    {ev.page > 0 && <span>· p.{ev.page}</span>}
                  </div>
                </div>
                <div className="hidden text-right sm:block">
                  <div className="text-xs font-medium tabular-nums text-navy">{ev.confidence}%</div>
                  <div className="text-[10px] uppercase tracking-wide text-muted-foreground">confidence</div>
                </div>
                <VerificationBadge status={ev.status} className="hidden md:inline-flex" />
                <ChevronRight className={cn("size-4 shrink-0 text-muted-foreground")} aria-hidden />
              </Link>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
