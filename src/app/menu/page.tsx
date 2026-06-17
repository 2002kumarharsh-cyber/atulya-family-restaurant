"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Leaf, Star, Clock } from "lucide-react";
import { menuData, type MenuItem } from "@/lib/menu-data";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Icon } from "@/components/ui/Icon";

export default function MenuPage() {
  const [activeCategory, setActiveCategory] = useState(menuData[0].id);
  const activeData = menuData.find((c) => c.id === activeCategory);

  return (
    <div className="min-h-screen bg-ivory-200">
      {/* Page Header */}
      <div className="bg-charcoal-700 pt-28 pb-16 md:pt-36 md:pb-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5"
             style={{ backgroundImage: "radial-gradient(circle at 50% 50%, #C8A45C 0%, transparent 70%)" }} />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-500 to-transparent" />
        <div className="container-pad relative text-center">
          <span className="section-label text-gold-300 mb-3 block">Our Menu</span>
          <h1 className="font-playfair text-4xl md:text-6xl font-bold text-ivory-100 mb-4">
            A Feast of <span className="text-gold-gradient italic">Flavours</span>
          </h1>
          <p className="font-dm text-base text-ivory-300/70 max-w-2xl mx-auto">
            From South Indian breakfasts to North Indian mains, Continental pasta to street favourites — all 100% vegetarian, all crafted with care.
          </p>
          <div className="inline-flex items-center gap-2 mt-5 px-4 py-2 rounded-full bg-green-500/10 border border-green-500/20">
            <Leaf className="w-4 h-4 text-green-400" />
            <span className="font-outfit text-xs font-semibold text-green-400">100% Pure Vegetarian Restaurant</span>
          </div>
        </div>
      </div>

      {/* Sticky Category Nav */}
      <div className="sticky top-16 md:top-20 z-30 bg-ivory-200/95 backdrop-blur border-b border-ivory-400 shadow-sm">
        <div className="container-pad">
          <div className="flex gap-1 overflow-x-auto py-3 no-scrollbar">
            {menuData.map((cat) => (
              <button
                key={cat.id}
                id={`menu-tab-${cat.id}`}
                onClick={() => setActiveCategory(cat.id)}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-full font-outfit text-xs font-semibold whitespace-nowrap transition-all shrink-0
                  ${activeCategory === cat.id
                    ? "bg-gold-500 text-charcoal-700 shadow-gold"
                    : "bg-ivory-300 text-charcoal-400 hover:bg-ivory-400 border border-ivory-400"
                  }`}
              >
                <Icon name={cat.icon} className="w-3.5 h-3.5" />
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Menu Items */}
      <div className="container-pad py-12">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.3 }}
          >
            <div className="flex items-center gap-3 mb-8">
              <div className="w-9 h-9 rounded-xl bg-gold-500/10 border border-gold-500/20 flex items-center justify-center shrink-0">
                <Icon name={activeData?.icon ?? ""} className="w-4 h-4 text-gold-600" />
              </div>
              <h2 className="font-playfair text-2xl md:text-3xl font-bold text-charcoal-700">
                {activeData?.label}
              </h2>
              <span className="font-outfit text-xs text-charcoal-400 bg-ivory-300 border border-ivory-400 px-2.5 py-1 rounded-full">
                {activeData?.items.length} items
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {activeData?.items.map((item: MenuItem, i: number) => (
                <motion.div
                  key={`${item.name}-${i}`}
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.04 }}
                  id={`menu-item-${item.name.toLowerCase().replace(/\s+/g, "-")}`}
                  className="menu-card bg-white rounded-2xl p-5 border border-ivory-400 hover:border-gold-500/30 group"
                >
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1.5">
                        <span className="w-4 h-4 rounded-sm border-2 border-green-600 flex items-center justify-center shrink-0">
                          <span className="w-1.5 h-1.5 rounded-full bg-green-600" />
                        </span>
                        {item.isPopular && (
                          <span className="flex items-center gap-0.5 px-1.5 py-0.5 rounded-full bg-gold-500/10 border border-gold-500/30">
                            <Star className="w-2.5 h-2.5 fill-gold-500 text-gold-500" />
                            <span className="font-outfit text-[9px] font-bold text-gold-600">Popular</span>
                          </span>
                        )}
                      </div>
                      <h3 className="font-cormorant text-lg font-semibold text-charcoal-700 group-hover:text-gold-600 transition-colors">
                        {item.name}
                      </h3>
                      {item.description && (
                        <p className="font-dm text-xs text-charcoal-400 mt-0.5">{item.description}</p>
                      )}
                    </div>
                  </div>

                  {/* Price display */}
                  {item.price ? (
                    <div className="flex items-center justify-between pt-3 border-t border-ivory-300">
                      <span className="font-playfair text-xl font-bold text-gold-600">{item.price}</span>
                      <span className="font-outfit text-[10px] text-charcoal-400 uppercase tracking-wide">per serving</span>
                    </div>
                  ) : item.variants ? (
                    <div className="pt-3 border-t border-ivory-300 space-y-1.5">
                      {item.variants.map((v) => (
                        <div key={v.label} className="flex items-center justify-between">
                          <span className="font-dm text-xs text-charcoal-500">{v.label}</span>
                          <span className="font-outfit text-sm font-semibold text-gold-600">{v.price}</span>
                        </div>
                      ))}
                    </div>
                  ) : null}
                </motion.div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Note */}
        <div className="mt-12 p-5 rounded-2xl bg-charcoal-600/5 border border-charcoal-600/10">
          <p className="font-outfit text-sm text-charcoal-500 text-center flex items-start justify-center gap-2">
            <Clock className="w-4 h-4 text-charcoal-400 shrink-0 mt-0.5" />
            <span><strong>Note:</strong> Food serving time will be minimum 15–20 minutes. Price includes amenities. Outside food &amp; drinks are not permitted.</span>
          </p>
        </div>
      </div>
    </div>
  );
}
