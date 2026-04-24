import LecturerSidebar from "@/components/sidebars/LecturerSidebar"
import StudentSidebar from "@/components/sidebars/StudentSidebar"
import AdminSidebar from "@/components/sidebars/AdminSidebar"

export default function Sidebar({ user }: { user: any }) {
  if (user.role === "lecturer") return <LecturerSidebar user={user} />
  if (user.role === "student") return <StudentSidebar user={user} />
  if (user.role === "admin") return <AdminSidebar user={user} />
  return null
}
