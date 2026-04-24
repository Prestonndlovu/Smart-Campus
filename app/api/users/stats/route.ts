import { NextResponse } from "next/server"
import dbConnect from "@/lib/mongodb"
import User from "@/app/models/User"
import Course from "@/app/models/Course"
import Auditorium from "@/app/models/Auditorium"


export async function GET() {
    await dbConnect()
  
    try {
      const studentCount = await User.countDocuments({ role: "student" })
      const lecturerCount = await User.countDocuments({ role: "lecturer" })
      const adminCount = await User.countDocuments({ role: "admin" })
  
      const courseCount = await Course.countDocuments()
      const auditoriumCount = await Auditorium.countDocuments()
  
      return NextResponse.json({
        students: studentCount,
        lecturer: lecturerCount,
        admin: adminCount,
        courses: courseCount,
        auditoriums: auditoriumCount,
      })
    } catch (err) {
      return NextResponse.json({ error: "Failed to fetch counts" }, { status: 500 })
    }
  }
  