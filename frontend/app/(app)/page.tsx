"use client"

import Link from "next/link"
import { FolderOpen, CheckCircle2, AlertTriangle, UserCheck, Gauge, Plus, ArrowRight } from "lucide-react"
import { PageHeader } from "@/components/trust/page-header"
import { KPIStatCard } from "@/components/trust/kpi-stat-card"
import { CaseTable } from "@/components/trust/case-table"
import { Button } from "@/components/ui/button"
import { useCases } from "@/lib/case-context"

export default function DashboardPage() {
  const { cases } = useCases()

  const total = cases.length
  const fastTrack = cases.filter((c) => c.route === "FAST_TRACK").length
  const verify = cases.filter((c) => c.route === "VERIFY").length
  const humanReview = cases.filter((c) => c.route === "HUMAN_REVIEW").length
  const avgIntegrity = Math.round(
    cases.reduce((sum, c) => sum + c.integrityScore, 0) / (total || 1)
  )

  const recent = cases.slice(0, 8)

  return (
    <div>
      <PageHeader
        title="Decision Integrity Dashboard"
        subtitle="Monitor AI-assisted banking decisions before action."
        actions={
          <Button asChild>
            <Link href="/cases/new">
              <Plus data-icon="inline-start" />
              Create Case
            </Link>
          </Button>
        }
      />

      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-5">
        <KPIStatCard label="Total Cases" value={total} icon={FolderOpen} hint="Active this shift" />
        <KPIStatCard label="Fast Track" value={fastTrack} icon={CheckCircle2} accent="fast-track" hint="Evidence supports progression" />
        <KPIStatCard label="Verify" value={verify} icon={AlertTriangle} accent="verify" hint="Additional verification" />
        <KPIStatCard label="Human Review" value={humanReview} icon={UserCheck} accent="human-review" hint="Human decision required" />
        <KPIStatCard label="Avg. Integrity Score" value={avgIntegrity} suffix="/ 100" icon={Gauge} hint="Across active cases" />
      </div>

      <section className="mt-8" aria-labelledby="recent-cases">
        <div className="mb-3 flex items-center justify-between">
          <h2 id="recent-cases" className="text-base font-semibold text-navy">
            Recent Cases
          </h2>
          <Button asChild variant="ghost" size="sm">
            <Link href="/cases">
              View all cases
              <ArrowRight data-icon="inline-end" />
            </Link>
          </Button>
        </div>
        <CaseTable cases={recent} showFilters={false} />
      </section>
    </div>
  )
}
