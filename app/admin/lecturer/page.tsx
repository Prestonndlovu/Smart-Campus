"use client"
import { useEffect, useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { UserPlus, Search } from "lucide-react"
import { Input } from "@/components/ui/input"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

interface Lecturer {
  lecturerId: string
  name: string
  idNumber: string
  contactNumber: string
  dateOfBirth: string
  faculty: string
  designation: string
}

export default function LecturerManagement() {
  const [adminUser, setAdminUser] = useState<any>(null)
  const [lecturers, setLecturers] = useState<Lecturer[]>([])
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedLecturer, setSelectedLecturer] = useState<Lecturer | null>(null)
  const [open, setOpen] = useState(false)

  const [stats, setStats] = useState({
    admin: 0,
    lecturer: 0,
    students: 0,
  })

  // Fetch lecturer list
  const fetchLecturers = async () => {
    try {
      const res = await fetch("/api/lecturer")
      const data = await res.json()

      const mappedLecturers = data.map((u: any) => ({
        lecturerId: u.lecturerId,
        name: `${u.surname} ${u.firstName}`,
        idNumber: u.idNumber,
        contactNumber: u.contact,
        dateOfBirth: u.dob,
        faculty: u.course,
        designation: u.role,
      }))

      setLecturers(mappedLecturers)
    } catch (error) {
      console.error("Failed to fetch lecturers:", error)
    }
  }

  // Fetch stats for dashboard
  const fetchStats = async () => {
    try {
      const res = await fetch("/api/users/stats")
      const data = await res.json()
      setStats(data)
    } catch (error) {
      console.error("Failed to fetch stats:", error)
    }
  }

  useEffect(() => {
    fetchLecturers()
    fetchStats()

    const userId = localStorage.getItem("loggedInUserId")
    if (userId) {
      fetch(`/api/users/${userId}`)
        .then((res) => res.json())
        .then(setAdminUser)
        .catch(console.error)
    }


  }, [])

  const handleView = (lecturer: Lecturer) => {
    setSelectedLecturer(lecturer)
    setOpen(true)
  }

  const handleUpdate = async () => {
    if (!selectedLecturer) return

    try {
      const res = await fetch(`/api/lecturer/${selectedLecturer.lecturerId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(selectedLecturer),
      })

      if (res.ok) {
        alert("Updated successfully!")
        setOpen(false)
        setSelectedLecturer(null)
        fetchLecturers()
      } else {
        alert("Update failed.")
      }
    } catch (err) {
      console.error(err)
      alert("Error updating.")
    }
  }


  const [courseOptions, setCourseOptions] = useState<string[]>([])

useEffect(() => {
  const fetchCourses = async () => {
    try {
      const res = await fetch("/api/courses") // ensure this API exists
      const data = await res.json()
      const filtered = data.map((c: any) => c.name).filter((n: string) => !!n)
      setCourseOptions(filtered)
    } catch (error) {
      console.error("Failed to fetch courses:", error)
    }
  }

  fetchCourses()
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
                {/**User ID option */}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mb-4">
        <div className="flex items-center space-x-2">
          <Button variant="outline" size="sm">
            Lecturer List
          </Button>
          <Link href="/admin/lecturer/edit" className="text-sm text-gray-600 hover:text-gray-900">
            View / Edit Lecturer
          </Link>
        </div>
      </div>

      <div className="mb-6">
        <h2 className="text-2xl font-bold text-orange-500">ONBOARD LECTURER</h2>
      </div>

      <div className="flex justify-between items-center space-x-4 mb-4">
        <div className="relative max-w-xs">
          <Input
            type="text"
            placeholder="Search by Employee ID"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-9"
          />
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-500" />
        </div>
        <Link href="/admin/lecturer/edit">
          <Button className="bg-gray-900 text-white hover:bg-gray-800">
            <UserPlus className="mr-2 h-4 w-4" />
            Onboard Lecturer
          </Button>
        </Link>
      </div>

      <div className="bg-white rounded-lg shadow overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">EMPLOYEE ID</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">LECTURER NAME</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">FACULTY</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">DESIGNATION</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"></th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {lecturers
                .filter((lecturer) =>
                  (lecturer.lecturerId || "").toLowerCase().includes(searchTerm.toLowerCase())
                )
                .map((lecturer) => (
                  <tr key={lecturer.lecturerId} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{lecturer.lecturerId}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{lecturer.name}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{lecturer.faculty}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{lecturer.designation}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      <Button variant="outline" size="sm" onClick={() => handleView(lecturer)}>View</Button>
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* MODAL SECTION */}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Lecturer</DialogTitle>
          </DialogHeader>

          {selectedLecturer && (
            <div className="space-y-3">
              <Input
                value={selectedLecturer.name}
                onChange={(e) => setSelectedLecturer({ ...selectedLecturer, name: e.target.value })}
                placeholder="Name"
              />
              
              <Input
                value={selectedLecturer.contactNumber}
                onChange={(e) => setSelectedLecturer({ ...selectedLecturer, contactNumber: e.target.value })}
                placeholder="Contact"
              />
             
             <div>
                  <label className="text-sm text-gray-600 mb-1 block">Faculty</label>
                  <Select
                    value={selectedLecturer.faculty}
                    onValueChange={(value) =>
                      setSelectedLecturer((prev) => prev ? { ...prev, faculty: value } : prev)
                    }
                  >
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Select Faculty" />
                    </SelectTrigger>
                    <SelectContent>
                      {courseOptions.map((course) => (
                        <SelectItem key={course} value={course}>
                          {course}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
              </div>
              <Input
                value={selectedLecturer.designation}
                onChange={(e) => setSelectedLecturer({ ...selectedLecturer, designation: e.target.value })}
                placeholder="Designation"
              />
            </div>
          )}

          <DialogFooter className="mt-4">
            <DialogClose asChild>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
            <Button onClick={handleUpdate}>Update</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
