import { PageHeader } from "@/components/trust/page-header"
import { EntityGraph } from "@/components/trust/entity-graph"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const LEGEND = [
  { color: "bg-fast-track", label: "Verified relationship" },
  { color: "bg-muted-foreground", label: "Declared relationship" },
  { color: "bg-human-review", label: "Conflict or shared attribute" },
]

export default function GraphPage() {
  return (
    <div>
      <PageHeader
        title="Entity Relationship Graph"
        subtitle="Cross-case links between applicants, documents and shared attributes for TX-2026-00125."
      />

      <div className="grid gap-6 lg:grid-cols-4">
        <div className="lg:col-span-3">
          <EntityGraph />
          <div className="mt-3 flex flex-wrap gap-4">
            {LEGEND.map((l) => (
              <span key={l.label} className="flex items-center gap-2 text-xs text-muted-foreground">
                <span className={`h-0.5 w-5 rounded-full ${l.color}`} aria-hidden />
                {l.label}
              </span>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Detected links</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-3 text-sm">
              <div>
                <div className="font-medium text-human-review">Employer mismatch</div>
                <p className="text-xs text-muted-foreground text-pretty">Application lists ABC Technologies; salary slip lists XYZ Solutions.</p>
              </div>
              <div>
                <div className="font-medium text-human-review">Income conflict</div>
                <p className="text-xs text-muted-foreground text-pretty">Declared salary contradicts recurring bank deposits.</p>
              </div>
              <div>
                <div className="font-medium text-human-review">Shared phone number</div>
                <p className="text-xs text-muted-foreground text-pretty">Contact number also appears on linked case TX-2026-00131.</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Why this matters</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground text-pretty">
                Cross-case links surface coordinated or inconsistent applications that individual documents would not
                reveal. Shared attributes feed the cross-case conflict component of the integrity score.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
