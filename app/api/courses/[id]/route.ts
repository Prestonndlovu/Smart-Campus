import { NextResponse } from "next/server"
import dbConnect from "@/lib/mongodb"
import Course from "@/app/models/Course"

// PUT: Update a course by ID
export async function PUT(req: Request, { params }: { params: { id: string } }) {
  try {
    await dbConnect()
    const body = await req.json()
    const updated = await Course.findByIdAndUpdate(params.id, body, { new: true })

    if (!updated) {
      return NextResponse.json({ message: "Course not found" }, { status: 404 })
    }

    return NextResponse.json(updated)
  } catch (error) {
    return NextResponse.json({ message: "Error updating course", error }, { status: 500 })
  }
}

// DELETE: Remove a course by ID
export async function DELETE(_: Request, { params }: { params: { id: string } }) {
  try {
    await dbConnect()
    const deleted = await Course.findByIdAndDelete(params.id)

    if (!deleted) {
      return NextResponse.json({ message: "Course not found" }, { status: 404 })
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    return NextResponse.json({ message: "Error deleting course", error }, { status: 500 })
  }
}
