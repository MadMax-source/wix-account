"use client"

import { motion } from "framer-motion"
import { CheckCircle2, Clock, Loader2, XCircle } from "lucide-react"
import { Card } from "@/components/ui/card"
import type { Account } from "@/lib/types"

export function StatsOverview({ accounts }: { accounts: Account[] }) {
  const completed = accounts.filter((a) => a.status === "completed").length
  const failed = accounts.filter((a) => a.status === "failed").length
  const inProgress = accounts.filter((a) =>
    ["filling", "submitting", "verifying"].includes(a.status),
  ).length
  const queued = accounts.filter((a) => a.status === "queued").length

  const stats = [
    {
      label: "Completed",
      value: completed,
      icon: CheckCircle2,
      tone: "text-emerald-400",
      bg: "bg-emerald-400/10",
    },
    {
      label: "In progress",
      value: inProgress,
      icon: Loader2,
      tone: "text-primary",
      bg: "bg-primary/10",
      spin: inProgress > 0,
    },
    {
      label: "Queued",
      value: queued,
      icon: Clock,
      tone: "text-amber-400",
      bg: "bg-amber-400/10",
    },
    {
      label: "Failed",
      value: failed,
      icon: XCircle,
      tone: "text-destructive",
      bg: "bg-destructive/10",
    },
  ]

  return (
    <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
      {stats.map((stat, i) => (
        <motion.div
          key={stat.label}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: i * 0.06 }}
        >
          <Card className="flex items-center gap-3 p-4 transition-colors hover:border-primary/40">
            <span
              className={`flex size-10 shrink-0 items-center justify-center rounded-lg ${stat.bg}`}
            >
              <stat.icon
                className={`size-5 ${stat.tone} ${stat.spin ? "animate-spin" : ""}`}
              />
            </span>
            <div className="leading-tight">
              <p className="text-2xl font-semibold tabular-nums">{stat.value}</p>
              <p className="text-xs text-muted-foreground">{stat.label}</p>
            </div>
          </Card>
        </motion.div>
      ))}
    </div>
  )
}
