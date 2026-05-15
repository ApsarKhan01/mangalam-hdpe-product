import Product from "../models/Product.js";
import Enquiry from "../models/Enquiry.js";
import FAQ from "../models/FAQ.js";

/** Analytics cards for admin dashboard */
export async function getDashboardStats(req, res, next) {
  try {
    const [totalProducts, totalEnquiries, totalFAQs, recentEnquiries] = await Promise.all([
      Product.countDocuments(),
      Enquiry.countDocuments(),
      FAQ.countDocuments(),
      Enquiry.find().sort({ createdAt: -1 }).limit(5).populate("productId", "name"),
    ]);

    const byType = await Enquiry.aggregate([
      { $group: { _id: "$type", count: { $sum: 1 } } },
    ]);

    res.json({
      success: true,
      data: {
        totalProducts,
        totalEnquiries,
        totalFAQs,
        recentEnquiries,
        enquiriesByType: byType,
      },
    });
  } catch (err) {
    next(err);
  }
}
