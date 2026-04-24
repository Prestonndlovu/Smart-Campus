import { NextRequest, NextResponse } from "next/server"
import bcrypt from "bcrypt"
import dbConnect from "@/lib/mongodb"
import User from "@/app/models/User"

export async function POST(req: NextRequest) {
  await dbConnect()
  const {
    email,
    password,
    role,
    firstName,
    surname,
    course,
    groups,
    year,
    studentId,
    lecturerId
  } = await req.json()

  const existingUser = await User.findOne({ email })
  if (existingUser) {
    return NextResponse.json({ error: "User already exists" }, { status: 409 })
  }

  const hashedPassword = await bcrypt.hash(password, 10)

  const user = await User.create({
    email,
    password: hashedPassword,
    role,
    defaultPassword: true,
    firstName,
    surname,
    course,
    groups,
    year,
    studentId: studentId || null,
    lecturerId: lecturerId || null,
  })

  return NextResponse.json({ message: "User created", userId: user._id }, { status: 201 })
}
