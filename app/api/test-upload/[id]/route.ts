import dbConnect from '@/lib/mongodb'
import TestUpload from '@/app/models/TestUpload'
import { NextResponse } from 'next/server'

interface UploadDoc {
  fileData: Buffer | Uint8Array
  fileName: string
  fileType: string
}

export async function GET(req: Request, { params }: { params: { id: string } }) {
  try {
    await dbConnect()

    const result = await TestUpload.findById(params.id).lean()
    const file = result as unknown as UploadDoc | null

    if (!file || !file.fileData) {
      return NextResponse.json({ error: 'File not found or missing file data' }, { status: 404 })
    }

    const buffer = Buffer.isBuffer(file.fileData)
      ? file.fileData
      : Buffer.from(file.fileData)

    return new Response(buffer, {
      headers: {
        'Content-Type': file.fileType || 'application/octet-stream',
        'Content-Disposition': `attachment; filename="${file.fileName || 'file'}"`,
      },
    })
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Server error' }, { status: 500 })
  }
}
