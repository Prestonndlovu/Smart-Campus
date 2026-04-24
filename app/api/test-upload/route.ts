import { NextResponse } from 'next/server'
import dbConnect from '@/lib/mongodb'
import TestUpload from '@/app/models/TestUpload'

export const config = {
  api: { bodyParser: false },
  runtime: 'nodejs',
}

export async function POST(req: Request) {
  try {
    await dbConnect()

    const formData = await req.formData()
    const name = formData.get('name')?.toString() || ''
    const course = formData.get('course')?.toString() || ''
    const file = formData.get('file') as File

    if (!name || !course || !file) {
      return NextResponse.json({ error: 'Missing fields' }, { status: 400 })
    }

    const buffer = Buffer.from(await file.arrayBuffer())

    const saved = await TestUpload.create({
      name,
      course,
      fileName: file.name,
      fileType: file.type,
      fileData: buffer,
    })

    return NextResponse.json({
      success: true,
      message: 'File and details saved to MongoDB',
      data: {
        id: saved._id,
        name: saved.name,
        course: saved.course,
        fileName: saved.fileName,
      },
    })
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Server error' }, { status: 500 })
  }
}
