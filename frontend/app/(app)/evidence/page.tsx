"use client"

import { useState } from "react"
import Link from "next/link"
import { Search, FileSearch, ArrowRight, Upload, Loader2, CheckCircle2, AlertTriangle, ShieldX } from "lucide-react"
import { toast } from "sonner"
import { PageHeader } from "@/components/trust/page-header"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { useCases } from "@/lib/case-context"
import type { EvidenceItem } from "@/lib/mock-data"

export default function EvidenceHubPage() {
  const { cases, uploadDocument } = useCases()
  const [search, setSearch] = useState("")
  const [statusFilter, setStatusFilter] = useState<string>("ALL")
  const [isUploading, setIsUploading] = useState(false)

  // Aggregate all evidence items across all cases
  const allEvidence = cases.flatMap((c) =>
    c.evidence.map((ev) => ({
      ...ev,
      caseId: c.id,
      applicant: c.applicant,
    }))
  )

  const filtered = allEvidence.filter((ev) => {
    const matchesSearch =
      ev.field.toLowerCase().includes(search.toLowerCase()) ||
      ev.value.toLowerCase().includes(search.toLowerCase()) ||
      ev.applicant.toLowerCase().includes(search.toLowerCase()) ||
      ev.caseId.toLowerCase().includes(search.toLowerCase()) ||
      ev.source.toLowerCase().includes(search.toLowerCase())

    const matchesStatus = statusFilter === "ALL" || ev.status === statusFilter
    return matchesSearch && matchesStatus
  })

  function handleQuickUpload() {
    setIsUploading(true)
    toast.info("Extracting document evidence fields...")
    setTimeout(() => {
      if (cases.length > 0) {
        const targetCase = cases[0]
        uploadDocument(targetCase.id, "bank_statement_q3.pdf", "Bank Statement", "1.2 MB")
      }
      setIsUploading(false)
      toast.success("New evidence item extracted and verified!")
    }, 1200)
  }

  return (
    <div>
      <PageHeader
        title="Evidence Hub"
        subtitle="Cryptographically verified document and structured evidence across all banking cases."
        actions={
          <Button variant="outline" onClick={handleQuickUpload} disabled={isUploading}>
            {isUploading ? <Loader2 className="size-4 animate-spin" /> : <Upload data-icon="inline-start" className="size-4" />}
            {isUploading ? "Extracting..." : "Upload Evidence"}
          </Button>
        }
      />

      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search field, value, applicant, or case ID..."
            className="pl-9"
          />
        </div>

        <div className="flex flex-wrap gap-1.5 rounded-lg border border-border bg-card p-1">
          {["ALL", "VERIFIED", "UNVERIFIED", "CONFLICT"].map((st) => (
            <button
              key={st}
              onClick={() => setStatusFilter(st)}
              className={`rounded-md px-3 py-1 text-xs font-medium transition-colors ${
                statusFilter === st
                  ? "bg-navy text-white shadow-xs"
                  : "text-muted-foreground hover:bg-secondary hover:text-navy"
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-border bg-secondary/40 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                <tr>
                  <th className="px-4 py-3">Evidence Field</th>
                  <th className="px-4 py-3">Extracted Value</th>
                  <th className="px-4 py-3">Case & Applicant</th>
                  <th className="px-4 py-3">Provenance (Source File)</th>
                  <th className="px-4 py-3">Confidence</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filtered.map((ev) => (
                  <tr key={`${ev.caseId}-${ev.id}`} className="transition-colors hover:bg-secondary/30">
                    <td className="px-4 py-3.5">
                      <div className="font-semibold text-navy">{ev.field}</div>
                      <div className="text-[11px] text-muted-foreground">{ev.documentType}</div>
                    </td>
                    <td className="px-4 py-3.5">
                      <span className="font-mono text-sm font-semibold text-navy">{ev.value}</span>
                    </td>
                    <td className="px-4 py-3.5">
                      <Link href={`/cases/${ev.caseId}`} className="font-mono text-xs font-medium text-primary hover:underline">
                        {ev.caseId}
                      </Link>
                      <div className="text-xs text-slate-deep">{ev.applicant}</div>
                    </td>
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-1.5 text-xs text-slate-deep">
                        <FileSearch className="size-3.5 text-muted-foreground" aria-hidden />
                        <span className="truncate max-w-[160px]" title={ev.source}>{ev.source}</span>
                      </div>
                      <div className="text-[11px] text-muted-foreground">Page {ev.page || 1}</div>
                    </td>
                    <td className="px-4 py-3.5">
                      <span className="font-mono text-xs font-semibold tabular-nums text-navy">{ev.confidence}%</span>
                    </td>
                    <td className="px-4 py-3.5">
                      <StatusBadge status={ev.status} />
                    </td>
                    <td className="px-4 py-3.5 text-right">
                      <Button asChild variant="ghost" size="xs">
                        <Link href={`/cases/${ev.caseId}/evidence/${ev.id}`}>
                          Inspect
                          <ArrowRight data-icon="inline-end" className="size-3" />
                        </Link>
                      </Button>
                    </td>
                  </tr>
                ))}

                {filtered.length === 0 && (
                  <tr>
                    <td colSpan={7} className="px-4 py-8 text-center text-sm text-muted-foreground">
                      No evidence fields match your search filter.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

function StatusBadge({ status }: { status: string }) {
  if (status === "VERIFIED") {
    return (
      <span className="inline-flex items-center gap-1 rounded bg-fast-track-bg px-2 py-0.5 text-[11px] font-semibold text-fast-track">
        <CheckCircle2 className="size-3" aria-hidden />
        Verified
      </span>
    )
  }
  if (status === "UNVERIFIED") {
    return (
      <span className="inline-flex items-center gap-1 rounded bg-verify-bg px-2 py-0.5 text-[11px] font-semibold text-verify">
        <AlertTriangle className="size-3" aria-hidden />
        Unverified
      </span>
    )
  }
  return (
    <span className="inline-flex items-center gap-1 rounded bg-human-review-bg px-2 py-0.5 text-[11px] font-semibold text-human-review">
      <ShieldX className="size-3" aria-hidden />
      Conflict
    </span>
  )
}
