import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import api from "../api/client";

export default function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get("/products", { params: { search: search || undefined, limit: 24 } })
      .then((res) => setProducts(res.data.data || []))
      .finally(() => setLoading(false));
  }, [search]);

  return (
    <div className="container-content py-12">
      <h1 className="mb-2 text-3xl font-bold text-navy dark:text-white">Our Products</h1>
      <p className="mb-8 text-gray-500">Browse industrial HDPE solutions managed dynamically from admin panel.</p>
      <input
        type="search"
        placeholder="Search products..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="mb-8 w-full max-w-md rounded-lg border border-gray-300 px-4 py-2 dark:border-slate-600 dark:bg-slate-800"
      />
      {loading ? (
        <p className="text-gray-500">Loading...</p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((p, i) => (
            <motion.article
              key={p._id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="card overflow-hidden"
            ><div className="aspect-video bg-gray-200 dark:bg-slate-700" />
              <div className="p-5">
                <h2 className="font-bold text-navy dark:text-white">{p.name}</h2>
                <p className="mt-2 line-clamp-2 text-sm text-gray-500">{p.description}</p>
                <Link to={`/products/${p.slug}`} className="mt-4 inline-block text-sm font-semibold text-blue-600">
                  View details →
                </Link>
              </div>
            </motion.article>
          ))}
        </div>
      )}
    </div>
  );
}
