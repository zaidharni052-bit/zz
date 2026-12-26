import { useState } from 'react';
import { Check, Clock, Mail, MapPin, Phone, Send } from 'lucide-react';
import { IMAGES } from '../data/catalog';
import { validateContactForm } from '../utils/cart';
import type { ContactFormData } from '../types';
import { SmartImage } from './SmartImage';
import { useScrollReveal } from '../hooks/useScrollReveal';

const INITIAL_FORM: ContactFormData = {
  name: '',
  email: '',
  topic: 'Private Styling',
  message: '',
};

const CRAFT_METRICS = [
  { value: '800-Fill', label: 'Traceable thermal down' },
  { value: 'Super 130s', label: 'Italian virgin wool drape' },
  { value: '24–48h', label: 'Express dispatch window' },
  { value: '30 Days', label: 'Complimentary tailoring exchange' },
];

export function AboutContactSection() {
  const { ref: aboutRef, isVisible: aboutVisible } = useScrollReveal<HTMLDivElement>(0.12);
  const { ref: contactRef, isVisible: contactVisible } = useScrollReveal<HTMLDivElement>(0.12);

  const [form, setForm] = useState<ContactFormData>(INITIAL_FORM);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState<string | null>(null);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const result = validateContactForm(form);
    if (!result.valid) {
      setErrors(result.errors);
      setSubmitted(null);
      return;
    }
    setErrors({});
    setSubmitted(form.name.trim());
    setForm(INITIAL_FORM);
  };

  return (
    <>
      {/* ABOUT THE HOUSE */}
      <section
        id="about"
        aria-label="About SOVRAN"
        className="relative bg-[#08080A] border-t border-white/8"
      >
        <div
          ref={aboutRef}
          className={`mx-auto max-w-[1440px] px-5 py-20 sm:px-8 lg:px-12 lg:py-24 scroll-reveal ${
            aboutVisible ? 'is-visible' : ''
          }`}
        >
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Editorial Visual */}
            <div className="lg:col-span-6">
              <div className="relative h-full min-h-[380px] overflow-hidden rounded-xl border border-white/8 bg-[#121215]">
                <SmartImage
                  src={IMAGES.cashmereCoat}
                  alt="SOVRAN double-breasted cashmere overcoat in architectural studio"
                  objectPosition="50% 18%"
                  className="h-full w-full"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#08080A]/70 via-transparent to-transparent"
                />
                <p className="absolute bottom-6 left-6 right-6 text-sm text-[#E4E4E7]">
                  Autumn / Winter Study · Tailored Charcoal Wool &amp; Brushed Gold Hardware
                </p>
              </div>
            </div>

            {/* Craftsmanship Narrative */}
            <div className="flex flex-col justify-center lg:col-span-6">
              <p className="mb-3 text-xs font-medium tracking-[0.14em] text-[#C9A45C]">
                The House
              </p>
              <h2 className="font-display text-[clamp(2rem,3.4vw,3rem)] font-semibold leading-[1.08] tracking-[-0.02em] text-[#F5F5F3]">
                Quiet confidence crafted in shadow and gold
              </h2>
              <p className="mt-5 max-w-[54ch] text-[15px] leading-[1.7] text-[#A8A8B2]">
                Founded for men who prefer proportion over noise, SOVRAN pairs architectural outerwear with classical Italian tailoring. Every garment begins with tactile monochrome fabrics—matte Japanese technical nylon, Biella virgin wool, and full-grain calfskin—anchored by restrained brushed gold hardware.
              </p>
              <p className="mt-4 max-w-[54ch] text-[15px] leading-[1.7] text-[#A8A8B2]">
                Produced in numbered seasonal batches so each silhouette remains considered, durable, and effortless to combine across your entire wardrobe.
              </p>

              {/* Proof strip adjacent to claim */}
              <div className="mt-10 grid grid-cols-2 gap-x-8 gap-y-6 border-t border-white/10 pt-8">
                {CRAFT_METRICS.map((metric) => (
                  <div key={metric.label}>
                    <p className="font-display text-2xl font-semibold text-[#F5F5F3] tabular-nums">
                      {metric.value}
                    </p>
                    <p className="mt-1 text-xs text-[#9A9AA4]">{metric.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT & PRIVATE ATELIER */}
      <section
        id="contact"
        aria-label="Contact atelier"
        className="relative bg-[#0B0B0E] border-t border-white/8"
      >
        <div
          ref={contactRef}
          className={`mx-auto max-w-[1440px] px-5 py-20 sm:px-8 lg:px-12 lg:py-24 scroll-reveal ${
            contactVisible ? 'is-visible' : ''
          }`}
        >
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Left info column */}
            <div className="lg:col-span-5">
              <p className="mb-3 text-xs font-medium tracking-[0.14em] text-[#C9A45C]">
                Client Concierge
              </p>
              <h2 className="font-display text-[clamp(1.9rem,3vw,2.75rem)] font-semibold leading-[1.1] tracking-[-0.02em] text-[#F5F5F3]">
                Visit our showroom or request sizing guidance
              </h2>
              <p className="mt-4 max-w-[46ch] text-[15px] leading-[1.65] text-[#A8A8B2]">
                Our stylists assist with garment measurements, private fittings, and bespoke orders for formal and seasonal wardrobes.
              </p>

              <div className="mt-8 space-y-5 border-t border-white/10 pt-8 text-sm">
                <div className="flex items-start gap-3.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C9A45C]" aria-hidden="true" />
                  <div>
                    <p className="font-medium text-[#F5F5F3]">Flagship Showroom</p>
                    <p className="text-[#A1A1A6]">42 Atelier Promenade, Central District</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#C9A45C]" aria-hidden="true" />
                  <div>
                    <p className="font-medium text-[#F5F5F3]">Opening Hours</p>
                    <p className="text-[#A1A1A6]">Saturday – Thursday · 10:00 AM – 9:00 PM</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#C9A45C]" aria-hidden="true" />
                  <div>
                    <p className="font-medium text-[#F5F5F3]">Direct Line</p>
                    <p className="text-[#A1A1A6] tabular-nums">+964 750 000 0000</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#C9A45C]" aria-hidden="true" />
                  <div>
                    <p className="font-medium text-[#F5F5F3]">Concierge Email</p>
                    <p className="text-[#A1A1A6]">concierge@sovran-atelier.com</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right form column */}
            <div className="lg:col-span-7">
              <div className="rounded-xl border border-white/8 bg-[#121215] p-6 sm:p-8 lg:p-10">
                {submitted ? (
                  <div className="flex flex-col items-start py-10">
                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#C9A45C]/15 text-[#C9A45C]">
                      <Check className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <h3 className="font-display text-2xl font-semibold text-[#F5F5F3]">
                      Message received, {submitted}
                    </h3>
                    <p className="mt-2 max-w-md text-sm leading-relaxed text-[#A8A8B2]">
                      Thank you for reaching out to our client concierge. A specialist will reply within one business day with tailored recommendations.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSubmitted(null)}
                      className="mt-6 rounded-full border border-white/15 px-5 py-2.5 text-xs font-semibold text-[#F5F5F3] cursor-pointer hover:border-[#C9A45C] hover:text-[#C9A45C] transition-colors"
                    >
                      Send another inquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-5">
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label htmlFor="contact-name" className="mb-1.5 block text-xs font-medium text-[#D4D4DA]">
                          Full name
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          value={form.name}
                          onChange={(e) => {
                            setForm((prev) => ({ ...prev, name: e.target.value }));
                            if (errors.name) setErrors((prev) => ({ ...prev, name: '' }));
                          }}
                          placeholder="Your name"
                          className="h-11 w-full rounded-lg border border-white/12 bg-[#0B0B0E] px-4 text-sm text-[#F5F5F3] placeholder:text-[#6E6E78] focus:border-[#C9A45C] focus:outline-none"
                        />
                        {errors.name && (
                          <p className="mt-1.5 text-xs text-[#F87171]">{errors.name}</p>
                        )}
                      </div>

                      <div>
                        <label htmlFor="contact-email" className="mb-1.5 block text-xs font-medium text-[#D4D4DA]">
                          Email address
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          value={form.email}
                          onChange={(e) => {
                            setForm((prev) => ({ ...prev, email: e.target.value }));
                            if (errors.email) setErrors((prev) => ({ ...prev, email: '' }));
                          }}
                          placeholder="you@example.com"
                          className="h-11 w-full rounded-lg border border-white/12 bg-[#0B0B0E] px-4 text-sm text-[#F5F5F3] placeholder:text-[#6E6E78] focus:border-[#C9A45C] focus:outline-none"
                        />
                        {errors.email && (
                          <p className="mt-1.5 text-xs text-[#F87171]">{errors.email}</p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label htmlFor="contact-topic" className="mb-1.5 block text-xs font-medium text-[#D4D4DA]">
                        Inquiry topic
                      </label>
                      <select
                        id="contact-topic"
                        value={form.topic}
                        onChange={(e) => setForm((prev) => ({ ...prev, topic: e.target.value }))}
                        className="h-11 w-full rounded-lg border border-white/12 bg-[#0B0B0E] px-4 text-sm text-[#F5F5F3] focus:border-[#C9A45C] focus:outline-none cursor-pointer"
                      >
                        <option value="Private Styling">Private Styling &amp; Sizing</option>
                        <option value="Order Support">Order Support &amp; Exchange</option>
                        <option value="Showroom Appointment">Showroom Appointment</option>
                        <option value="Wholesale & Press">Wholesale &amp; Press</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="contact-message" className="mb-1.5 block text-xs font-medium text-[#D4D4DA]">
                        Message
                      </label>
                      <textarea
                        id="contact-message"
                        rows={4}
                        value={form.message}
                        onChange={(e) => {
                          setForm((prev) => ({ ...prev, message: e.target.value }));
                          if (errors.message) setErrors((prev) => ({ ...prev, message: '' }));
                        }}
                        placeholder="Tell us what pieces or measurements you are looking for..."
                        className="w-full rounded-lg border border-white/12 bg-[#0B0B0E] px-4 py-3 text-sm text-[#F5F5F3] placeholder:text-[#6E6E78] focus:border-[#C9A45C] focus:outline-none resize-none"
                      />
                      {errors.message && (
                        <p className="mt-1.5 text-xs text-[#F87171]">{errors.message}</p>
                      )}
                    </div>

                    <button
                      type="submit"
                      className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-[#C9A45C] px-7 py-2.5 text-sm font-semibold text-[#08080A] cursor-pointer transition-colors hover:bg-[#DFBE7B]"
                    >
                      <Send className="h-4 w-4" aria-hidden="true" />
                      <span>Send Inquiry</span>
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
