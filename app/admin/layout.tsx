"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { BarChart3, User, Users, Home, BookOpen, Settings, LogOut, Inbox } from "lucide-react"
import { cn } from "@/lib/utils"

interface AdminLayoutProps {
  children: React.ReactNode
}

export default function AdminLayout({ children }: AdminLayoutProps) {
  const pathname = usePathname()
  const [user, setUser] = useState<{ firstName: string; surname: string; id: string }>({
    firstName: "",
    surname: "",
    id: "",
  })

  useEffect(() => {
    const fetchUser = async () => {
      const userId = localStorage.getItem("loggedInUserId")
      if (!userId) return

      try {
        const res = await fetch(`/api/users/${userId}`)
        const data = await res.json()
        setUser({
          firstName: data.firstName,
          surname: data.surname,
          id: data.adminId || data.lecturerId || data.studentId || userId,
        })
      } catch (err) {
        console.error("Failed to fetch admin user", err)
      }
    }

    fetchUser()
  }, [])

  const navItems = [
    { name: "Dashboard", href: "/admin/dashboard", icon: <BarChart3 className="h-5 w-5" /> },
    { name: "Lecturer", href: "/admin/lecturer", icon: <User className="h-5 w-5" /> },
    { name: "Student", href: "/admin/student", icon: <Users className="h-5 w-5" /> },
    { name: "Auditorium", href: "/admin/auditorium", icon: <Home className="h-5 w-5" /> },
    { name: "Courses", href: "/admin/courses", icon: <BookOpen className="h-5 w-5" /> },
    { name: "Message", href: "/admin/messages", icon: <Inbox className="h-5 w-5" /> },
    { name: "Settings", href: "/admin/settings", icon: <Settings className="h-5 w-5" /> },
  ]

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <div className="w-64 bg-white border-r border-gray-200 flex flex-col">
        <div className="p-6">
          <div className="text-blue-600 font-medium">
            {user.firstName} {user.surname}
          </div>
          <div className="text-sm text-gray-500">{user.id}</div>
        </div>

        <nav className="flex-1 space-y-1 px-3">
          {navItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "flex items-center rounded-lg px-3 py-2 text-sm font-medium",
                pathname === item.href || pathname.startsWith(`${item.href}/`)
                  ? "bg-gray-100 text-blue-600"
                  : "text-gray-700 hover:bg-gray-50 hover:text-blue-600"
              )}
            >
              <div className="mr-3">{item.icon}</div>
              {item.name}
            </Link>
          ))}
        </nav>

        <div className="p-4 mt-auto">
          <Link
            href="/auth/login"
            className="flex items-center text-sm text-red-500 hover:text-red-600"
          >
            <LogOut className="mr-2 h-5 w-5" />
            Logout Account
          </Link>
        </div>
      </div>

      {/* Main content */}
      <div className="flex-1 flex flex-col">
        <div className="p-4 border-b bg-white">
          <div className="text-right text-sm text-gray-600">
            Next Test Week: <span className="text-orange-500">18-05-2025</span>
          </div>
        </div>
        <main className="flex-1 overflow-auto p-6">{children}</main>
      </div>
    </div>
  )
}
