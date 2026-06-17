"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Leaf, ChefHat, PartyPopper, Building2 } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";

const pillars = [
  {
    icon: <Leaf className="w-6 h-6 text-teal-500" />,
    title: "Botanical Elegance",
    desc: "Tropical murals, velvet seating, and hexagonal wood ceilings create an ambience that's both Instagram-worthy and genuinely beautiful.",
  },
  {
    icon: <ChefHat className="w-6 h-6 text-gold-600" />,
    title: "Crafted with Care",
    desc: "Our chefs blend traditional Indian flavours with modern presentation — every dish is a celebration on a plate.",
  },
  {
    icon: <PartyPopper className="w-6 h-6 text-gold-600" />,
    title: "Made for Memories",
    desc: "From intimate birthday dinners to grand banquet events, we are Chandpur's destination for every milestone worth celebrating.",
  },
  {
    icon: <Building2 className="w-6 h-6 text-teal-500" />,
    title: "Boutique Luxury",
    desc: "Inspired by boutique hotels — white marble floors, designer lighting, and décor that sets us apart from every other dining venue in the region.",
  },
];

export function ExperienceSection() {
  return (
    <section id="experience" className="section-pad bg-ivory-200">
      <div className="container-pad">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Images collage */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="grid grid-cols-2 gap-3">
              <div className="gallery-item relative aspect-[3/4] rounded-2xl overflow-hidden shadow-card">
                <Image
                  src="/images/gallery/restaurant-7.jpg"
                  alt="Dining area with botanical murals"
                  fill className="object-cover" />
              </div>
              <div className="grid gap-3">
                <div className="gallery-item relative aspect-square rounded-2xl overflow-hidden shadow-card">
                  <Image
                    src="/images/gallery/restaurant-3.jpg"
                    alt="Buddha décor element"
                    fill className="object-cover object-top" />
                </div>
                <div className="gallery-item relative aspect-square rounded-2xl overflow-hidden shadow-card">
                  <Image
                    src="/images/gallery/restaurant-9.jpg"
                    alt="Restaurant dining corner"
                    fill className="object-cover" />
                </div>
              </div>
            </div>
            {/* Gold badge */}
            <div className="absolute -bottom-6 -right-2 md:-right-6 bg-gold-gradient rounded-2xl px-5 py-4 shadow-gold-lg">
              <div className="font-playfair text-2xl font-bold text-charcoal-700">4.1</div>
              <div className="font-outfit text-[10px] tracking-wide text-charcoal-600">Google Rating</div>
            </div>
          </motion.div>

          {/* Text content */}
          <div>
            <SectionHeader
              label="Experience Atulya"
              title="More Than a Meal —"
              titleAccent="An Experience"
              subtitle="Step into a world where thoughtfully crafted food meets stunning interiors. Atulya was built to be Chandpur's finest — a restaurant that a family of four and a corporate team of forty would both be proud to walk into."
              centered={false}
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mt-10">
              {pillars.map((item, i) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                  className="p-4 rounded-xl bg-ivory-300 border border-ivory-400 hover:border-gold-500/40 hover:shadow-gold transition-all"
                >
                  <div className="w-10 h-10 rounded-lg bg-ivory-200 border border-ivory-400 flex items-center justify-center mb-3">
                    {item.icon}
                  </div>
                  <h3 className="font-cormorant text-lg font-semibold text-charcoal-700 mb-1">{item.title}</h3>
                  <p className="font-dm text-sm text-charcoal-400 leading-relaxed">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
