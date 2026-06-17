"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Star, ArrowRight, Award, Heart, MapPin, ChefHat } from "lucide-react";
import { SITE } from "@/lib/constants";

const story = [
  {
    icon: <ChefHat className="w-6 h-6 text-gold-500" />,
    title: "Our Kitchen",
    desc: "Every dish is freshly prepared by our team of experienced chefs who bring together the best of regional and continental vegetarian cuisine.",
  },
  {
    icon: <Heart className="w-6 h-6 text-gold-500" />,
    title: "Our Promise",
    desc: "100% pure vegetarian, fresh ingredients, made-to-order. We believe great food is an expression of care — for our guests and for the craft.",
  },
  {
    icon: <Award className="w-6 h-6 text-gold-500" />,
    title: "Our Ambition",
    desc: "To be the most celebrated dining and events destination in Western Uttar Pradesh — not just the best in Chandpur, but a benchmark for the region.",
  },
  {
    icon: <MapPin className="w-6 h-6 text-gold-500" />,
    title: "Our Home",
    desc: "Rooted in Chandpur, UP — we are proud to serve the community that welcomed us. Every local family who dines here is part of the Atulya family.",
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-ivory-200">
      {/* Hero */}
      <div className="relative min-h-[55vh] flex items-end overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/gallery/restaurant-8.jpg"
            alt="Atulya Restaurant interior — hexagonal ceiling and botanical murals"
            fill className="object-cover" priority />
          <div className="absolute inset-0 bg-gradient-to-b from-charcoal-700/20 via-charcoal-700/55 to-charcoal-700/95" />
        </div>
        <div className="container-pad relative z-10 pb-16 pt-28 w-full">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="section-label text-gold-300 mb-3 block">Our Story</span>
            <h1 className="font-playfair text-4xl md:text-6xl font-bold text-ivory-100 mb-5">
              About <span className="text-gold-gradient italic">Atulya</span>
            </h1>
            <p className="font-dm text-base md:text-lg text-ivory-300/80 max-w-2xl leading-relaxed">
              Born from a vision to create Chandpur's finest family dining destination — a place where food excellence and celebration meet in perfect harmony.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Story Section */}
      <section className="section-pad">
        <div className="container-pad">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <SectionHeader
                label="The Atulya Story"
                title="A Vision of"
                titleAccent="Premium Hospitality"
                subtitle="Atulya Family Restaurant was built on a single conviction: that a city like Chandpur deserves world-class dining. With boutique-hotel-level interiors, a diverse and thoughtfully crafted menu, and a banquet hall that can host your most cherished celebrations — Atulya is not just a restaurant."
                centered={false}
              />
              <p className="font-dm text-base text-charcoal-400 leading-relaxed mt-4">
                We are a <strong className="text-charcoal-700">destination</strong>. Every element — from the hexagonal walnut wood ceiling panels to the botanical tropical murals, the teal velvet chairs to the white marble floors — was chosen with intention, to create an environment that feels special every single time you walk through our doors.
              </p>
              <div className="flex items-center gap-6 mt-8 p-5 rounded-2xl bg-gold-500/5 border border-gold-500/20">
                <div className="text-center">
                  <div className="flex items-center justify-center gap-1">
                    <span className="font-playfair text-3xl font-bold text-gold-500">4.1</span>
                    <Star className="w-5 h-5 fill-gold-500 text-gold-500" />
                  </div>
                  <div className="font-outfit text-xs text-charcoal-400 mt-1">Google Rating</div>
                </div>
                <div className="w-px h-10 bg-ivory-400" />
                <div className="text-center">
                  <div className="font-playfair text-3xl font-bold text-gold-500">200+</div>
                  <div className="font-outfit text-xs text-charcoal-400 mt-1">Happy Guests</div>
                </div>
                <div className="w-px h-10 bg-ivory-400" />
                <div className="text-center">
                  <div className="font-playfair text-3xl font-bold text-gold-500">100%</div>
                  <div className="font-outfit text-xs text-charcoal-400 mt-1">Pure Veg</div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="grid grid-cols-2 gap-3"
            >
              <div className="gallery-item relative aspect-[3/4] rounded-2xl overflow-hidden shadow-card">
                <Image src="/images/gallery/restaurant-7.jpg" alt="Dining area" fill className="object-cover" />
              </div>
              <div className="space-y-3">
                <div className="gallery-item relative aspect-square rounded-2xl overflow-hidden shadow-card">
                  <Image src="/images/gallery/restaurant-3.jpg" alt="Buddha statue décor" fill className="object-cover object-top" />
                </div>
                <div className="gallery-item relative aspect-square rounded-2xl overflow-hidden shadow-card">
                  <Image src="/images/gallery/restaurant-14.jpg" alt="Banquet hall" fill className="object-cover" />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-pad bg-charcoal-700 relative">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-500 to-transparent" />
        <div className="container-pad">
          <SectionHeader
            label="What Drives Us"
            title="Our Core"
            titleAccent="Values"
            subtitle="The principles that shape every dish, every décor decision, and every event we host."
            light
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-12">
            {story.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-gold-500/30 transition-all"
              >
                <div className="w-12 h-12 rounded-xl bg-gold-500/10 flex items-center justify-center mb-4">
                  {item.icon}
                </div>
                <h3 className="font-cormorant text-xl font-semibold text-ivory-100 mb-2">{item.title}</h3>
                <p className="font-dm text-sm text-ivory-300/70 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 text-center">
        <div className="container-pad">
          <h2 className="font-playfair text-3xl md:text-4xl font-bold text-charcoal-700 mb-4">
            Come Experience <span className="text-gold-gradient italic">Atulya</span>
          </h2>
          <p className="font-dm text-base text-charcoal-400 max-w-lg mx-auto mb-8">
            A table at Atulya is more than a meal — it's an experience crafted for the people you love.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/menu" id="about-menu-btn" className="btn-gold">
              Explore Menu <ArrowRight className="w-4 h-4" />
            </Link>
            <Link href="/contact" id="about-contact-btn" className="btn-outline-gold">
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
