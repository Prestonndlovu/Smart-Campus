import { NextResponse } from "next/server"
import dbConnect from "@/lib/mongodb"
import Student from "@/app/models/students"

export async function GET(req: Request) {
  await dbConnect()

  const { searchParams } = new URL(req.url)
  const id = searchParams.get("id")

  const exists = await Student.findOne({ studentId: id })
  return NextResponse.json({ exists: !!exists })
}
