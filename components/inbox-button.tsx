"use client"

import { useState, useEffect } from "react"
import { Mail } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import InboxPanel from "@/components/inbox-panel"
import { adminMessages } from "@/lib/data"

interface InboxButtonProps {
  userId: string
}

export default function InboxButton({ userId }: InboxButtonProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [unreadCount, setUnreadCount] = useState(0)

  useEffect(() => {
    // Count unread messages
    const count = adminMessages.filter((msg) => !msg.read).length
    setUnreadCount(count)
  }, [])

  const toggleInbox = () => {
    setIsOpen(!isOpen)
  }

  return (
    <>
      <Button
        variant="ghost"
        size="icon"
        onClick={toggleInbox}
        className="relative h-10 w-10 flex items-center justify-center"
        aria-label={`Inbox with ${unreadCount} unread messages`}
      >
        <Mail className="h-6 w-6" />
        {unreadCount > 0 && (
          <Badge
            variant="destructive"
            className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-xs"
          >
            {unreadCount}
          </Badge>
        )}
      </Button>

      <InboxPanel isOpen={isOpen} onClose={() => setIsOpen(false)} userId={userId} />
    </>
  )
}
