import { NextResponse } from "next/server";
import dbConnect from "@/lib/mongodb";
import Auditorium from "@/app/models/Auditorium";

export async function PUT(req: Request, { params }: { params: { id: string } }) {
  await dbConnect();
  const body = await req.json();
  const updated = await Auditorium.findByIdAndUpdate(params.id, body, { new: true });
  return NextResponse.json(updated);
}

export async function DELETE(req: Request, { params }: { params: { id: string } }) {
  await dbConnect();
  await Auditorium.findByIdAndDelete(params.id);
  return NextResponse.json({ success: true });
}
