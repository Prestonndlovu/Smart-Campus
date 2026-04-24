import dbConnect from "@/lib/mongodb";
import User from "@/app/models/User";
import { NextResponse } from "next/server";
import bcrypt from "bcrypt";

// GET user by ID
export async function GET(req: Request, context: { params: { id: string } }) {
  await dbConnect();

  const { id } = context.params;

  try {
    const user = await User.findById(id).lean(); // Return plain JS object
    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    return NextResponse.json(user);
  } catch (error) {
    console.error("User fetch failed:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

// PUT to update user fields like password or defaultPassword
export async function PUT(req: Request, { params }: { params: { id: string } }) {
  await dbConnect();

  const { newPassword } = await req.json();

  if (!newPassword) {
    return NextResponse.json({ error: "Missing new password" }, { status: 400 });
  }

  try {
    // ✅ Hash the new password before saving
    const hashedPassword = await bcrypt.hash(newPassword, 10);

    const updatedUser = await User.findByIdAndUpdate(
      params.id,
      {
        password: hashedPassword,
        defaultPassword: false,
      },
      { new: true }
    );

    if (!updatedUser) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    return NextResponse.json({ success: true, user: updatedUser });
  } catch (err) {
    return NextResponse.json({ error: "Failed to update password" }, { status: 500 });
  }
}