"use client";

import { motion } from "motion/react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { ScrollReveal } from "@/components/scroll-reveal";
import TrueFocus from "@/components/TrueFocus";
import { staggerContainer, cardReveal } from "@/lib/animation-variants";
import { useState } from "react";
import { toast } from "sonner";

const contactInfo = [
  {
    icon: (
      <svg width="26" height="26" viewBox="0 0 20 20" fill="none">
        <path d="M10 2 C6.686 2 4 4.686 4 8 C4 12.5 10 18 10 18 C10 18 16 12.5 16 8 C16 4.686 13.314 2 10 2Z"
          stroke="#B8960C" strokeWidth="1.6" fill="rgba(184,150,12,0.18)" />
        <circle cx="10" cy="8" r="2" stroke="#B8960C" strokeWidth="1.5" />
      </svg>
    ),
    label: "Address",
    value: "9, Ambrose Street, Kavundampalayam,\nCoimbatore – 641030, Tamil Nadu",
  },
  {
    icon: (
      <svg width="26" height="26" viewBox="0 0 20 20" fill="none">
        <path d="M3 5 C3 4 4 3 5 3 L7 3 L9 7 L7.5 8.5 C8.5 10.5 9.5 11.5 11.5 12.5 L13 11 L17 13 L17 15 C17 16 16 17 15 17 C8 17 3 12 3 5Z"
          stroke="#B8960C" strokeWidth="1.6" fill="rgba(184,150,12,0.18)" />
      </svg>
    ),
    label: "Phone",
    value: "+91 90929 42226",
  },
  {
    icon: (
      <svg width="26" height="26" viewBox="0 0 20 20" fill="none">
        <rect x="2" y="4" width="16" height="12" rx="2" stroke="#B8960C" strokeWidth="1.6" fill="rgba(184,150,12,0.18)" />
        <path d="M2 7 L10 12 L18 7" stroke="#B8960C" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
    label: "Email",
    value: "tanishuniform@gmail.com",
  },
  {
    icon: (
      <svg width="26" height="26" viewBox="0 0 20 20" fill="none">
        <circle cx="10" cy="10" r="7" stroke="#B8960C" strokeWidth="1.6" fill="rgba(184,150,12,0.18)" />
        <path d="M10 6 L10 10 L13 13" stroke="#B8960C" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    ),
    label: "Working Hours",
    value: "Mon – Sat: 9:00 AM – 7:00 PM\nSunday: By appointment",
  },
];

/**
 * Section 6 — Contact. Simple fade-in only, no cloth reveal.
 * Placeholder form fields (Name, Phone, Service Needed, Message).
 * Static contact info display.
 */
export function ContactSection() {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    organisation: "",
    phone: "",
    service_needed: "",
    message: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.phone || !formData.message) {
      toast.error("Please fill in all required fields (Name, Phone, Message).");
      return;
    }
    
    setLoading(true);
    try {
      const response = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      
      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.error || 'Failed to submit inquiry');
      }
      
      toast.success("Inquiry submitted successfully! Redirecting to WhatsApp...");
      
      const whatsappMessage = `Hello Tanish Uniforms,

Name: ${formData.name}
Organisation: ${formData.organisation || 'N/A'}
Service Needed: ${formData.service_needed || 'N/A'}

Message: ${formData.message}`;

      const whatsappUrl = `https://wa.me/919092942226?text=${encodeURIComponent(whatsappMessage)}`;
      
      setTimeout(() => {
        window.open(whatsappUrl, '_blank');
        setFormData({ name: "", organisation: "", phone: "", service_needed: "", message: "" });
      }, 1500);
      
    } catch (err: any) {
      toast.error(err.message || "An error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative min-h-screen flex flex-col justify-center py-16 md:py-24 lg:py-28 px-6 sm:px-8 lg:px-12 overflow-hidden section-bg"
      aria-label="Contact Tanish"
    >

      {/* Decorative top border */}
      <div className="absolute top-0 left-0 right-0 h-px" aria-hidden="true"
        style={{ background: "linear-gradient(to right, transparent, rgba(184,150,12,0.4), transparent)" }} />

      <div className="relative z-10 max-w-6xl mx-auto w-full">
        {/* Section header */}
        <ScrollReveal className="text-center mb-12 md:mb-16">
          <div className="flex items-center justify-center gap-4 mb-3.5">
            <span className="block w-12 h-px bg-gold/50" />
            <span
              className="text-sm font-semibold tracking-[0.3em] uppercase text-warm-brown"
              style={{ fontFamily: "var(--font-inter)" }}
            >
              Get in Touch
            </span>
            <span className="block w-12 h-px bg-gold/50" />
          </div>

          <h2
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-dark-linen leading-tight mb-4"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            <span className="stitch-underline stitch-underline-maroon">
              <TrueFocus
                sentence="Let’s Talk About Your Uniform Requirements."
                separator=" "
                manualMode={false}
                blurAmount={2}
                borderColor="#8B302E"
                glowColor="rgba(139, 48, 46, 0.14)"
                animationDuration={0.6}
                pauseBetweenAnimations={1.5}
              />
            </span>
          </h2>
          <p
            className="text-dark-linen/90 text-base md:text-lg lg:text-[19px] max-w-2xl mx-auto leading-relaxed"
            style={{ fontFamily: "var(--font-inter)" }}
          >
            Ready to dress your team in Tanish quality? Share your requirements
            and we&rsquo;ll respond within one business day.
          </p>
        </ScrollReveal>

        {/* Two-column layout: form + info */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">

          {/* ─── Contact Form ─── */}
          <ScrollReveal className="lg:col-span-7">
            <form
              className="space-y-6 sm:space-y-7"
              onSubmit={handleSubmit}
              aria-label="Contact form"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
                <div className="space-y-2.5">
                  <label
                    htmlFor="contact-name"
                    className="block text-[13px] sm:text-sm font-semibold tracking-wider uppercase text-dark-linen/95"
                    style={{ fontFamily: "var(--font-inter)" }}
                  >
                    Your Name
                  </label>
                  <Input
                    id="contact-name"
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                    placeholder="e.g. Rajan Subramaniam"
                    className="h-14 px-4 py-3.5 text-base rounded-lg border-[1.5px] border-dark-linen/40 text-dark-linen placeholder:text-dark-linen/60 focus:border-gold focus:ring-4 focus:ring-gold/20 shadow-sm transition-all duration-200"
                    style={{
                      background: "rgba(255, 255, 255, 0.65)",
                      fontFamily: "var(--font-inter)",
                    }}
                  />
                </div>
                <div className="space-y-2.5">
                  <label
                    htmlFor="contact-organisation"
                    className="block text-[13px] sm:text-sm font-semibold tracking-wider uppercase text-dark-linen/95"
                    style={{ fontFamily: "var(--font-inter)" }}
                  >
                    Organisation
                  </label>
                  <Input
                    id="contact-organisation"
                    type="text"
                    value={formData.organisation}
                    onChange={(e) => setFormData({ ...formData, organisation: e.target.value })}
                    placeholder="e.g. ABC Public School"
                    className="h-14 px-4 py-3.5 text-base rounded-lg border-[1.5px] border-dark-linen/40 text-dark-linen placeholder:text-dark-linen/60 focus:border-gold focus:ring-4 focus:ring-gold/20 shadow-sm transition-all duration-200"
                    style={{
                      background: "rgba(255, 255, 255, 0.65)",
                      fontFamily: "var(--font-inter)",
                    }}
                  />
                </div>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
                <div className="space-y-2.5">
                  <label
                    htmlFor="contact-phone"
                    className="block text-[13px] sm:text-sm font-semibold tracking-wider uppercase text-dark-linen/95"
                    style={{ fontFamily: "var(--font-inter)" }}
                  >
                    Phone Number
                  </label>
                  <Input
                    id="contact-phone"
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    required
                    placeholder="+91 90929 42226"
                    className="h-14 px-4 py-3.5 text-base rounded-lg border-[1.5px] border-dark-linen/40 text-dark-linen placeholder:text-dark-linen/60 focus:border-gold focus:ring-4 focus:ring-gold/20 shadow-sm transition-all duration-200"
                    style={{
                      background: "rgba(255, 255, 255, 0.65)",
                      fontFamily: "var(--font-inter)",
                    }}
                  />
                </div>
              </div>

              <div className="space-y-2.5">
                <label
                  htmlFor="contact-service"
                  className="block text-[13px] sm:text-sm font-semibold tracking-wider uppercase text-dark-linen/95"
                  style={{ fontFamily: "var(--font-inter)" }}
                >
                  Service Needed
                </label>
                <Input
                  id="contact-service"
                  type="text"
                  value={formData.service_needed}
                  onChange={(e) => setFormData({ ...formData, service_needed: e.target.value })}
                  placeholder="e.g. School Uniforms, Corporate Shirts, Hospital Scrubs…"
                  className="h-14 px-4 py-3.5 text-base rounded-lg border-[1.5px] border-dark-linen/40 text-dark-linen placeholder:text-dark-linen/60 focus:border-gold focus:ring-4 focus:ring-gold/20 shadow-sm transition-all duration-200"
                  style={{
                    background: "rgba(255, 255, 255, 0.65)",
                    fontFamily: "var(--font-inter)",
                  }}
                />
              </div>

              <div className="space-y-2.5">
                <label
                  htmlFor="contact-message"
                  className="block text-[13px] sm:text-sm font-semibold tracking-wider uppercase text-dark-linen/95"
                  style={{ fontFamily: "var(--font-inter)" }}
                >
                  Message
                </label>
                <Textarea
                  id="contact-message"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  required
                  placeholder="Tell us about your order requirements — quantity, sizes, timeline, budget range…"
                  rows={5}
                  className="min-h-[165px] px-4 py-3.5 text-base rounded-lg border-[1.5px] border-dark-linen/40 text-dark-linen placeholder:text-dark-linen/60 focus:border-gold focus:ring-4 focus:ring-gold/20 shadow-sm resize-none transition-all duration-200"
                  style={{
                    background: "rgba(255, 255, 255, 0.65)",
                    fontFamily: "var(--font-inter)",
                  }}
                />
              </div>

              {/* Stitch decoration */}
              <div className="flex items-center gap-2 pt-1" aria-hidden="true">
                {Array.from({ length: 11 }).map((_, i) => (
                  <span
                    key={i}
                    className="block h-px rounded-full bg-gold/40"
                    style={{ width: i % 2 === 0 ? 14 : 6 }}
                  />
                ))}
              </div>

              <Button
                type="submit"
                disabled={loading}
                className="w-full sm:w-auto h-13 sm:h-14 px-10 sm:px-12 py-3.5 text-sm sm:text-base tracking-widest uppercase font-semibold rounded-lg shadow-md hover:shadow-xl hover:brightness-105 active:scale-[0.99] transition-all duration-200 disabled:opacity-50"
                style={{
                  background: "linear-gradient(135deg, #B8960C, #D4B44A)",
                  color: "#3A2F28",
                  fontFamily: "var(--font-inter)",
                  boxShadow: "0 4px 14px 0 rgba(184, 150, 12, 0.28)",
                }}
              >
                {loading ? "Sending..." : "Request a Quote"}
              </Button>
            </form>
          </ScrollReveal>

          {/* ─── Contact Info ─── */}
          <motion.div
            className="lg:col-span-5 flex flex-col gap-7 sm:gap-8 pt-4 lg:pt-2"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            {contactInfo.map((info, i) => (
              <motion.div
                key={i}
                variants={cardReveal}
                className="flex items-start gap-4 sm:gap-5"
              >
                <div
                  className="flex-shrink-0 w-12 h-12 sm:w-14 sm:h-14 rounded-xl flex items-center justify-center border border-gold/30 shadow-sm"
                  style={{ background: "rgba(184,150,12,0.14)" }}
                >
                  {info.icon}
                </div>
                <div>
                  <p
                    className="text-xs sm:text-[13px] font-semibold tracking-widest uppercase text-warm-brown mb-1"
                    style={{ fontFamily: "var(--font-inter)" }}
                  >
                    {info.label}
                  </p>
                  <p
                    className="text-base sm:text-[17px] text-dark-linen leading-[1.65] font-normal whitespace-pre-line"
                    style={{ fontFamily: "var(--font-inter)" }}
                  >
                    {info.value}
                  </p>
                </div>
              </motion.div>
            ))}

            {/* Divider */}
            <div className="h-px my-1" style={{ background: "rgba(184,150,12,0.25)" }} />
          </motion.div>
        </div>

        {/* Footer strip: brand text marquee animation */}
        <ScrollReveal
          className="mt-14 pt-6 border-t-2 overflow-hidden footer-marquee-container"
          style={{ borderColor: "rgba(155,28,39,0.35)", fontFamily: "var(--font-inter)" }}
        >
          <div className="footer-marquee-track text-sm">
            {/* Primary Track Item */}
            <div className="flex items-center gap-x-5 px-6 whitespace-nowrap text-[#9B1C27] flex-shrink-0">
              <span
                className="text-lg font-black text-[#9B1C27] tracking-wide"
                style={{ fontFamily: "var(--font-playfair)", fontStyle: "italic" }}
              >
                Tanish Uniforms
              </span>
              <span className="text-[#9B1C27] font-black text-base opacity-70">·</span>
              <span className="font-extrabold text-[#9B1C27] text-xs sm:text-sm tracking-wide">
                Uniform Manufacturing &amp; Custom Stitching
              </span>
              <span className="text-[#9B1C27] font-black text-base opacity-70">·</span>
              <span className="font-bold text-[#9B1C27] text-xs sm:text-sm tracking-wide">
                Established 1969 · Coimbatore, Tamil Nadu
              </span>
              <span className="text-[#9B1C27] font-black text-base opacity-70">·</span>
              <span className="text-[#9B1C27] font-extrabold text-xs tracking-wider">
                &copy; {new Date().getFullYear()} Tanish Uniforms. All rights reserved.
              </span>
            </div>

            {/* Duplicated Track Item for Seamless Continuous Loop */}
            <div
              className="flex items-center gap-x-5 px-6 whitespace-nowrap text-[#9B1C27] flex-shrink-0"
              aria-hidden="true"
            >
              <span
                className="text-lg font-black text-[#9B1C27] tracking-wide"
                style={{ fontFamily: "var(--font-playfair)", fontStyle: "italic" }}
              >
                Tanish Uniforms
              </span>
              <span className="text-[#9B1C27] font-black text-base opacity-70">·</span>
              <span className="font-extrabold text-[#9B1C27] text-xs sm:text-sm tracking-wide">
                Uniform Manufacturing &amp; Custom Stitching
              </span>
              <span className="text-[#9B1C27] font-black text-base opacity-70">·</span>
              <span className="font-bold text-[#9B1C27] text-xs sm:text-sm tracking-wide">
                Established 1969 · Coimbatore, Tamil Nadu
              </span>
              <span className="text-[#9B1C27] font-black text-base opacity-70">·</span>
              <span className="text-[#9B1C27] font-extrabold text-xs tracking-wider">
                &copy; {new Date().getFullYear()} Tanish Uniforms. All rights reserved.
              </span>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
