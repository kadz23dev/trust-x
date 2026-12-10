import { cn } from "@/lib/utils"
import type { ScoreComponent } from "@/lib/mock-data"

export function ScoreBreakdown({ components }: { components: ScoreComponent[] }) {
  return (
    <ul className="flex flex-col gap-4">
      {components.map((comp) => {
        const pct = (comp.score / comp.max) * 100
        const tone =
          pct >= 80 ? "bg-fast-track" : pct >= 50 ? "bg-verify" : "bg-human-review"
        return (
          <li key={comp.label} className="flex flex-col gap-1.5">
            <div className="flex items-baseline justify-between gap-2">
              <span className="text-sm font-medium text-navy">{comp.label}</span>
              <span className="text-sm tabular-nums text-muted-foreground">
                {comp.score}
                <span className="text-muted-foreground/60">/{comp.max}</span>
              </span>
            </div>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-border" aria-hidden>
              <div className={cn("h-full rounded-full", tone)} style={{ width: `${pct}%` }} />
            </div>
            <p className="text-xs text-muted-foreground text-pretty">{comp.note}</p>
          </li>
        )
      })}
    </ul>
  )
}
