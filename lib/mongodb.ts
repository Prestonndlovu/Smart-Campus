import mongoose from "mongoose"

const MONGODB_URI = process.env.MONGODB_URI!

let cached = (global as any).mongoose || { conn: null, promise: null }

export async function dbConnect() {
  if (cached.conn) return cached.conn

  if (!cached.promise) {
    cached.promise = mongoose.connect(MONGODB_URI, {
      bufferCommands: false,
      ssl: true,
      tlsAllowInvalidCertificates: true, // Only use for dev
    })
    .then((mongoose) => {
      console.log("✅ MongoDB Connected")
      return mongoose
    })
    .catch((err) => {
      console.error("❌ MongoDB connection error:", err)
      throw err
    })
  }

  cached.conn = await cached.promise
  return cached.conn
}

export default dbConnect
