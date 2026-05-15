import mongoose from "mongoose";

/** Quote requests, contact form, and catalogue requests */
const enquirySchema = new mongoose.Schema(
  {
    type: {
      type: String,
      required: true,
      enum: ["quote", "contact", "catalogue"],
    },
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true, lowercase: true },
    phone: { type: String, default: "" },
    company: { type: String, default: "" },
    message: { type: String, default: "" },
    productId: { type: mongoose.Schema.Types.ObjectId, ref: "Product" },
    productName: { type: String, default: "" },
    status: {
      type: String,
      enum: ["new", "in_progress", "resolved"],
      default: "new",
    },
  },
  { timestamps: true }
);

export default mongoose.model("Enquiry", enquirySchema);
