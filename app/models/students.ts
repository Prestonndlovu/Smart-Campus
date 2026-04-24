import mongoose from "mongoose"

const KinSchema = new mongoose.Schema({
  relationship: String,
  fullName: String,
  contact: String,
})

const DocumentSchema = new mongoose.Schema({
  name: String,
  entryDate: String,
  expiryDate: String,
  uploadedBy: String,
  uploadedOn: String,
  expiresIn: String,
})

const UserSchema = new mongoose.Schema(
  {
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    defaultPassword: { type: Boolean, default: true },

    // Common profile fields
    role: {
      type: String,
      enum: ["student", "lecturer", "admin"],
      required: true,
    },

    // Student-specific
    studentId: { type: String, unique: true, sparse: true },
    lecturerId: { type: String, unique: true, sparse: true },

    surname: String,
    firstName: String,
    idNumber: String,
    dob: String,
    contact: String,
    altContact: String,
    enrollmentDate: String,
    address: String,
    course: String,
    year: String,
    groups: [String],

    kin: [KinSchema],
    documents: [DocumentSchema],
  },
  { timestamps: true }
)

// This will save to the "users" collection in MongoDB
export default mongoose.models.User || mongoose.model("User", UserSchema)
