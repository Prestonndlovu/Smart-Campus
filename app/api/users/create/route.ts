import { dbConnect } from "@/lib/mongodb"
import User from "@/app/models/User"
import { NextRequest, NextResponse } from "next/server"

export async function POST(req: NextRequest) {
  try {
    await dbConnect()
    const body = await req.json()

    const {
      uid,
      userId,
      email,
      role,
      fullName,
      studentId,
      lecturerId,
      course,
      groups,
      groupsResponsibleFor,
    } = body

    // 🔎 Validate shared required fields
    if (!uid || !userId || !email || !role || !fullName) {
      return NextResponse.json({ error: "Missing shared fields" }, { status: 400 })
    }

    // 🔍 Role-based validation
    if (role === "student") {
      if (!studentId || !course || !Array.isArray(groups)) {
        return NextResponse.json({ error: "Missing student fields" }, { status: 400 })
      }
    } else if (role === "lecturer") {
      if (!lecturerId || !Array.isArray(groupsResponsibleFor)) {
        return NextResponse.json({ error: "Missing lecturer fields" }, { status: 400 })
      }
    } else {
      return NextResponse.json({ error: "Invalid role" }, { status: 400 })
    }

    // Check for existing user
    const existingUser = await User.findOne({ uid })
    if (existingUser) {
      return NextResponse.json({ error: "User already exists" }, { status: 409 })
    }

    // Build universal user object
    const newUser = new User({
      uid,
      userId,
      email,
      role,
      fullName,
      studentId: role === "student" ? studentId : undefined,
      course: role === "student" ? course : undefined,
      groups: role === "student" ? groups : [],
      lecturerId: role === "lecturer" ? lecturerId : undefined,
      groupsResponsibleFor: role === "lecturer" ? groupsResponsibleFor : [],
      defaultPassword: true,
    })

    await newUser.save()

    return NextResponse.json({ message: `${role} created`, user: newUser }, { status: 201 })
  } catch (error) {
    console.error("Error creating user:", error)
    return NextResponse.json({ error: "Server error" }, { status: 500 })
  }
}
