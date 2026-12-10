"use client"

import Link from "next/link"
import { Plus } from "lucide-react"
import { PageHeader } from "@/components/trust/page-header"
import { CaseTable } from "@/components/trust/case-table"
import { Button } from "@/components/ui/button"
import { useCases } from "@/lib/case-context"

export default function CasesPage() {
  const { cases } = useCases()
  return (
    <div>
      <PageHeader
        title="Banking Cases"
        subtitle="All AI-assisted decisions currently under integrity review."
        actions={
          <Button asChild>
            <Link href="/cases/new">
              <Plus data-icon="inline-start" />
              Create Case
            </Link>
          </Button>
        }
      />
      <CaseTable cases={cases} />
    </div>
  )
}
