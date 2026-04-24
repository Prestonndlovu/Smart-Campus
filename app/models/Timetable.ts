import mongoose from "mongoose"

const FileSchema = new mongoose.Schema({
  name: String,
  type: String,
  size: Number,
  data: Buffer,
})

const TimetableSchema = new mongoose.Schema({
  course: String,
  title: String,
  uploadedBy: String,
  uploadedOn: { type: Date, default: Date.now },
  file: FileSchema,
})

export default mongoose.models.Timetable || mongoose.model("Timetable", TimetableSchema)
