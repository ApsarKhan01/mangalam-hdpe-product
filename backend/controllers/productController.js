import Product from "../models/Product.js";
import { slugify } from "../utils/slugify.js";

export async function getProducts(req, res, next) {
  try {
    const { search, category, page = 1, limit = 12 } = req.query;
    const filter = { isActive: true };

    if (category) filter.category = category;
    if (search) filter.$text = { $search: search };

    const skip = (Number(page) - 1) * Number(limit);
    const [products, total] = await Promise.all([
      Product.find(filter).sort({ createdAt: -1 }).skip(skip).limit(Number(limit)),
      Product.countDocuments(filter),
    ]);

    res.json({
      success: true,
      data: products,
      pagination: { page: Number(page), limit: Number(limit), total, pages: Math.ceil(total / limit) },
    });
  } catch (err) {
    next(err);
  }
}

export async function getProductBySlug(req, res, next) {
  try {
    const product = await Product.findOne({ slug: req.params.slug, isActive: true });
    if (!product) return res.status(404).json({ success: false, message: "Product not found" });
    res.json({ success: true, data: product });
  } catch (err) {
    next(err);
  }
}

export async function getAllProductsAdmin(req, res, next) {
  try {
    const products = await Product.find().sort({ createdAt: -1 });
    res.json({ success: true, data: products });
  } catch (err) {
    next(err);
  }
}

export async function createProduct(req, res, next) {
  try {
    const body = { ...req.body };
    body.slug = body.slug || slugify(body.name);

    if (req.files?.length) {
      body.images = req.files.map((f) => `/uploads/${f.filename}`);
    }

    if (typeof body.features === "string") body.features = JSON.parse(body.features);
    if (typeof body.certifications === "string") body.certifications = JSON.parse(body.certifications);
    if (typeof body.technicalSpecs === "string") body.technicalSpecs = JSON.parse(body.technicalSpecs);
    if (typeof body.industryApplications === "string") body.industryApplications = JSON.parse(body.industryApplications);

    const product = await Product.create(body);
    res.status(201).json({ success: true, data: product });
  } catch (err) {
    next(err);
  }
}

export async function updateProduct(req, res, next) {
  try {
    const body = { ...req.body };
    if (req.files?.length) {
      const newImages = req.files.map((f) => `/uploads/${f.filename}`);
      body.images = body.images ? [...JSON.parse(body.images), ...newImages] : newImages;
    }

    const product = await Product.findByIdAndUpdate(req.params.id, body, { new: true, runValidators: true });
    if (!product) return res.status(404).json({ success: false, message: "Product not found" });
    res.json({ success: true, data: product });
  } catch (err) {
    next(err);
  }
}

export async function deleteProduct(req, res, next) {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product) return res.status(404).json({ success: false, message: "Product not found" });
    res.json({ success: true, message: "Product deleted" });
  } catch (err) {
    next(err);
  }
}
