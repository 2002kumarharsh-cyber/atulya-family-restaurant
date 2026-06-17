import Link from "next/link";
import { Phone, MapPin, Clock, Star, Share2, Globe, MessageCircle } from "lucide-react";
import { SITE, NAV_LINKS } from "@/lib/constants";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-charcoal-700 text-ivory-300">
      {/* Top Decorative Border */}
      <div className="h-px bg-gradient-to-r from-transparent via-gold-500 to-transparent" />

      {/* Main Footer */}
      <div className="container-pad py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 md:gap-12">

          {/* Brand Column */}
          <div className="lg:col-span-1">
            <Link href="/" className="inline-block mb-4">
              <div className="flex flex-col leading-none">
                <span className="font-playfair text-3xl font-bold text-gold-gradient">ATULYA</span>
                <span className="font-outfit text-[10px] tracking-[0.2em] uppercase text-gold-400 mt-1">
                  Family Restaurant
                </span>
              </div>
            </Link>
            <p className="font-dm text-sm text-ivory-400/70 leading-relaxed mb-5 max-w-xs">
              A premium family dining and celebration destination in the heart of Chandpur,
              Uttar Pradesh. Where every meal becomes a memory.
            </p>
            <div className="flex items-center gap-2 mb-5">
              {[1, 2, 3, 4].map((i) => (
                <Star key={i} className="w-4 h-4 fill-gold-500 text-gold-500" />
              ))}
              <Star className="w-4 h-4 fill-gold-500/30 text-gold-500" />
              <span className="font-outfit text-xs text-ivory-400/70 ml-1">
                {SITE.rating.score} · {SITE.rating.count} Reviews
              </span>
            </div>
            {/* Social */}
            <div className="flex gap-3">
              <a href={SITE.social.whatsapp} target="_blank" rel="noreferrer" id="footer-whatsapp"
                 className="w-9 h-9 rounded-full bg-white/5 hover:bg-gold-500/20 border border-white/10 hover:border-gold-500/30
                            flex items-center justify-center text-ivory-400/70 hover:text-gold-400 transition-all">
                <MessageCircle className="w-4 h-4" />
              </a>
              <a href="#" id="footer-instagram"
                 className="w-9 h-9 rounded-full bg-white/5 hover:bg-gold-500/20 border border-white/10 hover:border-gold-500/30
                            flex items-center justify-center text-ivory-400/70 hover:text-gold-400 transition-all">
                <Share2 className="w-4 h-4" />
              </a>
              <a href="#" id="footer-facebook"
                 className="w-9 h-9 rounded-full bg-white/5 hover:bg-gold-500/20 border border-white/10 hover:border-gold-500/30
                            flex items-center justify-center text-ivory-400/70 hover:text-gold-400 transition-all">
                <Globe className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-outfit font-semibold text-xs tracking-[0.2em] uppercase text-gold-500 mb-5">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    id={`footer-link-${link.label.toLowerCase()}`}
                    className="font-dm text-sm text-ivory-400/70 hover:text-gold-400 transition-colors flex items-center gap-2 group"
                  >
                    <span className="w-1 h-1 rounded-full bg-gold-500/50 group-hover:bg-gold-500 transition-colors" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-outfit font-semibold text-xs tracking-[0.2em] uppercase text-gold-500 mb-5">
              Contact Us
            </h3>
            <ul className="space-y-4">
              <li>
                <a href={`tel:${SITE.phone.primary}`} id="footer-phone-1"
                   className="flex items-start gap-3 font-dm text-sm text-ivory-400/70 hover:text-gold-400 transition-colors">
                  <Phone className="w-4 h-4 mt-0.5 text-gold-500 shrink-0" />
                  <div>
                    <div>{SITE.phone.primary}</div>
                    <div>{SITE.phone.secondary}</div>
                  </div>
                </a>
              </li>
              <li>
                <a href={SITE.social.google} target="_blank" rel="noreferrer" id="footer-address"
                   className="flex items-start gap-3 font-dm text-sm text-ivory-400/70 hover:text-gold-400 transition-colors">
                  <MapPin className="w-4 h-4 mt-0.5 text-gold-500 shrink-0" />
                  <span>{SITE.address.full}</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h3 className="font-outfit font-semibold text-xs tracking-[0.2em] uppercase text-gold-500 mb-5">
              Opening Hours
            </h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <Clock className="w-4 h-4 mt-0.5 text-gold-500 shrink-0" />
                <div className="font-dm text-sm text-ivory-400/70">
                  <div className="font-medium text-ivory-300 mb-0.5">Mon – Fri</div>
                  <div>{SITE.hours.weekdays}</div>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="w-4 h-4 mt-0.5 text-gold-500 shrink-0" />
                <div className="font-dm text-sm text-ivory-400/70">
                  <div className="font-medium text-ivory-300 mb-0.5">Sat – Sun</div>
                  <div>{SITE.hours.weekend}</div>
                </div>
              </li>
            </ul>
            <div className="mt-6 p-3 rounded-xl bg-gold-500/10 border border-gold-500/20">
              <p className="font-outfit text-xs text-gold-400 leading-relaxed flex items-start gap-1.5">
                <Clock className="w-3.5 h-3.5 mt-0.5 shrink-0" />
                {SITE.hours.note}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/5">
        <div className="container-pad py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="font-outfit text-xs text-ivory-400/50">
            © {year} {SITE.name}. All rights reserved.
          </p>
          <p className="font-outfit text-xs text-ivory-400/40">
            Chandpur, Uttar Pradesh, India
          </p>
        </div>
      </div>
    </footer>
  );
}
