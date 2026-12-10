"use client"

import { useState } from "react"
import { CheckCircle2, ShieldQuestion, UserCheck, XCircle, Lock } from "lucide-react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Textarea } from "@/components/ui/textarea"
import { Field, FieldGroup, FieldLabel, FieldDescription } from "@/components/ui/field"
import type { Route } from "@/lib/mock-data"

type Action = "approve" | "verify" | "escalate" | "decline"

const ACTIONS: Record<
  Action,
  { label: string; title: string; description: string; toast: string }
> = {
  approve: {
    label: "Approve",
    title: "Approve decision",
    description: "Confirm that verified evidence sufficiently supports progression. This action is recorded in the audit trail.",
    toast: "Decision approved and recorded to the audit trail.",
  },
  verify: {
    label: "Request Verification",
    title: "Request additional verification",
    description: "Return the case for additional evidence before a decision can be made.",
    toast: "Verification requested. Case routed back for evidence.",
  },
  escalate: {
    label: "Escalate to Human",
    title: "Escalate to human review",
    description: "Route this case to a senior reviewer for a human decision.",
    toast: "Case escalated to human review.",
  },
  decline: {
    label: "Decline",
    title: "Decline decision",
    description: "Record a declined decision. A justification is required and will be stored immutably.",
    toast: "Decision declined and recorded to the audit trail.",
  },
}

import { useCases } from "@/lib/case-context"

export function DecisionActionBar({ caseId, route, blocked }: { caseId: string; route: Route; blocked: boolean }) {
  const { updateCaseStatus } = useCases()
  const [open, setOpen] = useState<Action | null>(null)
  const [reason, setReason] = useState("")

  const current = open ? ACTIONS[open] : null
  const approveBlocked = blocked

  function submit() {
    if (!open) return
    if ((open === "decline" || open === "escalate") && reason.trim().length < 4) {
      toast.error("A justification is required for this action.")
      return
    }

    if (open === "approve") {
      updateCaseStatus(caseId, "FAST_TRACK", "Approved by reviewer", "Approve decision", reason)
    } else if (open === "verify") {
      updateCaseStatus(caseId, "VERIFY", "Additional verification requested", "Request Verification", reason)
    } else if (open === "escalate") {
      updateCaseStatus(caseId, "HUMAN_REVIEW", "Escalated to human review queue", "Escalate to Human", reason)
    } else if (open === "decline") {
      updateCaseStatus(caseId, "HUMAN_REVIEW", "Declined by reviewer", "Decline decision", reason)
    }

    toast.success(ACTIONS[open].toast)
    setOpen(null)
    setReason("")
  }

  return (
    <>
      <div className="flex flex-col gap-3 rounded-lg border border-border bg-card p-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="text-sm">
          <div className="font-semibold text-navy">Decision</div>
          <p className="text-xs text-muted-foreground text-pretty">
            {approveBlocked
              ? "A hard policy gate is triggered — automatic approval is blocked."
              : "Actions are recorded immutably with actor, timestamp and evidence."}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button
            variant="outline"
            onClick={() => setOpen("verify")}
            className="border-verify/40 text-verify hover:bg-verify-bg hover:text-verify"
          >
            <ShieldQuestion data-icon="inline-start" />
            Request Verification
          </Button>
          <Button
            variant="outline"
            onClick={() => setOpen("escalate")}
            className="border-primary/40 text-primary hover:bg-secondary"
          >
            <UserCheck data-icon="inline-start" />
            Escalate to Human
          </Button>
          <Button
            variant="outline"
            onClick={() => setOpen("decline")}
            className="border-human-review/40 text-human-review hover:bg-human-review-bg hover:text-human-review"
          >
            <XCircle data-icon="inline-start" />
            Decline
          </Button>
          <Button
            onClick={() => setOpen("approve")}
            disabled={approveBlocked}
            className="bg-fast-track text-white hover:bg-fast-track/90"
          >
            {approveBlocked ? <Lock data-icon="inline-start" /> : <CheckCircle2 data-icon="inline-start" />}
            Approve
          </Button>
        </div>
      </div>

      <Dialog open={open !== null} onOpenChange={(o) => !o && setOpen(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{current?.title}</DialogTitle>
            <DialogDescription>{current?.description}</DialogDescription>
          </DialogHeader>
          {(open === "decline" || open === "escalate") && (
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="reason">Justification</FieldLabel>
                <Textarea
                  id="reason"
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  placeholder="Describe the basis for this decision…"
                  rows={3}
                />
                <FieldDescription>Stored immutably in the audit trail.</FieldDescription>
              </Field>
            </FieldGroup>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setOpen(null)}>Cancel</Button>
            <Button onClick={submit}>Confirm</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}
