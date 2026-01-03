import mongoose from "mongoose";

const batchSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String },
  startDate: { type: String, required: true },
  duration: { type: String }, // ex: "3 months"
  timing: { type: String },   // ex: "7 PM - 9 PM"
  price: { type: Number, default: 0 },
  students: [
    {
      userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
      joinedAt: { type: Date, default: Date.now }
    }
  ]
}, { timestamps: true });

export default mongoose.model("Batch", batchSchema);
