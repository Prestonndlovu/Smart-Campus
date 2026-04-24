import mongoose from "mongoose"

const BookingSchema = new mongoose.Schema({
  auditorium: {
    type: String,
    required: true,
  },
  course: {
    type: String,
    required: true,
  },
  group: {
    type: String,
    required: true,
  },
  startTime: {
    type: Date,
    required: true,
  },
  endTime: {
    type: Date,
    required: true,
  },
  lecturerId: {
    type: String,
    required: true,
  },
  status: {
    type: String,
    enum: ["active", "expired"],
    default: "active",
  },
}, {
  timestamps: true,
})

export default mongoose.models.Booking || mongoose.model("Booking", BookingSchema)
