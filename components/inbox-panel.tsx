"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { X, Mail, Check, Star, StarOff, ChevronRight } from "lucide-react"
import { adminMessages, type Message } from "@/lib/data"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

interface InboxPanelProps {
  isOpen: boolean
  onClose: () => void
  userId: string
}

export default function InboxPanel({ isOpen, onClose, userId }: InboxPanelProps) {
  const [messages, setMessages] = useState<Message[]>(adminMessages)
  const [selectedMessage, setSelectedMessage] = useState<Message | null>(null)
  const [unreadCount, setUnreadCount] = useState(0)

  useEffect(() => {
    // Count unread messages
    const count = messages.filter((msg) => !msg.read).length
    setUnreadCount(count)
  }, [messages])

  const handleMessageClick = (message: Message) => {
    // Mark as read when opened
    if (!message.read) {
      const updatedMessages = messages.map((msg) => (msg.id === message.id ? { ...msg, read: true } : msg))
      setMessages(updatedMessages)
    }
    setSelectedMessage(message)
  }

  const handleBackToList = () => {
    setSelectedMessage(null)
  }

  const toggleImportant = (messageId: string, event: React.MouseEvent) => {
    event.stopPropagation()
    const updatedMessages = messages.map((msg) => (msg.id === messageId ? { ...msg, important: !msg.important } : msg))
    setMessages(updatedMessages)
  }

  const markAsRead = (messageId: string, event: React.MouseEvent) => {
    event.stopPropagation()
    const updatedMessages = messages.map((msg) => (msg.id === messageId ? { ...msg, read: true } : msg))
    setMessages(updatedMessages)
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-y-0 right-0 w-full sm:w-80 md:w-96 bg-white shadow-lg z-50 flex flex-col border-l border-gray-200">
      <div className="flex items-center justify-between p-4 border-b border-gray-200">
        <div className="flex items-center">
          <Mail className="h-5 w-5 mr-2 text-gray-600" />
          <h2 className="text-lg font-semibold">Inbox</h2>
          {unreadCount > 0 && (
            <Badge variant="destructive" className="ml-2">
              {unreadCount} new
            </Badge>
          )}
        </div>
        <Button variant="ghost" size="icon" onClick={onClose}>
          <X className="h-5 w-5" />
        </Button>
      </div>

      <div className="flex-1 overflow-auto">
        {selectedMessage ? (
          <div className="p-4">
            <Button variant="ghost" size="sm" className="mb-4 text-sm flex items-center" onClick={handleBackToList}>
              <ChevronRight className="h-4 w-4 mr-1 rotate-180" />
              Back to messages
            </Button>

            <div className="mb-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold">{selectedMessage.subject}</h3>
                <button
                  onClick={(e) => toggleImportant(selectedMessage.id, e)}
                  className="text-yellow-500 hover:text-yellow-600"
                >
                  {selectedMessage.important ? (
                    <Star className="h-5 w-5 fill-yellow-500" />
                  ) : (
                    <StarOff className="h-5 w-5" />
                  )}
                </button>
              </div>
              <p className="text-sm text-gray-500">From: {selectedMessage.sender}</p>
              <p className="text-sm text-gray-500">Date: {selectedMessage.date}</p>
            </div>

            <div className="border-t border-gray-200 pt-4">
              <p className="text-gray-800 whitespace-pre-wrap">{selectedMessage.content}</p>
            </div>
          </div>
        ) : (
          <div>
            {messages.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full p-4 text-center">
                <Mail className="h-12 w-12 text-gray-400 mb-2" />
                <p className="text-gray-500">Your inbox is empty</p>
              </div>
            ) : (
              <ul className="divide-y divide-gray-200">
                {messages.map((message) => (
                  <li
                    key={message.id}
                    className={cn("hover:bg-gray-50 cursor-pointer", !message.read && "bg-blue-50")}
                    onClick={() => handleMessageClick(message)}
                  >
                    <div className="p-4">
                      <div className="flex items-center justify-between">
                        <h3 className={cn("text-sm font-medium", !message.read && "font-semibold")}>
                          {message.subject}
                        </h3>
                        <div className="flex items-center space-x-1">
                          {message.important && <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" />}
                          {!message.read && <div className="h-2 w-2 rounded-full bg-blue-600"></div>}
                        </div>
                      </div>
                      <p className="text-xs text-gray-500 mt-1">From: {message.sender}</p>
                      <p className="text-xs text-gray-500">{message.date}</p>
                      <p className="text-xs text-gray-600 mt-2 line-clamp-2">{message.content}</p>
                      <div className="flex justify-end mt-2 space-x-2">
                        <button
                          onClick={(e) => toggleImportant(message.id, e)}
                          className="text-gray-400 hover:text-yellow-500 p-1"
                        >
                          {message.important ? (
                            <Star className="h-4 w-4 fill-yellow-500 text-yellow-500" />
                          ) : (
                            <Star className="h-4 w-4" />
                          )}
                        </button>
                        {!message.read && (
                          <button
                            onClick={(e) => markAsRead(message.id, e)}
                            className="text-gray-400 hover:text-blue-500 p-1"
                            title="Mark as read"
                          >
                            <Check className="h-4 w-4" />
                          </button>
                        )}
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
