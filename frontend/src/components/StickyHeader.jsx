import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

/** Sticky header appears after first fold, hides on scroll up */
export default function StickyHeader() {
  const [visible, setVisible] = useState(false);
  const [lastY, setLastY] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const pastFold = y > window.innerHeight;
      if (!pastFold) {
        setVisible(false);
        setLastY(y);
        return;
      }
      setVisible(y >= lastY);
      setLastY(y);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [lastY]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.header
          initial={{ y: -80 }}
          animate={{ y: 0 }}
          exit={{ y: -80 }}
          className="fixed inset-x-0 top-0 z-20 border-b border-black/5 bg-white/95 shadow-lg backdrop-blur-md dark:border-slate-700 dark:bg-slate-900/95"
        >
          <div className="container-content flex items-center justify-between py-3">
            <span className="font-display text-lg font-bold text-maroon-logo">MANGALAM</span>
            <nav className="hidden gap-6 text-sm font-medium md:flex">
              <a href="#specs-heading">Specs</a>
              <a href="#faq-heading">FAQ</a>
              <a href="#contact-cta">Contact</a>
            </nav>
          </div>
        </motion.header>
      )}
    </AnimatePresence>
  );
}
