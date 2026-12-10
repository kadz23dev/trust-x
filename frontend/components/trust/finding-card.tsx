"use client"

import Link from "next/link"
import { XCircle, AlertTriangle, CheckCircle2, ArrowRight, FileSearch, Check } from "lucide-react"
import { cn } from "@/lib/utils"
import { SeverityBadge } from "@/components/trust/status-pills"
import { Button } from "@/components/ui/button"
import { useCases } from "@/lib/case-context"
import type { Finding } from "@/lib/mock-data"

const KIND = {
  critical: { Icon: XCircle, ring: "border-l-human-review", chip: "bg-human-review-bg text-human-review", label: "Critical" },
  warning: { Icon: AlertTriangle, ring: "border-l-verify", chip: "bg-verify-bg text-verify", label: "Warning" },
  passed: { Icon: CheckCircle2, ring: "border-l-fast-track", chip: "bg-fast-track-bg text-fast-track", label: "Passed" },
} as const

export function FindingCard({ finding, caseId }: { finding: Finding; caseId: string }) {
  const { resolveFinding } = useCases()
  const k = KIND[finding.kind]
  const Icon = k.Icon

  return (
    <div className={cn("rounded-lg border border-l-4 border-border bg-card p-4", k.ring)}>
      <div className="flex items-start gap-3">
        <span className={cn("mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-md", k.chip)}>
          <Icon className="size-4" aria-hidden />
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-sm font-semibold text-navy">{finding.title}</h3>
              <SeverityBadge severity={finding.severity} />
            </div>
            {finding.kind !== "passed" && (
              <Button
                variant="outline"
                size="xs"
                onClick={() => resolveFinding(caseId, finding.id)}
                className="text-xs border-fast-track/40 text-fast-track hover:bg-fast-track-bg hover:text-fast-track"
              >
                <Check className="size-3" data-icon="inline-start" />
                Resolve Finding
              </Button>
            )}
          </div>
          <p className="mt-1 text-sm text-muted-foreground text-pretty">{finding.detail}</p>

          {finding.comparison && (
            <div className="mt-3 flex flex-wrap items-stretch gap-2">
              {finding.comparison.map((cmp, i) => (
                <div key={cmp.label} className="flex items-center gap-2">
                  <div className="rounded-md border border-border bg-secondary/60 px-3 py-2">
                    <div className="text-[11px] uppercase tracking-wide text-muted-foreground">{cmp.label}</div>
                    <div className="font-mono text-sm font-semibold text-navy tabular-nums">{cmp.value}</div>
                  </div>
                  {i < finding.comparison!.length - 1 && (
                    <span className="text-muted-foreground" aria-hidden>≠</span>
                  )}
                </div>
              ))}
              {finding.difference && (
                <div className="rounded-md border border-human-review/25 bg-human-review-bg px-3 py-2">
                  <div className="text-[11px] uppercase tracking-wide text-human-review/80">Difference</div>
                  <div className="font-mono text-sm font-semibold text-human-review tabular-nums">{finding.difference}</div>
                </div>
              )}
            </div>
          )}

          {finding.evidenceIds.length > 0 && (
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1 text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
                <FileSearch className="size-3.5" aria-hidden />
                Evidence
              </span>
              {finding.evidenceIds.map((id) => (
                <Link
                  key={id}
                  href={`/cases/${caseId}/evidence/${id}`}
                  className="group inline-flex items-center gap-1 rounded border border-border bg-background px-2 py-0.5 font-mono text-[11px] text-primary transition-colors hover:border-primary hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {id}
                  <ArrowRight className="size-3 opacity-0 transition-opacity group-hover:opacity-100" aria-hidden />
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
