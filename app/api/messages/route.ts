// File: app/api/messages/route.ts

import { NextResponse } from "next/server"
import dbConnect from "@/lib/mongodb"
import Message from "@/app/models/Messages"

export async function GET(req: Request) {
  await dbConnect()

  const { searchParams } = new URL(req.url)
  const recipientRole = searchParams.get("recipientRole")

  const filter: any = {}
  if (recipientRole) {
    filter.$or = [
      { recipientRole: "all" },
      { recipientRole: recipientRole }
    ]
  }

  const messages = await Message.find(filter).sort({ date: -1 })
  return NextResponse.json(messages)
}

export async function POST(req: Request) {
  await dbConnect()
  const body = await req.json()

  const { subject, message, senderId } = body

  if (!subject || !message || !senderId) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
  }

  const now = new Date().toISOString().split("T")[0]

  const newMessage = await Message.create({
    subject,
    content: message,
    sender: "Admin",
    senderId,
    date: now,
    recipientRole: "all",
    important: false,
    read: false
  })

  return NextResponse.json({ success: true, message: newMessage })
}
