"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { validateLogin } from "@/lib/auth-data"

export default function AdminLoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setIsLoading(true)

    try {
      const result = validateLogin(email, password)

      if (result.success && result.user) {
        // Store auth in session storage
        sessionStorage.setItem(
          "auth",
          JSON.stringify({
            email: result.user.email,
            department: result.user.department,
            fullName: result.user.fullName,
          }),
        )

        // Redirect to department dashboard
        const deptSlug = result.user.department.toLowerCase().replace(/\s+/g, "-")
        router.push(`/admin/dashboard/${deptSlug}`)
      } else {
        setError("Invalid email or password")
      }
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary via-background to-accent flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <Card className="border-0 shadow-2xl">
          <CardHeader className="space-y-1">
            <div className="flex items-center justify-center mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center text-primary-foreground font-bold text-xl">
                P
              </div>
            </div>
            <CardTitle className="text-center text-2xl">Admin Portal</CardTitle>
            <CardDescription className="text-center">Pola LGU Department Administration</CardDescription>
          </CardHeader>

          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <div className="bg-destructive/10 border border-destructive text-destructive px-4 py-2 rounded-md text-sm">
                  {error}
                </div>
              )}

              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="admin@department.pola.gov.ph"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  disabled={isLoading}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  disabled={isLoading}
                />
              </div>

              <Button type="submit" className="w-full" disabled={isLoading} size="lg">
                {isLoading ? "Signing in..." : "Sign In"}
              </Button>
            </form>

            {/* Demo Credentials */}
            <div className="mt-6 pt-6 border-t">
              <p className="text-xs text-muted-foreground mb-3 font-semibold">Demo Credentials:</p>
              <div className="space-y-2 text-xs">
                <p>
                  <span className="font-semibold">MSWDO:</span>
                  <br />
                  admin@mswdo.pola.gov.ph / mswdo@2025
                </p>
                <p>
                  <span className="font-semibold">MHO:</span>
                  <br />
                  admin@mho.pola.gov.ph / mho@2025
                </p>
                <p className="text-muted-foreground">All other departments follow the same pattern (dept@2025)</p>
              </div>
            </div>

            <div className="mt-6 text-center">
              <Button asChild variant="ghost" size="sm">
                <Link href="/">Back to Home</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
