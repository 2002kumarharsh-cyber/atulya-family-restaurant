"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { X, ZoomIn } from "lucide-react";
import { galleryImages, galleryCategories, type GalleryImage } from "@/lib/gallery-data";

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [lightbox, setLightbox] = useState<GalleryImage | null>(null);

  const filtered = activeCategory === "all"
    ? galleryImages
    : galleryImages.filter((img) => img.category === activeCategory);

  return (
    <div className="min-h-screen bg-charcoal-700">
      {/* Page Header */}
      <div className="pt-28 pb-16 md:pt-36 md:pb-20 text-center relative">
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-500 to-transparent" />
        <span className="section-label text-gold-300 mb-3 block">Our Gallery</span>
        <h1 className="font-playfair text-4xl md:text-6xl font-bold text-ivory-100 mb-4">
          Through the <span className="text-gold-gradient italic">Lens</span>
        </h1>
        <p className="font-dm text-base text-ivory-300/70 max-w-xl mx-auto">
          See the craftsmanship, the warmth, and the grandeur that make Atulya unmistakably unique.
        </p>
      </div>

      {/* Category Filter */}
      <div className="container-pad pb-6">
        <div className="flex flex-wrap justify-center gap-2">
          {galleryCategories.map((cat) => (
            <button
              key={cat.id}
              id={`gallery-filter-${cat.id}`}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-5 py-2.5 rounded-full font-outfit text-sm font-semibold transition-all
                ${activeCategory === cat.id
                  ? "bg-gold-500 text-charcoal-700 shadow-gold"
                  : "bg-white/5 text-ivory-300 border border-white/10 hover:border-gold-500/30 hover:text-gold-400"
                }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Gallery Grid */}
      <div className="container-pad pb-20">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="columns-2 md:columns-3 lg:columns-4 gap-3 md:gap-4 space-y-3 md:space-y-4"
          >
            {filtered.map((img, i) => (
              <motion.div
                key={img.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.06 }}
                className="gallery-item relative overflow-hidden rounded-2xl cursor-pointer group break-inside-avoid"
                onClick={() => setLightbox(img)}
                id={`gallery-img-${img.id}`}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  width={600}
                  height={img.wide ? 338 : 480}
                  className="w-full object-cover rounded-2xl"
                  sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                />
                {/* Overlay */}
                <div className="absolute inset-0 bg-charcoal-700/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="w-12 h-12 rounded-full bg-gold-500/90 flex items-center justify-center">
                    <ZoomIn className="w-5 h-5 text-charcoal-700" />
                  </div>
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <span className="font-outfit text-xs font-semibold text-ivory-100 bg-charcoal-700/80 px-2.5 py-1 rounded-full">
                    {img.categoryLabel}
                  </span>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="lightbox-overlay fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-4"
            onClick={() => setLightbox(null)}
          >
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              className="relative max-w-4xl w-full max-h-[90vh]"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={lightbox.src}
                alt={lightbox.alt}
                width={1200}
                height={800}
                className="object-contain rounded-2xl w-full max-h-[85vh]"
              />
              <button
                onClick={() => setLightbox(null)}
                id="lightbox-close"
                className="absolute -top-4 -right-4 w-10 h-10 rounded-full bg-gold-500 text-charcoal-700 flex items-center justify-center hover:bg-gold-400 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="mt-3 text-center">
                <span className="font-outfit text-sm text-ivory-400/70">{lightbox.alt}</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
