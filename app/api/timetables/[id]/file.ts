import { NextResponse } from "next/server"
import dbConnect from "@/lib/mongodb"
import Timetable from "@/app/models/Timetable"

export async function GET(
  _req: Request,
  context: { params: { id: string } }
) {
  console.log("✅ FILE ROUTE HIT:", context.params.id)

  await dbConnect()

  const timetable = await Timetable.findById(context.params.id).lean() as {
    file?: {
      name: string
      type: string
      data: Buffer
    }
  } | null

  if (!timetable || !timetable.file || !timetable.file.data) {
    console.log("❌ File not found")
    return NextResponse.json({ error: "File not found" }, { status: 404 })
  }

  const { name, type, data } = timetable.file
  const buffer = Buffer.isBuffer(data) ? data : Buffer.from(data)

  return new Response(buffer, {
    headers: {
      "Content-Type": type || "application/octet-stream",
      "Content-Disposition": `attachment; filename="${name || 'file'}"`,
      "Content-Length": buffer.length.toString(),
    },
  })
}
