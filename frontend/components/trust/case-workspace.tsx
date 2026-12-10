"use client"

import { useState } from "react"
import Link from "next/link"
import {
  ArrowLeft,
  Building2,
  Wallet,
  Banknote,
  Phone,
  FileDown,
  ShieldCheck,
  User,
  Upload,
  Loader2,
} from "lucide-react"
import { toast } from "sonner"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { RouteBadge } from "@/components/trust/route-badge"
import { IntegrityGauge } from "@/components/trust/integrity-gauge"
import { ScoreBreakdown } from "@/components/trust/score-breakdown"
import { PolicyGates } from "@/components/trust/policy-gates"
import { PipelineFlow } from "@/components/trust/pipeline-flow"
import { FindingCard } from "@/components/trust/finding-card"
import { EvidenceList } from "@/components/trust/evidence-list"
import { AiAnalysisPanel } from "@/components/trust/ai-analysis-panel"
import { DocumentList } from "@/components/trust/document-list"
import { AuditTimeline } from "@/components/trust/audit-timeline"
import { DecisionActionBar } from "@/components/trust/decision-action-bar"
import { SecurityBadge } from "@/components/trust/status-pills"
import { useCases } from "@/lib/case-context"
import type { BankingCase } from "@/lib/mock-data"

export function CaseWorkspace({ bankingCase: initialCase }: { bankingCase: BankingCase }) {
  const { getCase, assignReviewer, uploadDocument } = useCases()
  const c = getCase(initialCase.id) || initialCase

  const [isExporting, setIsExporting] = useState(false)
  const [isUploading, setIsUploading] = useState(false)

  const criticalCount = c.findings.filter((f) => f.kind === "critical").length
  const warningCount = c.findings.filter((f) => f.kind === "warning").length
  const passedCount = c.findings.filter((f) => f.kind === "passed").length
  const hardGateTriggered = c.policyGates.some((g) => g.hard && g.status === "TRIGGERED")

  function handleExportReport() {
    setIsExporting(true)
    toast.info("Preparing decision package export...")
    setTimeout(() => {
      setIsExporting(false)
      const element = document.createElement("a")
      const file = new Blob(
        [
          `TRUST-X DECISION INTEGRITY REPORT\n`,
          `=================================\n`,
          `Case ID: ${c.id}\n`,
          `Applicant: ${c.applicant}\n`,
          `Decision Type: ${c.decisionType}\n`,
          `Route: ${c.route}\n`,
          `Status: ${c.status}\n`,
          `Integrity Score: ${c.integrityScore}/100\n`,
          `Assigned Owner: ${c.owner}\n`,
          `Last Updated: ${c.lastUpdated}\n\n`,
          `POLICY GATES:\n`,
          ...c.policyGates.map((g) => `- ${g.label}: ${g.status} (${g.detail})\n`),
          `\nAI ANALYSIS:\n`,
          `Recommendation: ${c.ai.recommendation} (Confidence: ${c.ai.confidence}%)\n`,
          `Model: ${c.ai.model}\n`,
          `Explanation: ${c.ai.explanation}\n`,
        ],
        { type: "text/plain" }
      )
      element.href = URL.createObjectURL(file)
      element.download = `${c.id}_Decision_Report.txt`
      document.body.appendChild(element)
      element.click()
      document.body.removeChild(element)
      toast.success(`Exported decision report for ${c.id}`)
    }, 1000)
  }

  function handleSimulatedUpload() {
    setIsUploading(true)
    toast.info("Processing document OCR & field extraction...")
    setTimeout(() => {
      const docTypes = ["Salary Slip", "Bank Statement", "KYC Document", "Form 16", "ITR V"]
      const selectedType = docTypes[Math.floor(Math.random() * docTypes.length)]
      const fileName = `${selectedType.toLowerCase().replace(/ /g, "_")}_v2.pdf`
      uploadDocument(c.id, fileName, selectedType, "480 KB")
      setIsUploading(false)
      toast.success(`Document ${fileName} parsed and extracted!`)
    }, 1200)
  }

  return (
    <div>
      <Button asChild variant="ghost" size="sm" className="mb-3 -ml-2 text-muted-foreground">
        <Link href="/cases">
          <ArrowLeft data-icon="inline-start" />
          Back to cases
        </Link>
      </Button>

      <div className="mb-6 flex flex-col gap-4 border-b border-border pb-5 md:flex-row md:items-start md:justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono text-sm text-primary">{c.id}</span>
            <RouteBadge route={c.route} size="md" />
            <div className="flex items-center gap-1.5 rounded-md border border-border bg-card px-2.5 py-1 text-xs">
              <User className="size-3.5 text-muted-foreground" aria-hidden />
              <span className="text-muted-foreground">Owner:</span>
              <Select value={c.owner} onValueChange={(val) => val && assignReviewer(c.id, val)}>
                <SelectTrigger className="h-5 border-0 p-0 text-xs font-semibold text-navy focus:ring-0">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="R. Iyer">R. Iyer</SelectItem>
                  <SelectItem value="S. Nair">S. Nair</SelectItem>
                  <SelectItem value="A. Bose">A. Bose</SelectItem>
                  <SelectItem value="M. Khan">M. Khan</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <h1 className="mt-1.5 text-2xl font-semibold tracking-tight text-navy">{c.applicant}</h1>
          <p className="mt-0.5 text-sm text-muted-foreground">
            {c.decisionType} · {c.status}
          </p>
        </div>
        <div className="flex shrink-0 flex-wrap items-center gap-2">
          <SecurityBadge kind="encrypted" label="Encrypted case file" />
          <Button variant="outline" size="sm" onClick={handleExportReport} disabled={isExporting}>
            {isExporting ? <Loader2 className="size-3.5 animate-spin" /> : <FileDown data-icon="inline-start" />}
            Export report
          </Button>
        </div>
      </div>

      {/* Applicant summary */}
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        <SummaryStat icon={Banknote} label="Requested" value={c.requestedAmount} />
        <SummaryStat icon={Wallet} label="Declared income" value={c.declaredIncome} />
        <SummaryStat icon={Building2} label="Employer" value={c.employer} />
        <SummaryStat icon={Phone} label="Contact" value={c.phone} sub={c.email} />
      </div>

      {/* Pipeline */}
      <div className="mt-6">
        <PipelineFlow route={c.route} />
      </div>

      {/* Decision bar */}
      <div className="mt-4">
        <DecisionActionBar caseId={c.id} route={c.route} blocked={hardGateTriggered} />
      </div>

      {/* Main grid */}
      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <div className="flex flex-col gap-6 lg:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Integrity Score</CardTitle>
              <CardDescription>Composite of provenance, consistency and policy signals.</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col items-center">
              <IntegrityGauge score={c.integrityScore} />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Score Breakdown</CardTitle>
              <CardDescription>How the integrity score was composed.</CardDescription>
            </CardHeader>
            <CardContent>
              <ScoreBreakdown components={c.scoreBreakdown} />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <ShieldCheck className="size-4 text-primary" aria-hidden />
                Policy Gates
              </CardTitle>
              <CardDescription>Deterministic rules evaluated before any decision.</CardDescription>
            </CardHeader>
            <CardContent>
              <PolicyGates gates={c.policyGates} />
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-2">
          <Tabs defaultValue="findings">
            <TabsList className="flex-wrap">
              <TabsTrigger value="findings">
                Findings
                <span className="ml-1.5 rounded bg-human-review-bg px-1.5 py-0.5 text-[10px] font-semibold text-human-review tabular-nums">
                  {criticalCount}
                </span>
              </TabsTrigger>
              <TabsTrigger value="evidence">Evidence</TabsTrigger>
              <TabsTrigger value="ai">AI Analysis</TabsTrigger>
              <TabsTrigger value="documents">Documents</TabsTrigger>
              <TabsTrigger value="audit">Audit</TabsTrigger>
            </TabsList>

            <TabsContent value="findings" className="mt-4">
              <div className="mb-4 flex flex-wrap gap-2 text-xs">
                <span className="rounded-md bg-human-review-bg px-2 py-1 font-medium text-human-review">{criticalCount} critical</span>
                <span className="rounded-md bg-verify-bg px-2 py-1 font-medium text-verify">{warningCount} warnings</span>
                <span className="rounded-md bg-fast-track-bg px-2 py-1 font-medium text-fast-track">{passedCount} passed</span>
              </div>
              <div className="flex flex-col gap-3">
                {c.findings.map((f) => (
                  <FindingCard key={f.id} finding={f} caseId={c.id} />
                ))}
              </div>
            </TabsContent>

            <TabsContent value="evidence" className="mt-4">
              <p className="mb-3 text-sm text-muted-foreground">
                Every field is traceable to its originating document. Select an item to inspect provenance.
              </p>
              <EvidenceList evidence={c.evidence} caseId={c.id} />
            </TabsContent>

            <TabsContent value="ai" className="mt-4">
              <AiAnalysisPanel ai={c.ai} caseId={c.id} />
            </TabsContent>

            <TabsContent value="documents" className="mt-4">
              <div className="mb-3 flex items-center justify-between">
                <p className="text-sm text-muted-foreground">
                  Source documents are encrypted at rest with a content hash recorded on ingestion.
                </p>
                <Button size="sm" variant="outline" onClick={handleSimulatedUpload} disabled={isUploading}>
                  {isUploading ? <Loader2 className="size-3.5 animate-spin" /> : <Upload data-icon="inline-start" />}
                  Upload Evidence
                </Button>
              </div>
              <DocumentList documents={c.documents} />
            </TabsContent>

            <TabsContent value="audit" className="mt-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Decision Audit Trail</CardTitle>
                  <CardDescription>Immutable, chronological record of every action on this case.</CardDescription>
                </CardHeader>
                <CardContent>
                  <AuditTimeline events={c.audit} />
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  )
}

function SummaryStat({
  icon: Icon,
  label,
  value,
  sub,
}: {
  icon: typeof Building2
  label: string
  value: string
  sub?: string
}) {
  return (
    <div className="rounded-lg border border-border bg-card p-3">
      <div className="flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
        <Icon className="size-3.5" aria-hidden />
        {label}
      </div>
      <div className="mt-1 truncate text-sm font-semibold text-navy" title={value}>{value}</div>
      {sub && <div className="truncate text-[11px] text-muted-foreground" title={sub}>{sub}</div>}
    </div>
  )
}
