"use client"
import { useEffect, useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { UserPlus, Search } from "lucide-react"
import { Input } from "@/components/ui/input"

interface Student {
  _id: string
  firstName: string
  surname: string
  course: string
  year: string
  groups: string
  studentId: string
}

export default function StudentManagement() {
  const [adminUser, setAdminUser] = useState<any>(null)
  const [students, setStudents] = useState<Student[]>([])
  const [searchTerm, setSearchTerm] = useState("")
  const [loading, setLoading] = useState(true)

  const [stats, setStats] = useState({
    admin: 0,
    lecturer: 0,
    students: 0,
  })

  // Fetch student list
  useEffect(() => {
    const fetchStudents = async () => {
      try {
        const res = await fetch("/api/students")
        const data = await res.json()
        setStudents(data)
      } catch (err) {
        console.error("Failed to load students:", err)
      } finally {
        setLoading(false)
      }
    }

    fetchStudents()


    const userId = localStorage.getItem("loggedInUserId")
    if (userId) {
      fetch(`/api/users/${userId}`)
        .then((res) => res.json())
        .then(setAdminUser)
        .catch(console.error)
    }
  }, [])

  // Fetch user stats (students, lecturers, admins)
  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await fetch("/api/users/stats")
        const data = await res.json()
        setStats(data)
      } catch (error) {
        console.error("Failed to fetch user stats:", error)
      }
    }

    fetchStats()
  }, [])

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-orange-500 mb-2">DASHBOARD</h1>
        <div className="flex flex-wrap gap-4">
          <div className="bg-orange-100 text-orange-700 px-4 py-2 rounded-lg text-sm font-semibold shadow">
            Admins: {stats.admin}
          </div>
          <div className="bg-blue-100 text-blue-700 px-4 py-2 rounded-lg text-sm font-semibold shadow">
            Lecturers: {stats.lecturer}
          </div>
          <div className="bg-green-100 text-green-700 px-4 py-2 rounded-lg text-sm font-semibold shadow">
            Students: {stats.students}
          </div>
        </div>

        <div className="mt-4 flex flex-col md:flex-row md:items-center md:justify-between">
          <div>
            <div className="flex flex-col md:flex-row md:items-center md:space-x-8">
              <div className="flex items-center space-x-2">
                <span className="text-sm text-gray-500">USER:</span>
                <span className="font-medium">{adminUser?.firstName} {adminUser?.surname || "Admin"}</span>
              </div>
              <div className="flex items-center space-x-2">
              
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mb-6">
        <h2 className="text-2xl font-bold text-orange-500">STUDENT MANAGEMENT</h2>
      </div>

      <div className="mb-4 flex justify-between items-center">
        <div className="relative max-w-xs">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-500" />
          <Input
            type="text"
            placeholder="Search by name or surname"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-9"
          />
        </div>
        <Link href="/admin/student/edit">
          <Button className="bg-gray-900 text-white hover:bg-gray-800">
            <UserPlus className="mr-2 h-4 w-4" />
            Onboard Student
          </Button>
        </Link>
      </div>

      <div className="bg-white rounded-lg shadow overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Student Number</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Surname</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Course</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Year</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Groups</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
            {students
              .filter(
                (s) =>
                  s.studentId &&
                  s.studentId.trim() !== "" &&
                  `${s.firstName} ${s.surname}`.toLowerCase().includes(searchTerm.toLowerCase())
              )
              
              .map((student) => (
                  <tr key={student._id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{student.studentId}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{student.firstName}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{student.surname}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{student.course}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{student.year}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{student.groups}</td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
