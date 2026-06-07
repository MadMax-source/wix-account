"use client"

import { useCallback, useRef, useState } from "react"
import { AccountForm, type NewAccountInput } from "@/components/account-form"
import { AccountsTable } from "@/components/accounts-table"
import { ActivityLog } from "@/components/activity-log"
import { DashboardHeader } from "@/components/dashboard-header"
import { StatsOverview } from "@/components/stats-overview"
import { type Account, type AccountStatus, type LogEntry } from "@/lib/types"

const uid = () =>
  `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 8)}`

const delay = (ms: number) => new Promise((r) => setTimeout(r, ms))

export default function Page() {
  const [accounts, setAccounts] = useState<Account[]>([])
  const [logs, setLogs] = useState<LogEntry[]>([])
  const runningRef = useRef(false)

  const addLog = useCallback(
    (
      account: Pick<Account, "id" | "email">,
      message: string,
      level: LogEntry["level"] = "info",
    ) => {
      setLogs((prev) => [
        {
          id: uid(),
          accountId: account.id,
          email: account.email,
          message,
          level,
          timestamp: Date.now(),
        },
        ...prev,
      ])
    },
    [],
  )

  const patchAccount = useCallback(
    (id: string, patch: Partial<Account>) => {
      setAccounts((prev) =>
        prev.map((a) => (a.id === id ? { ...a, ...patch } : a)),
      )
    },
    [],
  )

  const handleCreate = useCallback(
    (inputs: NewAccountInput[]) => {
      const newOnes: Account[] = inputs.map((input) => ({
        id: uid(),
        fullName: input.fullName,
        email: input.email,
        password: input.password || "auto-generated",
        status: "queued" as AccountStatus,
        progress: 0,
        createdAt: Date.now(),
      }))
      setAccounts((prev) => [...newOnes, ...prev])
      newOnes.forEach((a) =>
        addLog(a, `Queued registration for ${a.email}`, "info"),
      )
    },
    [addLog],
  )

  const handleRemove = useCallback((id: string) => {
    setAccounts((prev) => prev.filter((a) => a.id !== id))
  }, [])

  const handleClear = useCallback(() => {
    setAccounts([])
    setLogs([])
  }, [])

  const runQueue = useCallback(async () => {
    if (runningRef.current) return
    runningRef.current = true

    // snapshot pending accounts in display order (oldest first)
    const pending = [...accounts]
      .filter((a) => ["queued", "failed"].includes(a.status))
      .sort((a, b) => a.createdAt - b.createdAt)

    for (const account of pending) {
      const stages: { status: AccountStatus; label: string; to: number }[] = [
        { status: "filling", label: "Opening signup page & filling form", to: 35 },
        { status: "submitting", label: "Submitting registration form", to: 65 },
        { status: "verifying", label: "Checking inbox for verification link", to: 90 },
      ]

      for (const stage of stages) {
        patchAccount(account.id, { status: stage.status })
        addLog(account, `${stage.label} — ${account.email}`, "info")
        await delay(550 + Math.random() * 500)
        patchAccount(account.id, { progress: stage.to })
      }

      // ~12% simulated failure rate
      if (Math.random() < 0.12) {
        patchAccount(account.id, { status: "failed", progress: 0 })
        addLog(
          account,
          `Failed: verification timed out for ${account.email}`,
          "error",
        )
      } else {
        patchAccount(account.id, { status: "completed", progress: 100 })
        addLog(account, `Account created successfully: ${account.email}`, "success")
      }
      await delay(250)
    }

    runningRef.current = false
  }, [accounts, addLog, patchAccount])

  return (
    <main className="app-backdrop relative min-h-screen">
      <div
        aria-hidden
        className="app-grid pointer-events-none absolute inset-0"
      />
      <div className="relative">
        <DashboardHeader />

      <div className="mx-auto max-w-6xl px-4 py-6 md:px-6 md:py-8">
        <div className="mb-6">
          <h1 className="text-balance text-2xl font-semibold tracking-tight">
            Registration automation console
          </h1>
          <p className="mt-1 max-w-2xl text-pretty text-sm leading-relaxed text-muted-foreground">
            Queue accounts, run the simulated signup flow, and watch each step —
            form fill, submit, and email verification — stream into the activity
            log. This is a frontend demo; no real accounts are created.
          </p>
        </div>

        <div className="mb-6">
          <StatsOverview accounts={accounts} />
        </div>

        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]">
          <div className="flex flex-col gap-6">
            <AccountForm onCreate={handleCreate} />
            <ActivityLog logs={logs} />
          </div>
          <AccountsTable
            accounts={accounts}
            onRun={runQueue}
            onRemove={handleRemove}
            onClear={handleClear}
          />
        </div>
      </div>
      </div>
    </main>
  )
}
