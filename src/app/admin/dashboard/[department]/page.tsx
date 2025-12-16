"use client"
import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts"
import { useParams } from "next/navigation"

interface AdminAuth {
  email: string
  department: string
  fullName: string
}

const dashboardData = [
  { month: "Jan", reports: 65, users: 130, documents: 45 },
  { month: "Feb", reports: 78, users: 145, documents: 52 },
  { month: "Mar", reports: 92, users: 168, documents: 61 },
  { month: "Apr", reports: 85, users: 155, documents: 58 },
  { month: "May", reports: 110, users: 190, documents: 71 },
  { month: "Jun", reports: 125, users: 210, documents: 82 },
]

export default function DepartmentDashboard() {
  const params = useParams()
  const router = useRouter()
  const [auth, setAuth] = useState<AdminAuth | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    if (typeof window === 'undefined') return

    const authData = sessionStorage.getItem("auth")
    if (!authData) {
      router.push("/admin")
      return
    }

    try {
      const parsedAuth = JSON.parse(authData) as AdminAuth
      setAuth(parsedAuth)
    } catch (error) {
      console.error("Failed to parse auth data:", error)
      router.push("/admin")
      return
    } finally {
      setIsLoading(false)
    }
  }, [router])

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading dashboard...</p>
        </div>
      </div>
    )
  }

  if (!auth) {
    return null
  }

  const department = params.department as string
  const deptName = department.toUpperCase().replace(/-/g, " ")

  return (
    <div className="w-full min-h-screen p-4 sm:p-6 lg:p-8">
      <div className="max-w-[1600px] mx-auto">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-2">
            {deptName} Dashboard
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground">
            Welcome back, {auth.fullName}
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-6">
          <Card className="border-primary/20 hover:border-primary/50 transition-colors">
            <CardHeader className="pb-2 sm:pb-3">
              <CardTitle className="text-xs sm:text-sm font-medium text-muted-foreground">
                Total Reports
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-xl sm:text-2xl font-bold text-primary">455</div>
              <p className="text-[10px] sm:text-xs text-muted-foreground mt-1">
                +12% from last month
              </p>
            </CardContent>
          </Card>

          <Card className="border-primary/20 hover:border-primary/50 transition-colors">
            <CardHeader className="pb-2 sm:pb-3">
              <CardTitle className="text-xs sm:text-sm font-medium text-muted-foreground">
                Active Users
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-xl sm:text-2xl font-bold text-primary">2,345</div>
              <p className="text-[10px] sm:text-xs text-muted-foreground mt-1">
                +8% from last month
              </p>
            </CardContent>
          </Card>

          <Card className="border-primary/20 hover:border-primary/50 transition-colors">
            <CardHeader className="pb-2 sm:pb-3">
              <CardTitle className="text-xs sm:text-sm font-medium text-muted-foreground">
                Documents
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-xl sm:text-2xl font-bold text-primary">1,234</div>
              <p className="text-[10px] sm:text-xs text-muted-foreground mt-1">
                +15% from last month
              </p>
            </CardContent>
          </Card>

          <Card className="border-primary/20 hover:border-primary/50 transition-colors">
            <CardHeader className="pb-2 sm:pb-3">
              <CardTitle className="text-xs sm:text-sm font-medium text-muted-foreground">
                Completion Rate
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-xl sm:text-2xl font-bold text-primary">94%</div>
              <p className="text-[10px] sm:text-xs text-muted-foreground mt-1">
                +3% from last month
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 sm:gap-6 mb-6">
          <Card className="border-primary/20">
            <CardHeader>
              <CardTitle className="text-base sm:text-lg">Reports Trend</CardTitle>
              <CardDescription className="text-xs sm:text-sm">
                Monthly report submissions
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={250} className="sm:h-[300px]">
                <LineChart data={dashboardData}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                  <XAxis 
                    dataKey="month" 
                    tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }}
                  />
                  <YAxis 
                    tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }}
                  />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'hsl(var(--card))',
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '8px',
                      fontSize: '12px'
                    }}
                  />
                  <Legend wrapperStyle={{ fontSize: '12px' }} />
                  <Line 
                    type="monotone" 
                    dataKey="reports" 
                    stroke="hsl(var(--primary))" 
                    strokeWidth={2}
                    name="Reports"
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card className="border-primary/20">
            <CardHeader>
              <CardTitle className="text-base sm:text-lg">Activity Overview</CardTitle>
              <CardDescription className="text-xs sm:text-sm">
                Department activity metrics
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={250} className="sm:h-[300px]">
                <BarChart data={dashboardData}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                  <XAxis 
                    dataKey="month" 
                    tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }}
                  />
                  <YAxis 
                    tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }}
                  />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'hsl(var(--card))',
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '8px',
                      fontSize: '12px'
                    }}
                  />
                  <Legend wrapperStyle={{ fontSize: '12px' }} />
                  <Bar 
                    dataKey="users" 
                    fill="hsl(var(--primary))" 
                    name="Users"
                    radius={[4, 4, 0, 0]}
                  />
                  <Bar 
                    dataKey="documents" 
                    fill="hsl(var(--chart-2))" 
                    name="Documents"
                    radius={[4, 4, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {/* Recent Activity */}
        <Card className="border-primary/20">
          <CardHeader>
            <CardTitle className="text-base sm:text-lg">Recent Activity</CardTitle>
            <CardDescription className="text-xs sm:text-sm">
              Latest department activities and updates
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3 sm:space-y-4">
              {[
                { action: "New report submitted", time: "2 hours ago", type: "success" },
                { action: "Document updated", time: "5 hours ago", type: "info" },
                { action: "User registered", time: "1 day ago", type: "info" },
                { action: "System backup completed", time: "2 days ago", type: "success" },
              ].map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between py-2 sm:py-3 border-b border-border last:border-0 last:pb-0"
                >
                  <div className="flex items-center gap-2 sm:gap-3">
                    <div
                      className={`w-2 h-2 rounded-full flex-shrink-0 ${
                        item.type === "success" ? "bg-green-500" : "bg-blue-500"
                      }`}
                    />
                    <span className="text-xs sm:text-sm md:text-base text-foreground">
                      {item.action}
                    </span>
                  </div>
                  <span className="text-[10px] sm:text-xs md:text-sm text-muted-foreground whitespace-nowrap ml-2 sm:ml-4">
                    {item.time}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}