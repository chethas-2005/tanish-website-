"use client";

import { motion } from "motion/react";
import SpecularButton from "@/components/SpecularButton";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { ScrollReveal } from "@/components/scroll-reveal";
import TrueFocus from "@/components/TrueFocus";
import { staggerContainer, cardReveal } from "@/lib/animation-variants";
import { useState } from "react";
import { useIsTouch, useNoWebGL2 } from "@/hooks/useIsTouch";
import { toast } from "sonner";

const contactInfo = [
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <path d="M10 2 C6.686 2 4 4.686 4 8 C4 12.5 10 18 10 18 C10 18 16 12.5 16 8 C16 4.686 13.314 2 10 2Z"
          stroke="#B8960C" strokeWidth="1.6" fill="rgba(184,150,12,0.18)" />
        <circle cx="10" cy="8" r="2" stroke="#B8960C" strokeWidth="1.5" />
      </svg>
    ),
    label: "Address",
    value: "9, Ambrose Street, Kavundampalayam,\nCoimbatore – 641030, Tamil Nadu",
    href: "https://www.google.com/maps/dir/?api=1&destination=Tanish+Uniforms+9+Ambrose+Street+Kavundampalayam+Coimbatore+641030+Tamil+Nadu&travelmode=driving",
    ariaLabel: "Get directions to Tanish on Google Maps",
    title: "Get directions to Tanish on Google Maps",
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <path d="M3 5 C3 4 4 3 5 3 L7 3 L9 7 L7.5 8.5 C8.5 10.5 9.5 11.5 11.5 12.5 L13 11 L17 13 L17 15 C17 16 16 17 15 17 C8 17 3 12 3 5Z"
          stroke="#B8960C" strokeWidth="1.6" fill="rgba(184,150,12,0.18)" />
      </svg>
    ),
    label: "Phone",
    value: "+91 90929 42226",
    href: "tel:+919092942226",
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <rect x="2" y="4" width="16" height="12" rx="2" stroke="#B8960C" strokeWidth="1.6" fill="rgba(184,150,12,0.18)" />
        <path d="M2 7 L10 12 L18 7" stroke="#B8960C" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
    label: "Email",
    value: "tanishuniform@gmail.com",
    href: "mailto:tanishuniform@gmail.com?subject=Enquiry%20from%20Website",
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <circle cx="10" cy="10" r="7" stroke="#B8960C" strokeWidth="1.6" fill="rgba(184,150,12,0.18)" />
        <path d="M10 6 L10 10 L13 13" stroke="#B8960C" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    ),
    label: "Working Hours",
    value: "Mon – Sat: 9:00 AM – 7:00 PM\nSunday: By appointment",
  },
];

/**
 * Section 6 — Contact.
 * Fits cleanly within one screen (100dvh) on desktop displays with zero vertical scrolling,
 * while maintaining natural scroll and layout flow on mobile/tablet.
 */
export function ContactSection() {
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState(false);
  const isTouch = useIsTouch();
  const noWebGL2 = useNoWebGL2();
  const [formData, setFormData] = useState({
    name: "",
    organisation: "",
    phone: "",
    service_needed: "",
    message: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Basic validation
    if (!formData.name.trim()) {
      toast.error("Please enter your name.");
      return;
    }
    if (!formData.message.trim()) {
      toast.error("Please enter a message.");
      return;
    }
    if (formData.phone.trim() && !/^[+\d\s\-().]{7,20}$/.test(formData.phone.trim())) {
      toast.error("Please enter a valid phone number.");
      return;
    }

    setLoading(true);
    setSubmitError(false);

    try {
      const payload = {
        access_key: "89fa63ad-e761-4248-a2ac-e9fbb9d95b3b",
        subject: "New Uniform Enquiry from Tanish Website",
        from_name: "Tanish Website",
        "Your Name": formData.name,
        "Organisation": formData.organisation || "N/A",
        "Phone": formData.phone || "N/A",
        "Service Needed": formData.service_needed || "N/A",
        "Message": formData.message,
        botcheck: "",
      };

      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Submission failed");
      }

      setSubmitted(true);
      (window as unknown as { gtag?: (...args: unknown[]) => void }).gtag?.("event", "generate_lead", {
        event_category: "contact",
        event_label: "Quote Request Form",
      });
      setFormData({ name: "", organisation: "", phone: "", service_needed: "", message: "" });
    } catch {
      setSubmitError(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative min-h-screen lg:min-h-[100dvh] flex flex-col justify-between py-12 md:py-16 lg:py-6 px-6 sm:px-8 lg:px-12 overflow-x-hidden section-bg"
      aria-label="Contact Tanish"
    >

      {/* Decorative top border */}
      <div className="absolute top-0 left-0 right-0 h-px" aria-hidden="true"
        style={{ background: "linear-gradient(to right, transparent, rgba(184,150,12,0.4), transparent)" }} />

      <div className="relative z-10 max-w-6xl mx-auto w-full flex-1 flex flex-col justify-center">
        {/* Section header */}
        <ScrollReveal className="text-center mb-5 lg:mb-5">
          <div className="flex items-center justify-center gap-3.5 mb-1.5 lg:mb-2">
            <span className="block w-10 h-px bg-gold/50" />
            <span
              className="label-get-in-touch text-warm-brown"
              style={{
                fontFamily: 'var(--font-pinyon), "Pinyon Script", "Snell Roundhand", cursive',
                fontWeight: 400,
                fontSize: 'clamp(1.3rem, 1.6vw, 1.8rem)',
                letterSpacing: '0',
                textTransform: 'none',
              }}
            >
              Get in Touch
            </span>
            <span className="block w-10 h-px bg-gold/50" />
          </div>

          <h2
            className="contact-heading font-medium text-dark-linen leading-tight mb-1.5 lg:mb-2"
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
                fontFamily='var(--font-cormorant), "Cormorant Garamond", Georgia, serif'
                fontWeight={500}
                fontSize="inherit"
              />
            </span>
          </h2>
          <p
            className="contact-intro text-dark-linen/85 max-w-xl mx-auto leading-relaxed"
            style={{
              fontFamily: 'var(--font-montserrat), "Montserrat", Arial, sans-serif',
              fontWeight: 400,
              fontSize: "clamp(0.85rem, 0.95vw, 0.95rem)",
              lineHeight: 1.65,
            }}
          >
            Ready to dress your team in Tanish quality? Share your requirements
            and we&rsquo;ll respond within one business day.
          </p>
        </ScrollReveal>

        {/* Two-column layout: form + info */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-center">

          {/* ─── Contact Form ─── */}
          <ScrollReveal className="lg:col-span-7">
            {submitted ? (
              <div
                className="flex flex-col items-start justify-center gap-3 py-8 px-6 rounded-xl border border-gold/30"
                style={{ background: "rgba(255,255,255,0.7)" }}
              >
                <svg width="36" height="36" viewBox="0 0 36 36" fill="none" aria-hidden="true">
                  <circle cx="18" cy="18" r="17" stroke="#B8960C" strokeWidth="1.5" fill="rgba(184,150,12,0.1)" />
                  <path d="M11 18.5l5 5 9-10" stroke="#B8960C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <p
                  className="text-dark-linen leading-relaxed"
                  style={{ fontFamily: "var(--font-inter)", fontSize: "0.95rem" }}
                >
                  Thank you! We have received your enquiry and will respond within one business day.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="text-xs text-warm-brown underline underline-offset-2 cursor-pointer mt-1"
                  style={{ fontFamily: "var(--font-inter)" }}
                >
                  Send another enquiry
                </button>
              </div>
            ) : (
            <form
              className="space-y-3.5 lg:space-y-3.5"
              onSubmit={handleSubmit}
              aria-label="Contact form"
            >
              {/* Honeypot anti-spam field */}
              <input type="checkbox" name="botcheck" className="hidden" style={{ display: "none" }} tabIndex={-1} aria-hidden="true" readOnly />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
                <div className="space-y-1">
                  <label
                    htmlFor="contact-name"
                    className="form-label block tracking-wider uppercase text-dark-linen/90"
                    style={{
                      fontFamily: 'var(--font-cormorant), "Cormorant Garamond", Georgia, serif',
                      fontWeight: 600,
                      fontSize: 'clamp(0.92rem, 1.1vw, 1.1rem)',
                      letterSpacing: '0.05em',
                    }}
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
                    className="h-10 sm:h-10.5 px-3.5 text-xs sm:text-sm rounded-lg border border-dark-linen/35 text-dark-linen placeholder:text-dark-linen/50 focus:border-gold focus:ring-2 focus:ring-gold/20 shadow-xs transition-all duration-200"
                    style={{
                      background: "rgba(255, 255, 255, 0.7)",
                      fontFamily: "var(--font-inter)",
                    }}
                  />
                </div>
                <div className="space-y-1">
                  <label
                    htmlFor="contact-organisation"
                    className="form-label block tracking-wider uppercase text-dark-linen/90"
                    style={{
                      fontFamily: 'var(--font-cormorant), "Cormorant Garamond", Georgia, serif',
                      fontWeight: 600,
                      fontSize: 'clamp(0.92rem, 1.1vw, 1.1rem)',
                      letterSpacing: '0.05em',
                    }}
                  >
                    Organisation
                  </label>
                  <Input
                    id="contact-organisation"
                    type="text"
                    value={formData.organisation}
                    onChange={(e) => setFormData({ ...formData, organisation: e.target.value })}
                    placeholder="e.g. ABC Public School"
                    className="h-10 sm:h-10.5 px-3.5 text-xs sm:text-sm rounded-lg border border-dark-linen/35 text-dark-linen placeholder:text-dark-linen/50 focus:border-gold focus:ring-2 focus:ring-gold/20 shadow-xs transition-all duration-200"
                    style={{
                      background: "rgba(255, 255, 255, 0.7)",
                      fontFamily: "var(--font-inter)",
                    }}
                  />
                </div>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
                <div className="space-y-1">
                  <label
                    htmlFor="contact-phone"
                    className="form-label block tracking-wider uppercase text-dark-linen/90"
                    style={{
                      fontFamily: 'var(--font-cormorant), "Cormorant Garamond", Georgia, serif',
                      fontWeight: 600,
                      fontSize: 'clamp(0.92rem, 1.1vw, 1.1rem)',
                      letterSpacing: '0.05em',
                    }}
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
                    className="h-10 sm:h-10.5 px-3.5 text-xs sm:text-sm rounded-lg border border-dark-linen/35 text-dark-linen placeholder:text-dark-linen/50 focus:border-gold focus:ring-2 focus:ring-gold/20 shadow-xs transition-all duration-200"
                    style={{
                      background: "rgba(255, 255, 255, 0.7)",
                      fontFamily: "var(--font-inter)",
                    }}
                  />
                </div>
                <div className="space-y-1">
                  <label
                    htmlFor="contact-service"
                    className="form-label block tracking-wider uppercase text-dark-linen/90"
                    style={{
                      fontFamily: 'var(--font-cormorant), "Cormorant Garamond", Georgia, serif',
                      fontWeight: 600,
                      fontSize: 'clamp(0.92rem, 1.1vw, 1.1rem)',
                      letterSpacing: '0.05em',
                    }}
                  >
                    Service Needed
                  </label>
                  <Input
                    id="contact-service"
                    type="text"
                    value={formData.service_needed}
                    onChange={(e) => setFormData({ ...formData, service_needed: e.target.value })}
                    placeholder="e.g. School Uniforms, Corporate Shirts…"
                    className="h-10 sm:h-10.5 px-3.5 text-xs sm:text-sm rounded-lg border border-dark-linen/35 text-dark-linen placeholder:text-dark-linen/50 focus:border-gold focus:ring-2 focus:ring-gold/20 shadow-xs transition-all duration-200"
                    style={{
                      background: "rgba(255, 255, 255, 0.7)",
                      fontFamily: "var(--font-inter)",
                    }}
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label
                  htmlFor="contact-message"
                  className="form-label block tracking-wider uppercase text-dark-linen/90"
                  style={{
                    fontFamily: 'var(--font-cormorant), "Cormorant Garamond", Georgia, serif',
                    fontWeight: 600,
                    fontSize: 'clamp(0.92rem, 1.1vw, 1.1rem)',
                    letterSpacing: '0.05em',
                  }}
                >
                  Message
                </label>
                <Textarea
                  id="contact-message"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  required
                  placeholder="Tell us about your order requirements — quantity, sizes, timeline, budget range…"
                  rows={3}
                  className="min-h-[85px] lg:min-h-[90px] h-20 lg:h-22 px-3.5 py-2 text-xs sm:text-sm rounded-lg border border-dark-linen/35 text-dark-linen placeholder:text-dark-linen/50 focus:border-gold focus:ring-2 focus:ring-gold/20 shadow-xs resize-none transition-all duration-200"
                  style={{
                    background: "rgba(255, 255, 255, 0.7)",
                    fontFamily: "var(--font-inter)",
                  }}
                />
              </div>

              {/* Stitch decoration */}
              <div className="flex items-center gap-1.5 pt-0.5" aria-hidden="true">
                {Array.from({ length: 11 }).map((_, i) => (
                  <span
                    key={i}
                    className="block h-px rounded-full bg-gold/40"
                    style={{ width: i % 2 === 0 ? 12 : 5 }}
                  />
                ))}
              </div>

              {submitError && (
                <p
                  className="text-xs text-red-700 leading-relaxed"
                  style={{ fontFamily: "var(--font-inter)" }}
                >
                  Something went wrong. Please call us or try again.
                </p>
              )}

              <SpecularButton
                type="submit"
                disabled={loading}
                size="lg"
                radius={9999}
                tint="#ffffff"
                tintOpacity={0.08}
                textColor="#3A2F28"
                lineColor="#FFF7EC"
                baseColor="#EDE0C0"
                intensity={1.4}
                idleIntensity={isTouch ? 0.6 : 0.35}
                shineSize={10}
                shineFade={34}
                thickness={1.2}
                glow={1}
                followMouse={!isTouch}
                autoAnimate={isTouch}
                speed={0.5}
                proximity={250}
                className="w-full sm:w-auto cursor-pointer font-semibold uppercase tracking-widest transition-all duration-200 hover:brightness-105 active:scale-[0.99] disabled:opacity-50"
                style={{
                  fontFamily: "var(--font-inter)",
                  fontSize: "0.75rem",
                  background: "linear-gradient(135deg, #B8960C, #D4B44A)",
                  color: "#3A2F28",
                  boxShadow: "0 2px 10px 0 rgba(184, 150, 12, 0.25)",
                  padding: "0.5rem 2.5rem",
                  minHeight: "2.75rem",
                  ...(noWebGL2 ? { border: "1px solid #EDE0C0" } : {}),
                }}
              >
                {loading ? "Sending..." : "Request a Quote"}
              </SpecularButton>
            </form>
            )}
          </ScrollReveal>

          {/* ─── Contact Info ─── */}
          <motion.div
            className="lg:col-span-5 flex flex-col gap-4 sm:gap-4.5 pt-1 lg:pt-0"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            {contactInfo.map((info, i) => {
              const content = (
                <>
                  <div
                    className="flex-shrink-0 w-10 h-10 sm:w-11 sm:h-11 rounded-lg flex items-center justify-center border border-gold/30 shadow-xs transition-transform duration-200 group-hover:scale-105"
                    style={{ background: "rgba(184,150,12,0.14)" }}
                  >
                    {info.icon}
                  </div>
                  <div>
                    <p
                      className="contact-info-label uppercase text-warm-brown mb-0.5"
                      style={{
                        fontFamily: 'var(--font-cormorant), "Cormorant Garamond", Georgia, serif',
                        fontWeight: 600,
                        fontSize: 'clamp(0.92rem, 1.1vw, 1.1rem)',
                        letterSpacing: '0.05em',
                      }}
                    >
                      {info.label}
                    </p>
                    <p
                      className={`text-xs sm:text-sm text-dark-linen leading-snug font-normal whitespace-pre-line group-hover:text-warm-brown transition-colors duration-200 no-underline ${
                        info.label === "Address"
                          ? "contact-address"
                          : info.label === "Working Hours"
                          ? "contact-hours"
                          : ""
                      }`}
                      style={{
                        fontFamily:
                          info.label === "Address" || info.label === "Working Hours"
                            ? 'var(--font-montserrat), "Montserrat", Arial, sans-serif'
                            : "var(--font-inter)",
                        fontWeight:
                          info.label === "Address" || info.label === "Working Hours" ? 400 : undefined,
                        lineHeight:
                          info.label === "Address" || info.label === "Working Hours" ? 1.55 : undefined,
                      }}
                    >
                      {info.value}
                    </p>
                  </div>
                </>
              );

              return (
                <motion.div
                  key={i}
                  variants={cardReveal}
                >
                  {info.href ? (
                    <a
                      href={info.href}
                      target={info.href.startsWith("http") ? "_blank" : undefined}
                      rel={info.href.startsWith("http") ? "noopener noreferrer" : undefined}
                      aria-label={info.ariaLabel}
                      title={info.title}
                      onClick={() => {
                        if (info.href?.startsWith("tel:")) {
                          (window as unknown as { gtag?: (...args: unknown[]) => void }).gtag?.("event", "phone_click", {
                            event_category: "contact",
                            event_label: "+91 90929 42226",
                          });
                        }
                      }}
                      className="flex items-start gap-3 sm:gap-3.5 group cursor-pointer no-underline text-inherit min-h-[44px] py-1"
                      style={{ textDecoration: "none", color: "inherit" }}
                    >
                      {content}
                    </a>
                  ) : (
                    <div className="flex items-start gap-3 sm:gap-3.5 min-h-[44px] py-1">
                      {content}
                    </div>
                  )}
                </motion.div>
              );
            })}

            {/* Divider */}
            <div className="h-px my-0.5" style={{ background: "rgba(184,150,12,0.22)" }} />
          </motion.div>
        </div>
      </div>

      {/* Quick internal SEO links */}
      <nav
        aria-label="Explore uniform pages"
        className="relative z-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 mt-4 mb-1 text-xs text-warm-brown"
      >
        <a href="/school-uniforms" className="hover:underline underline-offset-4">School Uniforms</a>
        <a href="/corporate-uniforms" className="hover:underline underline-offset-4">Corporate Uniforms</a>
        <a href="/about" className="hover:underline underline-offset-4">About Us</a>
        <a href="/contact" className="hover:underline underline-offset-4">Contact</a>
      </nav>

      {/* Footer strip: brand text marquee animation (visible on all screen sizes) */}
      <div
        className="relative z-10 block mt-3 pt-2.5 pb-1 border-t overflow-hidden footer-marquee-container flex-shrink-0"
        style={{ borderColor: "rgba(155,28,39,0.45)", fontFamily: "var(--font-inter)" }}
      >
        <div className="footer-marquee-track text-xs sm:text-xs">
          {/* Primary Track Item */}
          <div className="flex items-center gap-x-5 px-6 whitespace-nowrap text-[#9B1C27] flex-shrink-0">
            <span
              className="text-base font-black text-[#9B1C27] tracking-wide"
              style={{ fontFamily: "var(--font-playfair)", fontStyle: "italic" }}
            >
              Tanish Uniform
            </span>
            <span className="text-[#9B1C27] font-black text-sm">·</span>
            <span className="font-extrabold text-[#9B1C27] text-xs tracking-wide">
              Uniform Manufacturing &amp; Custom Stitching
            </span>
            <span className="text-[#9B1C27] font-black text-sm">·</span>
            <span className="font-bold text-[#9B1C27] text-xs tracking-wide">
              Established 1969 · Coimbatore, Tamil Nadu
            </span>
            <span className="text-[#9B1C27] font-black text-sm">·</span>
            <span className="text-[#9B1C27] font-extrabold text-xs tracking-wider">
              &copy; {new Date().getFullYear()} Tanish Uniform. All rights reserved.
            </span>
          </div>

          {/* Duplicated Track Item for Seamless Continuous Loop */}
          <div
            className="flex items-center gap-x-5 px-6 whitespace-nowrap text-[#9B1C27] flex-shrink-0"
            aria-hidden="true"
          >
            <span
              className="text-base font-black text-[#9B1C27] tracking-wide"
              style={{ fontFamily: "var(--font-playfair)", fontStyle: "italic" }}
            >
              Tanish Uniform
            </span>
            <span className="text-[#9B1C27] font-black text-sm">·</span>
            <span className="font-extrabold text-[#9B1C27] text-xs tracking-wide">
              Uniform Manufacturing &amp; Custom Stitching
            </span>
            <span className="text-[#9B1C27] font-black text-sm">·</span>
            <span className="font-bold text-[#9B1C27] text-xs tracking-wide">
              Established 1969 · Coimbatore, Tamil Nadu
            </span>
            <span className="text-[#9B1C27] font-black text-sm">·</span>
            <span className="text-[#9B1C27] font-extrabold text-xs tracking-wider">
              &copy; {new Date().getFullYear()} Tanish Uniform. All rights reserved.
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
