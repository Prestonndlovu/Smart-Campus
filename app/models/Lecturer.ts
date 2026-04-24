import mongoose from "mongoose"

const LecturerSchema = new mongoose.Schema({
  lecturerId: String,
  surname: String,
  firstName: String,
  idNumber: String,
  dob: String,
  contact: String,
  altContact: String,
  employmentDate: String,
  email: String,
  address: String,
  course: String,
  year: String,
  groups: [String],
  role: String,
})

export default mongoose.models.Lecturer || mongoose.model("Lecturer", LecturerSchema)
