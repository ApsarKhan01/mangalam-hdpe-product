import mongoose from "mongoose";

const specSchema = new mongoose.Schema(
  { parameter: String, specification: String },
  { _id: false }
);

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true },
    description: { type: String, required: true },
    category: { type: String, default: "HDPE Pipes", trim: true },
    images: [{ type: String }],
    certifications: [{ type: String }],
    priceMin: { type: Number, default: 0 },
    priceMax: { type: Number, default: 0 },
    priceCurrency: { type: String, default: "INR" },
    features: [{ type: String }],
    technicalSpecs: [specSchema],
    industryApplications: [{ type: String }],
    shippingInfo: { type: String, default: "6-12 days" },
    returnPolicy: { type: String, default: "If returned within 7 days" },
    datasheetUrl: { type: String, default: "" },
    isFeatured: { type: Boolean, default: false },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

productSchema.index({ name: "text", description: "text", category: "text" });

export default mongoose.model("Product", productSchema);
