"use client"
import { useEffect } from "react"
import type React from "react"
import { useRouter } from "next/navigation"
import { useState, useRef } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Checkbox } from "@/components/ui/checkbox"
import { Upload, FileText } from "lucide-react"
import DatePicker from "react-datepicker"
import { format } from "date-fns"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

const generateStudentId = () => {
  const date = new Date()
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, "0")
  const day = String(date.getDate()).padStart(2, "0")
  const random = Math.floor(1000 + Math.random() * 9000) // random 4-digit
  return `${year}${month}${day}${random}`
}

export default function EditStudent() {
  const [stats] = useState({
    admin: 56,
    lecturer: 112,
    students: 2127,
  })
  const router = useRouter()
  const [courses, setCourses] = useState<{ id: string; name: string }[]>([]);
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [isDragging, setIsDragging] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)
  

  // Form state
  const [student, setStudent] = useState({
    studentId: "",
    surname: "",
    firstName: "",
    idNumber: "",
    dob: "",
    contact: "",
    altContact: "",
    enrollmentDate: "",
    email: "",
    address: "",
    course: "",
    year: "",
    groups: [] as string[],
    kin: [

      { relationship: "", fullName: "", contact: "" },
      { relationship: "", fullName: "", contact: "" },
      { relationship: "", fullName: "", contact: "" },   
    ],
    documents: [],
    role: ""
  })

useEffect(() => {
  const fetchCourses = async () => {
    try {
      const res = await fetch("/api/courses");
      const data = await res.json();
      setCourses(data); // adjust if your API returns { courses: [...] }
    } catch (error) {
      console.error("Failed to fetch courses:", error);
    }
  };

  fetchCourses();
}, []);

  const handleGroupToggle = (group: string, checked: boolean) => {
    setStudent((prev) => ({
      ...prev,
      groups: checked
        ? [...prev.groups, group]
        : prev.groups.filter((g) => g !== group),
    }))
  }

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    e.stopPropagation()
    setIsDragging(true)
  }

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    e.stopPropagation()
    setIsDragging(false)
  }

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    e.stopPropagation()
    setIsDragging(false)

    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const file = e.dataTransfer.files[0]
      setSelectedFile(file)
    }
  }

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setSelectedFile(e.target.files[0])
    }
  }

  const handleUpload = () => {
    if (selectedFile) {
      const today = new Date()
      const formattedDate = `${today.getFullYear().toString().substr(-2)}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`

      const newDocument = {
        name: selectedFile.name.split(".")[0],
        entryDate: formattedDate,
        expiryDate: "Not Applicable",
        uploadedBy: "MRLCM-005, S. Justin",
        uploadedOn: formattedDate,
        expiresIn: "",
      }

      
      setSelectedFile(null)
      if (fileInputRef.current) {
        fileInputRef.current.value = ""
      }
    }
  }

  const handleSave = async () => {
    const newUserId = student.studentId
    const email = `${newUserId}@smartcampus.com`
  
    const payload = {
      email,
      password: newUserId, // default password is studentId
      role: student.role,
      defaultPassword: true,
      firstName: student.firstName,
      surname: student.surname,
      course: student.course,
      groups: student.groups,
      year: student.year,
      studentId: student.role === "student" ? newUserId : undefined,
      lecturerId: student.role === "lecturer" ? newUserId : undefined,
    }
  
    const res = await fetch("/api/auth/sign-up", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    })
  
    const data = await res.json()
  
    if (res.ok) {
      alert("User saved successfully using the new API")
      router.push("/admin/student")
    } else {
      console.error("Error:", data)
      alert("Failed to save: " + data.error)
    }
  }
  
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target
  
    setStudent((prev) => {
      const updated = { ...prev, [name]: value }
  
     
      return updated
    })
  }
  

  const handleKinChange = (
    index: number,
    field: "relationship" | "fullName" | "contact",
    value: string
  ) => {
    const updatedKin = [...student.kin]
    updatedKin[index][field] = value
    setStudent((prev) => ({ ...prev, kin: updatedKin }))
  }

 
   

  useEffect(() => {
    const generateUniqueId = async () => {
      let unique = false
      let newId = ""
  
      while (!unique) {
        newId = generateStudentId()
        const res = await fetch(`/api/student/check-id?id=${newId}`)
        const data = await res.json()
        if (!data.exists) unique = true
      }
  
      // Generate email using the student ID
    const email = `${newId}@smartcampus.com`

      setStudent((prev) => ({
        ...prev,
        studentId: newId,
        email: `${newId}@smartcampus.com`,
      }))
    }
  
    if (!student.studentId) {
      generateUniqueId()
    }
  }, [])
  

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-orange-500">DASHBOARD</h1>
        <div className="mt-4 flex flex-col md:flex-row md:items-center md:justify-between">
          <div>
            <div className="flex flex-col md:flex-row md:items-center md:space-x-8">
              <div className="flex items-center space-x-2">
                <span className="text-sm text-gray-500">USER:</span>
                <span className="font-medium">ANTHONY SIMPSONS</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-sm text-gray-500">USER ID:</span>
                <span className="font-medium">250185144</span>
              </div>
            </div>
            <div className="mt-2 flex flex-wrap gap-4 md:gap-8">
              <div className="flex items-center space-x-2">
                <span className="text-sm text-gray-500">ADMIN:</span>
                <span className="font-medium">{stats.admin}</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-sm text-gray-500">LECTURER:</span>
                <span className="font-medium">{stats.lecturer}</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-sm text-gray-500">STUDENTS:</span>
                <span className="font-medium">{stats.students}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mb-4">
        <div className="flex items-center space-x-2">
          <Link href="/admin/student">
            <Button variant="outline" size="sm">
              Student List
            </Button>
          </Link>
          <span className="text-sm text-gray-600">View / Edit Student</span>
        </div>
      </div>

      <div className="mb-6">
        <h2 className="text-2xl font-bold text-orange-500">ONBOARD & EDIT STUDENT</h2>
      </div>

      <div className="bg-white rounded-lg shadow p-6">
        <div className="mb-8">
          <h3 className="text-lg font-bold uppercase mb-4">STUDENT INFORMATION</h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Student ID</label>
              <Input name="studentId"placeholder="250318507" value={student.studentId} onChange={handleChange} readOnly/>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Surname</label>
              <Input name="surname" placeholder="Nkosi" value={student.surname} onChange={handleChange}/>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">First Name</label>
              <Input name="firstName"placeholder="Simphiwe" value={student.firstName} onChange={handleChange} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">ID Number / Passport</label>
              <Input name="idNumber" placeholder="9802207584082" value={student.idNumber} onChange={handleChange} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Date Of Birth</label>
              <DatePicker
                selected={student.dob ? new Date(student.dob) : null}
                onChange={(date: Date | null) =>
                  setStudent((prev) => ({
                    ...prev,
                    dob: date ? format(date, "yyyy-MM-dd") : "",
                  }))
                }
                dateFormat="yyyy-MM-dd"
                showYearDropdown
                showMonthDropdown
                dropdownMode="select"
                placeholderText="Select date of birth"
                className="w-full border border-gray-300 rounded px-3 py-2 text-sm"
              />
            </div>
 
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Contact Number</label>
              <Input name="contact" placeholder="071 555 7389"  value={student.contact} onChange={handleChange}/>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Alternate Number</label>
              <Input  name="altContact"placeholder="083 555 2237"  value={student.altContact} onChange={handleChange}/>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Enrollment Date</label>
              <Input name="enrollmentDate" placeholder="YY/MM/DD" value={student.enrollmentDate} onChange={handleChange}/>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
              <Input name="email" placeholder="simphiwejnkosi@email.com"  value={student.email} onChange={handleChange} readOnly/>
            </div>
            <div className="md:col-span-3">
              <label className="block text-sm font-medium text-gray-700 mb-1">Residential Address</label>
              <Textarea
                name="address"
                value={student.address} onChange={handleChange}
                placeholder="25 Lungi Star Drive&#10;Gotham City&#10;Emalahleni&#10;1035"
                className="min-h-[100px]" 
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Course</label>
             <Select
                value={student.course}
                onValueChange={(value) =>
                  setStudent((prev) => ({ ...prev, course: value }))
                }
              >
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select course" />
                </SelectTrigger>
                <SelectContent>
                  {courses.map((course) => (
                    <SelectItem key={course.id} value={course.name}>
                      {course.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Assigned Class</label>
              <Select defaultValue="year1"
                 name="year"
                 value={student.year}
                 onValueChange={(value) =>
                   setStudent((prev) => ({ ...prev, year: value }))}
              >
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select year" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="year1">1st Year</SelectItem>
                  <SelectItem value="year2">2nd Year</SelectItem>
                  <SelectItem value="year3">3rd Year</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Role</label>
            <Select  value={student.role} onValueChange={(value) => setStudent(prev => ({ ...prev, role: value }))}>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select role" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="student">Student</SelectItem>
                <SelectItem value="lecturer">Lecturer</SelectItem>
              </SelectContent>
            </Select>
            </div>
          </div>

          <div className="mt-6">
        <label className="block text-sm font-medium text-gray-700 mb-2">Assigned Groups</label>
        <div className="grid grid-cols-2 md:grid-cols-7 gap-4">
          {["A", "B", "C", "D", "E", "F", "G"].map((group) => (
            <div key={group} className="flex items-center space-x-2">
              <Checkbox
                id={`group-${group}`}
                checked={student.groups.includes(group)}
                onCheckedChange={(checked) =>
                  handleGroupToggle(group, checked as boolean)
                }
              />
              <label htmlFor={`group-${group}`} className="text-sm">
                GROUP {group}
              </label>
            </div>
          ))}
        </div>
</div>

        </div>


        <div className="flex justify-end">
          <Button className="bg-gray-900 text-white hover:bg-gray-800 px-8" onClick={handleSave}>SAVE</Button>
        </div>
      </div>
    </div>
  )
}
