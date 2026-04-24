import { NextResponse } from "next/server"
import dbConnect from "@/lib/mongodb"
import Booking from "@/app/models/Booking"

export async function GET() {
  await dbConnect()
  const bookings = await Booking.find().sort({ startTime: 1 })
  return NextResponse.json(bookings)
}

export async function POST(req: Request) {
  await dbConnect()
  const body = await req.json()

  const { auditorium, course, group, startTime, endTime, lecturerId, additionalNotes, requirements } = body

  if (!auditorium || !course || !group || !startTime || !endTime || !lecturerId) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
  }

  const newStart = new Date(startTime)
  const newEnd = new Date(endTime)

  // Double Booking Check
  const conflict = await Booking.findOne({
    auditorium,
    $or: [
      {
        startTime: { $lt: newEnd },
        endTime: { $gt: newStart },
      },
    ],
  })

  if (conflict) {
    return NextResponse.json(
      { error: "Time conflict: This auditorium is already booked during that time." },
      { status: 409 }
    )
  }

  // Proceed if no conflict
  const newBooking = new Booking({
    auditorium,
    course,
    group,
    startTime,
    endTime,
    lecturerId,
    additionalNotes: additionalNotes || "",
    requirements: requirements || {},
  })

  await newBooking.save()

  return NextResponse.json({ success: true, message: "Booking created" })
}
