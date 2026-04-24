import { NextResponse } from "next/server"
import dbConnect from "@/lib/mongodb"
import User from "@/app/models/User" 

export async function GET() {
  await dbConnect()
  
  try {
    const lecturers = await User.find({ role: "lecturer" })
    return NextResponse.json(lecturers)
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch lecturers" }, { status: 500 })
  }
}
