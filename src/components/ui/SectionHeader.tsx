"use client";

import { motion } from "framer-motion";

interface SectionHeaderProps {
  label?: string;
  title: string;
  titleAccent?: string;
  subtitle?: string;
  centered?: boolean;
  light?: boolean;
}

export function SectionHeader({
  label,
  title,
  titleAccent,
  subtitle,
  centered = true,
  light = false,
}: SectionHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className={centered ? "text-center" : ""}
    >
      {label && (
        <div className="flex items-center gap-3 mb-3 justify-center">
          <span className={`h-px w-8 ${light ? "bg-gold-300/60" : "bg-gold-500/50"}`} />
          <span className={`section-label ${light ? "text-gold-300" : "text-gold-600"}`}>
            {label}
          </span>
          <span className={`h-px w-8 ${light ? "bg-gold-300/60" : "bg-gold-500/50"}`} />
        </div>
      )}
      <h2 className={`font-playfair text-3xl md:text-4xl lg:text-5xl font-bold leading-tight mb-4
        ${light ? "text-ivory-100" : "text-charcoal-700"}`}>
        {title}{" "}
        {titleAccent && (
          <span className="text-gold-gradient italic">{titleAccent}</span>
        )}
      </h2>
      {subtitle && (
        <p className={`font-dm text-base md:text-lg leading-relaxed max-w-2xl ${centered ? "mx-auto" : ""}
          ${light ? "text-ivory-300/70" : "text-charcoal-400"}`}>
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
