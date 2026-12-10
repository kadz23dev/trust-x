"use client"

import { useMemo, useState } from "react"
import { useRouter } from "next/navigation"
import { Search, ArrowUpDown, AlertCircle } from "lucide-react"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectGroup,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { RouteBadge } from "@/components/trust/route-badge"
import { ScoreDots } from "@/components/trust/score-dots"
import { cn } from "@/lib/utils"
import type { BankingCase, Route } from "@/lib/mock-data"

type SortKey = "score" | "updated" | "findings"

export function CaseTable({
  cases,
  showFilters = true,
}: {
  cases: BankingCase[]
  showFilters?: boolean
}) {
  const router = useRouter()
  const [query, setQuery] = useState("")
  const [route, setRoute] = useState<Route | "ALL">("ALL")
  const [scoreBand, setScoreBand] = useState<"ALL" | "high" | "mid" | "low">("ALL")
  const [sort, setSort] = useState<SortKey>("updated")

  const filtered = useMemo(() => {
    let rows = cases.filter((c) => {
      const q = query.trim().toLowerCase()
      const matchesQuery =
        !q ||
        c.id.toLowerCase().includes(q) ||
        c.applicant.toLowerCase().includes(q) ||
        c.decisionType.toLowerCase().includes(q)
      const matchesRoute = route === "ALL" || c.route === route
      const matchesScore =
        scoreBand === "ALL" ||
        (scoreBand === "high" && c.integrityScore >= 80) ||
        (scoreBand === "mid" && c.integrityScore >= 50 && c.integrityScore < 80) ||
        (scoreBand === "low" && c.integrityScore < 50)
      return matchesQuery && matchesRoute && matchesScore
    })
    rows = [...rows].sort((a, b) => {
      if (sort === "score") return b.integrityScore - a.integrityScore
      if (sort === "findings") return b.criticalFindings - a.criticalFindings
      return 0
    })
    return rows
  }, [cases, query, route, scoreBand, sort])

  return (
    <div className="flex flex-col gap-4">
      {showFilters && (
        <div className="flex flex-col gap-3 md:flex-row md:items-center">
          <div className="relative w-full md:max-w-xs">
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search case ID or applicant…"
              aria-label="Search cases"
              className="h-9 w-full rounded-md border border-border bg-card pl-9 pr-3 text-sm placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring/30"
            />
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Select value={route} onValueChange={(v) => setRoute(v as Route | "ALL")}>
              <SelectTrigger className="h-9 w-[150px]" aria-label="Filter by route">
                <SelectValue placeholder="Route" />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  <SelectItem value="ALL">All routes</SelectItem>
                  <SelectItem value="FAST_TRACK">Fast Track</SelectItem>
                  <SelectItem value="VERIFY">Verify</SelectItem>
                  <SelectItem value="HUMAN_REVIEW">Human Review</SelectItem>
                </SelectGroup>
              </SelectContent>
            </Select>
            <Select value={scoreBand} onValueChange={(v) => setScoreBand(v as typeof scoreBand)}>
              <SelectTrigger className="h-9 w-[150px]" aria-label="Filter by score">
                <SelectValue placeholder="Score" />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  <SelectItem value="ALL">Any score</SelectItem>
                  <SelectItem value="high">80 and above</SelectItem>
                  <SelectItem value="mid">50 – 79</SelectItem>
                  <SelectItem value="low">Below 50</SelectItem>
                </SelectGroup>
              </SelectContent>
            </Select>
            <Select value={sort} onValueChange={(v) => setSort(v as SortKey)}>
              <SelectTrigger className="h-9 w-[160px]" aria-label="Sort cases">
                <ArrowUpDown className="size-3.5 text-muted-foreground" />
                <SelectValue placeholder="Sort" />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  <SelectItem value="updated">Recently updated</SelectItem>
                  <SelectItem value="score">Integrity score</SelectItem>
                  <SelectItem value="findings">Critical findings</SelectItem>
                </SelectGroup>
              </SelectContent>
            </Select>
          </div>
        </div>
      )}

      <div className="overflow-hidden rounded-lg border border-border bg-card">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-secondary/50 text-left text-xs uppercase tracking-wide text-muted-foreground">
                <th scope="col" className="px-4 py-3 font-semibold">Case ID</th>
                <th scope="col" className="px-4 py-3 font-semibold">Applicant</th>
                <th scope="col" className="hidden px-4 py-3 font-semibold md:table-cell">Decision Type</th>
                <th scope="col" className="px-4 py-3 font-semibold">Integrity</th>
                <th scope="col" className="px-4 py-3 font-semibold">Route</th>
                <th scope="col" className="hidden px-4 py-3 font-semibold lg:table-cell">Critical</th>
                <th scope="col" className="hidden px-4 py-3 font-semibold lg:table-cell">Updated</th>
                <th scope="col" className="hidden px-4 py-3 font-semibold xl:table-cell">Owner</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filtered.map((c) => (
                <tr
                  key={c.id}
                  tabIndex={0}
                  role="link"
                  aria-label={`Open case ${c.id} for ${c.applicant}`}
                  onClick={() => router.push(`/cases/${c.id}`)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault()
                      router.push(`/cases/${c.id}`)
                    }
                  }}
                  className="cursor-pointer transition-colors hover:bg-secondary/60 focus:bg-secondary/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
                >
                  <td className="whitespace-nowrap px-4 py-3 font-mono text-[13px] text-primary">{c.id}</td>
                  <td className="whitespace-nowrap px-4 py-3 font-medium text-navy">{c.applicant}</td>
                  <td className="hidden whitespace-nowrap px-4 py-3 text-muted-foreground md:table-cell">{c.decisionType}</td>
                  <td className="px-4 py-3">
                    <ScoreDots score={c.integrityScore} />
                  </td>
                  <td className="px-4 py-3">
                    <RouteBadge route={c.route} />
                  </td>
                  <td className="hidden px-4 py-3 lg:table-cell">
                    {c.criticalFindings > 0 ? (
                      <span className="inline-flex items-center gap-1 font-medium text-human-review">
                        <AlertCircle className="size-3.5" aria-hidden />
                        {c.criticalFindings}
                      </span>
                    ) : (
                      <span className="text-muted-foreground">0</span>
                    )}
                  </td>
                  <td className="hidden whitespace-nowrap px-4 py-3 text-muted-foreground lg:table-cell">{c.lastUpdated}</td>
                  <td className="hidden whitespace-nowrap px-4 py-3 text-muted-foreground xl:table-cell">{c.owner}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filtered.length === 0 && (
          <div className="flex flex-col items-center justify-center gap-1 px-4 py-16 text-center">
            <Search className="size-6 text-muted-foreground" aria-hidden />
            <p className="text-sm font-medium text-navy">No cases match your filters</p>
            <p className="text-xs text-muted-foreground">Adjust the route, score, or search query.</p>
          </div>
        )}
      </div>

      <p className={cn("text-xs text-muted-foreground", !showFilters && "sr-only")}>
        Showing {filtered.length} of {cases.length} cases
      </p>
    </div>
  )
}
