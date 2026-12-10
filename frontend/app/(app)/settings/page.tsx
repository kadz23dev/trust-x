"use client"

import { useState } from "react"
import { Shield, Brain, Sliders, Save, CheckCircle2, RefreshCw } from "lucide-react"
import { toast } from "sonner"
import { PageHeader } from "@/components/trust/page-header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"

export default function SettingsPage() {
  const [fastTrackScore, setFastTrackScore] = useState("80")
  const [incomeVariance, setIncomeVariance] = useState("15")
  const [hardGateStrictness, setHardGateStrictness] = useState(true)

  const [aiModel, setAiModel] = useState("Gemma 4 12B")
  const [adversarialActive, setAdversarialActive] = useState(true)
  const [promptVersion, setPromptVersion] = useState("v1.3")

  const [hashLogging, setHashLogging] = useState(true)
  const [auditRetention, setAuditRetention] = useState("7 Years")
  const [defaultReviewer, setDefaultReviewer] = useState("R. Iyer")

  const [isSaving, setIsSaving] = useState(false)

  function handleSave() {
    setIsSaving(true)
    setTimeout(() => {
      setIsSaving(false)
      toast.success("System integrity settings updated successfully!")
    }, 800)
  }

  function handleReset() {
    setFastTrackScore("80")
    setIncomeVariance("15")
    setHardGateStrictness(true)
    setAiModel("Gemma 4 12B")
    setAdversarialActive(true)
    setPromptVersion("v1.3")
    toast.info("Settings reset to default baseline configuration.")
  }

  return (
    <div>
      <PageHeader
        title="System Settings"
        subtitle="Configure decision integrity thresholds, policy gate enforcement, and AI model parameters."
        actions={
          <div className="flex items-center gap-2">
            <Button variant="outline" onClick={handleReset}>
              <RefreshCw data-icon="inline-start" className="size-4" />
              Reset Defaults
            </Button>
            <Button onClick={handleSave} disabled={isSaving}>
              <Save data-icon="inline-start" className="size-4" />
              {isSaving ? "Saving..." : "Save Settings"}
            </Button>
          </div>
        }
      />

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Policy & Decision Thresholds */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Shield className="size-4 text-primary" aria-hidden />
              Policy Gate & Integrity Thresholds
            </CardTitle>
            <CardDescription>Set strict criteria required for fast-track progression vs human review.</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="fastTrackScore">Fast Track Minimum Integrity Score</Label>
              <Input
                id="fastTrackScore"
                type="number"
                value={fastTrackScore}
                onChange={(e) => setFastTrackScore(e.target.value)}
              />
              <p className="text-xs text-muted-foreground">Cases scoring below this threshold require human verification.</p>
            </div>

            <div className="flex flex-col gap-1.5">
              <Label htmlFor="incomeVariance">Income Variance Warning Threshold (%)</Label>
              <Input
                id="incomeVariance"
                type="number"
                value={incomeVariance}
                onChange={(e) => setIncomeVariance(e.target.value)}
              />
              <p className="text-xs text-muted-foreground">Discrepancies above this percentage trigger a warning finding.</p>
            </div>

            <div className="flex items-center justify-between rounded-lg border border-border bg-secondary/30 p-3">
              <div>
                <div className="text-sm font-semibold text-navy">Hard Gate Strict Enforcement</div>
                <div className="text-xs text-muted-foreground">Block all automated progression if any hard gate is triggered</div>
              </div>
              <Switch checked={hardGateStrictness} onCheckedChange={setHardGateStrictness} />
            </div>
          </CardContent>
        </Card>

        {/* AI Model Parameters */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Brain className="size-4 text-primary" aria-hidden />
              AI Model & Adversarial Settings
            </CardTitle>
            <CardDescription>Manage AI reasoning engines and challenger verification.</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="aiModel">Primary Reasoning Engine</Label>
              <Select value={aiModel} onValueChange={(val) => val && setAiModel(val)}>
                <SelectTrigger id="aiModel">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Gemma 4 12B">Gemma 4 12B (Default)</SelectItem>
                  <SelectItem value="Gemma 4 27B">Gemma 4 27B (High Precision)</SelectItem>
                  <SelectItem value="Claude 3.5 Sonnet">Claude 3.5 Sonnet</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex flex-col gap-1.5">
              <Label htmlFor="promptVersion">Prompt Template Version</Label>
              <Input
                id="promptVersion"
                value={promptVersion}
                onChange={(e) => setPromptVersion(e.target.value)}
              />
            </div>

            <div className="flex items-center justify-between rounded-lg border border-border bg-secondary/30 p-3">
              <div>
                <div className="text-sm font-semibold text-navy">Adversarial Challenger Evaluation</div>
                <div className="text-xs text-muted-foreground">Run dual-model challenge step to detect ungrounded claims</div>
              </div>
              <Switch checked={adversarialActive} onCheckedChange={setAdversarialActive} />
            </div>
          </CardContent>
        </Card>

        {/* Reviewer Routing & Compliance */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Sliders className="size-4 text-primary" aria-hidden />
              Audit Lineage & Reviewer Routing
            </CardTitle>
            <CardDescription>Configure tamper-evident logging and default reviewer assignments.</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4 sm:grid-cols-3">
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="defaultReviewer">Default Queue Reviewer</Label>
              <Select value={defaultReviewer} onValueChange={(val) => val && setDefaultReviewer(val)}>
                <SelectTrigger id="defaultReviewer">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="R. Iyer">R. Iyer (Senior Credit Analyst)</SelectItem>
                  <SelectItem value="S. Nair">S. Nair (Compliance Manager)</SelectItem>
                  <SelectItem value="A. Bose">A. Bose (Risk Lead)</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex flex-col gap-1.5">
              <Label htmlFor="auditRetention">Audit Trail Retention</Label>
              <Select value={auditRetention} onValueChange={(val) => val && setAuditRetention(val)}>
                <SelectTrigger id="auditRetention">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="3 Years">3 Years</SelectItem>
                  <SelectItem value="7 Years">7 Years (Regulatory Requirement)</SelectItem>
                  <SelectItem value="10 Years">10 Years</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex items-center justify-between rounded-lg border border-border bg-secondary/30 p-3">
              <div>
                <div className="text-xs font-semibold text-navy">SHA-256 Hash Verification</div>
                <div className="text-[11px] text-muted-foreground">Record document hash in audit log on upload</div>
              </div>
              <Switch checked={hashLogging} onCheckedChange={setHashLogging} />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
