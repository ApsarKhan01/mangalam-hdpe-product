import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="relative z-[1] border-t border-gray-200 bg-white py-12 dark:border-slate-700 dark:bg-slate-900">
      <div className="container-content"><div className="mb-10 flex flex-wrap items-center justify-between gap-4 rounded-xl bg-white p-6 shadow-card dark:bg-slate-800">
          <div>
            <p className="font-display text-xl font-bold text-maroon-logo">MANGALAM</p>
            <p className="text-xs tracking-widest text-gray-800 dark:text-slate-300">HDPE | PIPES</p>
          </div>
          <div className="text-right">
            <strong className="block text-navy dark:text-white">Premium HDPE Pipes &amp; Fittings</strong>
            <span className="text-sm text-gray-500">Manufacturer in South India</span>
          </div>
        </div>
        <div className="grid gap-8 border-t border-gray-200 pt-6 text-sm dark:border-slate-700 md:grid-cols-4">
          <div>
            <h3 className="mb-3 font-bold text-gray-700 dark:text-slate-200">Products</h3>
            <Link to="/products" className="block py-1 text-gray-500 hover:text-navy">
              All Products
            </Link>
          </div><div>
            <h3 className="mb-3 font-bold text-gray-700 dark:text-slate-200">Admin</h3>
            <Link to="/admin/login" className="block py-1 text-gray-500 hover:text-navy">
              Admin Login
            </Link>
          </div>
        </div>
        <p className="mt-8 text-xs text-gray-400">
          © {new Date().getFullYear()} Mangalam HDPE | Industrial Product Management System
        </p>
      </div>
    </footer>
  );
}
