import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import api from "../api/client";
import ProductGallery from "../components/ProductGallery";
import FAQAccordion from "../components/FAQAccordion";
import EnquiryForm from "../components/EnquiryForm";

export default function ProductDetailPage() {
  const { slug } = useParams();
  const [product, setProduct] = useState(null);
  const [faqs, setFaqs] = useState([]);

  useEffect(() => {
    api.get(`/products/${slug}`).then((res) => setProduct(res.data.data));
    api.get("/faqs").then((res) => setFaqs(res.data.data || []));
  }, [slug]);

  if (!product) {
    return <div className="container-content py-20 text-center">Loading product...</div>;
  }

  return (
    <div className="container-content py-10">
      <nav className="mb-6 text-sm text-gray-400">
        <Link to="/products">Products</Link> / {product.name}
      </nav>
      <div className="grid gap-10 lg:grid-cols-2">
        <ProductGallery images={product.images} alt={product.name} />
        <div>
          <h1 className="text-3xl font-bold text-navy dark:text-white">{product.name}</h1>
          <p className="mt-4 text-gray-600 dark:text-slate-300">{product.description}</p>
          <div className="card mt-6 p-5">
            <EnquiryForm type="quote" productId={product._id} productName={product.name} />
          </div>
        </div>
      </div>
      <section className="mt-16">
        <FAQAccordion faqs={faqs} />
      </section>
    </div>
  );
}
