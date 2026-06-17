"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Phone, CalendarCheck, Users, CheckCircle2 } from "lucide-react";
import { EVENT_TYPES, SITE } from "@/lib/constants";
import { Icon } from "@/components/ui/Icon";

const features = [
  "Air-conditioned premium hall",
  "Capacity for 50 to 120+ guests",
  "Custom décor & floral arrangement",
  "Full-service catering from our kitchen",
  "Dedicated event coordinator",
  "Flexible seating arrangements",
  "Private dining area available",
  "Sound system & lighting options",
];

export default function EventsPage() {
  return (
    <div className="min-h-screen bg-ivory-200">
      {/* Hero */}
      <div className="relative min-h-[60vh] flex items-end pb-16 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/gallery/restaurant-14.jpg"
            alt="Atulya banquet hall for events and celebrations"
            fill className="object-cover" priority />
          <div className="absolute inset-0 bg-gradient-to-b from-charcoal-700/30 via-charcoal-700/60 to-charcoal-700/90" />
        </div>
        <div className="container-pad relative z-10 text-center w-full pt-28">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="section-label text-gold-300 mb-3 block">Events & Celebrations</span>
            <h1 className="font-playfair text-4xl md:text-6xl lg:text-7xl font-bold text-ivory-100 mb-5 leading-tight">
              Celebrate Every<br />
              <span className="text-gold-gradient italic">Milestone with Us</span>
            </h1>
            <p className="font-dm text-base md:text-lg text-ivory-300/80 max-w-2xl mx-auto mb-8">
              Our elegant banquet hall is the perfect canvas for your most cherished celebrations. From birthdays to corporate events — we make every occasion extraordinary.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href={`tel:${SITE.phone.primary}`} id="events-hero-call" className="btn-gold py-4 px-8">
                <Phone className="w-5 h-5" />
                Call to Book
              </a>
              <Link href="/contact" id="events-hero-inquiry" className="btn-outline-gold py-4 px-8">
                <CalendarCheck className="w-5 h-5" />
                Send Event Inquiry
              </Link>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Event Types */}
      <section className="section-pad">
        <div className="container-pad">
          <div className="text-center mb-12">
            <span className="section-label text-gold-600 block mb-2">What We Host</span>
            <h2 className="font-playfair text-3xl md:text-4xl font-bold text-charcoal-700">
              Events We <span className="text-gold-gradient italic">Specialise In</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {EVENT_TYPES.map((event, i) => (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white rounded-2xl p-7 border border-ivory-400 hover:border-gold-500/40 hover:shadow-gold transition-all group"
              >
                <div className="w-12 h-12 rounded-2xl bg-gold-500/10 border border-gold-500/20 flex items-center justify-center mb-5 group-hover:bg-gold-500/20 transition-colors">
                  <Icon name={event.icon} className="w-6 h-6 text-gold-600" />
                </div>
                <h3 className="font-cormorant text-2xl font-semibold text-charcoal-700 mb-3 group-hover:text-gold-600 transition-colors">
                  {event.title}
                </h3>
                <p className="font-dm text-sm text-charcoal-400 leading-relaxed">
                  {event.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Hall Features */}
      <section className="section-pad bg-charcoal-700 relative">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-500 to-transparent" />
        <div className="container-pad">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="section-label text-gold-300 mb-3 block">The Venue</span>
              <h2 className="font-playfair text-3xl md:text-4xl font-bold text-ivory-100 mb-4">
                A Hall Built for <span className="text-gold-gradient italic">Grand Occasions</span>
              </h2>
              <p className="font-dm text-base text-ivory-300/70 mb-8 leading-relaxed">
                The Atulya banquet hall combines premium gold-and-black décor, marble flooring, professional lighting, and world-class catering service — all under one roof.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {features.map((feature) => (
                  <div key={feature} className="flex items-center gap-3">
                    <CheckCircle2 className="w-4 h-4 text-gold-400 shrink-0" />
                    <span className="font-dm text-sm text-ivory-300/80">{feature}</span>
                  </div>
                ))}
              </div>
              <div className="flex items-center gap-3 mt-8 p-4 rounded-xl bg-gold-500/10 border border-gold-500/20">
                <Users className="w-5 h-5 text-gold-400 shrink-0" />
                <div>
                  <div className="font-outfit text-sm font-semibold text-gold-300">Flexible Capacity</div>
                  <div className="font-dm text-xs text-ivory-400/70">50 to 120+ guests based on arrangement</div>
                </div>
              </div>
            </div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative rounded-3xl overflow-hidden aspect-square"
            >
              <Image
                src="/images/gallery/restaurant-12.jpg"
                alt="Atulya banquet hall event in progress"
                fill className="object-cover" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Booking CTA */}
      <section className="section-pad">
        <div className="container-pad text-center">
          <h2 className="font-playfair text-3xl md:text-4xl font-bold text-charcoal-700 mb-4">
            Ready to <span className="text-gold-gradient italic">Plan Your Event?</span>
          </h2>
          <p className="font-dm text-base text-charcoal-400 max-w-xl mx-auto mb-10">
            Reach out to us and our event coordinator will get back to you within 24 hours with a personalised proposal.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5 max-w-3xl mx-auto">
            <a href={`tel:${SITE.phone.primary}`} id="events-bottom-call1"
               className="flex flex-col items-center gap-2 p-6 bg-white rounded-2xl border border-ivory-400 hover:border-gold-500/40 hover:shadow-gold transition-all">
              <Phone className="w-8 h-8 text-gold-500" />
              <div className="font-outfit text-xs font-semibold text-charcoal-500 uppercase tracking-wide">Primary</div>
              <div className="font-playfair text-lg font-bold text-charcoal-700">{SITE.phone.primary}</div>
            </a>
            <a href={`tel:${SITE.phone.secondary}`} id="events-bottom-call2"
               className="flex flex-col items-center gap-2 p-6 bg-white rounded-2xl border border-ivory-400 hover:border-gold-500/40 hover:shadow-gold transition-all">
              <Phone className="w-8 h-8 text-gold-500" />
              <div className="font-outfit text-xs font-semibold text-charcoal-500 uppercase tracking-wide">Alternate</div>
              <div className="font-playfair text-lg font-bold text-charcoal-700">{SITE.phone.secondary}</div>
            </a>
            <Link href="/contact" id="events-bottom-inquiry"
               className="flex flex-col items-center gap-2 p-6 bg-gold-500 rounded-2xl shadow-gold hover:shadow-gold-lg hover:bg-gold-400 transition-all">
              <CalendarCheck className="w-8 h-8 text-charcoal-700" />
              <div className="font-outfit text-xs font-semibold text-charcoal-600 uppercase tracking-wide">Or</div>
              <div className="font-outfit text-base font-bold text-charcoal-700">Send Inquiry Form</div>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
