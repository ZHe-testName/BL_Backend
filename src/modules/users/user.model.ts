import mongoose, { Schema } from "mongoose";

const userSchema = new Schema(
  {
    phone: { type: String, required: true, unique: true },
    role: { type: String, enum: ["driver", "dispatcher"], default: "driver" }
  },
  {
    timestamps: true
  }
)

export default mongoose.model('User', userSchema)
