"use client";

import { Phone, MessageCircle, Navigation } from "lucide-react";
import { SITE } from "@/lib/constants";

export function MobileBottomBar() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 md:hidden mobile-cta-bar bg-charcoal-700 border-t border-white/10">
      <div className="grid grid-cols-3 h-16">
        <a
          href={`tel:${SITE.phone.primary}`}
          id="mobile-bar-call"
          className="flex flex-col items-center justify-center gap-1 text-ivory-300 hover:text-gold-400 hover:bg-white/5 transition-all"
        >
          <Phone className="w-5 h-5" />
          <span className="font-outfit text-[10px] font-medium">Call Us</span>
        </a>

        <a
          href={SITE.social.whatsapp}
          target="_blank"
          rel="noreferrer"
          id="mobile-bar-whatsapp"
          className="flex flex-col items-center justify-center gap-1 bg-gold-500 text-charcoal-700 hover:bg-gold-400 transition-all"
        >
          <MessageCircle className="w-5 h-5" />
          <span className="font-outfit text-[10px] font-bold">WhatsApp</span>
        </a>

        <a
          href={SITE.social.google}
          target="_blank"
          rel="noreferrer"
          id="mobile-bar-directions"
          className="flex flex-col items-center justify-center gap-1 text-ivory-300 hover:text-teal-400 hover:bg-white/5 transition-all"
        >
          <Navigation className="w-5 h-5" />
          <span className="font-outfit text-[10px] font-medium">Directions</span>
        </a>
      </div>
    </div>
  );
}
