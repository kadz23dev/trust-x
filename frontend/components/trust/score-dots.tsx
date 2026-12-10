import { cn } from "@/lib/utils"
import { routeFromScore } from "@/lib/mock-data"

const TONE = {
  FAST_TRACK: "text-fast-track",
  VERIFY: "text-verify",
  HUMAN_REVIEW: "text-human-review",
} as const

const BAR = {
  FAST_TRACK: "bg-fast-track",
  VERIFY: "bg-verify",
  HUMAN_REVIEW: "bg-human-review",
} as const

export function ScoreDots({ score }: { score: number }) {
  const route = routeFromScore(score)
  return (
    <div className="flex items-center gap-2">
      <span className={cn("w-7 text-sm font-semibold tabular-nums", TONE[route])}>{score}</span>
      <span className="hidden h-1.5 w-16 overflow-hidden rounded-full bg-border sm:block" aria-hidden>
        <span className={cn("block h-full rounded-full", BAR[route])} style={{ width: `${score}%` }} />
      </span>
    </div>
  )
}
