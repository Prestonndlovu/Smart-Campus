
import { NextResponse } from "next/server";
import dbConnect from "@/lib/mongodb";
import Announcement from "@/app/models/Announcements"; 
import mongoose from "mongoose";

export async function GET(req: Request, { params }: { params: { id: string } }) {
  await dbConnect();

  try {
    const { id } = params;

    // Check if the ID is valid (MongoDB ObjectId format)
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json({ error: "Invalid ID" }, { status: 400 });
    }

    // Fetch the announcement by ID
    const announcement = await Announcement.findById(id);

    if (!announcement || !announcement.fileData) {
      return NextResponse.json({ error: "File not found" }, { status: 404 });
    }

    const { fileData } = announcement;

    // Check if fileData.content exists and send as a response
    return new Response(fileData.content, {
      headers: {
        "Content-Type": fileData.type, // The file MIME type
        "Content-Disposition": `attachment; filename="${fileData.name}"`, // Set filename for download
      },
    });
  } catch (err) {
    console.error("❌ Failed to fetch file:", err);
    return NextResponse.json({ error: "Failed to fetch file" }, { status: 500 });
  }
}
