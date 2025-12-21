import mongoose, { Schema } from 'mongoose';

const orderSchema = new Schema(
  {
    customer: { required: true, type: Schema.Types.ObjectId, ref: 'User' },
    driver: { type: Schema.Types.ObjectId, ref: 'User', default: null },
    from: {
      lat: { type: Number, default: 0 },
      lng: { type: Number, default: 0 }
    },
    to: {
      lat: { type: Number, default: 0 },
      lng: { type: Number, default: 0 }
    },
    status: {
      type: String,
      enum: ['pending', 'on_way', 'canceled', 'delivered', 'assigned'],
      default: 'pending'
    },
    volume: { type: String, default: '' },
    tonnage: { type: Number, default: 0 },
  },
  {
    timestamps: true,
  }
)

export default mongoose.model('Order', orderSchema)
