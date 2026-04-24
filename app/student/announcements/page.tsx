"use client"

import { useEffect, useState } from "react"
import Sidebar from "@/components/sidebar"
import { users } from "@/lib/data"
import { Button } from "@/components/ui/button"
import { X } from "lucide-react"

interface Announcement {
  _id: string
  title: string
  message: string
  postedBy: string
  postedByName: string
  course: string
  group: string
  attachmentUrl?: string
  datePosted: string
}

export default function StudentAnnouncements() {
  const [user] = useState(users.find((u) => u.role === "student") || users[1])
  const [announcements, setAnnouncements] = useState<Announcement[]>([])
  const [selectedNotification, setSelectedNotification] = useState<string | null>(null)

  useEffect(() => {
    const fetchAnnouncements = async () => {
      try {
        const res = await fetch("/api/announcements")
        const data = await res.json()
        setAnnouncements(data)
      } catch (error) {
        console.error("Failed to load announcements", error)
      }
    }

    fetchAnnouncements()
  }, [])

  return (
    <div className="flex flex-col md:flex-row h-screen bg-gray-100">
      <Sidebar user={user} />

      <div className="flex-1 overflow-auto pt-16 md:pt-0">
        <main className="p-4 md:p-6">
          <div className="mb-6 md:mb-8">
            <div className="flex flex-col md:flex-row md:items-center">
              <div className="flex items-center justify-center md:justify-start mb-4 md:mb-0 md:mr-4">
                <img
                  src="/images/logo-black.png"
                  alt="Smart Campus Logo"
                  className="h-16 w-16 md:h-24 md:w-24 object-contain"
                />
              </div>
              <div>
                <h1 className="text-xl md:text-2xl font-bold orange-text text-center md:text-left">ANNOUNCEMENTS</h1>
              </div>
            </div>
          </div>

          <div className="bg-white shadow rounded-lg overflow-hidden">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Date
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Lecturer
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Attachment
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Notification
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {announcements.map((a) => (
                    <tr key={a._id}>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {new Date(a.datePosted).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {a.postedByName}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-blue-500">
                        {a.attachmentUrl ? (
                          <a href={a.attachmentUrl} target="_blank" rel="noopener noreferrer" className="flex items-center hover:underline">
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              className="h-4 w-4 mr-1"
                              fill="none"
                              viewBox="0 0 24 24"
                              stroke="currentColor"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M9 19l3 3m0 0l3-3m-3 3V10"
                              />
                            </svg>
                            Download
                          </a>
                        ) : (
                          "-"
                        )}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-500">
                        <div className="flex items-center justify-between">
                          <div className="truncate max-w-xs">{a.message.substring(0, 60)}...</div>
                          <Button
                            variant="outline"
                            size="sm"
                            className="ml-2 text-xs"
                            onClick={() => setSelectedNotification(a.message)}
                          >
                            View Notification
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </main>
      </div>

      {/* Notification Popup */}
      {selectedNotification && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-lg max-w-2xl w-full max-h-[80vh] overflow-auto">
            <div className="flex items-center justify-between p-4 border-b">
              <h3 className="text-lg font-semibold">Notification Details</h3>
              <button onClick={() => setSelectedNotification(null)} className="text-gray-500 hover:text-gray-700">
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="p-6">
              <p className="text-gray-800 whitespace-pre-wrap">{selectedNotification}</p>
            </div>
            <div className="p-4 border-t flex justify-end">
              <Button variant="outline" onClick={() => setSelectedNotification(null)}>
                Close
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
