// File: app/models/Announcement.ts
import mongoose from "mongoose"

const FileDataSchema = new mongoose.Schema({
  name: String,
  type: String,
  size: Number,
  content: Buffer, // actual file data
})

const announcementSchema = new mongoose.Schema({
  title: String,
  message: String,
  postedByName: String,
  course: String,
  group: String,
  fileData: {
    name: String,
    type: String,
    content: Buffer,  // The file content as a buffer
    size: Number,
  },
  createdAt: Date,
});


export default mongoose.models.Announcement || mongoose.model("Announcement", announcementSchema)
