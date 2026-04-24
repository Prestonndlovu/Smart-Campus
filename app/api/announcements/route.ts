// File: app/api/announcements/route.ts
import { NextResponse } from "next/server"
import dbConnect from "@/lib/mongodb"
import Announcement from "@/app/models/Announcements"

export async function POST(req: Request) {
  await dbConnect()

  try {
    const formData = await req.formData()
    const title = formData.get("title")?.toString()
    const group = formData.get("group")?.toString()
    const course = formData.get("course")?.toString()
    const message = formData.get("message")?.toString()
    const postedBy = formData.get("postedBy")?.toString()
    const postedByName = formData.get("postedByName")?.toString()

    // ❗ Validate required fields
    if (!title || !group || !course || !message || !postedBy || !postedByName) {
      return NextResponse.json({ success: false, message: "Missing required fields" }, { status: 400 })
    }

    // Handle file upload to MongoDB
    let fileData = null
    const file = formData.get("file") as File
    if (file && file.size > 0) {
      const buffer = Buffer.from(await file.arrayBuffer())
      fileData = {
        name: file.name,
        size: file.size,
        type: file.type,
        content: buffer,
      }
    }

    const saved = await Announcement.create({
      title,
      group,
      course,
      message,
      postedBy,
      postedByName,
      fileData,
      createdAt: new Date(),
    })

    return NextResponse.json({ success: true, data: saved })
  } catch (error) {
    console.error("❌ Announcement API error:", error)
    return NextResponse.json({ success: false, message: "Server error" }, { status: 500 })
  }
}

export async function GET() {
  await dbConnect()

  try {
    const announcements = await Announcement.find().sort({ createdAt: -1 })

    return NextResponse.json({
      success: true,
      announcements,
    })
  } catch (error) {
    console.error("❌ Failed to fetch announcements:", error)
    return NextResponse.json(
      { success: false, message: "Failed to fetch announcements" },
      { status: 500 }
    )
  }
}