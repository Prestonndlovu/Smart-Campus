
import { NextResponse } from "next/server";
import dbConnect from "@/lib/mongodb";
import Course from "@/app/models/Course"; // Adjust path as needed

export async function GET() {
  await dbConnect();
  try {
    const courses = await Course.find(); // ← This gets full course data
    return NextResponse.json(courses);
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch courses" }, { status: 500 });
  }
}
