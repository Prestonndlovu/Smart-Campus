import { NextResponse } from "next/server"
import dbConnect from "@/lib/mongodb"
import mongoose from "mongoose"

export async function GET() {
  try {
    await dbConnect()

    // Optional: Check current database name to confirm connection
    const dbName = mongoose.connection.name

    return NextResponse.json({
      success: true,
      message: `Connected to MongoDB: ${dbName}`,
    })
  } catch (error) {
    console.error("❌ MongoDB connection failed:", error)
    return NextResponse.json(
      { success: false, message: "Failed to connect to MongoDB" },
      { status: 500 }
    )
  }
}
