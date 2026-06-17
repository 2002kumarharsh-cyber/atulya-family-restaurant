"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone, MapPin } from "lucide-react";
import { NAV_LINKS, SITE } from "@/lib/constants";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  const handleScroll = useCallback(() => {
    setScrolled(window.scrollY > 40);
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  const isHome = pathname === "/";

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled || !isHome || isOpen
            ? "nav-glass shadow-dark"
            : "bg-transparent"
        }`}
      >
        <div className="container-pad">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <Link href="/" className="flex flex-col leading-none group" id="nav-logo">
              <span className="font-playfair text-xl md:text-2xl font-bold text-gold-gradient tracking-wide">
                ATULYA
              </span>
              <span className="font-outfit text-[9px] md:text-[10px] tracking-[0.2em] uppercase text-gold-300 mt-0.5">
                Family Restaurant
              </span>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-1">
              {NAV_LINKS.map((link) => {
                const active = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    id={`nav-${link.label.toLowerCase()}`}
                    className={`relative px-4 py-2 font-outfit text-sm font-medium transition-colors duration-200 rounded-full
                      ${active
                        ? "text-gold-400"
                        : "text-ivory-300 hover:text-gold-400"
                      }`}
                  >
                    {link.label}
                    {active && (
                      <motion.span
                        layoutId="nav-active"
                        className="absolute inset-0 bg-gold-500/10 rounded-full border border-gold-500/30"
                        transition={{ type: "spring", bounce: 0.2, duration: 0.4 }}
                      />
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* Desktop CTA */}
            <div className="hidden md:flex items-center gap-3">
              <a
                href={`tel:${SITE.phone.primary}`}
                id="nav-call-cta"
                className="flex items-center gap-2 px-4 py-2 font-outfit text-xs font-semibold text-ivory-300 hover:text-gold-400 transition-colors"
              >
                <Phone className="w-3.5 h-3.5" />
                {SITE.phone.primary}
              </a>
              <Link href="/contact" id="nav-reserve-btn" className="btn-gold text-xs py-2.5 px-5">
                Reserve a Table
              </Link>
            </div>

            {/* Mobile Hamburger */}
            <button
              id="nav-mobile-toggle"
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden text-ivory-300 hover:text-gold-400 transition-colors p-2"
              aria-label={isOpen ? "Close menu" : "Open menu"}
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 pt-20 nav-glass md:hidden"
          >
            <div className="container-pad py-8 flex flex-col h-full">
              <nav className="flex flex-col gap-2 mb-8">
                {NAV_LINKS.map((link, i) => {
                  const active = pathname === link.href;
                  return (
                    <motion.div
                      key={link.href}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.06 }}
                    >
                      <Link
                        href={link.href}
                        id={`mobile-nav-${link.label.toLowerCase()}`}
                        className={`block px-5 py-4 font-playfair text-2xl font-semibold rounded-xl border transition-all
                          ${active
                            ? "text-gold-400 bg-gold-500/10 border-gold-500/30"
                            : "text-ivory-200 border-transparent hover:text-gold-400 hover:bg-white/5"
                          }`}
                      >
                        {link.label}
                      </Link>
                    </motion.div>
                  );
                })}
              </nav>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.35 }}
                className="mt-auto pb-24 space-y-4"
              >
                <a
                  href={`tel:${SITE.phone.primary}`}
                  id="mobile-nav-call"
                  className="flex items-center gap-3 px-5 py-4 bg-gold-500/10 rounded-xl border border-gold-500/20 text-gold-400 font-outfit font-semibold"
                >
                  <Phone className="w-5 h-5" />
                  {SITE.phone.primary}
                </a>
                <a
                  href={SITE.social.google}
                  target="_blank"
                  rel="noreferrer"
                  id="mobile-nav-directions"
                  className="flex items-center gap-3 px-5 py-4 bg-teal-500/10 rounded-xl border border-teal-500/20 text-teal-400 font-outfit font-semibold"
                >
                  <MapPin className="w-5 h-5" />
                  Get Directions
                </a>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
