import mongoose from "mongoose"

async function connectDB() {
  try {
    await mongoose.connect(process.env.MONGO_URI as string)

    console.log('BD connected!');
  } catch (error) {
    console.error('DB connection error', error);

    process.exit(1)
  }
}

export default connectDB