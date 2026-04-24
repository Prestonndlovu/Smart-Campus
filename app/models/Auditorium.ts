import mongoose, { Schema, model, models } from "mongoose";

const AuditoriumSchema = new Schema(
  {
    code: {
      type: String,
      required: true,
      unique: true,
    },
    building: {
      type: String,
      required: true,
    },
    floor: {
      type: String,
      required: true,
    },
    capacity: {
      type: Number,
      required: true,
    },
    color: {
      type: String,
      default: "bg-red-500",
    },
    available: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

// Prevent model overwrite during hot-reloading in development
const Auditorium = models.Auditorium || model("Auditorium", AuditoriumSchema);

export default Auditorium;
