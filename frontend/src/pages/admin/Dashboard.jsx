import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import api from "../../api/client";

export default function Dashboard() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    api.get("/dashboard/stats").then((res) => setStats(res.data.data));
  }, []);

  if (!stats) return <p>Loading dashboard...</p>;

  const chartData = (stats.enquiriesByType || []).map((x) => ({
    name: x._id,
    count: x.count,
  }));

  const cards = [
    { label: "Total Products", value: stats.totalProducts, link: "/admin/products" },
    { label: "Total Enquiries", value: stats.totalEnquiries, link: "/admin/enquiries" },
    { label: "Total FAQs", value: stats.totalFAQs, link: "/admin/faqs" },
  ];

  return (
    <div>
      <h1 className="mb-8 text-2xl font-bold text-navy dark:text-white">Dashboard</h1>
      <div className="mb-10 grid gap-4 sm:grid-cols-3">
        {cards.map((c) => (
          <Link key={c.label} to={c.link} className="card p-6 transition hover:shadow-lg">
            <p className="text-sm text-gray-500">{c.label}</p>
            <p className="mt-2 text-3xl font-bold text-navy dark:text-white">{c.value}</p>
          </Link>
        ))}
      </div>
      <div className="grid gap-8 lg:grid-cols-2">
        <div className="card p-6">
          <h2 className="mb-4 font-semibold">Enquiries by Type</h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <XAxis dataKey="name" />
                <YAxis allowDecimals={false} />
                <Tooltip />
                <Bar dataKey="count" fill="#1a2d4a" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="card p-6">
          <h2 className="mb-4 font-semibold">Recent Enquiries</h2>
          <ul className="space-y-3 text-sm">
            {(stats.recentEnquiries || []).map((e) => (
              <li key={e._id} className="flex justify-between border-b pb-2 dark:border-slate-700">
                <span>
                  {e.name} · <span className="text-gray-500">{e.type}</span>
                </span>
                <span className="text-xs text-gray-400">{new Date(e.createdAt).toLocaleDateString()}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
