import { MapPin, Phone, Clock } from "lucide-react";
import { SITE } from "@/lib/constants";

export function MapSection() {
  return (
    <section id="map" className="bg-ivory-300">
      <div className="container-pad py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Info panel */}
          <div className="lg:col-span-1 flex flex-col gap-5 justify-center">
            <div>
              <span className="section-label">Find Us</span>
              <h2 className="font-playfair text-3xl font-bold text-charcoal-700 mt-2 mb-3">
                Visit <span className="text-gold-gradient italic">Atulya</span>
              </h2>
              <p className="font-dm text-sm text-charcoal-400 leading-relaxed">
                Located in the heart of Chandpur, Uttar Pradesh — easily accessible and hard to miss with our distinctive gold-lit facade.
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex items-start gap-3 p-4 bg-ivory-200 rounded-xl border border-ivory-400">
                <MapPin className="w-5 h-5 text-gold-500 shrink-0 mt-0.5" />
                <div>
                  <div className="font-outfit text-xs font-semibold text-charcoal-500 uppercase tracking-wide mb-1">Address</div>
                  <div className="font-dm text-sm text-charcoal-600">{SITE.address.full}</div>
                </div>
              </div>

              <div className="flex items-start gap-3 p-4 bg-ivory-200 rounded-xl border border-ivory-400">
                <Phone className="w-5 h-5 text-gold-500 shrink-0 mt-0.5" />
                <div>
                  <div className="font-outfit text-xs font-semibold text-charcoal-500 uppercase tracking-wide mb-1">Phone</div>
                  <a href={`tel:${SITE.phone.primary}`} id="map-phone-1" className="font-dm text-sm text-charcoal-600 hover:text-gold-600 block transition-colors">
                    {SITE.phone.primary}
                  </a>
                  <a href={`tel:${SITE.phone.secondary}`} id="map-phone-2" className="font-dm text-sm text-charcoal-600 hover:text-gold-600 block transition-colors">
                    {SITE.phone.secondary}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3 p-4 bg-ivory-200 rounded-xl border border-ivory-400">
                <Clock className="w-5 h-5 text-gold-500 shrink-0 mt-0.5" />
                <div>
                  <div className="font-outfit text-xs font-semibold text-charcoal-500 uppercase tracking-wide mb-1">Hours</div>
                  <div className="font-dm text-sm text-charcoal-600">
                    <div>Mon–Fri: {SITE.hours.weekdays}</div>
                    <div>Sat–Sun: {SITE.hours.weekend}</div>
                  </div>
                </div>
              </div>
            </div>

            <a
              href={SITE.social.google}
              target="_blank"
              rel="noreferrer"
              id="map-directions-btn"
              className="btn-gold text-sm mt-2 justify-center"
            >
              <MapPin className="w-4 h-4" />
              Get Directions
            </a>
          </div>

          {/* Map */}
          <div className="lg:col-span-2 rounded-2xl overflow-hidden shadow-card min-h-[320px] md:min-h-[400px]">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d220.8!2d78.27!3d29.3!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjnCsDE4JzAwLjAiTiA3OMKwMTYnMTIuMCJF!5e0!3m2!1sen!2sin!4v1234567890!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: "400px" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Atulya Family Restaurant location on Google Maps"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
