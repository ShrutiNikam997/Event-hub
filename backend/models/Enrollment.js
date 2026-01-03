import mongoose from "mongoose";

const enrollmentSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    workshop: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Workshop",
      required: true,
    },

    // Personal Details
    name: {
      type: String,
      required: true,
    },

    age: {
      type: Number,
      required: true,
    },

    email: {
      type: String,
      required: true,
    },

    phone: {
      type: String,
      required: true,
    },

    address: {
      type: String,
      required: true,
    },

    // Academic Details
    college: {
      type: String,
      required: true,
    },

    branch: {
      type: String,
      required: true,
    },

    // Payment
    paymentMethod: {
      type: String,
      enum: ["Online", "Net Banking"],
      required: true,
    },

    paymentStatus: {
      type: String,
      enum: ["pending", "paid"],
      default: "pending",
    },
  },
  { timestamps: true }
);


enrollmentSchema.index(
  { user: 1, workshop: 1 },
  { unique: true }
);


export default mongoose.model("Enrollment", enrollmentSchema);
