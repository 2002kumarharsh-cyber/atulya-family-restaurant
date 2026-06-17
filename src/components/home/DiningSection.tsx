"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ArrowRight } from "lucide-react";

const highlights = [
  {
    src: "/images/gallery/restaurant-17.jpg",
    alt: "Dining area with hexagonal ceiling",
    label: "Signature Dining",
    desc: "Handcrafted meals in a space that inspires",
  },
  {
    src: "/images/gallery/restaurant-3.jpg",
    alt: "Buddha and walnut paneling",
    label: "Mindful Luxury",
    desc: "Spiritual serenity in every design detail",
  },
  {
    src: "/images/gallery/restaurant-12.jpg",
    alt: "Banquet event in progress",
    label: "Celebration Hall",
    desc: "Your milestone moments deserve this stage",
  },
];

export function DiningSection() {
  return (
    <section id="dining" className="section-pad bg-ivory-200">
      <div className="container-pad">
        <SectionHeader
          label="Signature Dining"
          title="Food that Tells"
          titleAccent="a Story"
          subtitle="Every dish at Atulya is a blend of tradition and innovation — plated with care, served with warmth."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-12">
          {highlights.map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12, duration: 0.6 }}
              className="gallery-item relative overflow-hidden rounded-2xl aspect-[3/4] shadow-card group cursor-pointer"
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill className="object-cover" />
              <div className="absolute inset-0 bg-card-overlay" />
              <div className="absolute bottom-0 left-0 right-0 p-5">
                <h3 className="font-cormorant text-2xl font-semibold text-ivory-100 mb-1">{item.label}</h3>
                <p className="font-dm text-xs text-ivory-300/80 mb-3">{item.desc}</p>
                <span className="font-outfit text-xs text-gold-400 flex items-center gap-1.5 group-hover:gap-3 transition-all">
                  Explore <ArrowRight className="w-3 h-3" />
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-10"
        >
          <Link href="/menu" id="dining-menu-btn" className="btn-dark">
            See the Full Menu <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
