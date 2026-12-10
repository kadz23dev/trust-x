"use client"

import { use } from "react"
import Link from "next/link"
import { AlertCircle, ArrowLeft, Plus } from "lucide-react"
import { PageHeader } from "@/components/trust/page-header"
import { CaseWorkspace } from "@/components/trust/case-workspace"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useCases } from "@/lib/case-context"

export default function CaseDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = use(params)
  const { getCase } = useCases()
  const bankingCase = getCase(id)

  if (!bankingCase) {
    return (
      <div>
        <Button asChild variant="ghost" size="sm" className="mb-3 -ml-2 text-muted-foreground">
          <Link href="/cases">
            <ArrowLeft data-icon="inline-start" />
            Back to cases
          </Link>
        </Button>

        <PageHeader
          title="Case Not Found"
          subtitle={`No active banking case found matching ID '${id}'.`}
        />

        <Card className="mt-4 max-w-xl">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base text-human-review">
              <AlertCircle className="size-5" />
              Invalid Case Identifier
            </CardTitle>
            <CardDescription>
              The requested case record <span className="font-mono font-semibold text-navy">{id}</span> does not exist in the current session state.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-3">
            <p className="text-xs text-muted-foreground">
              You can return to the cases directory or create a new case to test the decision integrity pipeline.
            </p>
            <div className="mt-2 flex items-center gap-3">
              <Button asChild variant="outline">
                <Link href="/cases">
                  <ArrowLeft data-icon="inline-start" />
                  View All Cases
                </Link>
              </Button>
              <Button asChild>
                <Link href="/cases/new">
                  <Plus data-icon="inline-start" />
                  Create New Case
                </Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  return <CaseWorkspace bankingCase={bankingCase} />
}
