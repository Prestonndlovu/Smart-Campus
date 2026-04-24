import { NextResponse } from "next/server"
import dbConnect from "@/lib/mongodb"
import Student from "@/app/models/students"

export async function POST(req: Request) {
  await dbConnect()
  const data = await req.json()

  try {
    const createdStudent = await Student.create(data)
    return NextResponse.json(createdStudent, { status: 201 })
  } catch (error) {
    return NextResponse.json({ error: "Create failed", details: error }, { status: 500 })
  }
}
