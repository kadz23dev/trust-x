"use client"

import { PageHeader } from "@/components/trust/page-header"
import { AuditTimeline } from "@/components/trust/audit-timeline"
import { SecurityBadge } from "@/components/trust/status-pills"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useCases } from "@/lib/case-context"

export default function AuditPage() {
  const { cases } = useCases()
  const displayCases = cases.slice(0, 6)
  return (
    <div>
      <PageHeader
        title="Audit Trail"
        subtitle="Immutable record of every decision, model output and policy evaluation."
        actions={<SecurityBadge kind="hash" label="Tamper-evident ledger" />}
      />

      <div className="grid gap-6 lg:grid-cols-2 xl:grid-cols-3">
        {displayCases.map((c) => (
          <Card key={c.id}>
            <CardHeader>
              <CardTitle className="flex items-center justify-between gap-2 text-base">
                <span className="font-mono text-sm text-primary">{c.id}</span>
              </CardTitle>
              <CardDescription>{c.applicant} · {c.decisionType}</CardDescription>
            </CardHeader>
            <CardContent>
              <AuditTimeline events={c.audit} />
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
