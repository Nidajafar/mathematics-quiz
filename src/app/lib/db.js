import mongoose from 'mongoose';

const MONGODB_URI = process.env.MONGODB_URI;

// Agar .env file mein URI na ho to error throw karein
if (!MONGODB_URI) {
  throw new Error('Please define the MONGODB_URI environment variable inside .env.local');
}

// Global cache taake serverless environment mein connection bar-bar restart na ho
let cached = global.mongoose;

if (!cached) {
  cached = global.mongoose = { conn: null, promise: null };
}

async function dbConnect() {
  // Agar pehle se connected hai to wahi connection wapas kar do
  if (cached.conn) {
    return cached.conn;
  }

  // Agar naya connection ban raha hai
  if (!cached.promise) {
    const opts = {
      bufferCommands: false,
    };

    cached.promise = mongoose.connect(MONGODB_URI, opts).then((mongoose) => {
      console.log("🚀 MongoDB Connected Successfully!");
      return mongoose;
    });
  }

  cached.conn = await cached.promise;
  return cached.conn;
}

export default dbConnect;