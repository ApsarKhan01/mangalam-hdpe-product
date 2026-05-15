import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import api from "../../api/client";

export default function AdminEnquiries() {
  const [items, setItems] = useState([]);
  const [filter, setFilter] = useState("");

  const load = () => {
    api.get("/enquiries", { params: filter ? { type: filter } : {} }).then((r) => setItems(r.data.data || []));
  };

  useEffect(() => {
    load();
  }, [filter]);

  const updateStatus = async (id, status) => {
    await api.patch(`/enquiries/${id}/status`, { status });
    toast.success("Status updated");
    load();
  };

  const remove = async (id) => {
    await api.delete(`/enquiries/${id}`);
    toast.success("Deleted");
    load();
  };

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold">Enquiries</h1>
      <select value={filter} onChange={(e) => setFilter(e.target.value)} className="mb-4 rounded border px-3 py-2">
        <option value="">All types</option>
        <option value="quote">Quote</option>
        <option value="contact">Contact</option>
        <option value="catalogue">Catalogue</option>
      </select>
      <div className="card overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead>
            <tr className="border-b text-left">
              <th className="p-3">Name</th>
              <th className="p-3">Email</th>
              <th className="p-3">Type</th>
              <th className="p-3">Status</th>
              <th className="p-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {items.map((e) => (
              <tr key={e._id} className="border-b">
                <td className="p-3">{e.name}</td>
                <td className="p-3">{e.email}</td>
                <td className="p-3">{e.type}</td>
                <td className="p-3">
                  <select value={e.status} onChange={(ev) => updateStatus(e._id, ev.target.value)} className="rounded border px-2 py-1">
                    <option value="new">new</option>
                    <option value="in_progress">in_progress</option>
                    <option value="resolved">resolved</option>
                  </select>
                </td>
                <td className="p-3">
                  <button type="button" onClick={() => remove(e._id)} className="text-red-600">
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
