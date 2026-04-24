import { NextRequest, NextResponse } from "next/server"
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"
import dbConnect from "@/lib/mongodb"
import User from "@/app/models/User"

const JWT_SECRET = process.env.JWT_SECRET!

export async function POST(req: NextRequest) {
  await dbConnect()
  const { email, password } = await req.json()

  if (!email || !password) {
    return NextResponse.json({ error: "Missing fields" }, { status: 400 })
  }

  const user = await User.findOne({ email })
  if (!user) {
    return NextResponse.json({ error: "Invalid email or password" }, { status: 401 })
  }

  const isMatch = await bcrypt.compare(password, user.password)
  if (!isMatch) {
    return NextResponse.json({ error: "Invalid email or password" }, { status: 401 })
  }

  const token = jwt.sign(
    { id: user._id, email: user.email, role: user.role },
    JWT_SECRET,
    { expiresIn: "2h" }
  )

  return NextResponse.json({
    token,
    role: user.role,
    defaultPassword: user.defaultPassword,
    studentId: user.studentId || null,
    lecturerId: user.lecturerId || null,
    userId: user._id.toString(),

  }, { status: 200 })
}
