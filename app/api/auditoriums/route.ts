import { NextResponse } from "next/server";
import dbConnect from "@/lib/mongodb";
import Auditorium from "@/app/models/Auditorium";

export async function GET() {
  await dbConnect();
  const auditoriums = await Auditorium.find();
  return NextResponse.json(auditoriums);
}

export async function POST(req: Request) {
  await dbConnect();
  const body = await req.json();
  const newAuditorium = await Auditorium.create(body);
  return NextResponse.json(newAuditorium, { status: 201 });
}
