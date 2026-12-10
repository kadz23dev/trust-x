import Link from "next/link"
import {
  ArrowLeft,
  FileText,
  Fingerprint,
  Gauge,
  Lock,
  CornerDownRight,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { VerificationBadge, SecurityBadge } from "@/components/trust/status-pills"
import { cn } from "@/lib/utils"
import type { BankingCase, EvidenceItem } from "@/lib/mock-data"

export function EvidenceViewer({
  bankingCase: c,
  evidence: ev,
}: {
  bankingCase: BankingCase
  evidence: EvidenceItem
}) {
  const relatedFindings = c.findings.filter((f) => f.evidenceIds.includes(ev.id))

  const provenance = [
    { step: "Source document", detail: ev.fileName ?? ev.source, mono: true },
    { step: "Extraction method", detail: ev.category === "external" ? "External registry lookup" : "OCR + field extraction" },
    { step: "Location", detail: ev.page > 0 ? `Page ${ev.page}` : "External source" },
    { step: "Normalization", detail: "Value normalized and typed" },
    { step: "Verification", detail: `Status: ${ev.status}` },
  ]

  return (
    <div>
      <Button asChild variant="ghost" size="sm" className="mb-3 -ml-2 text-muted-foreground">
        <Link href={`/cases/${c.id}`}>
          <ArrowLeft data-icon="inline-start" />
          Back to case {c.id}
        </Link>
      </Button>

      <div className="mb-6 flex flex-col gap-4 border-b border-border pb-5 md:flex-row md:items-start md:justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono text-sm text-primary">{ev.id}</span>
            <VerificationBadge status={ev.status} />
          </div>
          <h1 className="mt-1.5 text-2xl font-semibold tracking-tight text-navy">{ev.field}</h1>
          <p className="mt-0.5 text-sm text-muted-foreground">
            {ev.documentType} · {c.applicant} · {c.id}
          </p>
        </div>
        <SecurityBadge kind="hash" label="Provenance recorded" />
      </div>

      <div className="grid gap-6 lg:grid-cols-5">
        {/* Document preview */}
        <div className="lg:col-span-3">
          <div className="overflow-hidden rounded-lg border border-border bg-card">
            <div className="flex items-center justify-between border-b border-border bg-secondary/50 px-4 py-2.5">
              <span className="flex items-center gap-2 text-sm font-medium text-navy">
                <FileText className="size-4 text-primary" aria-hidden />
                {ev.fileName ?? ev.source}
              </span>
              <span className="text-xs text-muted-foreground">{ev.page > 0 ? `Page ${ev.page}` : "External"}</span>
            </div>
            <div className="bg-[#eef2f7] p-6">
              <div className="mx-auto max-w-md rounded-md border border-border bg-white p-6 shadow-sm">
                <div className="mb-4 border-b border-dashed border-border pb-3">
                  <div className="text-[10px] uppercase tracking-widest text-muted-foreground">{ev.documentType}</div>
                  <div className="mt-1 h-2 w-2/3 rounded bg-border" aria-hidden />
                </div>
                <div className="flex flex-col gap-3">
                  {["Reference No.", "Issued", ev.field, "Verified by"].map((row) => {
                    const highlight = row === ev.field
                    return (
                      <div key={row} className={cn("flex items-center justify-between rounded px-2 py-1.5", highlight && "bg-verify-bg ring-1 ring-verify/40")}>
                        <span className={cn("text-xs", highlight ? "font-semibold text-navy" : "text-muted-foreground")}>{row}</span>
                        {highlight ? (
                          <span className="font-mono text-sm font-semibold text-navy">{ev.value}</span>
                        ) : (
                          <span className="h-2 w-16 rounded bg-border" aria-hidden />
                        )}
                      </div>
                    )
                  })}
                </div>
                <div className="mt-4 flex items-center gap-2 border-t border-dashed border-border pt-3 text-[10px] text-muted-foreground">
                  <Lock className="size-3" aria-hidden />
                  Rendered from encrypted source · not the original file
                </div>
              </div>
              <p className="mt-3 text-center text-xs text-muted-foreground">
                Highlighted region shows the extracted field location.
              </p>
            </div>
          </div>
        </div>

        {/* Metadata */}
        <div className="flex flex-col gap-6 lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Extraction</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-3">
              <MetaRow label="Extracted value" value={ev.value} mono />
              <MetaRow label="Source" value={ev.source} />
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-sm text-muted-foreground">
                  <Gauge className="size-4" aria-hidden />
                  Confidence
                </span>
                <span className="flex items-center gap-2">
                  <span className="h-1.5 w-20 overflow-hidden rounded-full bg-border" aria-hidden>
                    <span
                      className={cn("block h-full rounded-full", ev.confidence >= 90 ? "bg-fast-track" : ev.confidence >= 70 ? "bg-verify" : "bg-human-review")}
                      style={{ width: `${ev.confidence}%` }}
                    />
                  </span>
                  <span className="text-sm font-semibold tabular-nums text-navy">{ev.confidence}%</span>
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-sm text-muted-foreground">
                  <Fingerprint className="size-4" aria-hidden />
                  Verification
                </span>
                <VerificationBadge status={ev.status} />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Provenance chain</CardTitle>
            </CardHeader>
            <CardContent>
              <ol className="flex flex-col gap-2.5">
                {provenance.map((p, i) => (
                  <li key={p.step} className="flex items-start gap-2.5">
                    <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-secondary text-[10px] font-semibold text-slate-deep tabular-nums">
                      {i + 1}
                    </span>
                    <div>
                      <div className="text-sm font-medium text-navy">{p.step}</div>
                      <div className={cn("text-xs text-muted-foreground", p.mono && "font-mono")}>{p.detail}</div>
                    </div>
                  </li>
                ))}
              </ol>
            </CardContent>
          </Card>

          {relatedFindings.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Related findings</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col gap-2">
                {relatedFindings.map((f) => (
                  <div key={f.id} className="flex items-start gap-2 text-sm">
                    <CornerDownRight className="mt-0.5 size-3.5 shrink-0 text-muted-foreground" aria-hidden />
                    <span className="text-slate-deep">{f.title}</span>
                  </div>
                ))}
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}

function MetaRow({ label, value, mono }: { label: string; value: string; mono?: boolean }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <span className="text-sm text-muted-foreground">{label}</span>
      <span className={cn("text-sm font-medium text-navy text-right", mono && "font-mono")}>{value}</span>
    </div>
  )
}
