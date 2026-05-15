import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import api from "../../api/client";

export default function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({
    name: "",
    description: "",
    category: "HDPE Pipes",
    priceMin: "",
    priceMax: "",
    features: "Leak-Proof Fusion Joints,Chemical Resistance",
    certifications: "BIS Certified,ISO Certified",
  });

  const load = () => api.get("/products/admin/all").then((r) => setProducts(r.data.data || []));
  useEffect(() => {
    load();
  }, []);

  const onCreate = async (e) => {
    e.preventDefault();
    const fd = new FormData();
    Object.entries(form).forEach(([k, v]) => fd.append(k, v));
    fd.append(
      "technicalSpecs",
      JSON.stringify([
        { parameter: "Service Life", specification: "50+ Years" },
        { parameter: "Material", specification: "PE100" },
      ])
    );
    fd.append("features", JSON.stringify(form.features.split(",").map((s) => s.trim())));
    fd.append("certifications", JSON.stringify(form.certifications.split(",").map((s) => s.trim())));

    try {
      await api.post("/products", fd, { headers: { "Content-Type": "multipart/form-data" } });
      toast.success("Product created");
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed");
    }
  };

  const onDelete = async (id) => {
    if (!confirm("Delete this product?")) return;
    await api.delete(`/products/${id}`);
    toast.success("Deleted");
    load();
  };

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold">Product Management</h1>
      <form onSubmit={onCreate} className="card mb-8 grid gap-3 p-6 md:grid-cols-2">
        <input placeholder="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="rounded border px-3 py-2" required />
        <input placeholder="Category" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="rounded border px-3 py-2" />
        <textarea placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="rounded border px-3 py-2 md:col-span-2" required />
        <input placeholder="Min price" value={form.priceMin} onChange={(e) => setForm({ ...form, priceMin: e.target.value })} className="rounded border px-3 py-2" />
        <input placeholder="Max price" value={form.priceMax} onChange={(e) => setForm({ ...form, priceMax: e.target.value })} className="rounded border px-3 py-2" />
        <button type="submit" className="btn-primary md:col-span-2">
          Add Product
        </button>
      </form>
      <div className="card overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead>
            <tr className="border-b text-left dark:border-slate-700">
              <th className="p-3">Name</th>
              <th className="p-3">Category</th>
              <th className="p-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p._id} className="border-b dark:border-slate-800">
                <td className="p-3">{p.name}</td>
                <td className="p-3">{p.category}</td>
                <td className="p-3">
                  <button type="button" onClick={() => onDelete(p._id)} className="text-red-600">
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
