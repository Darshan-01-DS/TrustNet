import mongoose from 'mongoose';

let isConnected = false;

export async function connectDB() {
  const uri = process.env.MONGODB_URI;

  if (!uri) {
    console.warn('⚠️  MONGODB_URI not set. Running without database.');
    console.warn('   Set MONGODB_URI in .env to connect to MongoDB.');
    return false;
  }

  try {
    await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 5000,
    });
    isConnected = true;
    console.log('✅ MongoDB connected successfully');
    return true;
  } catch (err) {
    console.warn('⚠️  MongoDB connection failed:', err.message);
    console.warn('   The server will run but database operations will fail.');
    console.warn('   Please check your MONGODB_URI in .env');
    return false;
  }
}

export function getConnectionStatus() {
  return isConnected;
}
