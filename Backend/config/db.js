import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config({ path: `.env.${process.env.MONGO_URI}` });


const connectDB = async () => {
  try {
    console.log(`NODE_ENV: ${process.env.NODE_ENV}`);
    console.log(`MongoDB URI: ${process.env.MONGO_URI} Databse is connecting` );
    await mongoose.connect(process.env.MONGO_URI);
    console.log(`${process.env.NODE_ENV} DB Connected`);
  } catch (error) {
    console.error(`${process.env.NODE_ENV} DB Error:`, error.message);
    process.exit(1);
  }
};

export default connectDB;

