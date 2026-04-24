// app/api/test-admin/route.ts
import { NextRequest, NextResponse } from "next/server"
import { auth } from "@/lib/firebase-admin"

export async function GET(req: NextRequest) {
  try {
    const users = await auth.listUsers(1) // get first user (safe test)
    return NextResponse.json({
      success: true,
      uid: users.users[0]?.uid || "No users found",
    })
  } catch (error: any) {
    console.error("🔥 Firebase Admin error:", error)
    return NextResponse.json(
      { success: false, message: error.message || "Unknown error" },
      { status: 500 }
    )
  }
}
