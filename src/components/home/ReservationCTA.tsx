"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { Phone, CalendarCheck, MapPin } from "lucide-react";
import { SITE } from "@/lib/constants";

export function ReservationCTA() {
  return (
    <section id="reservation-cta" className="relative py-24 md:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/gallery/restaurant-8.jpg"
          alt="Atulya restaurant dining interior"
          fill className="object-cover" />
        <div className="absolute inset-0 bg-charcoal-700/80" />
      </div>
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-500 to-transparent" />

      <div className="container-pad relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="h-px w-10 bg-gold-500/50" />
            <span className="section-label text-gold-300">Reserve a Table</span>
            <span className="h-px w-10 bg-gold-500/50" />
          </div>
          <h2 className="font-playfair text-4xl md:text-5xl lg:text-6xl font-bold text-ivory-100 mb-4 leading-tight">
            Begin Your <span className="text-gold-gradient italic">Atulya</span> Experience
          </h2>
          <p className="font-dm text-base md:text-lg text-ivory-300/70 max-w-xl mx-auto mb-10 leading-relaxed">
            Whether you're planning a quiet dinner for two or a grand celebration for a hundred — we're ready for you. Call us or send an inquiry.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href={`tel:${SITE.phone.primary}`} id="reservation-call-btn" className="btn-gold text-base py-4 px-8">
              <Phone className="w-5 h-5" />
              Call to Reserve
            </a>
            <Link href="/contact" id="reservation-inquiry-btn" className="btn-outline-gold text-base py-4 px-8">
              <CalendarCheck className="w-5 h-5" />
              Send Inquiry
            </Link>
          </div>
          <div className="flex items-center justify-center gap-1.5 mt-8 text-ivory-400/50">
            <MapPin className="w-3.5 h-3.5" />
            <span className="font-outfit text-xs tracking-wide">{SITE.address.city}, {SITE.address.state} · Open {SITE.hours.weekdays}</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
