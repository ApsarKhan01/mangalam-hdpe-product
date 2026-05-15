import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import api from "../../api/client";

export default function AdminFAQs() {
  const [faqs, setFaqs] = useState([]);
  const [form, setForm] = useState({ question: "", answer: "", order: 0 });

  const load = () => api.get("/faqs/admin/all").then((r) => setFaqs(r.data.data || []));
  useEffect(() => {
    load();
  }, []);

  const onCreate = async (e) => {
    e.preventDefault();
    await api.post("/faqs", form);
    toast.success("FAQ added");
    setForm({ question: "", answer: "", order: 0 });
    load();
  };

  const onDelete = async (id) => {
    await api.delete(`/faqs/${id}`);
    toast.success("FAQ deleted");
    load();
  };

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold">FAQ Management</h1>
      <form onSubmit={onCreate} className="card mb-8 space-y-3 p-6">
        <input placeholder="Question" value={form.question} onChange={(e) => setForm({ ...form, question: e.target.value })} className="w-full rounded border px-3 py-2" required />
        <textarea placeholder="Answer" value={form.answer} onChange={(e) => setForm({ ...form, answer: e.target.value })} className="w-full rounded border px-3 py-2" required />
        <button type="submit" className="btn-primary">
          Add FAQ
        </button>
      </form>
      <div className="space-y-3">
        {faqs.map((f) => (
          <div key={f._id} className="card flex items-start justify-between gap-4 p-4">
            <div>
              <p className="font-semibold">{f.question}</p>
              <p className="mt-1 text-sm text-gray-500">{f.answer}</p>
            </div>
            <button type="button" onClick={() => onDelete(f._id)} className="text-sm text-red-600">
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
