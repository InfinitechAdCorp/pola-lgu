"use client"
import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { useParams } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Plus, Download, Eye, Trash2 } from "lucide-react"

interface AdminAuth {
  email: string
  department: string
  fullName: string
}

const documentData = [
  { id: 1, name: "Annual Report 2024", type: "PDF", date: "2024-01-15", size: "2.4 MB" },
  { id: 2, name: "Departmental Budget", type: "XLSX", date: "2024-02-01", size: "1.8 MB" },
  { id: 3, name: "Staff Guidelines", type: "DOCX", date: "2024-01-20", size: "0.9 MB" },
  { id: 4, name: "Monthly Report March", type: "PDF", date: "2024-03-31", size: "3.1 MB" },
]

const getFileTypeColor = (type: string) => {
  switch (type) {
    case "PDF":
      return "bg-red-100 text-red-700"
    case "XLSX":
      return "bg-green-100 text-green-700"
    case "DOCX":
      return "bg-blue-100 text-blue-700"
    default:
      return "bg-gray-100 text-gray-700"
  }
}

export default function DocumentsPage() {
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
          <p className="text-muted-foreground">Loading documents...</p>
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
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          <div>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-2">
              Documents
            </h1>
            <p className="text-sm sm:text-base text-muted-foreground">
              Manage department documents
            </p>
          </div>
          <Button className="w-full sm:w-auto bg-primary text-primary-foreground hover:opacity-90">
            <Plus className="w-4 h-4 mr-2" />
            Upload Document
          </Button>
        </div>

        {/* Document Library */}
        <Card className="border-primary/20">
          <CardHeader>
            <CardTitle className="text-lg sm:text-xl">Document Library</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {documentData.map((doc) => (
                <div
                  key={doc.id}
                  className="flex flex-col sm:flex-row sm:items-center justify-between p-3 sm:p-4 border border-border rounded-lg hover:bg-muted/50 hover:border-primary/50 transition-colors gap-3"
                >
                  {/* Document Info */}
                  <div className="flex items-start sm:items-center gap-3 flex-1 min-w-0">
                    <div
                      className={`w-10 h-10 sm:w-12 sm:h-12 rounded-lg flex items-center justify-center flex-shrink-0 ${getFileTypeColor(
                        doc.type
                      )}`}
                    >
                      <span className="text-[10px] sm:text-xs font-bold">{doc.type}</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-sm sm:text-base text-foreground truncate">
                        {doc.name}
                      </p>
                      <p className="text-xs sm:text-sm text-muted-foreground">
                        {doc.date} • {doc.size}
                      </p>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-2 justify-end sm:justify-start">
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      className="h-8 w-8 sm:h-9 sm:w-9 p-0"
                      title="View"
                    >
                      <Eye className="w-4 h-4" />
                    </Button>
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      className="h-8 w-8 sm:h-9 sm:w-9 p-0"
                      title="Download"
                    >
                      <Download className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-8 w-8 sm:h-9 sm:w-9 p-0 text-destructive hover:text-destructive hover:bg-destructive/10"
                      title="Delete"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}