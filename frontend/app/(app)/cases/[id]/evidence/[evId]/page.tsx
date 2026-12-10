"use client"

import { use } from "react"
import Link from "next/link"
import { AlertCircle, ArrowLeft } from "lucide-react"
import { PageHeader } from "@/components/trust/page-header"
import { EvidenceViewer } from "@/components/trust/evidence-viewer"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useCases } from "@/lib/case-context"

export default function EvidenceViewerPage({
  params,
}: {
  params: Promise<{ id: string; evId: string }>
}) {
  const { id, evId } = use(params)
  const { getCase } = useCases()
  const bankingCase = getCase(id)
  const evidence = bankingCase?.evidence.find((e) => e.id === evId)

  if (!bankingCase || !evidence) {
    return (
      <div>
        <Button asChild variant="ghost" size="sm" className="mb-3 -ml-2 text-muted-foreground">
          <Link href="/cases">
            <ArrowLeft data-icon="inline-start" />
            Back to cases
          </Link>
        </Button>

        <PageHeader
          title="Evidence Item Not Found"
          subtitle={`No evidence record '${evId}' found for case '${id}'.`}
        />

        <Card className="mt-4 max-w-xl">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base text-human-review">
              <AlertCircle className="size-5" />
              Evidence Record Unavailable
            </CardTitle>
            <CardDescription>
              The requested evidence item could not be retrieved.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex items-center gap-3">
            <Button asChild variant="outline">
              <Link href="/evidence">View All Evidence</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  return <EvidenceViewer bankingCase={bankingCase} evidence={evidence} />
}
