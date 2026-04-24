"use client"

import { useEffect, useState } from "react"
import Sidebar from "@/components/sidebar"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import LecturerSidebar from "@/components/sidebars/LecturerSidebar"

export default function LecturerSchedules() {
  const [user, setUser] = useState<any>(null)
  const [bookings, setBookings] = useState<any[]>([])
  const [auditoriums, setAuditoriums] = useState<string[]>([])

  const [form, setForm] = useState({
    auditorium: "",
    course: "",
    group: "",
    date: "",
    timeIn: "",
    timeOut: "",
    additionalNotes: "",
    requirements: {
      microphone: false,
      projector: false,
      sound: false,
      recording: false,
      streaming: false,
      whiteboard: false,
    },
    approved: false,
  })

  useEffect(() => {
    const userId = localStorage.getItem("loggedInUserId")
    if (!userId) return

    const fetchUser = async () => {
      try {
        const res = await fetch(`/api/users/${userId}`)
        const data = await res.json()
        setUser(data)
      } catch (err) {
        console.error("Failed to fetch user data", err)
      }
    }

    fetchUser()
  }, [])

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const res = await fetch("/api/bookings")
        const data = await res.json()
        setBookings(data)
      } catch (err) {
        console.error("Failed to fetch bookings", err)
      }
    }

    const fetchAuditoriums = async () => {
      try {
        const res = await fetch("/api/auditoriums")
        const data = await res.json()
        const codes = data.map((item: any) => item.code)
        setAuditoriums(codes)
      } catch (err) {
        console.error("Failed to fetch auditoriums", err)
      }
    }

    fetchBookings()
    fetchAuditoriums()
    const interval = setInterval(fetchBookings, 30000)
    return () => clearInterval(interval)
  }, [])

  const isAuditoriumBooked = (auditoriumCode: string) => {
    const now = new Date()
    return bookings.some((booking) => {
      return (
        booking.auditorium.toLowerCase() === auditoriumCode.toLowerCase() &&
        new Date(booking.startTime) <= now &&
        new Date(booking.endTime) >= now
      )
    })
  }


  const isTimeConflict = (time: string, isStart: boolean) => {
  if (!form.date || !form.auditorium || !time) return false
  const selected = new Date(`${form.date}T${time}`)
  return bookings.some((booking) => {
    if (booking.auditorium !== form.auditorium) return false
    const start = new Date(booking.startTime)
    const end = new Date(booking.endTime)
    return isStart ? selected >= start && selected < end : selected > start && selected <= end
  })

  const isBookingConflict = () => {
  return isTimeConflict(form.timeIn, true) || isTimeConflict(form.timeOut, false)
}

}
const isBookingConflict = () => {
  return isTimeConflict(form.timeIn, true) || isTimeConflict(form.timeOut, false)
}


  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async () => {
    if (!form.approved) return alert("You must approve the submission.")
    if (!user || !user.lecturerId) return alert("Missing lecturer ID")
    if (isBookingConflict()) { return alert("Selected time conflicts with an existing booking.")
}


    const payload = {
      auditorium: form.auditorium,
      course: form.course,
      group: form.group,
      startTime: `${form.date}T${form.timeIn}`,
      endTime: `${form.date}T${form.timeOut}`,
      lecturerId: user.lecturerId,
      additionalNotes: form.additionalNotes,
      requirements: form.requirements,
    }

    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      })

      const data = await res.json()
      if (!res.ok) throw new Error(data.error || "Booking failed")
      alert("Booking successful ✅")
    } catch (err) {
      console.error("Booking submission failed", err)
      alert("Booking failed ❌")
    }
  }

  if (!user) return <div className="p-6">Loading user data...</div>

  return (
    <div className="min-h-screen bg-gray-100 flex">
      <LecturerSidebar user={user} />
      <main className="flex-1 p-6">
        <h1 className="text-2xl font-bold orange-text mb-6">BOOK AUDITORIUM</h1>

        <div className="flex flex-col lg:flex-row gap-6 mb-10">
          {/* Real-time status blocks */}
          <div className="lg:w-1/2">
            <h2 className="text-lg font-semibold mb-4">Auditorium Availability</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
              {auditoriums.map((aud) => {
                const isBooked = isAuditoriumBooked(aud)
                return (
                  <div
                    key={aud}
                    className={`p-4 rounded shadow text-center font-semibold ${
                      isBooked ? "bg-red-500 text-white" : "bg-green-500 text-white"
                    }`}
                  >
                    {aud} – {isBooked ? "BOOKED" : "AVAILABLE"}
                  </div>
                )
              })}
            </div>
          </div>

          {/* Booking Form */}
          <div className="bg-white p-6 rounded shadow-md lg:w-1/2">
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700">Module Code</label>
              <Input name="course" value={form.course} onChange={handleInputChange} placeholder="e.g. 74885" />
            </div>

            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700">Auditorium</label>
              <select
                name="auditorium"
                value={form.auditorium}
                onChange={handleInputChange}
                className="w-full border border-gray-300 rounded px-3 py-2 text-sm"
              >
                <option value="">Select an auditorium</option>
                {auditoriums.map((aud) => (
                  <option key={aud} value={aud} disabled={isAuditoriumBooked(aud)}>
                    {aud} {isAuditoriumBooked(aud) ? "— BOOKED" : ""}
                  </option>
                ))}
              </select>
            </div>

            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700">Group</label>
              <Input name="group" value={form.group} onChange={handleInputChange} placeholder="e.g. A" />
            </div>

            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Date</label>
                <Input type="date" name="date" value={form.date} onChange={handleInputChange} />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-sm font-medium text-gray-700">Time In</label>
                  <Input type="time" name="timeIn" value={form.timeIn} onChange={handleInputChange} />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Time Out</label>
                  <Input type="time" name="timeOut" value={form.timeOut} onChange={handleInputChange} />
                </div>
              </div>
            </div>

            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700">Additional Notes</label>
              <Textarea
                name="additionalNotes"
                value={form.additionalNotes}
                onChange={handleInputChange}
                placeholder="Describe setup needs..."
              />
            </div>

            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">Select Requirements</label>
              {Object.entries(form.requirements).map(([key, value]) => (
                <div key={key} className="flex items-center space-x-2 mb-2">
                  <Checkbox
                    checked={value}
                    onCheckedChange={(val) =>
                      setForm((prev) => ({
                        ...prev,
                        requirements: {
                          ...prev.requirements,
                          [key]: val === true,
                        },
                      }))
                    }
                  />
                  <label className="text-sm capitalize">{key}</label>
                </div>
              ))}
            </div>

            <div className="flex items-center space-x-2 mb-6">
              <Checkbox
                checked={form.approved}
                onCheckedChange={(val) => setForm((prev) => ({ ...prev, approved: val === true }))}
              />
              <label className="text-sm">I approve the submission</label>
            </div>

          <Button
            className="w-full bg-orange-600 text-white"
            onClick={handleSubmit}
            disabled={isBookingConflict()}
          >
            {isBookingConflict() ? "Time Slot Unavailable" : "Submit Booking"}
          </Button>

          </div>
        </div>

        {/* Booking Table */}
        <div className="bg-white p-6 rounded shadow-md">
          <h2 className="text-lg font-semibold mb-4">Current Bookings</h2>
          <div className="overflow-x-auto">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="text-left border-b border-gray-300">
                  <th className="py-2 px-4">Auditorium</th>
                  <th className="py-2 px-4">Module Code</th>
                  <th className="py-2 px-4">Group</th>
                  <th className="py-2 px-4">Date</th>
                  <th className="py-2 px-4">Time In</th>
                  <th className="py-2 px-4">Time Out</th>
                </tr>
              </thead>
              <tbody>
                {bookings.map((booking, index) => {
                  const start = new Date(booking.startTime)
                  const end = new Date(booking.endTime)
                  return (
                    <tr key={index} className="border-b border-gray-100">
                      <td className="py-2 px-4">{booking.auditorium}</td>
                      <td className="py-2 px-4">{booking.course}</td>
                      <td className="py-2 px-4">{booking.group}</td>
                      <td className="py-2 px-4">{start.toLocaleDateString()}</td>
                      <td className="py-2 px-4">{start.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</td>
                      <td className="py-2 px-4">{end.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  )
}
