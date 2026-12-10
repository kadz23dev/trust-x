"use client"

import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { PageHeader } from "@/components/trust/page-header"
import { AiAnalysisPanel } from "@/components/trust/ai-analysis-panel"
import { Button } from "@/components/ui/button"
import { RouteBadge } from "@/components/trust/route-badge"
import { useCases } from "@/lib/case-context"
import { PRIMARY_CASE_ID } from "@/lib/mock-data"

export default function AiPage() {
  const { getCase } = useCases()
  const c = getCase(PRIMARY_CASE_ID) || getCase("TX-2026-00125")!
  return (
    <div>
      <PageHeader
        title="AI Analysis"
        subtitle="The model proposes; TRUST-X verifies. AI output is evidence, never authority."
        actions={
          <Button asChild variant="outline">
            <Link href={`/cases/${c.id}`}>
              Open case {c.id}
              <ArrowRight data-icon="inline-end" />
            </Link>
          </Button>
        }
      >
        <div className="mt-3 flex flex-wrap items-center gap-3">
          <span className="text-sm text-muted-foreground">{c.applicant} · {c.decisionType}</span>
          <RouteBadge route={c.route} />
        </div>
      </PageHeader>

      <div className="max-w-4xl">
        <AiAnalysisPanel ai={c.ai} caseId={c.id} />
      </div>
    </div>
  )
}
