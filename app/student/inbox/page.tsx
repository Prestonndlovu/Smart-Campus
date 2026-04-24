"use client"

import React, { useEffect, useState } from "react"
import Sidebar from "@/components/sidebar"
import { Star, StarOff, Check } from "lucide-react"
import StudentSidebar from "@/components/sidebars/StudentSidebar"

export default function StudentInbox() {
  const [user, setUser] = useState<any>(null)
  const [messages, setMessages] = useState<any[]>([])
  const [selectedMessage, setSelectedMessage] = useState<string | null>(null)

  useEffect(() => {
    const userId = localStorage.getItem("loggedInUserId")
    if (!userId) return

    const fetchUserAndMessages = async () => {
      try {
        const resUser = await fetch(`/api/users/${userId}`)
        const userData = await resUser.json()
        setUser(userData)

        const resMessages = await fetch("/api/messages?recipientRole=student")
        const msgData = await resMessages.json()

        const uniqueMessagesMap = new Map()
        msgData.forEach((msg: any) => {
          const key = `${msg.subject}-${msg.content}-${msg.date}`
          if (!uniqueMessagesMap.has(key)) {
            uniqueMessagesMap.set(key, msg)
          }
        })
        setMessages(Array.from(uniqueMessagesMap.values()))
      } catch (error) {
        console.error("Failed to fetch user or messages", error)
      }
    }

    fetchUserAndMessages()
  }, [])

  const toggleImportant = (messageId: string) => {
    setMessages(messages.map((msg) => (msg._id === messageId ? { ...msg, important: !msg.important } : msg)))
  }

  const markAsRead = (messageId: string) => {
    setMessages(messages.map((msg) => (msg._id === messageId ? { ...msg, read: true } : msg)))
  }

  const handleMessageClick = (messageId: string) => {
    markAsRead(messageId)
    setSelectedMessage(selectedMessage === messageId ? null : messageId)
  }

  if (!user) return <div className="p-6 text-gray-600">Loading...</div>

  return (
    <div className="flex flex-col md:flex-row h-screen bg-gray-100">
      <StudentSidebar user={user} />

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
                <h1 className="text-xl md:text-2xl font-bold orange-text text-center md:text-left">INBOX MESSAGES</h1>
              </div>
            </div>
          </div>

          <div className="bg-white shadow rounded-lg overflow-hidden">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Sender</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Subject</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {messages.map((message) => (
                    <React.Fragment key={message._id}>
                      <tr
                        className={`${!message.read ? "bg-blue-50" : ""} cursor-pointer hover:bg-gray-50`}
                        onClick={() => handleMessageClick(message._id)}
                      >
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center">
                            {message.important && <Star className="h-4 w-4 text-yellow-500 fill-yellow-500 mr-2" />}
                            {!message.read && <div className="h-2 w-2 rounded-full bg-blue-600"></div>}
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{message.date}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{message.sender}</td>
                        <td className="px-6 py-4 text-sm text-gray-900 font-medium">{message.subject}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                          <button
                            onClick={(e) => {
                              e.stopPropagation()
                              toggleImportant(message._id)
                            }}
                            className="text-gray-400 hover:text-yellow-500 mr-2"
                          >
                            {message.important ? (
                              <Star className="h-5 w-5 fill-yellow-500 text-yellow-500" />
                            ) : (
                              <StarOff className="h-5 w-5" />
                            )}
                          </button>
                          {!message.read && (
                            <button
                              onClick={(e) => {
                                e.stopPropagation()
                                markAsRead(message._id)
                              }}
                              className="text-gray-400 hover:text-blue-500"
                            >
                              <Check className="h-5 w-5" />
                            </button>
                          )}
                        </td>
                      </tr>
                      {selectedMessage === message._id && (
                        <tr>
                          <td colSpan={5} className="px-6 py-4 bg-gray-50">
                            <div className="border-t border-gray-200 pt-4">
                              <h3 className="text-lg font-medium mb-2">{message.subject}</h3>
                              <p className="text-sm text-gray-500 mb-4">
                                From: {message.sender} • {message.date}
                              </p>
                              <div className="bg-white p-4 rounded border border-gray-200">
                                <p className="text-gray-800 whitespace-pre-wrap">{message.content}</p>
                              </div>
                            </div>
                          </td>
                        </tr>
                      )}
                    </React.Fragment>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}