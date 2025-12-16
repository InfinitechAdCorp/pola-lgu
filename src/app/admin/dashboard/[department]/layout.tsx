import type React from "react"
import DepartmentSidebar from "@/components/admin/department-sidebar"
import MobileNav from "@/components/admin/mobile-nav"

export default async function DashboardLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ department: string }>
}) {
  const { department } = await params

  const userName = "Administrator"

  return (
    <div className="flex min-h-screen bg-background">
      <DepartmentSidebar department={department.toUpperCase()} userName={userName} />
      
      {/* Main content area - adjusted for sidebar */}
      <div className="flex-1 md:ml-64">
        {children}
      </div>

      <MobileNav department={department} />
      
      {/* Mobile bottom padding */}
      <div className="md:hidden h-16" />
    </div>
  )
}