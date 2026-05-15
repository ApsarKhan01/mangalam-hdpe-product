import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import api from "../api/client";
import ProductGallery from "../components/ProductGallery";
import FAQAccordion from "../components/FAQAccordion";
import EnquiryForm from "../components/EnquiryForm";

export default function HomePage() {
  const [product, setProduct] = useState(null);
  const [faqs, setFaqs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      api.get("/products?limit=1"),
      api.get("/faqs"),
    ])
      .then(([pRes, fRes]) => {
        setProduct(pRes.data.data?.[0] || null);
        setFaqs(fRes.data.data || []);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="container-content py-20 text-center">
        <p className="animate-pulse text-gray-500">Loading product data...</p>
      </div>
    );
  }

  const price =
    product &&
    `₹${product.priceMin?.toLocaleString("en-IN")} - ${product.priceMax?.toLocaleString("en-IN")}`;

  return (
    <>
      <div className="container-content">
        <nav className="mb-7 text-sm text-gray-400" aria-label="Breadcrumb">
          <Link to="/products" className="hover:text-navy">
            Products
          </Link>
          <span className="mx-2">&gt;</span>
          <span aria-current="page">{product?.name || "Product"}</span>
        </nav>

        <div className="grid items-start gap-10 lg:grid-cols-2">
          <ProductGallery images={product?.images} alt={product?.name} />

          <motion.section initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}><div className="mb-4 flex flex-wrap gap-2">
              {(product?.certifications || []).map((c) => (
                <span key={c} className="rounded-lg border border-gray-300 bg-white px-3 py-1 text-xs font-medium">
                  {c}
                </span>
              ))}
            </div>
            <h1 className="font-display text-3xl font-bold leading-tight text-navy dark:text-white">
              {product?.name || "Premium HDPE Pipes"}
            </h1>
            <ul className="my-6 space-y-3">
              {(product?.features || []).map((f) => (
                <li key={f} className="flex items-center gap-3 text-sm">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-navy-light text-xs text-white">
                    ✓
                  </span>
                  {f}
                </li>
              ))}
            </ul>
            <div className="card p-5">
              <p className="text-sm text-gray-500">Price Range</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">{price || "Contact for quote"}</p>
              <p className="mt-3 rounded-lg bg-gray-100 p-3 text-xs dark:bg-slate-700">
                Certifications: {(product?.certifications || []).join(", ")}
              </p>
            </div><div className="mt-5 flex flex-wrap gap-3">
              <a href="#contact-cta" className="btn-primary">
                Get Custom Quote
              </a>
              <a href="#specs-heading" className="btn-outline">
                View Technical Specs
              </a>
            </div>
          </motion.section>
        </div>
      </div>

      <section id="specs-heading" className="container-content py-16">
        <h2 className="mb-4 text-2xl font-bold text-navy dark:text-white">Technical Specifications</h2>
        <div className="overflow-x-auto rounded-xl border dark:border-slate-700">
          <table className="min-w-full text-sm">
            <thead className="bg-navy text-left text-xs uppercase text-blue-200">
              <tr>
                <th className="p-4">Parameter</th>
                <th className="p-4 text-right">Specification</th>
              </tr>
            </thead>
            <tbody>
              {(product?.technicalSpecs || []).map((row) => (
                <tr key={row.parameter} className="border-t dark:border-slate-700">
                  <th className="p-4 font-medium text-gray-500">{row.parameter}</th>
                  <td className="p-4 text-right font-medium dark:text-white">{row.specification}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="faq-heading" className="container-content pb-16">
        <h2 className="mb-6 text-2xl font-bold">
          <span className="text-navy">Frequently</span> Asked Questions
        </h2>
        <FAQAccordion faqs={faqs} />
      </section>

      <section className="container-content pb-10">
        <div className="card flex flex-wrap items-center justify-between gap-4 p-6">
          <div>
            <h3 className="font-bold">Want us to email the entire catalogue?</h3>
            <p className="text-sm text-gray-500">Enter your email and an expert will share the catalogue with you.</p>
          </div>
          <div className="min-w-[280px] flex-1">
            <EnquiryForm type="catalogue" fields="minimal" />
          </div>
        </div>
      </section>

      <section id="contact-cta" className="container-content pb-16">
        <div className="grid gap-8 rounded-3xl bg-navy-deep p-8 text-slate-200 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-bold text-white">Ready to Transform Your Infrastructure?</h2>
            <p className="mt-3 text-sm text-slate-300">
              Get a personalized consultation and quote tailored to your project requirements.
            </p>
          </div>
          <div className="card p-6 text-gray-900 dark:text-white">
            <h3 className="mb-4 font-bold">Contact Us Today</h3>
            <EnquiryForm type="quote" productId={product?._id} productName={product?.name} />
          </div>
        </div>
      </section>
    </>
  );
}
