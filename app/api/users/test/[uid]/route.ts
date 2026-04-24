import { dbConnect } from "@/lib/mongodb";
import User from "@/app/models/User";
import { NextRequest, NextResponse } from "next/server";

interface Params {
  uid: string;
}

export async function GET(
  req: NextRequest,
  { params }: { params: Params }
) {
  try {
    console.log("🛠 Received UID:", params.uid);
    await dbConnect();
    console.log("🔗 Connected to MongoDB");

    const user = await User.findOne({ uid: params.uid });
    console.log("🔎 MongoDB result:", user);
    if (!user) {
      console.log("❌ No user found for UID:", params.uid);
      return NextResponse.json({ message: "User not found in MongoDB." }, { status: 404 });
    }

    console.log("✅ User found:", user);
    return NextResponse.json({
      message: "✅ User found in MongoDB.",
      user: {
        uid: user.uid,
        userId: user.userId,
        email: user.email,
        role: user.role,
        defaultPassword: user.defaultPassword
      }
    });
  } catch (error) {
    console.error("🔥 Error fetching user:", error);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
