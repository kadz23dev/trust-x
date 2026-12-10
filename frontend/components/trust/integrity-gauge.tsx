import { routeFromScore, ROUTE_META } from "@/lib/mock-data"
import { cn } from "@/lib/utils"

const STROKE = {
  FAST_TRACK: "var(--fast-track)",
  VERIFY: "var(--verify)",
  HUMAN_REVIEW: "var(--human-review)",
} as const

const TEXT = {
  FAST_TRACK: "text-fast-track",
  VERIFY: "text-verify",
  HUMAN_REVIEW: "text-human-review",
} as const

export function IntegrityGauge({
  score,
  size = 176,
}: {
  score: number
  size?: number
}) {
  const route = routeFromScore(score)
  const stroke = 12
  const r = (size - stroke) / 2
  const c = 2 * Math.PI * r
  const offset = c - (score / 100) * c

  return (
    <div className="flex flex-col items-center">
      <div className="relative" style={{ width: size, height: size }}>
        <svg width={size} height={size} className="-rotate-90" role="img" aria-label={`Integrity score ${score} of 100`}>
          <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--border)" strokeWidth={stroke} />
          <circle
            cx={size / 2}
            cy={size / 2}
            r={r}
            fill="none"
            stroke={STROKE[route]}
            strokeWidth={stroke}
            strokeLinecap="round"
            strokeDasharray={c}
            strokeDashoffset={offset}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className={cn("text-5xl font-semibold tabular-nums leading-none", TEXT[route])}>{score}</span>
          <span className="mt-1 text-xs font-medium uppercase tracking-widest text-muted-foreground">/ 100</span>
        </div>
      </div>
      <p className="mt-4 text-center text-sm font-semibold text-navy">{ROUTE_META[route].label}</p>
      <p className="mt-0.5 max-w-[220px] text-center text-xs text-muted-foreground text-pretty">
        {ROUTE_META[route].subtitle}
      </p>
    </div>
  )
}
