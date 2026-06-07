"use client"

import type React from "react"
import { useState } from "react"
import { motion } from "framer-motion"
import { Plus, Sparkles, UserPlus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export interface NewAccountInput {
  fullName: string
  email: string
  password: string
}

const FIRST = ["Avery", "Jordan", "Riley", "Casey", "Morgan", "Quinn", "Skyler", "Reese"]
const LAST = ["Lane", "Cole", "Reed", "Hayes", "Brooks", "Wells", "Foster", "Pierce"]

function randomFrom<T>(arr: T[]) {
  return arr[Math.floor(Math.random() * arr.length)]
}

function generatePassword() {
  const chars = "abcdefghjkmnpqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789!@#$"
  return Array.from({ length: 14 }, () => randomFrom(chars.split(""))).join("")
}

export function AccountForm({
  onCreate,
}: {
  onCreate: (accounts: NewAccountInput[]) => void
}) {
  const [fullName, setFullName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [autoVerify, setAutoVerify] = useState(true)
  const [bulk, setBulk] = useState("")

  function handleSingle(e: React.FormEvent) {
    e.preventDefault()
    if (!email.trim()) return
    onCreate([{ fullName: fullName.trim() || "Unnamed User", email: email.trim(), password }])
    setFullName("")
    setEmail("")
    setPassword("")
  }

  function autofill() {
    const name = `${randomFrom(FIRST)} ${randomFrom(LAST)}`
    setFullName(name)
    setEmail(
      `${name.toLowerCase().replace(" ", ".")}${Math.floor(Math.random() * 900 + 100)}@example.com`,
    )
    setPassword(generatePassword())
  }

  function handleBulk(e: React.FormEvent) {
    e.preventDefault()
    const rows = bulk
      .split("\n")
      .map((r) => r.trim())
      .filter(Boolean)
    const parsed: NewAccountInput[] = rows.map((row) => {
      const [name, mail] = row.split(",").map((p) => p.trim())
      const email = mail || name
      return {
        fullName: mail ? name : "Unnamed User",
        email,
        password: generatePassword(),
      }
    })
    if (parsed.length) {
      onCreate(parsed)
      setBulk("")
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
    >
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <UserPlus className="size-4 text-primary" />
            New registration
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="single">
            <TabsList className="mb-4 grid w-full grid-cols-2">
              <TabsTrigger value="single">Single</TabsTrigger>
              <TabsTrigger value="bulk">Bulk</TabsTrigger>
            </TabsList>

            <TabsContent value="single">
              <form onSubmit={handleSingle} className="flex flex-col gap-4">
                <div className="flex flex-col gap-2">
                  <Label htmlFor="fullName">Full name</Label>
                  <Input
                    id="fullName"
                    placeholder="Jane Doe"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="jane@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <Label htmlFor="password">Password</Label>
                  <Input
                    id="password"
                    placeholder="Auto-generated if empty"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </div>

                <div className="flex items-center justify-between rounded-lg border border-border px-3 py-2.5">
                  <div className="leading-tight">
                    <p className="text-sm font-medium">Auto email verification</p>
                    <p className="text-xs text-muted-foreground">
                      Simulate confirming the verification link
                    </p>
                  </div>
                  <Switch checked={autoVerify} onCheckedChange={setAutoVerify} />
                </div>

                <div className="flex flex-col gap-2 sm:flex-row">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={autofill}
                    className="gap-2 bg-transparent sm:flex-1"
                  >
                    <Sparkles className="size-4" />
                    Autofill
                  </Button>
                  <Button type="submit" className="gap-2 sm:flex-1">
                    <Plus className="size-4" />
                    Add to queue
                  </Button>
                </div>
              </form>
            </TabsContent>

            <TabsContent value="bulk">
              <form onSubmit={handleBulk} className="flex flex-col gap-4">
                <div className="flex flex-col gap-2">
                  <Label htmlFor="bulk">One per line: name, email</Label>
                  <textarea
                    id="bulk"
                    value={bulk}
                    onChange={(e) => setBulk(e.target.value)}
                    rows={7}
                    placeholder={"Jane Doe, jane@example.com\nJohn Roe, john@example.com"}
                    className="w-full resize-y rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  />
                </div>
                <Button type="submit" className="gap-2">
                  <Plus className="size-4" />
                  Queue batch
                </Button>
              </form>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </motion.div>
  )
}
