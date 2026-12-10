import {
  ShieldAlert,
  ShieldQuestion,
  ShieldCheck,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  MinusCircle,
  Lock,
  Hash,
  Shield,
  type LucideIcon,
} from "lucide-react"
import { cn } from "@/lib/utils"
import type { Severity, VerificationStatus, GateStatus } from "@/lib/mock-data"

const SEVERITY: Record<Severity, { label: string; className: string; Icon: LucideIcon }> = {
  HIGH: { label: "High", className: "bg-human-review-bg text-human-review border-human-review/25", Icon: ShieldAlert },
  MEDIUM: { label: "Medium", className: "bg-verify-bg text-verify border-verify/25", Icon: ShieldQuestion },
  LOW: { label: "Low", className: "bg-secondary text-slate-deep border-border", Icon: ShieldCheck },
}

export function SeverityBadge({ severity, className }: { severity: Severity; className?: string }) {
  const c = SEVERITY[severity]
  const Icon = c.Icon
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded border px-1.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide",
        c.className,
        className,
      )}
    >
      <Icon className="size-3" aria-hidden />
      {c.label}
    </span>
  )
}

const VSTATUS: Record<VerificationStatus, { label: string; className: string; Icon: LucideIcon }> = {
  VERIFIED: { label: "Verified", className: "bg-fast-track-bg text-fast-track border-fast-track/25", Icon: CheckCircle2 },
  UNVERIFIED: { label: "Unverified", className: "bg-secondary text-muted-foreground border-border", Icon: MinusCircle },
  CONFLICT: { label: "Conflict", className: "bg-human-review-bg text-human-review border-human-review/25", Icon: XCircle },
}

export function VerificationBadge({ status, className }: { status: VerificationStatus; className?: string }) {
  const c = VSTATUS[status]
  const Icon = c.Icon
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded border px-1.5 py-0.5 text-[11px] font-medium",
        c.className,
        className,
      )}
    >
      <Icon className="size-3" aria-hidden />
      {c.label}
    </span>
  )
}

const GATE: Record<GateStatus, { label: string; className: string; Icon: LucideIcon }> = {
  PASSED: { label: "Passed", className: "text-fast-track", Icon: CheckCircle2 },
  TRIGGERED: { label: "Triggered", className: "text-human-review", Icon: AlertTriangle },
  NOT_TRIGGERED: { label: "Not triggered", className: "text-muted-foreground", Icon: MinusCircle },
}

export function GateStatusPill({ status }: { status: GateStatus }) {
  const c = GATE[status]
  const Icon = c.Icon
  return (
    <span className={cn("inline-flex items-center gap-1.5 text-sm font-medium", c.className)}>
      <Icon className="size-4" aria-hidden />
      {c.label}
    </span>
  )
}

type SecKind = "encrypted" | "verified" | "hash" | "policy"
const SEC: Record<SecKind, { label: string; Icon: LucideIcon }> = {
  encrypted: { label: "Encrypted", Icon: Lock },
  verified: { label: "Evidence verified", Icon: CheckCircle2 },
  hash: { label: "Hash recorded", Icon: Hash },
  policy: { label: "Policy protected", Icon: Shield },
}

export function SecurityBadge({
  kind,
  label,
  className,
}: {
  kind: SecKind
  label?: string
  className?: string
}) {
  const c = SEC[kind]
  const Icon = c.Icon
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded border border-border bg-secondary px-2 py-0.5 text-[11px] font-medium text-slate-deep",
        className,
      )}
    >
      <Icon className="size-3 text-primary" aria-hidden />
      {label ?? c.label}
    </span>
  )
}
