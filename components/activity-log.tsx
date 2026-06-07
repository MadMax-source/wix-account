"use client"

import { AnimatePresence, motion } from "framer-motion"
import { Terminal } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import type { LogEntry } from "@/lib/types"

const LEVEL_COLOR: Record<LogEntry["level"], string> = {
  info: "text-muted-foreground",
  success: "text-emerald-400",
  warning: "text-amber-400",
  error: "text-destructive",
}

function formatTime(ts: number) {
  return new Date(ts).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  })
}

export function ActivityLog({ logs }: { logs: LogEntry[] }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-base">
          <Terminal className="size-4 text-primary" />
          Activity log
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-64 overflow-y-auto rounded-lg bg-secondary/50 p-3 font-mono text-xs">
          {logs.length === 0 ? (
            <p className="text-muted-foreground">
              Waiting for activity&hellip;
            </p>
          ) : (
            <AnimatePresence initial={false}>
              {logs.map((log) => (
                <motion.div
                  key={log.id}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="flex gap-2 py-0.5 leading-relaxed"
                >
                  <span className="shrink-0 text-muted-foreground/70">
                    {formatTime(log.timestamp)}
                  </span>
                  <span className={`shrink-0 ${LEVEL_COLOR[log.level]}`}>
                    {log.level === "success"
                      ? "✓"
                      : log.level === "error"
                        ? "✗"
                        : log.level === "warning"
                          ? "!"
                          : "›"}
                  </span>
                  <span className="text-foreground/90">{log.message}</span>
                </motion.div>
              ))}
            </AnimatePresence>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
