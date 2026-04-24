"use client"

import React, { useEffect, useState } from "react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

interface Course {
  _id: string
  name: string
}

export default function TestUploadForm() {
  const [title, setTitle] = useState("")
  const [course, setCourse] = useState("")
  const [uploadedBy, setUploadedBy] = useState("")
  const [file, setFile] = useState<File | null>(null)
  const [message, setMessage] = useState("")
  const [uploads, setUploads] = useState<any[]>([])
  const [courses, setCourses] = useState<Course[]>([])

  const fetchCourses = async () => {
    try {
      const res = await fetch("/api/courses")
      const data = await res.json()
      setCourses(data)
    } catch (err) {
      console.error("Failed to fetch courses:", err)
    }
  }

  const fetchUploads = async () => {
    try {
      const res = await fetch("/api/timetables")
      const data = await res.json()
      setUploads(data.timetables || [])
    } catch (err) {
      console.error(err)
    }
  }

  useEffect(() => {
    fetchCourses()
    fetchUploads()
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!title || !course || !uploadedBy || !file) {
      setMessage("❗ All fields required.")
      return
    }

    const formData = new FormData()
    formData.append("title", title)
    formData.append("course", course)
    formData.append("uploadedBy", uploadedBy)
    formData.append("attachment", file)

    try {
      const res = await fetch("/api/timetables", {
        method: "POST",
        body: formData,
      })

      const result = await res.json()

      if (res.ok) {
        setMessage("✅ Upload successful.")
        setTitle("")
        setCourse("")
        setUploadedBy("")
        setFile(null)
        fetchUploads()
      } else {
        setMessage("❌ Upload failed: " + result.error)
      }
    } catch (err) {
      console.error(err)
      setMessage("❌ Upload failed.")
    }
  }

  const handleDownload = (id: string) => {
    window.open(`/api/timetables/${id}`, "_blank")
  }

  return (
    <div className="max-w-4xl mx-auto mt-10 p-4 border rounded">
      <h2 className="text-xl font-bold mb-4">📤 Upload Announcement</h2>
      <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-4 mb-6">
        <div>
          <Label>Title</Label>
          <Input value={title} onChange={(e) => setTitle(e.target.value)} />
        </div>
        <div>
          <Label>Course</Label>
          <Select onValueChange={setCourse} value={course}>
            <SelectTrigger>
              <SelectValue placeholder="Select course" />
            </SelectTrigger>
            <SelectContent>
              {courses.map((c) => (
                <SelectItem key={c._id} value={c.name}>
                  {c.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div>
          <Label>Uploaded By</Label>
          <Input value={uploadedBy} onChange={(e) => setUploadedBy(e.target.value)} />
        </div>
        <div>
          <Label>File</Label>
          <Input type="file" onChange={(e) => setFile(e.target.files?.[0] || null)} />
        </div>
        <div className="col-span-2">
          <Button type="submit" className="w-full">
            Upload
          </Button>
        </div>
      </form>

      {message && <p className="mb-4 text-sm text-blue-600">{message}</p>}

      <h3 className="text-lg font-semibold mb-2">📄 Uploaded Files</h3>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Title</TableHead>
            <TableHead>Course</TableHead>
            <TableHead>Uploaded By</TableHead>
            <TableHead>File Name</TableHead>
            <TableHead>Action</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {uploads.map((item) => (
            <TableRow key={item._id}>
              <TableCell>{item.title}</TableCell>
              <TableCell>{item.course}</TableCell>
              <TableCell>{item.uploadedBy}</TableCell>
              <TableCell>{item.file?.name}</TableCell>
              <TableCell>
                <Button onClick={() => handleDownload(item._id)}>Download</Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
