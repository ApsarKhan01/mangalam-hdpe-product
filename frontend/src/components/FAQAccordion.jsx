import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function FAQAccordion({ faqs = [] }) {
  const [openId, setOpenId] = useState(faqs[0]?._id || null);

  if (!faqs.length) return <p className="text-sm text-gray-500">No FAQs available.</p>;

  return (
    <div className="space-y-3">
      {faqs.map((faq) => {
        const open = openId === faq._id;
        return (
          <div key={faq._id} className="card overflow-hidden">
            <button
              type="button"
              className="flex w-full items-center justify-between gap-4 p-4 text-left"
              onClick={() => setOpenId(open ? null : faq._id)}
              aria-expanded={open}
            >
              <span className="font-semibold text-gray-900 dark:text-white">{faq.question}</span>
              <span className="text-xl text-gray-400">{open ? "−" : "+"}</span>
            </button>
            <AnimatePresence>
              {open && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden border-t border-gray-100 px-4 dark:border-slate-700"
                >
                  <p className="py-4 text-sm leading-relaxed text-gray-600 dark:text-slate-300">{faq.answer}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
