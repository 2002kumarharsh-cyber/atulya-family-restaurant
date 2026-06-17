"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ChevronDown, Star, UtensilsCrossed, CalendarCheck, MapPin } from "lucide-react";
import { SITE } from "@/lib/constants";

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden" id="hero">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/gallery/restaurant-15.jpg"
          alt="Atulya Family Restaurant exterior — premium fine dining in Chandpur"
          fill
          className="object-cover object-center"
          priority
          quality={90}
        />
        {/* Dark overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal-700/40 via-charcoal-700/55 to-charcoal-700/90" />
        {/* Gold vignette */}
        <div className="absolute inset-0 bg-gradient-radial from-transparent via-transparent to-charcoal-900/40" />
      </div>

      {/* Decorative gold arc */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full border border-gold-500/5 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full border border-gold-500/8 pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 container-pad text-center">
        {/* Rating Badge */}
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card mb-8"
        >
          <div className="flex gap-0.5">
            {[...Array(4)].map((_, i) => (
              <Star key={i} className="w-3.5 h-3.5 fill-gold-400 text-gold-400" />
            ))}
            <Star className="w-3.5 h-3.5 fill-gold-400/30 text-gold-400" />
          </div>
          <span className="font-outfit text-xs font-semibold text-gold-300">
            {SITE.rating.score} · {SITE.rating.count} Google Reviews
          </span>
        </motion.div>

        {/* Brand name */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.35 }}
        >
          <div className="flex items-center justify-center gap-4 mb-2">
            <div className="h-px w-16 md:w-24 bg-gradient-to-r from-transparent to-gold-500/70" />
            <span className="section-label text-gold-300 text-xs">Fine Dine · Party Hall</span>
            <div className="h-px w-16 md:w-24 bg-gradient-to-l from-transparent to-gold-500/70" />
          </div>
          <h1 className="font-playfair text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-ivory-100 tracking-tight">
            ATULYA
          </h1>
          <p className="font-cormorant text-xl md:text-2xl text-gold-300 italic font-light tracking-wide mt-1">
            Family Restaurant & Banquet Hall
          </p>
        </motion.div>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.55 }}
          className="font-dm text-base md:text-lg text-ivory-300/80 max-w-xl mx-auto mt-6 leading-relaxed"
        >
          {SITE.tagline}
        </motion.p>

        {/* Location */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.65 }}
            className="flex items-center justify-center gap-1.5 mt-3 text-ivory-400/60"
          >
            <MapPin className="w-3.5 h-3.5" />
            <span className="font-outfit text-xs tracking-[0.15em] uppercase">Chandpur, Uttar Pradesh</span>
          </motion.div>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.75 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10"
        >
          <Link href="/menu" id="hero-menu-btn" className="btn-gold group">
            <UtensilsCrossed className="w-4 h-4 group-hover:rotate-12 transition-transform" />
            Explore Menu
          </Link>
          <Link href="/events" id="hero-events-btn" className="btn-outline-gold">
            <CalendarCheck className="w-4 h-4" />
            Book an Event
          </Link>
        </motion.div>

        {/* Stats Row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="flex items-center justify-center gap-8 md:gap-16 mt-14 mb-4"
        >
          {[
            { value: "100+", label: "Banquet Capacity" },
            { value: "50+", label: "Menu Items" },
            { value: "4.1", label: "Google Rating" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="font-playfair text-2xl md:text-3xl font-bold text-gold-400">
                {stat.value}
              </div>
              <div className="font-outfit text-[10px] md:text-xs tracking-widest uppercase text-ivory-400/60 mt-1">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        onClick={() => document.getElementById("experience")?.scrollIntoView({ behavior: "smooth" })}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1 text-ivory-400/60 hover:text-gold-400 transition-colors"
        id="hero-scroll-btn"
      >
        <span className="font-outfit text-[10px] tracking-widest uppercase">Scroll</span>
        <motion.div animate={{ y: [0, 6, 0] }} transition={{ repeat: Infinity, duration: 1.5 }}>
          <ChevronDown className="w-5 h-5" />
        </motion.div>
      </motion.button>
    </section>
  );
}
