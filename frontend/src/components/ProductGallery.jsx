import { useState } from "react";
import { motion } from "framer-motion";

const API_BASE = import.meta.env.VITE_API_URL?.replace("/api", "") || "";

function imageUrl(path) {
  if (!path) return "";
  return path.startsWith("http") ? path : `${API_BASE}${path}`;
}

export default function ProductGallery({ images = [], alt = "Product" }) {
  const list = images.length ? images : [];
  const [index, setIndex] = useState(0);
  const src = list[index] ? imageUrl(list[index]) : "";

  const prev = () => setIndex((i) => (i - 1 + list.length) % list.length);
  const next = () => setIndex((i) => (i + 1) % list.length);

  return (
    <section aria-label="Product images">
      <div className="relative aspect-square overflow-hidden rounded-xl bg-gray-200 dark:bg-slate-700">
        {src ? (
          <motion.img
            key={src}
            initial={{ opacity: 0.5 }}
            animate={{ opacity: 1 }}
            src={src}
            alt={alt}
            className="h-full w-full object-cover"
          />
        ) : (          <div className="flex h-full items-center justify-center text-sm text-gray-500">No image</div>
        )}
        {list.length > 1 && (
          <>
            <button
              type="button"
              onClick={prev}
              className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white shadow"
              aria-label="Previous"
            >
              ←
            </button>
            <button
              type="button"
              onClick={next}
              className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white shadow"
              aria-label="Next"
            >
              →
            </button>
          </>
        )}
      </div>
      {list.length > 1 && (
        <div className="mt-3 flex gap-2">
          {list.map((img, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setIndex(i)}
              className={`aspect-square max-w-[72px] flex-1 overflow-hidden rounded-lg border-2 ${
                i === index ? "border-navy" : "border-gray-200"
              }`}
            >
              <img src={imageUrl(img)} alt="" className="h-full w-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </section>
  );
}
