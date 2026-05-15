import { useState } from "react";
import toast from "react-hot-toast";
import api from "../api/client";

/** Reusable form for quote, contact, and catalogue requests */
export default function EnquiryForm({ type = "contact", productId, productName, fields = "full" }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post("/enquiries", {
        type,
        ...form,
        productId,
        productName,
      });
      toast.success("Submitted successfully! We will contact you soon.");
      setForm({ name: "", email: "", phone: "", company: "", message: "" });
    } catch (err) {
      toast.error(err.response?.data?.message || "Submission failed");
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full rounded-lg border border-gray-300 px-3 py-2 text-sm dark:border-slate-600 dark:bg-slate-800";

  return (
    <form onSubmit={onSubmit} className="space-y-3">
      <input name="name" value={form.name} onChange={onChange} required placeholder="Full Name" className={inputClass} />
      <input
        name="email"
        type="email"
        value={form.email}
        onChange={onChange}
        required
        placeholder="Email Address"
        className={inputClass}
      />
      {fields === "full" && (
        <>
          <input name="company" value={form.company} onChange={onChange} placeholder="Company Name" className={inputClass} />
          <input name="phone" value={form.phone} onChange={onChange} placeholder="Phone Number" className={inputClass} />
          <textarea
            name="message"
            value={form.message}
            onChange={onChange}
            rows={3}
            placeholder="Message"
            className={inputClass}
          />
        </>
      )}
      <button type="submit" disabled={loading} className="btn-primary w-full disabled:opacity-60">
        {loading ? "Sending..." : type === "catalogue" ? "Request Catalogue" : type === "quote" ? "Request Custom Quote" : "Submit"}
      </button>
    </form>
  );
}
