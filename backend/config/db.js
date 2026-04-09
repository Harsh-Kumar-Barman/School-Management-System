import dotenv from 'dotenv';
dotenv.config();
import mongoose from 'mongoose';
const connectDB = async () => {
  try {
    console.log(process.env.MONGO_URI);
    const DB_URL = process.env.MONGO_URI || 'mongodb://localhost:27017/school_management';
    const conn = await mongoose.connect(DB_URL);
    console.log(`MongoDB Connected: ${DB_URL}`);
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

export default connectDB;
