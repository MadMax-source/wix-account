export type AccountStatus =
  | "queued"
  | "filling"
  | "submitting"
  | "verifying"
  | "completed"
  | "failed"

export interface Account {
  id: string
  fullName: string
  email: string
  password: string
  status: AccountStatus
  progress: number
  createdAt: number
  note?: string
}

export interface LogEntry {
  id: string
  accountId: string
  email: string
  message: string
  level: "info" | "success" | "warning" | "error"
  timestamp: number
}

export const STATUS_META: Record<
  AccountStatus,
  { label: string; tone: string }
> = {
  queued: { label: "Queued", tone: "bg-muted text-muted-foreground" },
  filling: { label: "Filling form", tone: "bg-primary/15 text-primary" },
  submitting: { label: "Submitting", tone: "bg-primary/15 text-primary" },
  verifying: { label: "Verifying email", tone: "bg-primary/15 text-primary" },
  completed: {
    label: "Completed",
    tone: "bg-emerald-500/15 text-emerald-400",
  },
  failed: { label: "Failed", tone: "bg-destructive/15 text-destructive" },
}
