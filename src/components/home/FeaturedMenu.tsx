"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { featuredItems } from "@/lib/menu-data";
import { Leaf, Star } from "lucide-react";

export function FeaturedMenu() {
  return (
    <section id="featured-menu" className="section-pad bg-ivory-300">
      <div className="container-pad">
        <SectionHeader
          label="Featured Menu"
          title="Signature"
          titleAccent="Favourites"
          subtitle="A handpicked selection of the dishes our guests keep coming back for — each one a masterpiece of flavour."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6 mt-12">
          {featuredItems.map((item, i) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              className="menu-card group relative overflow-hidden bg-white rounded-2xl border border-ivory-400 hover:border-gold-500/30 p-5 cursor-pointer"
            >
              {/* Veg indicator */}
              <div className="flex items-center justify-between mb-3">
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-green-50 border border-green-200">
                  <Leaf className="w-3 h-3 text-green-600" />
                  <span className="font-outfit text-[10px] font-semibold text-green-700">Pure Veg</span>
                </span>
                {item.isPopular && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-gold-500/10 border border-gold-500/30">
                    <Star className="w-3 h-3 fill-gold-500 text-gold-500" />
                    <span className="font-outfit text-[10px] font-semibold text-gold-600">Popular</span>
                  </span>
                )}
              </div>

              <h3 className="font-cormorant text-xl font-semibold text-charcoal-700 mb-1 group-hover:text-gold-600 transition-colors">
                {item.name}
              </h3>
              <p className="font-dm text-sm text-charcoal-400 leading-relaxed mb-4">
                {item.description}
              </p>

              <div className="flex items-center justify-between mt-auto pt-3 border-t border-ivory-400">
                <span className="font-playfair text-xl font-bold text-gold-600">{item.price}</span>
                <span className="font-outfit text-xs text-charcoal-400 tracking-wide">per serving</span>
              </div>

              {/* Hover accent line */}
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gold-gradient scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="text-center mt-12"
        >
          <Link href="/menu" id="featured-menu-cta" className="btn-gold">
            View Full Menu
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
