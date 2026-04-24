import mongoose, { Schema } from "mongoose"

const UserSchema = new Schema({
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ["admin", "student", "lecturer"], required: true },
  defaultPassword: { type: Boolean, default: true },
  firstName: String,
  surname: String,
  course: String, // for students
  year: String, 
  dob: Date,
  enrollmentDate: String,
  groups: [String], // for students
  studentId: { type: String, default: null },
  lecturerId: { type: String, default: null },

  // 🔽 New field only for lecturers
  teaching: [
    {
      courseCode: String,
      courseName: String,
      year: String,
      groups: [String],
    }
  ]
})



export default mongoose.models.User || mongoose.model("User", UserSchema)
