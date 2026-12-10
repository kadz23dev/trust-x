import { FileText, Lock } from "lucide-react"
import { cn } from "@/lib/utils"
import type { UploadedDoc } from "@/lib/mock-data"

const STATUS = {
  Verified: "text-fast-track bg-fast-track-bg",
  Processing: "text-verify bg-verify-bg",
  Uploaded: "text-slate-deep bg-secondary",
  Flagged: "text-human-review bg-human-review-bg",
} as const

export function DocumentList({ documents }: { documents: UploadedDoc[] }) {
  return (
    <ul className="flex flex-col gap-2">
      {documents.map((d) => (
        <li key={d.id} className="rounded-lg border border-border bg-card p-3">
          <div className="flex items-center gap-3">
            <span className="flex size-9 shrink-0 items-center justify-center rounded-md bg-secondary text-slate-deep">
              <FileText className="size-4" aria-hidden />
            </span>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <span className="truncate text-sm font-medium text-navy">{d.fileName}</span>
                <span className={cn("rounded px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide", STATUS[d.status])}>
                  {d.status}
                </span>
              </div>
              <div className="mt-0.5 flex flex-wrap items-center gap-x-2 text-[11px] text-muted-foreground">
                <span>{d.documentType}</span>
                <span aria-hidden>·</span>
                <span>{d.fileSize}</span>
                <span aria-hidden>·</span>
                <span className="inline-flex items-center gap-1">
                  <Lock className="size-2.5" aria-hidden />
                  <span className="font-mono">{d.hash}</span>
                </span>
              </div>
            </div>
          </div>
          {d.status === "Processing" && (
            <div className="mt-2.5 flex items-center gap-2">
              <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-border" aria-hidden>
                <div className="h-full rounded-full bg-verify" style={{ width: `${d.progress}%` }} />
              </div>
              <span className="text-[11px] tabular-nums text-muted-foreground">{d.stage} · {d.progress}%</span>
            </div>
          )}
        </li>
      ))}
    </ul>
  )
}
