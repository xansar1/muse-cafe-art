"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { GalleryImage } from "@/data/gallery";

export default function Lightbox({
  images,
  index,
  onChange,
  onClose,
}: {
  images: GalleryImage[];
  index: number | null;
  onChange: (index: number) => void;
  onClose: () => void;
}) {
  useEffect(() => {
    if (index === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowLeft") onChange((index - 1 + images.length) % images.length);
      if (event.key === "ArrowRight") onChange((index + 1) % images.length);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [index, images.length, onChange, onClose]);

  return (
    <AnimatePresence>
      {index !== null && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          role="dialog"
          aria-modal="true"
          aria-label="Image viewer"
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#10382E]/95 p-4 md:p-10"
          onClick={onClose}
        >
          <button type="button" onClick={onClose} aria-label="Close image" className="absolute right-5 top-5 flex h-12 w-12 items-center justify-center border border-white/30 text-white">
            <X />
          </button>
          <button type="button" aria-label="Previous image" onClick={(event) => { event.stopPropagation(); onChange((index - 1 + images.length) % images.length); }} className="absolute left-3 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-[#F3EBDD] text-[#174C3C] md:left-8">
            <ChevronLeft />
          </button>
          <motion.img
            key={images[index].src}
            initial={{ opacity: 0, scale: .96 }}
            animate={{ opacity: 1, scale: 1 }}
            src={images[index].src}
            alt={images[index].alt}
            className="max-h-[82vh] max-w-[88vw] object-contain"
            onClick={(event) => event.stopPropagation()}
          />
          <button type="button" aria-label="Next image" onClick={(event) => { event.stopPropagation(); onChange((index + 1) % images.length); }} className="absolute right-3 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-[#F3EBDD] text-[#174C3C] md:right-8">
            <ChevronRight />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
