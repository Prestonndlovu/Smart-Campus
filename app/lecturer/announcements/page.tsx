"use client"

import React, { useState, useEffect, useRef } from "react"
import Sidebar from "@/components/sidebar"
import { users } from "@/lib/data"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select"
import { FileText, Upload, Trash2, Download } from "lucide-react"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import LecturerSidebar from "@/components/sidebars/LecturerSidebar"

interface Course {
  id: string
  name: string
}

interface Announcement {
  _id: string
  title: string
  message: string
  course: string
  group: string
  createdAt: string
  fileData?: {
    name: string
  }
}

export default function LecturerAnnouncements() {
 // const [user] = useState(users.find((u) => u.role === "lecturer") || users[0])



  const [user, setUser] = useState<any>(null)

useEffect(() => {
  const userId = localStorage.getItem("loggedInUserId")
  if (!userId) return

  const fetchUser = async () => {
    try {
      const res = await fetch(`/api/users/${userId}`)
      const data = await res.json()
      setUser(data)
    } catch (err) {
      console.error("Failed to load user from DB", err)
    }
  }

  fetchUser()
}, [])


  const groupOptions = ["A", "B", "C", "D", "E", "F", "G"]
  const [courses, setCourses] = useState<Course[]>([])
  const [selectedGroup, setSelectedGroup] = useState<string>("")
  const [selectedCourse, setSelectedCourse] = useState<string>("")
  const [title, setTitle] = useState("")
  const [notification, setNotification] = useState("")
  const [isDragging, setIsDragging] = useState(false)
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [announcements, setAnnouncements] = useState<Announcement[]>([])
  const fileInputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    fetch("/api/courses")
      .then((res) => res.json())
      .then((data: Course[]) => setCourses(data))
      .catch((err) => console.error("Failed to load courses", err))

    fetchAnnouncements()
  }, [])

  const fetchAnnouncements = async () => {
    try {
      const res = await fetch("/api/announcements")
      const data = await res.json()
      if (data.success) setAnnouncements(data.announcements)
    } catch (err) {
      console.error("Failed to load announcements", err)
    }
  }

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    setIsDragging(false)
  }

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    setIsDragging(false)
    if (e.dataTransfer.files.length > 0) {
      setSelectedFile(e.dataTransfer.files[0])
    }
  }

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setSelectedFile(e.target.files[0])
    }
  }

  const handleRemoveFile = () => {
    setSelectedFile(null)
    if (fileInputRef.current) fileInputRef.current.value = ""
  }

  const handleClickUpload = () => fileInputRef.current?.click()

  const handleSend = async () => {
  if (!title.trim() || !selectedGroup?.trim() || !selectedCourse?.trim() || !notification.trim()) {
    alert("❌ Please fill in all required fields (title, group, course, message).")
    return
  }

  const selectedCourseName = courses.find((c) => c.id === selectedCourse)?.name || ""

  try {
    const formData = new FormData()
    formData.append("title", title)
    formData.append("group", selectedGroup)
    formData.append("course", selectedCourseName) // ✅ Now saving course NAME
    formData.append("message", notification)
    formData.append("postedBy", user.role)
    formData.append("postedByName", user.name || "Lecturer")

    if (selectedFile) {
      formData.append("file", selectedFile)
    }

    const resp = await fetch("/api/announcements", {
      method: "POST",
      body: formData,
    })

    const data = await resp.json()
    if (!resp.ok || !data.success) {
      alert(" Failed to send announcement.")
      return
    }

    alert(" Announcement sent successfully.")
    setTitle("")
    setSelectedGroup("")
    setSelectedCourse("")
    setNotification("")
    handleRemoveFile()

    fetchAnnouncements()
  } catch (err) {
    console.error("Announcement Error:", err)
    alert(" Something went wrong. Check the console for more details.")
  }
}


  const getCourseName = (id: string) => {
    return courses.find((c) => c.id === id)?.name || id
  }

  return (
    <div className="flex h-full min-h-screen bg-gray-100">
      {user && <LecturerSidebar user={user} />}

      <div className="flex-1 overflow-auto">
        <main className="p-6">
          <div className="mb-8 flex items-center gap-4">
            <div className="h-25 w-25 rounded-lg overflow-hidden">
              <img src="/images/logo-black.png" alt="Smart Campus Logo" className="object-contain w-full h-full" />
            </div>
            <h1 className="text-4xl font-bold text-orange-600">SEND ANNOUNCEMENT</h1>
          </div>

          {/* Form Section */}
          <div className="bg-white rounded-xl shadow-lg p-6 mb-10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="md:col-span-2">
                <label className="block text-sm font-medium mb-1 text-gray-700">Title</label>
                <input
                  type="text"
                  className="w-full border border-gray-300 rounded px-3 py-2 text-sm"
                  placeholder="Enter announcement title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1 text-gray-700">Select Group</label>
                <Select onValueChange={(val) => setSelectedGroup(val)} value={selectedGroup}>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Choose group" />
                  </SelectTrigger>
                  <SelectContent>
                    {groupOptions.map((g) => (
                      <SelectItem key={g} value={g}>Group {g}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-1 text-gray-700">Select Course</label>
                <Select onValueChange={(val) => setSelectedCourse(val)} value={selectedCourse}>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Choose course" />
                  </SelectTrigger>
                  <SelectContent>
                    {courses.map((course) => (
                      <SelectItem key={course.id} value={course.id}>{course.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium mb-1 text-gray-700">Notification Message</label>
                <Textarea
                  value={notification}
                  onChange={(e) => setNotification(e.target.value)}
                  className="w-full min-h-[150px] border-gray-300"
                  placeholder="Enter notification..."
                />
              </div>
            </div>

            {/* File Upload */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
              

              <div className="w-full">
              <Button
                onClick={handleSend}
                className="w-full bg-orange-600 hover:bg-orange-700 text-white py-3"
              >
                SEND ANNOUNCEMENT
              </Button>
            </div>

            </div>
          </div>

          {/* Table Section */}
          <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">📢 Sent Announcements</h2>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Title</TableHead>
                  <TableHead>Course</TableHead>
                  <TableHead>Group</TableHead>
                  <TableHead>Message</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>File</TableHead>
                  <TableHead>Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {announcements.map((ann) => (
                  <TableRow key={ann._id}>
                    <TableCell className="font-medium">{ann.title}</TableCell>
                    <TableCell>{getCourseName(ann.course)}</TableCell>
                    <TableCell>{ann.group}</TableCell>
                    <TableCell>{ann.message}</TableCell>
                    <TableCell>{new Date(ann.createdAt).toLocaleDateString()}</TableCell>
                    <TableCell>
                      {ann.fileData?.name ? (
                        <a
                          href={`/api/announcements/${ann._id}/download`}
                          className="text-blue-600 hover:underline flex items-center gap-1"
                          target="_blank"
                        >
                          <Download className="w-4 h-4" />
                          {ann.fileData.name}
                        </a>
                      ) : (
                        <span className="text-gray-400 italic">No file</span>
                      )}
                    </TableCell>
                    <TableCell>
                      <button
                        className="text-red-500 hover:text-red-700"
                        onClick={() => alert(`Delete not yet implemented for ${ann._id}`)}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </main>
      </div>
    </div>
  )
}
