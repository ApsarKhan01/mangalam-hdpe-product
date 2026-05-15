import "dotenv/config";
import mongoose from "mongoose";
import Admin from "../models/Admin.js";
import Product from "../models/Product.js";
import FAQ from "../models/FAQ.js";
import { connectDB } from "../config/db.js";

async function seed() {
  await connectDB();

  await Promise.all([Admin.deleteMany({}), Product.deleteMany({}), FAQ.deleteMany({})]);

  const admin = await Admin.create({
    name: "System Admin",
    email: process.env.ADMIN_EMAIL || "admin@mangalam.com",
    password: process.env.ADMIN_PASSWORD || "Admin@123",
  });

  const product = await Product.create({
    name: "Premium HDPE Pipes & Coils for Modern Infrastructure",
    slug: "premium-hdpe-pipes-coils",
    description:
      "High-performance HDPE piping solutions for municipal, industrial, and infrastructure projects.",
    category: "HDPE Pipes",
    images: [
      "https://images.unsplash.com/photo-1569263979101-423c7d2e51a9?auto=format&fit=crop&w=900&q=80",
    ],
    certifications: ["BIS Certified", "ISO Certified", "CE Certified"],
    priceMin: 480000,
    priceMax: 790000,
    features: [
      "Leak-Proof Fusion Joints",
      "Chemical Resistance",
      "50+ Year Service Life",
      "Flexible Installation",
    ],
    technicalSpecs: [
      { parameter: "Pipe Diameter Range", specification: '20mm to 1600mm (3/4" to 63")' },
      { parameter: "Pressure Ratings", specification: "PN 2.5, PN 4, PN 6, PN 8, PN 10, PN 12.5, PN 16" },
      { parameter: "Service Life", specification: "50+ Years (at 20°C, PN 10)" },
    ],
    industryApplications: ["Municipal Water", "Industrial", "Agriculture", "Gas Distribution"],
    isFeatured: true,
  });

  await FAQ.insertMany([
    {
      question: "What is the purpose of HDPE pipes in infrastructure?",
      answer:
        "HDPE pipes provide durable, leak-resistant fluid transport for water, gas, and industrial applications with long service life.",
      order: 1,
    },
    {
      question: "What certifications do your pipes meet?",
      answer: "Our products comply with IS 4984, ISO 4427, and ASTM D3035 standards.",
      order: 2,
    },
    {
      question: "Can products be customized?",
      answer: "Yes. Diameter, pressure rating, coil length, and fittings can be tailored to project requirements.",
      order: 3,
    },
  ]);

  console.log("Seed complete");
  console.log("Admin:", admin.email, "/ password from ADMIN_PASSWORD in .env");
  console.log("Sample product slug:", product.slug);
  process.exit(0);
}

seed().catch((e) => {
  console.error(e);
  process.exit(1);
});
