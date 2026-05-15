import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const links = [
  { to: "/admin", label: "Dashboard", end: true },
  { to: "/admin/products", label: "Products" },
  { to: "/admin/faqs", label: "FAQs" },
  { to: "/admin/enquiries", label: "Enquiries" },
];

export default function AdminLayout() {
  const { admin, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/admin/login");
  };

  return (
    <div className="flex min-h-screen bg-gray-100 dark:bg-slate-950">
      <aside className="w-64 shrink-0 border-r border-gray-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
        <p className="font-display text-lg font-bold text-maroon-logo">Admin Panel</p>
        <p className="mb-8 text-xs text-gray-500">{admin?.email}</p>
        <nav className="space-y-2">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.end}
              className={({ isActive }) =>
                `block rounded-lg px-3 py-2 text-sm font-medium ${
                  isActive ? "bg-navy text-white" : "text-gray-600 hover:bg-gray-100 dark:text-slate-300"
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>
        <button type="button" onClick={handleLogout} className="mt-10 text-sm text-red-600">
          Logout
        </button>
      </aside>
      <main className="flex-1 overflow-auto p-8">
        <Outlet />
      </main>
    </div>
  );
}
