import { NextResponse } from "next/server"
import dbConnect from "@/lib/mongodb"
import User from "@/app/models/User"

export async function GET() {
  await dbConnect()

  try {
    // 🔍 Only fetch users where role is "student"
    const students = await User.find({ role: "student" }).sort({ createdAt: -1 })

    return NextResponse.json(students)
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch students" }, { status: 500 })
  }
}
