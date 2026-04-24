"use client"
import { usePathname } from "next/navigation"
import Link from "next/link"
import Image from "next/image"
import { BarChart3, Mail, Settings, LogOut, Calendar } from "lucide-react"
import { cn } from "@/lib/utils"

export default function LecturerSidebar({ user }: { user: any }) {
  const pathname = usePathname()

  const navItems = [
    { name: "Dashboard", href: "/lecturer/dashboard", icon: <BarChart3 className="h-5 w-5" /> },
    { name: "Inbox", href: "/lecturer/inbox", icon: <Mail className="h-5 w-5" /> },
    { name: "Schedules", href: "/lecturer/schedules", icon: <Calendar className="h-5 w-5" /> },
   // { name: "Settings", href: "/lecturer/settings", icon: <Settings className="h-5 w-5" /> },
  ]

  return (
    <aside className="hidden md:flex h-screen flex-col teal-bg text-white w-64 flex-shrink-0">
      {/* Logo Section */}
      <div className="flex items-center justify-center py-6">
        <div className="relative w-28 h-28">
          <Image
            src="/images/logo.png"
            alt="Smart Campus Logo"
            fill
            className="object-contain"
            priority
          />
        </div>
      </div>

      {/* User Info */}
      <div className="px-6 pb-4 text-sm text-white border-b border-white/10">
        <p className="text-base font-semibold">{user.name}</p>
       { /*<p className="text-xs text-white/70">ID: {user.id}</p>*/}
      </div>

      {/* Nav Items */}
      <nav className="flex-1 space-y-1 px-3 mt-4">
        {navItems.map((item) => (
          <Link
            key={item.name}
            href={item.href}
            className={cn(
              "flex items-center rounded-lg px-3 py-2 text-sm font-medium",
              pathname === item.href
                ? "bg-white/10 text-white"
                : "text-white/80 hover:bg-white/10 hover:text-white"
            )}
          >
            {item.icon}
            <span className="ml-3">{item.name}</span>
          </Link>
        ))}
      </nav>

      {/* Logout */}
      <div className="p-4">
        <Link href="/auth/login" className="flex items-center text-sm text-red-300 hover:text-red-200">
          <LogOut className="mr-2 h-5 w-5" /> Logout
        </Link>
      </div>
    </aside>
  )
}
