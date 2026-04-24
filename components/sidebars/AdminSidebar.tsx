"use client"
import { usePathname } from "next/navigation"
import Link from "next/link"
import { BarChart3, Mail, Settings, LogOut } from "lucide-react"
import { cn } from "@/lib/utils"

export default function AdminSidebar({ user }: { user: any }) {
  const pathname = usePathname()

  const navItems = [
    { name: "Dashboard", href: "/admin/dashboard", icon: <BarChart3 className="h-5 w-5" /> },
    { name: "Inbox", href: "/admin/inbox", icon: <Mail className="h-5 w-5" /> },
  //  { name: "Settings", href: "/admin/settings", icon: <Settings className="h-5 w-5" /> },
  ]

  return (
    <aside className="hidden md:flex h-screen flex-col teal-bg text-white w-64 flex-shrink-0">
      <div className="p-6">
        <p className="text-blue-300">{user.name}</p>
        <p className="text-sm text-blue-200">{user.id}</p>
      </div>
      <nav className="flex-1 space-y-1 px-3">
        {navItems.map((item) => (
          <Link key={item.name} href={item.href} className={cn("flex items-center rounded-lg px-3 py-2 text-sm font-medium", pathname === item.href ? "bg-white/10 text-white" : "text-white/80 hover:bg-white/10 hover:text-white")}>{item.icon}<span className="ml-3">{item.name}</span></Link>
        ))}
      </nav>
      <div className="p-4">
        <Link href="/auth/login" className="flex items-center text-sm text-red-300 hover:text-red-200">
          <LogOut className="mr-2 h-5 w-5" /> Logout
        </Link>
      </div>
    </aside>
  )
}
