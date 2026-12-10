"use client"

import { useState } from "react"
import { Search, Bell, ShieldCheck, Menu } from "lucide-react"
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { Button } from "@/components/ui/button"
import { AppSidebar } from "./app-sidebar"

const NOTIFICATIONS = [
  { id: 1, title: "Policy gate triggered", detail: "TX-2026-00125 · Income consistency", time: "8 min ago" },
  { id: 2, title: "Human review requested", detail: "TX-2026-00126 · Critical identity conflict", time: "12 min ago" },
  { id: 3, title: "Untrusted content detected", detail: "TX-2026-00127 · Embedded instruction neutralized", time: "19 min ago" },
]

import Link from "next/link"
import { useCases } from "@/lib/case-context"

export function TopBar() {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState("")
  const [isFocused, setIsFocused] = useState(false)

  const { cases } = useCases()

  const searchResults = query.trim().length > 0
    ? cases.filter(
        (c) =>
          c.id.toLowerCase().includes(query.toLowerCase()) ||
          c.applicant.toLowerCase().includes(query.toLowerCase()) ||
          c.decisionType.toLowerCase().includes(query.toLowerCase())
      ).slice(0, 5)
    : []

  return (
    <header className="flex h-16 shrink-0 items-center gap-3 border-b border-border bg-card px-4 lg:px-6">
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger asChild>
          <Button variant="outline" size="icon" className="lg:hidden" aria-label="Open navigation">
            <Menu />
          </Button>
        </SheetTrigger>
        <SheetContent side="left" className="w-60 border-0 bg-sidebar p-0">
          <SheetTitle className="sr-only">Navigation</SheetTitle>
          <AppSidebar onNavigate={() => setOpen(false)} />
        </SheetContent>
      </Sheet>

      <div className="relative w-full max-w-md">
        <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setTimeout(() => setIsFocused(false), 200)}
          placeholder="Search cases, applicants, evidence IDs…"
          aria-label="Search"
          className="h-9 w-full rounded-md border border-border bg-background pl-9 pr-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring/30"
        />

        {isFocused && searchResults.length > 0 && (
          <div className="absolute left-0 right-0 top-11 z-50 rounded-lg border border-border bg-card p-1 shadow-lg">
            <div className="px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
              Matching Cases
            </div>
            {searchResults.map((c) => (
              <Link
                key={c.id}
                href={`/cases/${c.id}`}
                onClick={() => {
                  setQuery("")
                  setIsFocused(false)
                }}
                className="flex items-center justify-between rounded-md px-3 py-2 text-xs transition-colors hover:bg-secondary"
              >
                <div>
                  <span className="font-semibold text-navy">{c.applicant}</span>
                  <span className="ml-2 font-mono text-[11px] text-primary">{c.id}</span>
                </div>
                <span className="text-[11px] text-muted-foreground">{c.decisionType}</span>
              </Link>
            ))}
          </div>
        )}
      </div>

      <div className="ml-auto flex items-center gap-1.5">
        <span className="hidden items-center gap-1.5 rounded-md border border-fast-track/25 bg-fast-track-bg px-2.5 py-1 text-[11px] font-medium text-fast-track sm:inline-flex">
          <ShieldCheck className="size-3.5" aria-hidden />
          Secure session
        </span>

        <Popover>
          <PopoverTrigger asChild>
            <Button variant="ghost" size="icon" className="relative" aria-label="Notifications">
              <Bell />
              <span className="absolute right-1.5 top-1.5 size-2 rounded-full bg-human-review ring-2 ring-card" aria-hidden />
            </Button>
          </PopoverTrigger>
          <PopoverContent align="end" className="w-80 p-0">
            <div className="border-b border-border px-4 py-3 text-sm font-semibold">Notifications</div>
            <ul className="divide-y divide-border">
              {NOTIFICATIONS.map((n) => (
                <li key={n.id} className="px-4 py-3">
                  <div className="text-sm font-medium">{n.title}</div>
                  <div className="text-xs text-muted-foreground">{n.detail}</div>
                  <div className="mt-1 text-[11px] text-muted-foreground">{n.time}</div>
                </li>
              ))}
            </ul>
          </PopoverContent>
        </Popover>

        <span className="ml-1 flex size-9 items-center justify-center rounded-full bg-primary text-xs font-semibold text-primary-foreground">
          RI
        </span>
      </div>
    </header>
  )
}
