

"use client"

import { useEffect, useState, useRef } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Checkbox } from "@/components/ui/checkbox"
import DatePicker from "react-datepicker"
import { format } from "date-fns"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

const generateLecturerId = () => {
  const date = new Date()
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, "0")
  const day = String(date.getDate()).padStart(2, "0")
  const random = Math.floor(1000 + Math.random() * 9000)
  return `${year}${month}${day}${random}`
}

export default function EditLecturer() {

  const [stats] = useState({
    admin: 56,
    lecturer: 112,
    students: 2127,
  })

  const [lecturer, setLecturer] = useState({
    lecturerId: "",
    surname: "",
    firstName: "",
    idNumber: "",
    dob: "",
    contact: "",
    altContact: "",
    employmentDate: "",
    email: "",
    address: "",
    course: "",
    year: "",
    groups: [] as string[],
    role: "lecturer",
   
  })

const [courses, setCourses] = useState<{ id: string; name: string }[]>([]);
const [adminUser, setAdminUser] = useState<any>(null)
useEffect(() => {
  const fetchCourses = async () => {
    try {
      const res = await fetch("/api/courses");
      const data = await res.json();
      setCourses(data); 
    } catch (error) {
      console.error("Failed to fetch courses:", error);
    }
  };

    const userId = localStorage.getItem("loggedInUserId")
    if (userId) {
      fetch(`/api/users/${userId}`)
        .then((res) => res.json())
        .then(setAdminUser)
        .catch(console.error)
    }


  fetchCourses();
}, []);


  const router = useRouter()

  useEffect(() => {
    const generateId = async () => {
      try {
        let unique = false
        let id = ""
        while (!unique) {
          id = generateLecturerId()
          const res = await fetch(`/api/lecturer/check-id?id=${id}`)
          if (!res.ok) break
          const data = await res.json()
          if (!data.exists) unique = true
        }
        const email = `${id}@smartcampus.com`
        setLecturer((prev) => ({ ...prev, lecturerId: id, email }))
      } catch (err) {
        console.error("ID generation failed", err)
      }
    }
    if (!lecturer.lecturerId) generateId()
  }, [lecturer.lecturerId])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setLecturer((prev) => ({ ...prev, [name]: value }))
  }

  const handleGroupChange = (group: string) => {
    setLecturer((prev) => {
      const isSelected = prev.groups.includes(group)
      const groups = isSelected
        ? prev.groups.filter((g) => g !== group)
        : [...prev.groups, group]
      return { ...prev, groups }
    })
  }

  const handleSave = async () => {
    const newId = lecturer.lecturerId
  
    if (!newId) {
      alert("Lecturer ID not generated yet. Please wait a moment.")
      return
    }
  
    const email = `${newId}@smartcampus.com`
  
    const payload = {
      email,
      password: newId,
      role: "lecturer",
      defaultPassword: true,
      firstName: lecturer.firstName,
      surname: lecturer.surname,
      course: lecturer.course,
      groups: lecturer.groups,
      year: lecturer.year,
      lecturerId: newId,
      dob:lecturer.dob
    }
  
    const res = await fetch("/api/auth/sign-up", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    })
  
    const data = await res.json()
    if (res.ok) {
      alert("Lecturer onboarded successfully")
      router.push("/admin/lecturer")
    } else {
      console.error("Error:", data)
      alert("Failed to onboard: " + data.error)
    }
  }
  

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-orange-500">DASHBOARD</h1>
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
            <div className="mt-2 flex flex-wrap gap-4 md:gap-8">
              <div className="flex items-center space-x-2">
               
              </div>
              <div className="flex items-center space-x-2">
              
              </div>
              <div className="flex items-center space-x-2">
               {/**This where i should put stats */}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mb-4">
        <div className="flex items-center space-x-2">
          <Link href="/admin/lecturer">
            <Button variant="outline" size="sm">
              Lecturer List
            </Button>
          </Link>
          <span className="text-sm text-gray-600">View / Edit Lecturer</span>
        </div>
      </div>

      <div className="mb-6">
        <h2 className="text-2xl font-bold text-orange-500">ONBOARD & EDIT LECTURER</h2>
      </div>

      <div className="bg-white rounded-lg shadow p-6">
        <div className="mb-8">
          <h3 className="text-lg font-bold uppercase mb-4">LECTURER INFORMATION</h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Lecturer ID</label>
              <Input  name="lecturerId" placeholder="250318507" value={lecturer.lecturerId} onChange={handleChange} readOnly />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Surname</label>
              <Input name="surname" placeholder="Nkosi" value={lecturer.surname} onChange={handleChange}/>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">First Name</label>
              <Input name="firstName" placeholder="Simphiwe"  value={lecturer.firstName} onChange={handleChange}/>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">ID Number / Passport</label>
              <Input name="idNumber" placeholder="9802207584082" value={lecturer.idNumber} onChange={handleChange} />
            </div>
           <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Date Of Birth</label>
              <DatePicker
                selected={lecturer.dob ? new Date(lecturer.dob) : null}
                onChange={(date: Date | null) =>
                  setLecturer((prev) => ({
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
              <Input name="contact" placeholder="071 555 7389" value={lecturer.contact} onChange={handleChange} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Alternate Number</label>
              <Input name="altContact" placeholder="083 555 2237"  value={lecturer.altContact} onChange={handleChange}/>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Employment Date</label>
              <Input name="employmentData" placeholder="YY/MM/DD" value={lecturer.employmentDate} onChange={handleChange} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
              <Input  name="email" placeholder="simphiwejnkosi@email.com" value={lecturer.email} onChange={handleChange}/>
            </div>
            <div className="md:col-span-3">
              <label className="block text-sm font-medium text-gray-700 mb-1">Residential Address</label>
              <Textarea
                name="address"
                value={lecturer.address} onChange={handleChange}
                placeholder="25 Lungi Star Drive&#10;Gotham City&#10;Emalahleni&#10;1035"
                className="min-h-[100px]"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Course</label>
               <Select
  value={lecturer.course}
  onValueChange={(courseName) =>
    setLecturer((prev) => ({ ...prev, course: courseName }))
  }
>
  <SelectTrigger className="w-full">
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


            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Assigned Class</label>
              <Select defaultValue="year1"
              
              name="year"
              value={lecturer.year}
              onValueChange={(value) =>
                setLecturer((prev) => ({ ...prev, year: value }))
              }
              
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
              <Select defaultValue="Lecturer"
              
              name="role"
              value={lecturer.role}
              onValueChange={(value) =>
                setLecturer((prev) => ({ ...prev, role: value }))
              }
              
              >
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select role" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="lecturer">lecturer</SelectItem>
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
                    id={`group-${group.toLowerCase()}`}
                    checked={lecturer.groups.includes(group)}
                    onCheckedChange={() => handleGroupChange(group)}
                  />
                  <label htmlFor={`group-${group.toLowerCase()}`} className="text-sm">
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
function setAdminUser(value: any) {
  throw new Error("Function not implemented.")
}

