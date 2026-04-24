// File: app/models/Message.ts
import mongoose from "mongoose"

const MessageSchema = new mongoose.Schema({
  subject: String,
  content: String,
  sender: String,
  senderId: String,
  date: String,
  recipientRole: String,
  important: Boolean,
  read: Boolean,
})

export default mongoose.models.Message || mongoose.model("Message", MessageSchema)
