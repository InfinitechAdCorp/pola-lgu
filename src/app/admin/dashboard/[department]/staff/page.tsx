"use client"
import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { useParams } from "next/navigation"
import AdminSidebar from "@/components/admin/admin-sidebar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Plus, Edit, Trash2 } from "lucide-react"

interface AdminAuth {
  email: string
  department: string
  fullName: string
}

const staffData = [
  { id: 1, name: "Maria Santos", position: "Department Head", email: "maria@pola.gov.ph", status: "Active" },
  { id: 2, name: "Juan Dela Cruz", position: "Officer I", email: "juan@pola.gov.ph", status: "Active" },
  { id: 3, name: "Rosa Reyes", position: "Administrative Assistant", email: "rosa@pola.gov.ph", status: "Active" },
  { id: 4, name: "Pedro Mercado", position: "Officer II", email: "pedro@pola.gov.ph", status: "On Leave" },
]

export default function StaffPage() {
  const params = useParams()
  const router = useRouter()
  const [auth, setAuth] = useState<AdminAuth | null>(null)

  useEffect(() => {
    const authData = sessionStorage.getItem("auth")
    if (!authData) {
      router.push("/admin")
    } else {
      setAuth(JSON.parse(authData))
    }
  }, [router])

  if (!auth) return <div className="flex items-center justify-center min-h-screen">Loading...</div>

  const department = params.department as string
  const deptName = department.toUpperCase().replace(/-/g, " ")

  return (
    <div className="flex min-h-screen bg-background">
      <AdminSidebar department={deptName} userName={auth.fullName} />

      <main className="flex-1 md:ml-64 p-4 md:p-8">
        <div className="max-w-6xl">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h1 className="text-3xl font-bold text-foreground mb-2">Staff Management</h1>
              <p className="text-muted-foreground">Manage your department staff</p>
            </div>
            <Button className="bg-primary text-primary-foreground hover:opacity-90">
              <Plus className="w-4 h-4 mr-2" />
              Add Staff
            </Button>
          </div>

          <Card className="border-primary/20">
            <CardHeader>
              <CardTitle>Department Staff</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="text-left py-3 px-4 text-muted-foreground font-semibold">Name</th>
                      <th className="text-left py-3 px-4 text-muted-foreground font-semibold">Position</th>
                      <th className="text-left py-3 px-4 text-muted-foreground font-semibold">Email</th>
                      <th className="text-left py-3 px-4 text-muted-foreground font-semibold">Status</th>
                      <th className="text-left py-3 px-4 text-muted-foreground font-semibold">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {staffData.map((staff) => (
                      <tr key={staff.id} className="border-b border-border hover:bg-muted/50">
                        <td className="py-3 px-4 text-foreground">{staff.name}</td>
                        <td className="py-3 px-4 text-foreground">{staff.position}</td>
                        <td className="py-3 px-4 text-foreground text-sm">{staff.email}</td>
                        <td className="py-3 px-4">
                          <span
                            className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${
                              staff.status === "Active"
                                ? "bg-green-100 text-green-800"
                                : "bg-yellow-100 text-yellow-800"
                            }`}
                          >
                            {staff.status}
                          </span>
                        </td>
                        <td className="py-3 px-4">
                          <div className="flex gap-2">
                            <Button variant="ghost" size="sm">
                              <Edit className="w-4 h-4" />
                            </Button>
                            <Button variant="ghost" size="sm" className="text-destructive hover:text-destructive">
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}
