"use client"

import Link from "next/link"
import { UserCheck, ArrowRight, AlertCircle, Clock } from "lucide-react"
import { PageHeader } from "@/components/trust/page-header"
import { RouteBadge } from "@/components/trust/route-badge"
import { IntegrityGauge } from "@/components/trust/integrity-gauge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useCases } from "@/lib/case-context"

export default function ReviewsPage() {
  const { cases } = useCases()
  const queue = cases.filter((c) => c.route === "HUMAN_REVIEW")
  const featured = queue.find((c) => c.findings.length > 1) ?? queue[0]

  return (
    <div>
      <PageHeader
        title="Human Review Queue"
        subtitle="Cases where policy gates or integrity signals require a human decision."
      >
        <div className="mt-3 flex items-center gap-2 text-sm text-muted-foreground">
          <UserCheck className="size-4 text-human-review" aria-hidden />
          {queue.length} cases awaiting review
        </div>
      </PageHeader>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <ul className="flex flex-col gap-3">
            {queue.map((c) => (
              <li key={c.id}>
                <Link
                  href={`/cases/${c.id}`}
                  className="flex items-center gap-4 rounded-lg border border-border bg-card p-4 transition-colors hover:border-primary/40 hover:bg-secondary/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-xs text-primary">{c.id}</span>
                      <RouteBadge route={c.route} />
                    </div>
                    <div className="mt-1 text-sm font-semibold text-navy">{c.applicant}</div>
                    <div className="mt-0.5 flex flex-wrap items-center gap-x-3 gap-y-0.5 text-xs text-muted-foreground">
                      <span className="inline-flex items-center gap-1 text-human-review">
                        <AlertCircle className="size-3.5" aria-hidden />
                        {c.criticalFindings} critical
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="size-3.5" aria-hidden />
                        {c.lastUpdated}
                      </span>
                      <span>Owner: {c.owner}</span>
                    </div>
                  </div>
                  <div className="hidden text-right sm:block">
                    <div className="text-2xl font-semibold tabular-nums text-human-review">{c.integrityScore}</div>
                    <div className="text-[10px] uppercase tracking-wide text-muted-foreground">integrity</div>
                  </div>
                  <ArrowRight className="size-4 shrink-0 text-muted-foreground" aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-1">
          {featured && (
            <Card className="lg:sticky lg:top-4">
              <CardHeader>
                <CardTitle className="text-base">Priority case</CardTitle>
                <CardDescription>{featured.applicant} · {featured.id}</CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col items-center gap-4">
                <IntegrityGauge score={featured.integrityScore} size={140} />
                <p className="text-center text-xs text-muted-foreground text-pretty">{featured.status}</p>
                <Button asChild className="w-full">
                  <Link href={`/cases/${featured.id}`}>
                    Review case
                    <ArrowRight data-icon="inline-end" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}
