"use client"

import React, { createContext, useContext, useState, useEffect } from "react"
import {
  ALL_CASES,
  BankingCase,
  AuditEvent,
  Finding,
  EvidenceItem,
  UploadedDoc,
  Route,
  routeFromScore,
} from "@/lib/mock-data"
import { toast } from "sonner"

interface CaseContextType {
  cases: BankingCase[]
  getCase: (id: string) => BankingCase | undefined
  updateCaseStatus: (id: string, newRoute: Route, newStatus: string, actionName: string, reason?: string) => void
  resolveFinding: (caseId: string, findingId: string) => void
  assignReviewer: (caseId: string, reviewer: string) => void
  uploadDocument: (caseId: string, fileName: string, docType: string, fileSize: string) => Promise<void>
  runVerification: (caseId: string) => Promise<void>
  runAiAnalysis: (caseId: string) => Promise<void>
  createCase: (data: {
    applicant: string
    decisionType: string
    requestedAmount: string
    declaredIncome: string
    employer: string
    phone: string
    email: string
    documentType?: string
    fileName?: string
  }) => BankingCase
}

const CaseContext = createContext<CaseContextType | undefined>(undefined)

const STORAGE_KEY = "trust_x_cases_demo_v1"

export function CaseProvider({ children }: { children: React.ReactNode }) {
  const [cases, setCases] = useState<BankingCase[]>(ALL_CASES)
  const [isInitialized, setIsInitialized] = useState(false)

  // Hydrate from localStorage on client mount if available
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      if (saved) {
        const parsed = JSON.parse(saved)
        if (Array.isArray(parsed) && parsed.length > 0) {
          setCases(parsed)
        }
      }
    } catch {
      // Fallback to initial mock data if JSON parse fails
    }
    setIsInitialized(true)
  }, [])

  // Persist to localStorage whenever cases update after hydration
  useEffect(() => {
    if (isInitialized) {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(cases))
      } catch {
        // Ignore localStorage quota errors
      }
    }
  }, [cases, isInitialized])

  function getCase(id: string): BankingCase | undefined {
    return cases.find((c) => c.id === id)
  }

  function updateCaseStatus(id: string, newRoute: Route, newStatus: string, actionName: string, reason?: string) {
    const now = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
    setCases((prev) =>
      prev.map((c) => {
        if (c.id !== id) return c

        const newAudit: AuditEvent = {
          time: now,
          actor: "R. Iyer",
          action: actionName,
          detail: reason ? `Justification: ${reason}` : `Status changed to ${newStatus}`,
          kind: actionName.includes("human") || actionName.includes("Approve") || actionName.includes("Decline") ? "human" : "system",
        }

        return {
          ...c,
          route: newRoute,
          status: newStatus,
          lastUpdated: "Just now",
          audit: [newAudit, ...c.audit],
        }
      })
    )
  }

  function resolveFinding(caseId: string, findingId: string) {
    const now = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
    setCases((prev) =>
      prev.map((c) => {
        if (c.id !== caseId) return c

        const updatedFindings = c.findings.map((f) => {
          if (f.id !== findingId) return f
          return { ...f, kind: "passed" as const, severity: "LOW" as const }
        })

        const criticalCount = updatedFindings.filter((f) => f.kind === "critical").length
        const targetFinding = c.findings.find((f) => f.id === findingId)
        const findingTitle = targetFinding?.title || findingId

        const newScore = Math.min(100, c.integrityScore + 12)
        const newRoute = criticalCount === 0 && newScore >= 80 ? "FAST_TRACK" : criticalCount === 0 ? "VERIFY" : c.route

        const newAudit: AuditEvent = {
          time: now,
          actor: "R. Iyer",
          action: `Finding resolved: ${findingTitle}`,
          detail: "Finding marked resolved by reviewer. Score updated.",
          kind: "human",
        }

        toast.success(`Finding "${findingTitle}" marked as resolved.`)

        return {
          ...c,
          findings: updatedFindings,
          criticalFindings: criticalCount,
          integrityScore: newScore,
          route: newRoute,
          lastUpdated: "Just now",
          audit: [newAudit, ...c.audit],
        }
      })
    )
  }

  function assignReviewer(caseId: string, reviewer: string) {
    const now = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
    setCases((prev) =>
      prev.map((c) => {
        if (c.id !== caseId) return c

        const newAudit: AuditEvent = {
          time: now,
          actor: "System",
          action: `Assigned owner to ${reviewer}`,
          detail: `Reassigned from ${c.owner} to ${reviewer}`,
          kind: "system",
        }

        toast.success(`Case assigned to ${reviewer}`)

        return {
          ...c,
          owner: reviewer,
          lastUpdated: "Just now",
          audit: [newAudit, ...c.audit],
        }
      })
    )
  }

  async function uploadDocument(caseId: string, fileName: string, docType: string, fileSize: string) {
    const now = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
    const docId = `D-${Math.floor(100 + Math.random() * 900)}`
    const evId = `EV-${Math.floor(400 + Math.random() * 900)}`
    const hash = Math.random().toString(36).substring(2, 8) + "…" + Math.random().toString(36).substring(2, 6)

    const newDoc: UploadedDoc = {
      id: docId,
      fileName,
      documentType: docType,
      fileSize,
      hash,
      status: "Verified",
      stage: "Verified",
      progress: 100,
    }

    const newEv: EvidenceItem = {
      id: evId,
      documentType: docType,
      field: docType === "Salary Slip" ? "Monthly Net Pay" : docType === "Bank Statement" ? "Account Balance" : "Identity Document",
      value: docType === "Salary Slip" ? "₹75,000" : docType === "Bank Statement" ? "₹3,40,000" : "Verified",
      confidence: 96,
      source: fileName,
      page: 1,
      status: "VERIFIED",
      category: "document",
      fileName,
    }

    const newAudit: AuditEvent = {
      time: now,
      actor: "R. Iyer",
      action: `${fileName} uploaded & extracted`,
      detail: `Hash ${hash} recorded · Evidence ${evId} created`,
      kind: "system",
    }

    setCases((prev) =>
      prev.map((c) => {
        if (c.id !== caseId) return c
        return {
          ...c,
          documents: [newDoc, ...c.documents],
          evidence: [newEv, ...c.evidence],
          lastUpdated: "Just now",
          audit: [newAudit, ...c.audit],
        }
      })
    )
  }

  async function runVerification(caseId: string) {
    const now = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
    setCases((prev) =>
      prev.map((c) => {
        if (c.id !== caseId) return c

        const updatedGates = c.policyGates.map((g) => ({
          ...g,
          status: g.hard && c.criticalFindings === 0 ? ("PASSED" as const) : g.status,
        }))

        const newAudit: AuditEvent = {
          time: now,
          actor: "Verification Engine",
          action: "Automated verification re-run",
          detail: "Evaluated policy rules against 7 evidence fields",
          policyVersion: "POL-2026-09",
          kind: "policy",
        }

        return {
          ...c,
          policyGates: updatedGates,
          lastUpdated: "Just now",
          audit: [newAudit, ...c.audit],
        }
      })
    )
  }

  async function runAiAnalysis(caseId: string) {
    const now = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
    setCases((prev) =>
      prev.map((c) => {
        if (c.id !== caseId) return c

        const newAi = {
          ...c.ai,
          confidence: Math.min(99, c.ai.confidence + 2),
          analysisTime: "1.6s",
          explanation: `${c.ai.explanation} (Re-verified with current document evidence set).`,
        }

        const newAudit: AuditEvent = {
          time: now,
          actor: "Gemma 4 12B",
          action: "AI analysis re-evaluated",
          detail: `Recommendation: ${newAi.recommendation} · confidence ${newAi.confidence}%`,
          modelVersion: "Gemma 4 12B · v1.3",
          kind: "ai",
        }

        return {
          ...c,
          ai: newAi,
          lastUpdated: "Just now",
          audit: [newAudit, ...c.audit],
        }
      })
    )
  }

  function createCase(data: {
    applicant: string
    decisionType: string
    requestedAmount: string
    declaredIncome: string
    employer: string
    phone: string
    email: string
    documentType?: string
    fileName?: string
  }): BankingCase {
    const now = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
    const nextNum = 140 + Math.floor(Math.random() * 500)
    const newId = `TX-2026-${String(nextNum).padStart(5, "0")}`
    const fileName = data.fileName || "applicant_documents.pdf"
    const docType = data.documentType || "Salary Slip"

    const newCase: BankingCase = {
      id: newId,
      applicant: data.applicant,
      decisionType: data.decisionType,
      integrityScore: 88,
      route: "FAST_TRACK",
      criticalFindings: 0,
      lastUpdated: "Just now",
      owner: "R. Iyer",
      status: "Evidence sufficiently supports progression",
      requestedAmount: data.requestedAmount,
      declaredIncome: data.declaredIncome,
      employer: data.employer,
      phone: data.phone,
      email: data.email,
      aiRecommendation: "APPROVE",
      findings: [
        {
          id: "F-N01",
          kind: "passed",
          title: "Identity & income consistent",
          severity: "LOW",
          detail: "Applicant identity verified against standard records. Income consistent with submitted proof.",
          evidenceIds: ["EV-N01"],
        },
      ],
      evidence: [
        {
          id: "EV-N01",
          documentType: docType,
          field: "Monthly Income",
          value: data.declaredIncome,
          confidence: 97,
          source: fileName,
          page: 1,
          status: "VERIFIED",
          category: "document",
          fileName,
        },
      ],
      scoreBreakdown: [
        { label: "Evidence Provenance", score: 14, max: 15, note: "Traceable upload." },
        { label: "Consistency", score: 23, max: 25, note: "Declared values consistent." },
        { label: "Document Integrity", score: 14, max: 15, note: "Hash verified." },
        { label: "Cross-case Conflict", score: 15, max: 15, note: "No conflicts detected." },
        { label: "Completeness", score: 8, max: 10, note: "Primary evidence present." },
        { label: "AI Evidence Support", score: 8, max: 10, note: "AI recommendation supported." },
        { label: "Uncertainty / Challenge", score: 6, max: 10, note: "No active challenges." },
      ],
      policyGates: [
        { id: "G1", label: "Identity consistency", status: "PASSED", hard: false, detail: "Consistent identity records." },
        { id: "G2", label: "Required evidence", status: "PASSED", hard: false, detail: "Mandatory documents present." },
        { id: "G3", label: "Income consistency", status: "PASSED", hard: true, detail: "Declared income supported." },
        { id: "G4", label: "Critical conflict", status: "NOT_TRIGGERED", hard: true, detail: "No conflicts." },
      ],
      ai: {
        recommendation: "APPROVE",
        confidence: 92,
        supportingEvidence: ["EV-N01"],
        unsupportedClaims: [],
        missingEvidence: [],
        uncertainty: "No material uncertainty identified.",
        explanation: `Application for ${data.applicant} verified against submitted document ${fileName}. Key fields match application data.`,
        challenger: {
          risk: "LOW",
          statement: "No material risk identified in initial analysis.",
          evidenceIds: [],
          question: "What could make this recommendation unsafe?",
          answer: "All core criteria met.",
        },
        model: "Gemma 4 12B",
        promptVersion: "v1.3",
        analysisTime: "1.8s",
        status: "Validated",
      },
      documents: [
        {
          id: "D-N01",
          fileName,
          documentType: docType,
          fileSize: "450 KB",
          hash: Math.random().toString(36).substring(2, 8) + "…",
          status: "Verified",
          stage: "Verified",
          progress: 100,
        },
      ],
      audit: [
        { time: now, actor: "R. Iyer", action: "Case created", kind: "system" },
        { time: now, actor: "System", action: `${fileName} uploaded & parsed`, detail: "Document hash recorded", kind: "system" },
        { time: now, actor: "Gemma 4 12B", action: "AI recommendation generated", detail: "APPROVE · confidence 92%", modelVersion: "Gemma 4 12B · v1.3", kind: "ai" },
        { time: now, actor: "Policy Engine", action: "Policy gates evaluated", detail: "All gates PASSED", policyVersion: "POL-2026-09", kind: "policy" },
      ],
    }

    setCases((prev) => [newCase, ...prev])
    return newCase
  }

  return (
    <CaseContext.Provider
      value={{
        cases,
        getCase,
        updateCaseStatus,
        resolveFinding,
        assignReviewer,
        uploadDocument,
        runVerification,
        runAiAnalysis,
        createCase,
      }}
    >
      {children}
    </CaseContext.Provider>
  )
}

export function useCases() {
  const context = useContext(CaseContext)
  if (!context) {
    throw new Error("useCases must be used within a CaseProvider")
  }
  return context
}
