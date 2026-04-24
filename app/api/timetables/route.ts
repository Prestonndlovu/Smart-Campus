// File: app/api/timetables/route.ts

import { NextResponse } from "next/server"
import dbConnect from "@/lib/mongodb"
import Timetable from "@/app/models/Timetable"

export async function POST(req: Request) {
  try {
    await dbConnect()
    const formData = await req.formData()

    const title = formData.get("title")?.toString()
    const course = formData.get("course")?.toString()
    const uploadedBy = formData.get("uploadedBy")?.toString()
    const file = formData.get("attachment") as File

    if (!title || !course || !uploadedBy || !file) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    const buffer = Buffer.from(await file.arrayBuffer())

    const saved = await Timetable.create({
      title,
      course,
      uploadedBy,
      uploadedOn: new Date(),
      file: {
        name: file.name,
        type: file.type,
        size: file.size,
        data: buffer,
      },
    })

    return NextResponse.json({ success: true, message: "Timetable uploaded", data: saved })
  } catch (err) {
    console.error("❌ Timetable upload error:", err)
    return NextResponse.json({ error: "Server error" }, { status: 500 })
  }
}


export async function GET() {
  await dbConnect()

  try {
    const timetables = await Timetable.find().sort({ uploadedOn: -1 })
    return NextResponse.json({ timetables })
  } catch (err) {
    return NextResponse.json({ error: "Failed to fetch records" }, { status: 500 })
  }
}

