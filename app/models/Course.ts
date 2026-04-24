import mongoose from "mongoose"

const CourseSchema = new mongoose.Schema({
  code: String,
  name: String,
  faculty: String,
  duration: String,
  credits: Number,
  status: {
    type: String,
    enum: ["active", "inactive"],
    default: "active",
  },
})

export default mongoose.models.Course || mongoose.model("Course", CourseSchema)
