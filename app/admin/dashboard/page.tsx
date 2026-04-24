"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Upload, FileText, Trash2, Download } from "lucide-react"
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from "recharts"

const COLORS = ["#6366f1", "#6888BE", "#339966", "#ef4444", "#8b5cf6"] 

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    admin: 0,
    lecturer: 0,
    students: 0,
    courses: 0,
    auditoriums: 0,
  })

  const [adminUser, setAdminUser] = useState<any>(null)
  const [courses, setCourses] = useState<{ id: string; code: string; name: string }[]>([])
  const [selectedCourse, setSelectedCourse] = useState<string>("")
  const [timetableTitle, setTimetableTitle] = useState<string>("")
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [uploading, setUploading] = useState<boolean>(false)
  const [uploadedTimetables, setUploadedTimetables] = useState<any[]>([])

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await fetch("/api/users/stats")
        const data = await res.json()
        setStats(data)
      } catch (err) {
        console.error("Failed to fetch stats:", err)
      }
    }
    fetchStats()

    const userId = localStorage.getItem("loggedInUserId")
    if (userId) {
      fetch(`/api/users/${userId}`)
        .then((res) => res.json())
        .then(setAdminUser)
        .catch(console.error)
    }
  }, [])

  useEffect(() => {
    fetch("/api/courses")
      .then((res) => res.json())
      .then(setCourses)
      .catch((err) => console.error("Failed to load courses:", err))

    fetchUploadedTimetables()
  }, [])

  const fetchUploadedTimetables = async () => {
    try {
      const res = await fetch("/api/timetables")
      const data = await res.json()
      setUploadedTimetables(data.timetables || [])
    } catch (err) {
      console.error("Error fetching timetables:", err)
    }
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    if (file.size > 10 * 1024 * 1024) {
      alert("File is too large. Max 10MB.")
      return
    }
    setSelectedFile(file)
  }

  const handleSubmit = async () => {
    if (!selectedCourse || !timetableTitle || !selectedFile) {
      alert("Please pick a course, enter a title and choose a file.")
      return
    }
    try {
      setUploading(true)
      const fd = new FormData()
      fd.append("course", selectedCourse)
      fd.append("title", timetableTitle)
      fd.append("attachment", selectedFile)
      fd.append("uploadedBy", adminUser?.firstName || "admin")

      const res = await fetch("/api/timetables", { method: "POST", body: fd })
      if (!res.ok) throw new Error((await res.json()).error || "Upload failed")
      const created = await res.json()
      alert(`✔️ "${created.title}" uploaded`)
      setSelectedCourse("")
      setTimetableTitle("")
      setSelectedFile(null)
      fetchUploadedTimetables()
    } catch (err: any) {
      console.error(err)
      alert("Upload error: " + err.message)
    } finally {
      setUploading(false)
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this timetable?")) return
    try {
      const res = await fetch(`/api/timetables/${id}`, { method: "DELETE" })
      if (!res.ok) throw new Error("Failed to delete timetable.")
      fetchUploadedTimetables()
    } catch (err) {
      console.error("Delete error:", err)
    }
  }

  const chartData = [
    { label: "Admin", count: stats.admin },
    { label: "Lecturer", count: stats.lecturer },
    { label: "Student", count: stats.students },
    { label: "Course", count: stats.courses },
    { label: "Auditorium", count: stats.auditoriums },
  ]

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <div className="mb-10">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">
          Welcome, {adminUser?.firstName} {adminUser?.surname || "Admin"}
        </h1>
        <div className="rounded-xl bg-white p-6 shadow-md">
          <h2 className="text-xl font-semibold text-gray-700 mb-4">System Overview</h2>
          <div className="h-80 w-full">
           <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <XAxis dataKey="label" axisLine={false} tickLine={false} />
                <YAxis allowDecimals={false} axisLine={false} tickLine={false} />
                <Tooltip />
                <Bar dataKey="count" radius={[4, 4, 0, 0]}>
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-6 rounded-2xl shadow-md">
          <h2 className="text-xl font-semibold text-gray-700 mb-6">Quick Access</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Link href="/admin/student">
              <div className="p-4 rounded-lg bg-gradient-to-r from-green-100 to-green-200 hover:shadow-lg transition cursor-pointer">
                <h3 className="text-lg font-medium text-green-800">Students</h3>
                <p className="text-sm text-green-700">Manage Student Records</p>
              </div>
            </Link>
            <Link href="/admin/lecturer/edit">
              <div className="p-4 rounded-lg bg-gradient-to-r from-blue-100 to-blue-200 hover:shadow-lg transition cursor-pointer">
                <h3 className="text-lg font-medium text-blue-800">Lecturers</h3>
                <p className="text-sm text-blue-700">Manage Lecturers</p>
              </div>
            </Link>
            <Link href="/admin/auditorium">
              <div className="p-4 rounded-lg bg-gradient-to-r from-purple-100 to-purple-200 hover:shadow-lg transition cursor-pointer">
                <h3 className="text-lg font-medium text-purple-800">Auditoriums</h3>
                <p className="text-sm text-purple-700">Manage Auditorium Access</p>
              </div>
            </Link>
            <Link href="/admin/announcement">
              <div className="p-4 rounded-lg bg-gradient-to-r from-orange-100 to-orange-200 hover:shadow-lg transition cursor-pointer">
                <h3 className="text-lg font-medium text-orange-800">Announcements</h3>
                <p className="text-sm text-orange-700">Post News & Updates</p>
              </div>
            </Link>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-md">
          <h2 className="text-xl font-semibold text-gray-700 mb-6">Upload Timetable</h2>
          <div className="space-y-4">
            <Label htmlFor="course">Select Course</Label>
            <Select value={selectedCourse} onValueChange={setSelectedCourse}>
              <SelectTrigger id="course">
                <SelectValue placeholder="Select a course" />
              </SelectTrigger>
              <SelectContent>
                {courses.map((course) => (
                  <SelectItem key={course.id} value={course.name}>
                    {course.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Label htmlFor="title">Timetable Title</Label>
            <Input
              id="title"
              name="title"
              value={timetableTitle}
              onChange={(e) => setTimetableTitle(e.target.value)}
              placeholder="Enter timetable title"
            />

            <Label>Attachment</Label>
            <Input type="file" onChange={handleFileChange} />

            {selectedFile && (
              <div className="bg-gray-100 p-3 rounded-md mt-2 text-sm">
                <p className="font-medium">{selectedFile.name}</p>
                <p className="text-gray-500">{(selectedFile.size / 1024).toFixed(1)} KB</p>
              </div>
            )}

            <div className="flex justify-end gap-2 mt-4">
              <Button variant="outline" onClick={() => setSelectedFile(null)}>Clear</Button>
              <Button onClick={handleSubmit}>Upload</Button>
            </div>
          </div>
        </div>

        {uploadedTimetables.length > 0 && (
          <div className="bg-white p-6 rounded-2xl shadow-md lg:col-span-2">
            <h2 className="text-xl font-semibold text-gray-700 mb-4">📄 Uploaded Timetables</h2>
            <div className="overflow-x-auto rounded-md border">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="text-left px-4 py-2 text-sm font-semibold text-gray-700">Title</th>
                    <th className="text-left px-4 py-2 text-sm font-semibold text-gray-700">Course</th>
                    <th className="text-left px-4 py-2 text-sm font-semibold text-gray-700">Uploaded By</th>
                    <th className="text-left px-4 py-2 text-sm font-semibold text-gray-700">File Name</th>
                    <th className="text-left px-4 py-2 text-sm font-semibold text-gray-700">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {uploadedTimetables.map((item) => (
                    <tr key={item._id} className="hover:bg-gray-50">
                      <td className="px-4 py-2 text-sm text-gray-800">{item.title}</td>
                      <td className="px-4 py-2 text-sm text-gray-800">{item.course}</td>
                      <td className="px-4 py-2 text-sm text-gray-800">{item.uploadedBy}</td>
                      <td className="px-4 py-2 text-sm text-gray-800">{item.file?.name}</td>
                      <td className="px-4 py-2 flex items-center gap-2">
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => window.open(`/api/timetables/${item._id}`, "_blank")}
                        >
                          <Download className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleDelete(item._id)}
                        >
                          <Trash2 className="h-4 w-4 text-red-600" />
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
