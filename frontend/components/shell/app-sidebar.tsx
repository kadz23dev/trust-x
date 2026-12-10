"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  LayoutDashboard,
  FolderOpen,
  FileCheck,
  ShieldCheck,
  Network,
  Brain,
  UserCheck,
  History,
  Settings,
  ShieldHalf,
  ChevronRight,
  type LucideIcon,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { PRIMARY_CASE_ID } from "@/lib/mock-data"

interface NavItem {
  label: string
  href: string
  icon: LucideIcon
  match: (path: string) => boolean
}

const NAV: NavItem[] = [
  { label: "Overview", href: "/", icon: LayoutDashboard, match: (p) => p === "/" },
  { label: "Cases", href: "/cases", icon: FolderOpen, match: (p) => p.startsWith("/cases") },
  { label: "Evidence", href: "/evidence", icon: FileCheck, match: (p) => p.startsWith("/evidence") },
  { label: "Verification", href: "/verification", icon: ShieldCheck, match: (p) => p.startsWith("/verification") },
  { label: "Entity Graph", href: "/graph", icon: Network, match: (p) => p.startsWith("/graph") },
  { label: "AI Analysis", href: "/ai", icon: Brain, match: (p) => p.startsWith("/ai") },
  { label: "Reviews", href: "/reviews", icon: UserCheck, match: (p) => p.startsWith("/reviews") },
  { label: "Audit Trail", href: "/audit", icon: History, match: (p) => p.startsWith("/audit") },
]

export function AppSidebar({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname()

  return (
    <div className="flex h-full w-60 flex-col bg-sidebar text-sidebar-foreground">
      <div className="flex h-16 items-center gap-2.5 border-b border-sidebar-border px-5">
        <div className="flex size-8 items-center justify-center rounded-md bg-sidebar-primary">
          <ShieldHalf className="size-5 text-white" aria-hidden />
        </div>
        <div className="leading-tight">
          <div className="text-sm font-semibold tracking-tight text-white">TRUST-X</div>
          <div className="text-[10px] uppercase tracking-widest text-sidebar-foreground/70">
            Decision Integrity
          </div>
        </div>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-4" aria-label="Primary">
        <ul className="flex flex-col gap-0.5">
          {NAV.map((item) => {
            const active = item.match(pathname)
            const Icon = item.icon
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={onNavigate}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "group flex min-h-11 items-center gap-3 rounded-md px-3 text-sm font-medium transition-colors",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sidebar-ring",
                    active
                      ? "bg-sidebar-accent text-white"
                      : "text-sidebar-foreground hover:bg-sidebar-accent/60 hover:text-white",
                  )}
                >
                  <Icon className="size-[18px] shrink-0" aria-hidden />
                  <span className="flex-1">{item.label}</span>
                  {active && <span className="h-4 w-0.5 rounded-full bg-sidebar-ring" aria-hidden />}
                </Link>
              </li>
            )
          })}
        </ul>

        <div className="mt-6 px-3">
          <div className="text-[10px] font-semibold uppercase tracking-widest text-sidebar-foreground/50">
            Active workflow
          </div>
          <Link
            href={`/cases/${PRIMARY_CASE_ID}`}
            onClick={onNavigate}
            className="mt-2 flex items-center justify-between rounded-md border border-sidebar-border bg-sidebar-accent/40 px-3 py-2.5 text-xs transition-colors hover:bg-sidebar-accent/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sidebar-ring"
          >
            <span className="flex flex-col">
              <span className="font-mono text-[11px] text-white">{PRIMARY_CASE_ID}</span>
              <span className="text-sidebar-foreground/70">Neha Sharma · VERIFY</span>
            </span>
            <ChevronRight className="size-4 text-sidebar-foreground/60" aria-hidden />
          </Link>
        </div>
      </nav>

      <div className="border-t border-sidebar-border p-3">
        <Link
          href="/settings"
          onClick={onNavigate}
          aria-current={pathname.startsWith("/settings") ? "page" : undefined}
          className={cn(
            "flex min-h-11 items-center gap-3 rounded-md px-3 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sidebar-ring",
            pathname.startsWith("/settings")
              ? "bg-sidebar-accent text-white"
              : "text-sidebar-foreground hover:bg-sidebar-accent/60 hover:text-white",
          )}
        >
          <Settings className="size-[18px]" aria-hidden />
          Settings
        </Link>
        <div className="mt-2 flex items-center gap-3 rounded-md px-3 py-2">
          <span className="flex size-8 items-center justify-center rounded-full bg-sidebar-primary text-xs font-semibold text-white">
            RI
          </span>
          <span className="flex flex-col leading-tight">
            <span className="text-sm font-medium text-white">R. Iyer</span>
            <span className="text-[11px] text-sidebar-foreground/70">Risk Operations</span>
          </span>
        </div>
      </div>
    </div>
  )
}
