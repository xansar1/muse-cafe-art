"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { galleryImages, type GalleryImage } from "@/data/gallery";
import Lightbox from "./Lightbox";

export default function GalleryGrid({
  images = galleryImages,
  filter = true,
}: {
  images?: GalleryImage[];
  filter?: boolean;
}) {
  const [activeFilter, setActiveFilter] = useState("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const groups = ["All", "Interior", "Food", "Coffee", "Art", "Experiences"];
  const visible = activeFilter === "All" ? images : images.filter((image) => image.group === activeFilter);

  return (
    <>
      {filter && (
        <div className="mb-10 flex flex-wrap justify-center gap-2">
          {groups.map((group) => (
            <button
              key={group}
              type="button"
              onClick={() => setActiveFilter(group)}
              className={`border px-4 py-2 text-[9px] uppercase tracking-[0.18em] transition ${activeFilter === group ? "border-[#174C3C] bg-[#174C3C] text-[#F3EBDD]" : "border-[#174C3C]/20 text-[#174C3C] hover:border-[#174C3C]"}`}
            >
              {group}
            </button>
          ))}
        </div>
      )}
      <div className="columns-1 gap-4 sm:columns-2 lg:columns-3">
        {visible.map((image, index) => (
          <motion.button
            layout
            key={image.src}
            type="button"
            onClick={() => setLightboxIndex(index)}
            className="muse-image group relative mb-4 block w-full overflow-hidden bg-[#D8CDBB] text-left"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <img src={image.src} alt={image.alt} loading="lazy" className={`w-full object-cover transition duration-700 group-hover:scale-[1.03] ${index % 3 === 0 ? "h-[480px]" : index % 3 === 1 ? "h-[340px]" : "h-[410px]"}`} />
            <div className="absolute inset-0 bg-gradient-to-t from-[#10382E]/65 via-transparent to-transparent opacity-70" />
            <span className="absolute bottom-5 left-5 text-[9px] uppercase tracking-[0.22em] text-white">{image.group}</span>
          </motion.button>
        ))}
      </div>
      <Lightbox images={visible} index={lightboxIndex} onChange={setLightboxIndex} onClose={() => setLightboxIndex(null)} />
    </>
  );
}
