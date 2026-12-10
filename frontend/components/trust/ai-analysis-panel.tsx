"use client"

import { useState } from "react"
import Link from "next/link"
import {
  Brain,
  ShieldAlert,
  CheckCircle2,
  MinusCircle,
  HelpCircle,
  Swords,
  Info,
  ShieldX,
  Loader2,
  Play,
} from "lucide-react"
import { toast } from "sonner"
import { cn } from "@/lib/utils"
import { SeverityBadge } from "@/components/trust/status-pills"
import { Button } from "@/components/ui/button"
import { useCases } from "@/lib/case-context"
import type { AiAnalysis } from "@/lib/mock-data"

const REC = {
  APPROVE: "text-fast-track bg-fast-track-bg border-fast-track/25",
  DECLINE: "text-human-review bg-human-review-bg border-human-review/25",
  REVIEW: "text-verify bg-verify-bg border-verify/25",
} as const

export function AiAnalysisPanel({ ai, caseId }: { ai: AiAnalysis; caseId: string }) {
  const { runAiAnalysis } = useCases()
  const [isAnalyzing, setIsAnalyzing] = useState(false)

  function handleRunAi() {
    setIsAnalyzing(true)
    toast.info("Analyzing decision & evaluating adversarial challenger...")
    setTimeout(() => {
      runAiAnalysis(caseId)
      setIsAnalyzing(false)
      toast.success("AI analysis completed & verified!")
    }, 1200)
  }

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between rounded-lg border border-primary/20 bg-secondary/50 p-4">
        <div className="flex items-start gap-3">
          <Info className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden />
          <p className="text-sm text-slate-deep text-pretty">
            <span className="font-semibold text-navy">AI output is treated as evidence, not authority.</span>{" "}
            The model&apos;s recommendation is a claim that must be supported by verified evidence and cannot override
            deterministic policy gates.
          </p>
        </div>
        <Button size="sm" variant="outline" onClick={handleRunAi} disabled={isAnalyzing} className="shrink-0 border-primary/30 text-primary">
          {isAnalyzing ? <Loader2 className="size-3.5 animate-spin" /> : <Play data-icon="inline-start" className="size-3.5" />}
          {isAnalyzing ? "Analyzing decision..." : "Run AI Analysis"}
        </Button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-lg border border-border bg-card p-4">
          <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wide text-muted-foreground">
            <Brain className="size-4 text-primary" aria-hidden />
            Model recommendation
          </div>
          <div className="mt-3 flex items-center gap-3">
            <span className={cn("inline-flex items-center rounded-md border px-3 py-1 text-lg font-semibold", REC[ai.recommendation])}>
              {ai.recommendation}
            </span>
            <div className="flex flex-col">
              <span className="text-sm font-semibold tabular-nums text-navy">{ai.confidence}% confidence</span>
              <span className="text-[11px] text-muted-foreground">Self-reported by model</span>
            </div>
          </div>
          <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-muted-foreground">
            <span>Model: <span className="font-medium text-slate-deep">{ai.model}</span></span>
            <span>Prompt: <span className="font-medium text-slate-deep">{ai.promptVersion}</span></span>
            <span>Time: <span className="font-medium text-slate-deep">{ai.analysisTime}</span></span>
          </div>
        </div>

        <div className="rounded-lg border border-border bg-card p-4">
          <div className="text-xs font-medium uppercase tracking-wide text-muted-foreground">Evidence support</div>
          <ul className="mt-3 flex flex-col gap-2 text-sm">
            <li className="flex items-center justify-between">
              <span className="flex items-center gap-1.5 text-slate-deep"><CheckCircle2 className="size-4 text-fast-track" aria-hidden />Supporting evidence</span>
              <span className="font-semibold tabular-nums text-navy">{ai.supportingEvidence.length}</span>
            </li>
            <li className="flex items-center justify-between">
              <span className="flex items-center gap-1.5 text-slate-deep"><MinusCircle className="size-4 text-human-review" aria-hidden />Unsupported claims</span>
              <span className="font-semibold tabular-nums text-navy">{ai.unsupportedClaims.length}</span>
            </li>
            <li className="flex items-center justify-between">
              <span className="flex items-center gap-1.5 text-slate-deep"><HelpCircle className="size-4 text-verify" aria-hidden />Missing evidence</span>
              <span className="font-semibold tabular-nums text-navy">{ai.missingEvidence.length}</span>
            </li>
          </ul>
        </div>
      </div>

      {ai.promptInjection && (
        <div className="flex items-start gap-3 rounded-lg border border-human-review/25 bg-human-review-bg p-4">
          <ShieldX className="mt-0.5 size-5 shrink-0 text-human-review" aria-hidden />
          <div>
            <p className="text-sm font-semibold text-human-review">Untrusted document content neutralized</p>
            <p className="mt-0.5 text-sm text-human-review/90 text-pretty">
              An uploaded document contained an embedded instruction. Document content is handled as untrusted data and
              was prevented from influencing the recommendation or policy gates.
            </p>
          </div>
        </div>
      )}

      <div>
        <h3 className="text-sm font-semibold text-navy">Explanation</h3>
        <p className="mt-1.5 text-sm text-muted-foreground text-pretty">{ai.explanation}</p>
      </div>

      {(ai.unsupportedClaims.length > 0 || ai.missingEvidence.length > 0) && (
        <div className="grid gap-4 sm:grid-cols-2">
          {ai.unsupportedClaims.length > 0 && (
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Unsupported claims</h4>
              <ul className="mt-2 flex flex-col gap-1.5">
                {ai.unsupportedClaims.map((claim) => (
                  <li key={claim} className="flex items-start gap-2 text-sm text-slate-deep">
                    <MinusCircle className="mt-0.5 size-3.5 shrink-0 text-human-review" aria-hidden />
                    {claim}
                  </li>
                ))}
              </ul>
            </div>
          )}
          {ai.missingEvidence.length > 0 && (
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Missing evidence</h4>
              <ul className="mt-2 flex flex-col gap-1.5">
                {ai.missingEvidence.map((m) => (
                  <li key={m} className="flex items-start gap-2 text-sm text-slate-deep">
                    <HelpCircle className="mt-0.5 size-3.5 shrink-0 text-verify" aria-hidden />
                    {m}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}

      <div className="rounded-lg border border-border bg-card p-4">
        <div className="flex items-center gap-2">
          <span className="flex size-8 items-center justify-center rounded-md bg-navy text-white">
            <Swords className="size-4" aria-hidden />
          </span>
          <div>
            <h3 className="text-sm font-semibold text-navy">Adversarial Challenger</h3>
            <p className="text-[11px] text-muted-foreground">A second model argues against the recommendation.</p>
          </div>
          <SeverityBadge severity={ai.challenger.risk} className="ml-auto" />
        </div>

        <div className="mt-3 rounded-md border border-border bg-secondary/50 p-3">
          <p className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
            {ai.challenger.question}
          </p>
          <p className="mt-1 text-sm font-medium text-navy text-pretty">{ai.challenger.answer}</p>
        </div>

        <div className="mt-3 flex items-start gap-2">
          <ShieldAlert className="mt-0.5 size-4 shrink-0 text-human-review" aria-hidden />
          <p className="text-sm text-slate-deep text-pretty">{ai.challenger.statement}</p>
        </div>

        {ai.challenger.evidenceIds.length > 0 && (
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">Cited evidence</span>
            {ai.challenger.evidenceIds.map((id) => (
              <Link
                key={id}
                href={`/cases/${caseId}/evidence/${id}`}
                className="rounded border border-border bg-background px-2 py-0.5 font-mono text-[11px] text-primary transition-colors hover:border-primary hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {id}
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
