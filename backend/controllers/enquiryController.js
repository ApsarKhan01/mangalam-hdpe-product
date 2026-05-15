import Enquiry from "../models/Enquiry.js";

export async function createEnquiry(req, res, next) {
  try {
    const enquiry = await Enquiry.create(req.body);
    res.status(201).json({ success: true, data: enquiry, message: "Submission received" });
  } catch (err) {
    next(err);
  }
}

export async function getEnquiries(req, res, next) {
  try {
    const { type, status } = req.query;
    const filter = {};
    if (type) filter.type = type;
    if (status) filter.status = status;

    const enquiries = await Enquiry.find(filter).sort({ createdAt: -1 }).populate("productId", "name slug");
    res.json({ success: true, data: enquiries });
  } catch (err) {
    next(err);
  }
}

export async function updateEnquiryStatus(req, res, next) {
  try {
    const enquiry = await Enquiry.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true }
    );
    if (!enquiry) return res.status(404).json({ success: false, message: "Enquiry not found" });
    res.json({ success: true, data: enquiry });
  } catch (err) {
    next(err);
  }
}

export async function deleteEnquiry(req, res, next) {
  try {
    await Enquiry.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: "Enquiry deleted" });
  } catch (err) {
    next(err);
  }
}
