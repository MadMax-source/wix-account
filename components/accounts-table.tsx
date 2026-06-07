"use client"

import { AnimatePresence, motion } from "framer-motion"
import { Inbox, Play, Trash2 } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { type Account, STATUS_META } from "@/lib/types"

export function AccountsTable({
  accounts,
  onRun,
  onRemove,
  onClear,
}: {
  accounts: Account[]
  onRun: () => void
  onRemove: (id: string) => void
  onClear: () => void
}) {
  const hasQueued = accounts.some((a) =>
    ["queued", "failed"].includes(a.status),
  )

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0">
        <CardTitle className="text-base">Accounts</CardTitle>
        <div className="flex items-center gap-2">
          <Button
            size="sm"
            onClick={onRun}
            disabled={!hasQueued}
            className="gap-2"
          >
            <Play className="size-4" />
            Run queue
          </Button>
          <Button
            size="sm"
            variant="outline"
            onClick={onClear}
            disabled={!accounts.length}
            className="gap-2 bg-transparent"
          >
            <Trash2 className="size-4" />
            <span className="hidden sm:inline">Clear</span>
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        {accounts.length === 0 ? (
          <div className="flex flex-col items-center gap-3 py-14 text-center">
            <span className="flex size-12 items-center justify-center rounded-full bg-secondary">
              <Inbox className="size-6 text-muted-foreground" />
            </span>
            <p className="text-sm font-medium">No accounts queued yet</p>
            <p className="max-w-xs text-xs text-muted-foreground">
              Add a registration on the left, then hit{" "}
              <span className="font-medium text-foreground">Run queue</span> to
              start the simulated automation.
            </p>
          </div>
        ) : (
          <div className="flex flex-col gap-2">
            <AnimatePresence initial={false}>
              {accounts.map((account) => {
                const meta = STATUS_META[account.status]
                const active = ["filling", "submitting", "verifying"].includes(
                  account.status,
                )
                return (
                  <motion.div
                    key={account.id}
                    layout
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.25 }}
                    className="rounded-lg border border-border p-3"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium">
                          {account.fullName}
                        </p>
                        <p className="truncate text-xs text-muted-foreground">
                          {account.email}
                        </p>
                      </div>
                      <div className="flex shrink-0 items-center gap-2">
                        <Badge
                          variant="secondary"
                          className={`border-0 ${meta.tone}`}
                        >
                          {meta.label}
                        </Badge>
                        <Button
                          size="icon"
                          variant="ghost"
                          className="size-8 text-muted-foreground hover:text-destructive"
                          onClick={() => onRemove(account.id)}
                          aria-label={`Remove ${account.email}`}
                        >
                          <Trash2 className="size-4" />
                        </Button>
                      </div>
                    </div>
                    {(active || account.progress > 0) &&
                      account.status !== "completed" &&
                      account.status !== "failed" && (
                        <Progress
                          value={account.progress}
                          className="mt-3 h-1.5"
                        />
                      )}
                  </motion.div>
                )
              })}
            </AnimatePresence>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
