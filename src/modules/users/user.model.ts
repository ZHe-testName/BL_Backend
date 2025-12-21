import mongoose, { Schema } from 'mongoose';

const userSchema = new Schema(
  {
    phone: { type: String, required: true, unique: true },
    role: { type: String, enum: ['driver', 'dispatcher', 'client'], default: 'client' },
    name: { type: String },
    avatarUrl: { type: String },
    about: { type: String }, 
    gender: { type: String, enum: ['male', 'female'] }, 
  },
  {
    timestamps: true
  }
)

export default mongoose.model('User', userSchema)
