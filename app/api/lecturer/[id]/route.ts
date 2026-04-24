import { NextRequest, NextResponse } from "next/server"
import dbConnect from "@/lib/mongodb"
import User from "@/app/models/User"
import Course from "@/app/models/Course";

export async function PUT(req: NextRequest, context: { params: { id: string } }) {
  await dbConnect();
  const body = await req.json();
  const { id } = context.params;

  try {
    // 🔍 Look up the course by ID
    const courseDoc = await Course.findOne({ id: body.course });

    if (!courseDoc) {
      return NextResponse.json({ error: "Course not found" }, { status: 404 });
    }

    const updated = await User.findOneAndUpdate(
      { lecturerId: id },
      {
        $set: {
          surname: body.name.split(" ")[0] || "",
          firstName: body.name.split(" ")[1] || "",
          idNumber: body.idNumber,
          contact: body.contactNumber,
          dob: body.dateOfBirth,
          course: courseDoc.name, // ✅ save the name
          role: body.designation,
        },
      },
      { new: true }
    );

    if (!updated) {
      return NextResponse.json({ error: "Lecturer not found" }, { status: 404 });
    }

    return NextResponse.json(updated);
  } catch (err) {
    console.error("Update error:", err);
    return NextResponse.json({ error: "Update failed" }, { status: 500 });
  }
}
