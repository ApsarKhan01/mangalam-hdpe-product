import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useTheme } from "../context/ThemeContext";

export default function Header() {
  const { theme, toggleTheme } = useTheme();

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="relative z-[2] border-b border-black/5 bg-white shadow-sm dark:border-slate-700 dark:bg-slate-900"
    >
      <div className="container-content grid grid-cols-1 items-center gap-4 py-4 md:grid-cols-[1fr_auto_1fr]">
        <Link to="/" className="flex flex-col leading-tight">
          <span className="font-display text-2xl font-bold tracking-wide text-maroon-logo">MANGALAM</span>
          <span className="text-[0.65rem] font-semibold tracking-[0.28em] text-gray-900 dark:text-slate-200">
            HDPE | PIPES
          </span>
        </Link>

        <nav className="flex flex-wrap items-center justify-center gap-7 md:col-start-2" aria-label="Primary">
          <a href="#about" className="text-sm font-medium text-gray-700 hover:text-navy dark:text-slate-300">
            About Us
          </a>
          <Link to="/products" className="text-sm font-medium text-gray-700 hover:text-navy dark:text-slate-300">
            Products
          </Link>
        </nav>

        <div className="flex items-center justify-end gap-3 md:col-start-3">
          <button
            type="button"
            onClick={toggleTheme}
            className="rounded-full border border-gray-200 px-3 py-1.5 text-xs font-semibold dark:border-slate-600"
            aria-label="Toggle dark mode"
          >
            {theme === "light" ? "Dark" : "Light"}
          </button>
          <a href="#contact-cta" className="btn-primary">
            Contact Us
          </a>
        </div>
      </div>
    </motion.header>
  );
}
