import mongoose from 'mongoose'

const TestUploadSchema = new mongoose.Schema({
  name: String,
  course: String,
  fileName: String,
  fileType: String,
  fileData: Buffer,
  uploadedAt: { type: Date, default: Date.now },
})

export default mongoose.models.TestUpload || mongoose.model('TestUpload', TestUploadSchema)
