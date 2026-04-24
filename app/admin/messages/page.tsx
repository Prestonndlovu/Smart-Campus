"use client"

import { useEffect, useState } from "react"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export default function MessagesPage() {
  const [user, setUser] = useState<any>(null)
  const [subject, setSubject] = useState("")
  const [message, setMessage] = useState("")
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)

  useEffect(() => {
    const userId = localStorage.getItem("loggedInUserId")
    if (!userId) return

    const fetchUser = async () => {
      try {
        const res = await fetch(`/api/users/${userId}`)
        const data = await res.json()
        if (res.ok) setUser(data)
        else console.error("User fetch failed:", data)
      } catch (err) {
        console.error("Error fetching user:", err)
      }
    }

    fetchUser()
  }, [])

  const handleSend = async () => {
    if (!subject.trim() || !message.trim()) {
      alert("Subject and message are required")
      return
    }

    if (!user?._id || !user?.firstName) {
      alert("User info missing")
      return
    }

    setLoading(true)

    const payloadBase = {
      subject,
      message,
      senderId: user._id,
      sender: `${user.firstName} ${user.surname}`,
    }

    try {
      // Send to lecturers
      await fetch("/api/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...payloadBase, recipientRole: "lecturer" }),
      })

      // Send to students
      await fetch("/api/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...payloadBase, recipientRole: "student" }),
      })

      setSuccess(true)
      setSubject("")
      setMessage("")
      setTimeout(() => setSuccess(false), 3000)
    } catch (err) {
      console.error("Error sending message:", err)
      alert("Error sending message")
    } finally {
      setLoading(false)
    }
  }

  if (!user) return <div className="p-6 text-gray-600">Loading user data...</div>

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      <div className="max-w-3xl mx-auto bg-white p-8 rounded-xl shadow-lg">
        <h1 className="text-3xl font-bold text-orange-500 mb-2">Send Message</h1>
        <p className="text-sm text-gray-500 mb-6">This message will be delivered to all students and lecturers.</p>

        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Subject</label>
            <Input
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="Enter subject"
              className="rounded-md"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
            <Textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Write your message here..."
              rows={6}
              className="rounded-md"
            />
          </div>

          <Button
            onClick={handleSend}
            disabled={loading}
            className="bg-orange-500 text-white hover:bg-orange-600 w-full py-2 rounded-md"
          >
            {loading ? "Sending..." : "Send Message"}
          </Button>

          {success && (
            <p className="text-green-600 font-medium mt-4 animate-pulse">
              ✅ Message sent successfully!
            </p>
          )}
        </div>
      </div>
    </div>
  )
}
