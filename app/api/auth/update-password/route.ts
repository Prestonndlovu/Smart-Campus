import { NextRequest, NextResponse } from "next/server"
import bcrypt from "bcrypt"
import dbConnect from "@/lib/mongodb"
import User from "@/app/models/User"

export async function POST(req: NextRequest) {
  await dbConnect()

  const { email, newPassword } = await req.json()

  if (!email || !newPassword) {
    return NextResponse.json({ error: "Missing fields" }, { status: 400 })
  }

  const hashedPassword = await bcrypt.hash(newPassword, 10)

  const user = await User.findOneAndUpdate(
    { email },
    { password: hashedPassword, defaultPassword: false },
    { new: true }
  )

  if (!user) {
    return NextResponse.json({ error: "User not found" }, { status: 404 })
  }

  return NextResponse.json({ message: "Password updated", userId: user._id }, { status: 200 })
}
