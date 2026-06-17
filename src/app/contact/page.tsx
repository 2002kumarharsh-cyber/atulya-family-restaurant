"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Phone, MapPin, Clock, MessageCircle, Navigation, Send, CheckCircle2 } from "lucide-react";
import { SITE } from "@/lib/constants";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    occasion: "",
    guests: "",
    date: "",
    message: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate submission — in production, wire to a backend/email service
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-ivory-200">
      {/* Page Header */}
      <div className="bg-charcoal-700 pt-28 pb-16 md:pt-36 md:pb-20 relative">
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-500 to-transparent" />
        <div className="container-pad text-center">
          <span className="section-label text-gold-300 mb-3 block">Get in Touch</span>
          <h1 className="font-playfair text-4xl md:text-6xl font-bold text-ivory-100 mb-4">
            Contact <span className="text-gold-gradient italic">Atulya</span>
          </h1>
          <p className="font-dm text-base text-ivory-300/70 max-w-xl mx-auto">
            For reservations, event inquiries, or just to say hello — we'd love to hear from you.
          </p>
        </div>
      </div>

      <div className="container-pad py-16 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* Contact Info */}
          <div className="lg:col-span-2 space-y-6">
            <div>
              <h2 className="font-playfair text-2xl font-bold text-charcoal-700 mb-5">
                Reach Us
              </h2>
              <div className="space-y-4">
                <a href={`tel:${SITE.phone.primary}`} id="contact-phone1"
                   className="flex items-center gap-4 p-4 bg-white rounded-2xl border border-ivory-400 hover:border-gold-500/40 hover:shadow-gold transition-all group">
                  <div className="w-11 h-11 rounded-xl bg-gold-500/10 flex items-center justify-center group-hover:bg-gold-500/20 transition-colors">
                    <Phone className="w-5 h-5 text-gold-500" />
                  </div>
                  <div>
                    <div className="font-outfit text-xs text-charcoal-400 uppercase tracking-wide">Primary</div>
                    <div className="font-dm font-semibold text-charcoal-700 group-hover:text-gold-600 transition-colors">
                      {SITE.phone.primary}
                    </div>
                  </div>
                </a>

                <a href={`tel:${SITE.phone.secondary}`} id="contact-phone2"
                   className="flex items-center gap-4 p-4 bg-white rounded-2xl border border-ivory-400 hover:border-gold-500/40 hover:shadow-gold transition-all group">
                  <div className="w-11 h-11 rounded-xl bg-gold-500/10 flex items-center justify-center group-hover:bg-gold-500/20 transition-colors">
                    <Phone className="w-5 h-5 text-gold-500" />
                  </div>
                  <div>
                    <div className="font-outfit text-xs text-charcoal-400 uppercase tracking-wide">Alternate</div>
                    <div className="font-dm font-semibold text-charcoal-700 group-hover:text-gold-600 transition-colors">
                      {SITE.phone.secondary}
                    </div>
                  </div>
                </a>

                <a href={SITE.social.whatsapp} target="_blank" rel="noreferrer" id="contact-whatsapp"
                   className="flex items-center gap-4 p-4 bg-green-50 rounded-2xl border border-green-200 hover:border-green-400 hover:shadow-[0_4px_20px_rgba(34,197,94,0.15)] transition-all group">
                  <div className="w-11 h-11 rounded-xl bg-green-100 flex items-center justify-center">
                    <MessageCircle className="w-5 h-5 text-green-600" />
                  </div>
                  <div>
                    <div className="font-outfit text-xs text-green-700 uppercase tracking-wide">WhatsApp</div>
                    <div className="font-dm font-semibold text-green-700">Chat with us</div>
                  </div>
                </a>

                <a href={SITE.social.google} target="_blank" rel="noreferrer" id="contact-directions"
                   className="flex items-center gap-4 p-4 bg-teal-50 rounded-2xl border border-teal-200 hover:border-teal-400 transition-all group">
                  <div className="w-11 h-11 rounded-xl bg-teal-100 flex items-center justify-center">
                    <Navigation className="w-5 h-5 text-teal-600" />
                  </div>
                  <div>
                    <div className="font-outfit text-xs text-teal-700 uppercase tracking-wide">Location</div>
                    <div className="font-dm font-semibold text-teal-700">Get Directions</div>
                  </div>
                </a>
              </div>
            </div>

            {/* Hours */}
            <div className="p-5 rounded-2xl bg-charcoal-600/5 border border-charcoal-600/10">
              <div className="flex items-center gap-2 mb-4">
                <Clock className="w-5 h-5 text-gold-500" />
                <h3 className="font-cormorant text-lg font-semibold text-charcoal-700">Opening Hours</h3>
              </div>
              <div className="space-y-2 font-dm text-sm text-charcoal-500">
                <div className="flex justify-between">
                  <span>Monday – Friday</span>
                  <span className="font-semibold text-charcoal-700">{SITE.hours.weekdays}</span>
                </div>
                <div className="flex justify-between">
                  <span>Saturday – Sunday</span>
                  <span className="font-semibold text-charcoal-700">{SITE.hours.weekend}</span>
                </div>
              </div>
            </div>

            {/* Address */}
            <div className="flex items-start gap-3 p-5 rounded-2xl bg-charcoal-600/5 border border-charcoal-600/10">
              <MapPin className="w-5 h-5 text-gold-500 mt-0.5 shrink-0" />
              <div>
                <div className="font-outfit text-xs font-semibold text-charcoal-500 uppercase tracking-wide mb-1">Address</div>
                <div className="font-dm text-sm text-charcoal-600 leading-relaxed">{SITE.address.full}</div>
              </div>
            </div>
          </div>

          {/* Inquiry Form */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-3xl border border-ivory-400 p-7 md:p-10 shadow-card">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-12"
                >
                  <div className="w-16 h-16 rounded-full bg-gold-500/10 flex items-center justify-center mx-auto mb-4">
                    <CheckCircle2 className="w-8 h-8 text-gold-500" />
                  </div>
                  <h3 className="font-playfair text-2xl font-bold text-charcoal-700 mb-2">Thank You!</h3>
                  <p className="font-dm text-charcoal-400 leading-relaxed">
                    Your inquiry has been received. Our team will get back to you shortly.
                  </p>
                  <p className="font-outfit text-sm text-gold-600 mt-4">
                    For urgent queries, call us at {SITE.phone.primary}
                  </p>
                </motion.div>
              ) : (
                <>
                  <h2 className="font-playfair text-2xl font-bold text-charcoal-700 mb-1">Send an Inquiry</h2>
                  <p className="font-dm text-sm text-charcoal-400 mb-7">
                    For table reservations, event bookings, or any questions — fill the form below.
                  </p>
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label htmlFor="contact-name" className="block font-outfit text-xs font-semibold text-charcoal-500 uppercase tracking-wide mb-2">
                          Your Name *
                        </label>
                        <input
                          type="text"
                          id="contact-name"
                          name="name"
                          required
                          value={form.name}
                          onChange={handleChange}
                          placeholder="e.g. Priya Sharma"
                          className="w-full px-4 py-3 rounded-xl border border-ivory-400 bg-ivory-200 font-dm text-sm text-charcoal-700 placeholder:text-charcoal-400/60
                                     focus:outline-none focus:border-gold-500 focus:ring-2 focus:ring-gold-500/20 transition-all"
                        />
                      </div>
                      <div>
                        <label htmlFor="contact-phone" className="block font-outfit text-xs font-semibold text-charcoal-500 uppercase tracking-wide mb-2">
                          Phone Number *
                        </label>
                        <input
                          type="tel"
                          id="contact-phone"
                          name="phone"
                          required
                          value={form.phone}
                          onChange={handleChange}
                          placeholder="+91 98765 43210"
                          className="w-full px-4 py-3 rounded-xl border border-ivory-400 bg-ivory-200 font-dm text-sm text-charcoal-700 placeholder:text-charcoal-400/60
                                     focus:outline-none focus:border-gold-500 focus:ring-2 focus:ring-gold-500/20 transition-all"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="contact-email" className="block font-outfit text-xs font-semibold text-charcoal-500 uppercase tracking-wide mb-2">
                        Email Address
                      </label>
                      <input
                        type="email"
                        id="contact-email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="you@example.com"
                        className="w-full px-4 py-3 rounded-xl border border-ivory-400 bg-ivory-200 font-dm text-sm text-charcoal-700 placeholder:text-charcoal-400/60
                                   focus:outline-none focus:border-gold-500 focus:ring-2 focus:ring-gold-500/20 transition-all"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label htmlFor="contact-occasion" className="block font-outfit text-xs font-semibold text-charcoal-500 uppercase tracking-wide mb-2">
                          Occasion
                        </label>
                        <select
                          id="contact-occasion"
                          name="occasion"
                          value={form.occasion}
                          onChange={handleChange}
                          className="w-full px-4 py-3 rounded-xl border border-ivory-400 bg-ivory-200 font-dm text-sm text-charcoal-700
                                     focus:outline-none focus:border-gold-500 focus:ring-2 focus:ring-gold-500/20 transition-all"
                        >
                          <option value="">Select occasion</option>
                          <option>Table Reservation</option>
                          <option>Birthday Party</option>
                          <option>Anniversary</option>
                          <option>Family Gathering</option>
                          <option>Corporate Event</option>
                          <option>Small Function</option>
                          <option>Other</option>
                        </select>
                      </div>
                      <div>
                        <label htmlFor="contact-guests" className="block font-outfit text-xs font-semibold text-charcoal-500 uppercase tracking-wide mb-2">
                          Number of Guests
                        </label>
                        <input
                          type="number"
                          id="contact-guests"
                          name="guests"
                          value={form.guests}
                          onChange={handleChange}
                          placeholder="e.g. 20"
                          min={1}
                          max={150}
                          className="w-full px-4 py-3 rounded-xl border border-ivory-400 bg-ivory-200 font-dm text-sm text-charcoal-700 placeholder:text-charcoal-400/60
                                     focus:outline-none focus:border-gold-500 focus:ring-2 focus:ring-gold-500/20 transition-all"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="contact-date" className="block font-outfit text-xs font-semibold text-charcoal-500 uppercase tracking-wide mb-2">
                        Preferred Date
                      </label>
                      <input
                        type="date"
                        id="contact-date"
                        name="date"
                        value={form.date}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl border border-ivory-400 bg-ivory-200 font-dm text-sm text-charcoal-700
                                   focus:outline-none focus:border-gold-500 focus:ring-2 focus:ring-gold-500/20 transition-all"
                      />
                    </div>

                    <div>
                      <label htmlFor="contact-message" className="block font-outfit text-xs font-semibold text-charcoal-500 uppercase tracking-wide mb-2">
                        Your Message
                      </label>
                      <textarea
                        id="contact-message"
                        name="message"
                        value={form.message}
                        onChange={handleChange}
                        rows={4}
                        placeholder="Tell us more about what you're looking for..."
                        className="w-full px-4 py-3 rounded-xl border border-ivory-400 bg-ivory-200 font-dm text-sm text-charcoal-700 placeholder:text-charcoal-400/60
                                   focus:outline-none focus:border-gold-500 focus:ring-2 focus:ring-gold-500/20 transition-all resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      id="contact-submit"
                      disabled={loading}
                      className="w-full btn-gold py-4 justify-center text-base disabled:opacity-70"
                    >
                      {loading ? (
                        <span className="flex items-center gap-2">
                          <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24" fill="none">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                          </svg>
                          Sending...
                        </span>
                      ) : (
                        <>
                          <Send className="w-5 h-5" />
                          Send Inquiry
                        </>
                      )}
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Map */}
        <div className="mt-12 rounded-3xl overflow-hidden shadow-card h-72 md:h-96">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d220.8!2d78.27!3d29.3!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjnCsDE4JzAwLjAiTiA3OMKwMTYnMTIuMCJF!5e0!3m2!1sen!2sin!4v1234567890!5m2!1sen!2sin"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Atulya Family Restaurant location"
            id="contact-map"
          />
        </div>
      </div>
    </div>
  );
}
