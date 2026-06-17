"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { galleryImages } from "@/lib/gallery-data";
import { Camera } from "lucide-react";

export function GalleryPreview() {
  const preview = galleryImages.filter((img) => img.featured).slice(0, 6);

  return (
    <section id="gallery-preview" className="section-pad bg-ivory-200">
      <div className="container-pad">
        <SectionHeader
          label="Photo Gallery"
          title="A Glimpse of"
          titleAccent="Atulya"
          subtitle="Every corner of Atulya tells a story of craftsmanship, warmth, and luxury."
        />

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4 mt-12">
          {preview.map((img, i) => (
            <motion.div
              key={img.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              className={`gallery-item relative overflow-hidden rounded-2xl shadow-card cursor-pointer group
                ${i === 0 ? "md:col-span-2 aspect-[16/9]" : "aspect-square"}`}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 50vw, 33vw"
              />
              {/* Overlay on hover */}
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal-700/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                <span className="font-outfit text-xs font-semibold text-ivory-100 tracking-wide uppercase">
                  {img.categoryLabel}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-10"
        >
          <Link href="/gallery" id="gallery-preview-cta" className="btn-outline-gold">
            <Camera className="w-4 h-4" />
            View Full Gallery
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
