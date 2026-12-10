"use client"

import { useMemo } from "react"
import {
  ReactFlow,
  Background,
  Controls,
  type Node,
  type Edge,
  Handle,
  Position,
  MarkerType,
} from "@xyflow/react"
import {
  User,
  FileText,
  Building2,
  Phone,
  Landmark,
  type LucideIcon,
} from "lucide-react"
import { cn } from "@/lib/utils"

type NodeData = {
  label: string
  sub?: string
  icon: keyof typeof ICONS
  tone: "applicant" | "document" | "entity" | "conflict"
}

const ICONS: Record<string, LucideIcon> = {
  user: User,
  file: FileText,
  building: Building2,
  phone: Phone,
  bank: Landmark,
}

const TONE = {
  applicant: "border-primary/40 bg-secondary",
  document: "border-border bg-card",
  entity: "border-border bg-card",
  conflict: "border-human-review/50 bg-human-review-bg",
} as const

const ICON_TONE = {
  applicant: "bg-primary text-primary-foreground",
  document: "bg-secondary text-slate-deep",
  entity: "bg-secondary text-slate-deep",
  conflict: "bg-human-review text-white",
} as const

function EntityNode({ data }: { data: NodeData }) {
  const Icon = ICONS[data.icon]
  return (
    <div className={cn("flex w-48 items-center gap-2.5 rounded-lg border px-3 py-2.5 shadow-sm", TONE[data.tone])}>
      <Handle type="target" position={Position.Left} className="!size-1.5 !border-0 !bg-muted-foreground" />
      <span className={cn("flex size-8 shrink-0 items-center justify-center rounded-md", ICON_TONE[data.tone])}>
        <Icon className="size-4" aria-hidden />
      </span>
      <div className="min-w-0">
        <div className="truncate text-sm font-semibold text-navy">{data.label}</div>
        {data.sub && <div className="truncate text-[11px] text-muted-foreground">{data.sub}</div>}
      </div>
      <Handle type="source" position={Position.Right} className="!size-1.5 !border-0 !bg-muted-foreground" />
    </div>
  )
}

const nodeTypes = { entity: EntityNode }

export function EntityGraph() {
  const nodes: Node<NodeData>[] = useMemo(
    () => [
      { id: "applicant", type: "entity", position: { x: 40, y: 220 }, data: { label: "Neha Sharma", sub: "Applicant · TX-2026-00125", icon: "user", tone: "applicant" } },
      { id: "salary", type: "entity", position: { x: 340, y: 40 }, data: { label: "Salary Slip", sub: "₹80,000 declared", icon: "file", tone: "document" } },
      { id: "bank", type: "entity", position: { x: 340, y: 150 }, data: { label: "Bank Statement", sub: "₹42,000 credited", icon: "file", tone: "document" } },
      { id: "kyc", type: "entity", position: { x: 340, y: 260 }, data: { label: "KYC Document", sub: "Identity verified", icon: "file", tone: "document" } },
      { id: "emp-abc", type: "entity", position: { x: 660, y: 110 }, data: { label: "ABC Technologies", sub: "On application", icon: "building", tone: "entity" } },
      { id: "emp-xyz", type: "entity", position: { x: 660, y: 210 }, data: { label: "XYZ Solutions", sub: "On salary slip", icon: "building", tone: "conflict" } },
      { id: "phone", type: "entity", position: { x: 340, y: 370 }, data: { label: "+91 98•••• ••21", sub: "Shared attribute", icon: "phone", tone: "conflict" } },
      { id: "linked", type: "entity", position: { x: 660, y: 370 }, data: { label: "Linked applicant", sub: "TX-2026-00131", icon: "user", tone: "conflict" } },
    ],
    [],
  )

  const edges: Edge[] = useMemo(
    () => [
      edge("e1", "applicant", "salary", "declares"),
      edge("e2", "applicant", "bank", "holds"),
      edge("e3", "applicant", "kyc", "verified", true),
      edge("e4", "salary", "emp-xyz", "employer", false, true),
      edge("e5", "applicant", "emp-abc", "declares employer"),
      edge("e6", "applicant", "phone", "phone"),
      edge("e7", "phone", "linked", "also used by", false, true),
      edge("e8", "salary", "bank", "income conflict", false, true),
    ],
    [],
  )

  return (
    <div className="h-[560px] w-full overflow-hidden rounded-lg border border-border bg-card">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        nodeTypes={nodeTypes}
        fitView
        fitViewOptions={{ padding: 0.15 }}
        proOptions={{ hideAttribution: true }}
        nodesDraggable
        minZoom={0.5}
        maxZoom={1.5}
      >
        <Background color="#d9e2ec" gap={20} />
        <Controls showInteractive={false} />
      </ReactFlow>
    </div>
  )
}

function edge(
  id: string,
  source: string,
  target: string,
  label: string,
  verified = false,
  conflict = false,
): Edge {
  const color = conflict ? "#b42318" : verified ? "#1f7a4d" : "#627d98"
  return {
    id,
    source,
    target,
    label,
    animated: conflict,
    style: { stroke: color, strokeWidth: conflict ? 2 : 1.5 },
    labelStyle: { fill: color, fontSize: 11, fontWeight: 600 },
    labelBgStyle: { fill: "#ffffff", fillOpacity: 0.9 },
    labelBgPadding: [4, 2],
    labelBgBorderRadius: 4,
    markerEnd: { type: MarkerType.ArrowClosed, color, width: 16, height: 16 },
  }
}
