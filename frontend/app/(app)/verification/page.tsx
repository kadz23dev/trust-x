"use client"

import { useState } from "react"
import Link from "next/link"
import { ShieldCheck, ArrowRight, RefreshCw, Loader2 } from "lucide-react"
import { toast } from "sonner"
import { PageHeader } from "@/components/trust/page-header"
import { FindingCard } from "@/components/trust/finding-card"
import { PolicyGates } from "@/components/trust/policy-gates"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { RouteBadge } from "@/components/trust/route-badge"
import { useCases } from "@/lib/case-context"
import { PRIMARY_CASE_ID } from "@/lib/mock-data"

export default function VerificationPage() {
  const { getCase, runVerification } = useCases()
  const [isRunning, setIsRunning] = useState(false)
  const c = getCase(PRIMARY_CASE_ID) || getCase("TX-2026-00125")!
  const critical = c.findings.filter((f) => f.kind === "critical")
  const warnings = c.findings.filter((f) => f.kind === "warning")
  const passed = c.findings.filter((f) => f.kind === "passed")

  function handleRunVerification() {
    setIsRunning(true)
    toast.info("Running deterministic verification checks...")
    setTimeout(() => {
      runVerification(c.id)
      setIsRunning(false)
      toast.success("Verification completed successfully!")
    }, 1200)
  }

  return (
    <div>
      <PageHeader
        title="Verification Findings"
        subtitle="Deterministic checks comparing declared values against extracted evidence."
        actions={
          <div className="flex items-center gap-2">
            <Button variant="outline" onClick={handleRunVerification} disabled={isRunning}>
              {isRunning ? <Loader2 className="size-4 animate-spin" /> : <RefreshCw data-icon="inline-start" className="size-4" />}
              {isRunning ? "Running verification..." : "Run Verification"}
            </Button>
            <Button asChild variant="outline">
              <Link href={`/cases/${c.id}`}>
                Open case {c.id}
                <ArrowRight data-icon="inline-end" />
              </Link>
            </Button>
          </div>
        }
      >
        <div className="mt-3 flex flex-wrap items-center gap-3">
          <span className="text-sm text-muted-foreground">{c.applicant} · {c.decisionType}</span>
          <RouteBadge route={c.route} />
        </div>
      </PageHeader>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="flex flex-col gap-3 lg:col-span-2">
          {critical.length > 0 && (
            <>
              <h2 className="text-sm font-semibold uppercase tracking-wide text-human-review">Critical</h2>
              {critical.map((f) => <FindingCard key={f.id} finding={f} caseId={c.id} />)}
            </>
          )}
          {warnings.length > 0 && (
            <>
              <h2 className="mt-2 text-sm font-semibold uppercase tracking-wide text-verify">Warnings</h2>
              {warnings.map((f) => <FindingCard key={f.id} finding={f} caseId={c.id} />)}
            </>
          )}
          <h2 className="mt-2 text-sm font-semibold uppercase tracking-wide text-fast-track">Passed</h2>
          {passed.map((f) => <FindingCard key={f.id} finding={f} caseId={c.id} />)}
        </div>

        <div className="lg:col-span-1">
          <Card className="lg:sticky lg:top-4">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <ShieldCheck className="size-4 text-primary" aria-hidden />
                Policy Gates
              </CardTitle>
              <CardDescription>Hard gates block automatic progression when triggered.</CardDescription>
            </CardHeader>
            <CardContent>
              <PolicyGates gates={c.policyGates} />
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
