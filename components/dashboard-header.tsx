"use client"

import { motion } from "framer-motion"
import { Bot, Code2 } from "lucide-react"
import { Button } from "@/components/ui/button"

export function DashboardHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-border/60 bg-background/70 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 md:px-6">
        <motion.div
          initial={{ opacity: 0, x: -12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4 }}
          className="flex items-center gap-3"
        >
          <span className="flex size-9 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-[0_0_20px_-2px_var(--primary)]">
            <Bot className="size-5" />
          </span>
          <div className="leading-tight">
            <p className="text-sm font-semibold tracking-tight">AutoEnroll</p>
            <p className="text-xs text-muted-foreground">
              Registration automation console
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4 }}
          className="flex items-center gap-2"
        >
          <span className="hidden items-center gap-2 rounded-full border border-border px-3 py-1 text-xs text-muted-foreground sm:flex">
            <span className="size-2 animate-pulse rounded-full bg-emerald-400" />
            Demo mode
          </span>
          <Button variant="outline" size="sm" className="gap-2 bg-transparent">
            <Code2 className="size-4" />
            <span className="hidden sm:inline">Source</span>
          </Button>
        </motion.div>
      </div>
    </header>
  )
}
