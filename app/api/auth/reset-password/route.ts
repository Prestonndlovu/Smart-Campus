// File: app/api/auth/reset-password/route.ts

import { NextResponse } from "next/server"
import dbConnect from "@/lib/mongodb"
import User from "@/app/models/User"
import bcrypt from "bcrypt"

export async function POST(req: Request) {
  await dbConnect()

  try {
    const { email, newPassword } = await req.json()

    if (!email || !newPassword) {
      return NextResponse.json({ success: false, message: "Email and new password are required" }, { status: 400 })
    }

    const user = await User.findOne({ email })

    if (!user) {
      return NextResponse.json({ success: false, message: "User not found" }, { status: 404 })
    }

    const hashedPassword = await bcrypt.hash(newPassword, 10)

    user.password = hashedPassword
    user.defaultPassword = false
    await user.save()

    return NextResponse.json({ success: true, message: "Password updated successfully" })
  } catch (err: any) {
    console.error("Password reset failed:", err)
    return NextResponse.json({ success: false, message: "Internal Server Error" }, { status: 500 })
  }
}
