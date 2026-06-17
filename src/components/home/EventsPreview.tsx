"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { EVENT_TYPES } from "@/lib/constants";
import { Icon } from "@/components/ui/Icon";
import { ArrowRight, Users, Phone } from "lucide-react";

export function EventsPreview() {
  return (
    <section id="events-preview" className="section-pad bg-charcoal-700 relative overflow-hidden">
      {/* Background texture */}
      <div className="absolute inset-0 opacity-5"
           style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23C8A45C' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")" }} />

      {/* Gold top border */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-500 to-transparent" />

      <div className="container-pad relative">
        <SectionHeader
          label="Events & Celebrations"
          title="Your Celebration,"
          titleAccent="Our Canvas"
          subtitle="From intimate anniversary dinners to grand birthday celebrations — our banquet hall transforms into the perfect setting for every occasion."
          light
        />

        {/* Banquet hall image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative mt-12 rounded-3xl overflow-hidden h-64 md:h-80 lg:h-96"
        >
          <Image
            src="/images/gallery/restaurant-14.jpg"
            alt="Atulya banquet hall for events and celebrations"
            fill className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-charcoal-700/70 to-transparent" />
          <div className="absolute inset-0 flex items-center">
            <div className="px-8 md:px-14 max-w-md">
              <div className="flex items-center gap-2 mb-3">
                <Users className="w-5 h-5 text-gold-400" />
                <span className="font-outfit text-sm font-semibold text-gold-300">Seats up to 120+ guests</span>
              </div>
              <h3 className="font-playfair text-2xl md:text-3xl font-bold text-ivory-100 mb-4">
                The Grand Banquet Hall
              </h3>
              <p className="font-dm text-sm text-ivory-300/80 mb-6 leading-relaxed">
                A versatile, elegantly decorated hall with premium gold-and-black décor, professional lighting, and impeccable catering service.
              </p>
              <Link href="/events" id="events-preview-cta" className="btn-gold text-sm">
                Plan Your Event <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </motion.div>

        {/* Event type cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 mt-8">
          {EVENT_TYPES.map((event, i) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="glass-card p-4 text-center hover:bg-gold-500/10 hover:border-gold-500/30 transition-all cursor-pointer group"
            >
              <div className="w-10 h-10 rounded-xl bg-gold-500/10 border border-gold-500/20 flex items-center justify-center mx-auto mb-3 group-hover:bg-gold-500/20 transition-colors">
                <Icon name={event.icon} className="w-5 h-5 text-gold-400" />
              </div>
              <div className="font-cormorant text-sm font-semibold text-ivory-200 group-hover:text-gold-300 transition-colors leading-tight">
                {event.title}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Phone CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10 p-6 rounded-2xl border border-gold-500/20 bg-gold-500/5"
        >
          <div className="text-center sm:text-left">
            <p className="font-dm text-sm text-ivory-300/70">Ready to book? Call us directly</p>
            <a href="tel:+917800633315" id="events-phone-cta" className="font-playfair text-xl font-bold text-gold-400 hover:text-gold-300 transition-colors">
              +91 7800633315
            </a>
          </div>
          <div className="h-px w-20 sm:h-10 sm:w-px bg-white/10" />
          <Link href="/contact" id="events-inquiry-cta" className="btn-outline-gold text-sm">
            <Phone className="w-4 h-4" />
            Send Inquiry
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
