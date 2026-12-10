"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { ArrowLeft, Upload, ShieldCheck, Loader2, FileText, CheckCircle2 } from "lucide-react"
import { toast } from "sonner"
import { PageHeader } from "@/components/trust/page-header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useCases } from "@/lib/case-context"

export default function CreateCasePage() {
  const router = useRouter()
  const { createCase } = useCases()

  const [applicant, setApplicant] = useState("Vikram Patel")
  const [decisionType, setDecisionType] = useState("Personal Loan")
  const [requestedAmount, setRequestedAmount] = useState("₹6,50,000")
  const [declaredIncome, setDeclaredIncome] = useState("₹85,000 / month")
  const [employer, setEmployer] = useState("Apex Software Systems")
  const [phone, setPhone] = useState("+91 98765 43210")
  const [email, setEmail] = useState("vikram.patel@mail.com")
  const [documentType, setDocumentType] = useState("Salary Slip")
  const [fileName, setFileName] = useState("salary_slip_vikram.pdf")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [stepText, setStepText] = useState("")

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!applicant.trim() || !requestedAmount.trim()) {
      toast.error("Please fill in applicant name and requested amount.")
      return
    }

    setIsSubmitting(true)
    setStepText("Uploading evidence document...")

    setTimeout(() => {
      setStepText("Running OCR and field extraction...")
    }, 800)

    setTimeout(() => {
      setStepText("Evaluating policy gates and integrity score...")
    }, 1600)

    setTimeout(() => {
      const newCase = createCase({
        applicant,
        decisionType,
        requestedAmount,
        declaredIncome,
        employer,
        phone,
        email,
        documentType,
        fileName,
      })

      toast.success(`Case ${newCase.id} created successfully!`)
      router.push(`/cases/${newCase.id}`)
    }, 2400)
  }

  function handlePresetSelect(name: string, type: string, amount: string, income: string, emp: string) {
    setApplicant(name)
    setDecisionType(type)
    setRequestedAmount(amount)
    setDeclaredIncome(income)
    setEmployer(emp)
    setFileName(`${name.toLowerCase().replace(/ /g, "_")}_doc.pdf`)
  }

  return (
    <div>
      <Button asChild variant="ghost" size="sm" className="mb-3 -ml-2 text-muted-foreground">
        <Link href="/cases">
          <ArrowLeft data-icon="inline-start" />
          Back to cases
        </Link>
      </Button>

      <PageHeader
        title="Create New Banking Case"
        subtitle="Ingest applicant information and evidence to evaluate decision integrity."
      />

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Applicant & Decision Details</CardTitle>
              <CardDescription>Enter details derived from banking application form.</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="flex flex-col gap-1.5">
                    <Label htmlFor="applicant">Applicant Full Name</Label>
                    <Input
                      id="applicant"
                      value={applicant}
                      onChange={(e) => setApplicant(e.target.value)}
                      placeholder="e.g. Vikram Patel"
                      required
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <Label htmlFor="decisionType">Decision Type</Label>
                    <Select value={decisionType} onValueChange={(val) => val && setDecisionType(val)}>
                      <SelectTrigger id="decisionType">
                        <SelectValue placeholder="Select type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Personal Loan">Personal Loan</SelectItem>
                        <SelectItem value="Home Loan">Home Loan</SelectItem>
                        <SelectItem value="Auto Loan">Auto Loan</SelectItem>
                        <SelectItem value="Credit Line">Credit Line</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="flex flex-col gap-1.5">
                    <Label htmlFor="requestedAmount">Requested Amount</Label>
                    <Input
                      id="requestedAmount"
                      value={requestedAmount}
                      onChange={(e) => setRequestedAmount(e.target.value)}
                      placeholder="e.g. ₹5,00,000"
                      required
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <Label htmlFor="declaredIncome">Declared Monthly Income</Label>
                    <Input
                      id="declaredIncome"
                      value={declaredIncome}
                      onChange={(e) => setDeclaredIncome(e.target.value)}
                      placeholder="e.g. ₹80,000 / month"
                      required
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-3">
                  <div className="flex flex-col gap-1.5">
                    <Label htmlFor="employer">Employer</Label>
                    <Input
                      id="employer"
                      value={employer}
                      onChange={(e) => setEmployer(e.target.value)}
                      placeholder="e.g. Apex Systems"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input
                      id="phone"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98765 00000"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="applicant@mail.com"
                    />
                  </div>
                </div>

                <div className="border-t border-border pt-4">
                  <h3 className="mb-3 text-sm font-semibold text-navy">Primary Evidence Document</h3>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="flex flex-col gap-1.5">
                      <Label htmlFor="documentType">Document Type</Label>
                      <Select value={documentType} onValueChange={(val) => val && setDocumentType(val)}>
                        <SelectTrigger id="documentType">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Salary Slip">Salary Slip</SelectItem>
                          <SelectItem value="Bank Statement">Bank Statement</SelectItem>
                          <SelectItem value="KYC Document">KYC Document</SelectItem>
                          <SelectItem value="Employment Proof">Employment Proof</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <Label htmlFor="fileName">Uploaded File Name</Label>
                      <Input
                        id="fileName"
                        value={fileName}
                        onChange={(e) => setFileName(e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="mt-4 flex cursor-pointer flex-col items-center justify-center rounded-lg border border-dashed border-border bg-secondary/30 p-6 transition-colors hover:bg-secondary/60">
                    <Upload className="size-6 text-muted-foreground" aria-hidden />
                    <p className="mt-2 text-sm font-medium text-navy">Drag & drop evidence file or click to browse</p>
                    <p className="text-xs text-muted-foreground">PDF, PNG, JPG up to 10MB (Simulated encrypted ingestion)</p>
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-border pt-4">
                  <div className="text-xs text-muted-foreground">
                    {isSubmitting && (
                      <span className="flex items-center gap-2 text-primary font-medium">
                        <Loader2 className="size-4 animate-spin" />
                        {stepText}
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    <Button variant="outline" type="button" onClick={() => router.back()} disabled={isSubmitting}>
                      Cancel
                    </Button>
                    <Button type="submit" disabled={isSubmitting}>
                      {isSubmitting ? (
                        <>
                          <Loader2 className="size-4 animate-spin" data-icon="inline-start" />
                          Processing Case...
                        </>
                      ) : (
                        <>
                          <ShieldCheck data-icon="inline-start" />
                          Create & Ingest Case
                        </>
                      )}
                    </Button>
                  </div>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>

        <div className="flex flex-col gap-4 lg:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Demo Presets</CardTitle>
              <CardDescription>Click to autofill realistic Indian banking demo data.</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-2">
              <Button
                variant="outline"
                size="sm"
                className="justify-start text-left"
                onClick={() => handlePresetSelect("Vikram Patel", "Personal Loan", "₹6,50,000", "₹85,000 / month", "Apex Software")}
              >
                <FileText className="size-4 text-primary" data-icon="inline-start" />
                <span className="truncate">Vikram Patel · Personal Loan (Clean)</span>
              </Button>

              <Button
                variant="outline"
                size="sm"
                className="justify-start text-left"
                onClick={() => handlePresetSelect("Pooja Deshmukh", "Home Loan", "₹25,00,000", "₹1,40,000 / month", "Global Finance")}
              >
                <FileText className="size-4 text-verify" data-icon="inline-start" />
                <span className="truncate">Pooja Deshmukh · Home Loan (Verify)</span>
              </Button>

              <Button
                variant="outline"
                size="sm"
                className="justify-start text-left"
                onClick={() => handlePresetSelect("Suresh Kumar", "Credit Line", "₹10,00,000", "₹1,10,000 / month", "Unverified Org")}
              >
                <FileText className="size-4 text-human-review" data-icon="inline-start" />
                <span className="truncate">Suresh Kumar · Credit Line (Risk)</span>
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <CheckCircle2 className="size-4 text-fast-track" />
                What happens on creation?
              </CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-2.5 text-xs text-muted-foreground">
              <p>1. Document is assigned a cryptographic SHA-256 hash on ingestion.</p>
              <p>2. OCR engine extracts structured key-value pairs for income, identity & employer.</p>
              <p>3. Policy Engine runs hard & soft policy gate checks against extracted evidence.</p>
              <p>4. Gemma 4 12B model synthesizes evidence and generates recommendation with confidence score.</p>
              <p>5. Audit trail records initial state for full lineage tracking.</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
