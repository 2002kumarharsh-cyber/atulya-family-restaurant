"use client";

import { motion } from "framer-motion";
import { Star, Quote, CheckCircle2 } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { reviews } from "@/lib/reviews-data";

export function ReviewsSection() {
  return (
    <section id="reviews" className="section-pad bg-charcoal-600 relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-500 to-transparent" />

      <div className="container-pad">
        <SectionHeader
          label="What Guests Say"
          title="Voices of"
          titleAccent="Our Family"
          subtitle="Real experiences from the people who matter most — our guests."
          light
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mt-12">
          {reviews.map((review, i) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="relative bg-white/5 backdrop-blur-sm border border-white/10 hover:border-gold-500/30 rounded-2xl p-6 transition-all group"
            >
              {/* Quote icon */}
              <Quote className="w-8 h-8 text-gold-500/20 absolute top-4 right-4" />

              {/* Stars */}
              <div className="flex gap-0.5 mb-4">
                {[...Array(review.rating)].map((_, j) => (
                  <Star key={j} className="w-4 h-4 fill-gold-400 text-gold-400" />
                ))}
              </div>

              {/* Review text */}
              <p className="font-dm text-sm text-ivory-400/80 leading-relaxed mb-5 line-clamp-4">
                "{review.text}"
              </p>

              {/* Reviewer */}
              <div className="flex items-center gap-3 pt-4 border-t border-white/10">
                {/* Avatar */}
                <div className="w-9 h-9 rounded-full bg-gold-gradient flex items-center justify-center shrink-0">
                  <span className="font-outfit text-xs font-bold text-charcoal-700">{review.avatar}</span>
                </div>
                <div>
                  <div className="font-outfit text-sm font-semibold text-ivory-200">{review.name}</div>
                  <div className="flex items-center gap-2">
                    {review.occasion && (
                      <span className="font-outfit text-[10px] text-gold-400">{review.occasion}</span>
                    )}
                    <span className="font-outfit text-[10px] text-ivory-400/50">{review.date}</span>
                  </div>
                </div>
                {review.verified && (
                  <div className="ml-auto">
                    <span className="inline-flex items-center gap-1 font-outfit text-[9px] text-teal-400 bg-teal-500/10 border border-teal-500/20 px-2 py-0.5 rounded-full">
                      <CheckCircle2 className="w-2.5 h-2.5" />
                      Verified
                    </span>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Google CTA */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-10"
        >
          <a
            href="https://www.google.com/maps/search/Atulya+Restaurant+Chandpur"
            target="_blank"
            rel="noreferrer"
            id="reviews-google-link"
            className="inline-flex items-center gap-2 font-outfit text-sm text-gold-400 hover:text-gold-300 transition-colors"
          >
            <Star className="w-4 h-4 fill-gold-400" />
            View all reviews on Google
          </a>
        </motion.div>
      </div>
    </section>
  );
}
