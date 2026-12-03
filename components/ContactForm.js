"use client";
import React, { useState, useEffect, useRef } from "react";
import {
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaGithub,
} from "react-icons/fa";
import { IoLogoLinkedin, IoLogoYoutube } from "react-icons/io";
import { FaSquareInstagram } from "react-icons/fa6";
import { IoMdCheckmarkCircleOutline, IoMdAlert } from "react-icons/io";

const ContactForm = ({
  sectionNumber = "10",
  themeVariant = "profession",
}) => {
  const isPassion = themeVariant === "passion";

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [toast, setToast] = useState({
    show: false,
    message: "",
    type: "success",
  });

  const isMountedRef = useRef(true);
  const toastTimerRef = useRef(null);

  useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  const showToast = (message, type = "success") => {
    if (!isMountedRef.current) return;
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    setToast({ show: true, message, type });
    toastTimerRef.current = setTimeout(() => {
      if (isMountedRef.current) {
        setToast({ show: false, message: "", type: "success" });
      }
    }, 4000);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    setIsSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      if (!res.ok) {
        showToast(
          data.error || "Please check your inputs and try again.",
          "error",
        );
        return;
      }

      if (isMountedRef.current) {
        setFormData({ name: "", email: "", message: "" });
      }
      showToast(
        data.message || "Message sent! I'll get back to you soon.",
        "success",
      );
    } catch (err) {
      showToast("Network error. Please try emailing directly.", "error");
    } finally {
      if (isMountedRef.current) {
        setIsSubmitting(false);
      }
    }
  };

  return (
    <section
      id="contact"
      className="py-14 sm:py-16 lg:py-20 bg-transparent relative overflow-x-clip scroll-mt-32"
    >
      <div className="w-[90%] mx-auto relative">
        {/* Large section number */}
        {sectionNumber && (
          <div
            aria-hidden="true"
            className={`scroll-watermark absolute -top-5 sm:-top-8 -left-3 sm:-left-7 font-serif font-light text-[72px] xs:text-[90px] sm:text-[124px] md:text-[148px] leading-none pointer-events-none select-none z-0 ${
              isPassion ? "text-white/[0.08]" : "text-warm-gray-300/55"
            }`}
            data-speed="-0.15"
          >
            {sectionNumber}
          </div>
        )}

        <div className="relative z-10">
        {/* Animated Toast Notification */}
        <div
          role="status"
          aria-live="polite"
          className={`fixed bottom-8 left-1/2 -translate-x-1/2 z-[100] w-[90%] max-w-md flex items-center justify-center gap-2.5 px-4 py-3 sm:px-6 sm:py-3.5 rounded-full shadow-2xl transition-all duration-500 ease-out border ${
            isPassion
              ? "bg-[#0D1A16] text-white border-amber-500/30"
              : "bg-ink text-white border-white/10"
          } ${
            toast.show
              ? "opacity-100 translate-y-0 scale-100"
              : "opacity-0 translate-y-10 scale-95 pointer-events-none"
          }`}
        >
          {toast.type === "error" ? (
            <IoMdAlert className="text-rose-400 text-lg sm:text-xl shrink-0" />
          ) : (
            <IoMdCheckmarkCircleOutline className="text-emerald-400 text-lg sm:text-xl shrink-0" />
          )}
          <span className="text-xs sm:text-sm font-semibold tracking-wide text-center">
            {toast.message}
          </span>
        </div>

        {/* Top Editorial Header (always anchored right over the sequence watermark) */}
        <div className="mb-7 sm:mb-9">
          <div className="flex items-center gap-2 mb-1.5">
            <span
              className={`w-7 h-[2px] inline-block ${
                isPassion ? "bg-amber-400" : "bg-crimson"
              }`}
            />
            <span
              className={`text-[10px] sm:text-xs font-mono tracking-widest uppercase font-bold ${
                isPassion ? "text-amber-400" : "text-crimson"
              }`}
            >
              {isPassion ? "Field Dispatch" : "Direct Inquiry"}
            </span>
          </div>
          <h2
            className={`font-serif text-2xl xs:text-3xl sm:text-4xl lg:text-[44px] font-bold tracking-tight mb-2 ${
              isPassion ? "text-white" : "text-ink"
            }`}
          >
            {isPassion ? "Send a Field Signal" : "Let's Connect"}
          </h2>
          <p
            className={`font-sans text-xs sm:text-sm md:text-[15px] leading-relaxed max-w-2xl ${
              isPassion ? "text-stone-300" : "text-gray-500"
            }`}
          >
            {isPassion
              ? "Looking to collaborate on a travel film, photography expedition, or creative media project—or just want to swap trail stories? Drop a note below."
              : "Whether you have an upcoming project, want to hire me, or just want to chat about new technologies, feel free to reach out."}
          </p>
        </div>

        {/* Layout Grid */}
        <div className="flex flex-col lg:flex-row items-stretch gap-8 lg:gap-12">
          {/* Column 1: Contact details */}
          <div className="flex-1 flex flex-col justify-between order-2 lg:order-1">
            <div className="space-y-5">
              {/* Detail Cards */}
              <div className="space-y-4">
                {/* Location */}
                <div
                  className={`flex items-center gap-4 p-4 rounded-2xl border transition-colors group ${
                    isPassion
                      ? "bg-[#0E1A16]/90 border-white/10 hover:border-amber-400/50"
                      : "bg-white border-warm-gray-200 hover:border-crimson"
                  }`}
                >
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center group-hover:scale-105 transition-transform ${
                      isPassion
                        ? "bg-amber-500/15 text-amber-400"
                        : "bg-crimson/10 text-crimson"
                    }`}
                  >
                    <FaMapMarkerAlt />
                  </div>
                  <div>
                    <p
                      className={`text-xs font-bold uppercase tracking-wider ${
                        isPassion ? "text-stone-400" : "text-gray-400"
                      }`}
                    >
                      Location
                    </p>
                    <p
                      className={`text-sm font-medium ${
                        isPassion ? "text-white" : "text-ink"
                      }`}
                    >
                      New Delhi, India
                    </p>
                  </div>
                </div>

                {/* Phone */}
                <a
                  href="tel:+919560362339"
                  className={`flex items-center gap-4 p-4 rounded-2xl border transition-colors group ${
                    isPassion
                      ? "bg-[#0E1A16]/90 border-white/10 hover:border-amber-400/50"
                      : "bg-white border-warm-gray-200 hover:border-crimson"
                  }`}
                  data-cursor-text="CALL"
                >
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center group-hover:scale-105 transition-transform ${
                      isPassion
                        ? "bg-amber-500/15 text-amber-400"
                        : "bg-crimson/10 text-crimson"
                    }`}
                  >
                    <FaPhoneAlt />
                  </div>
                  <div>
                    <p
                      className={`text-xs font-bold uppercase tracking-wider ${
                        isPassion ? "text-stone-400" : "text-gray-400"
                      }`}
                    >
                      Phone
                    </p>
                    <p
                      className={`text-sm font-medium ${
                        isPassion ? "text-white" : "text-ink"
                      }`}
                    >
                      +91 95603 62339
                    </p>
                  </div>
                </a>

                {/* Email */}
                <a
                  href="mailto:contact@shalimarmehra.com"
                  className={`flex items-center gap-4 p-4 rounded-2xl border transition-colors group ${
                    isPassion
                      ? "bg-[#0E1A16]/90 border-white/10 hover:border-amber-400/50"
                      : "bg-white border-warm-gray-200 hover:border-crimson"
                  }`}
                  data-cursor-text="MAIL"
                >
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center group-hover:scale-105 transition-transform ${
                      isPassion
                        ? "bg-amber-500/15 text-amber-400"
                        : "bg-crimson/10 text-crimson"
                    }`}
                  >
                    <FaEnvelope />
                  </div>
                  <div>
                    <p
                      className={`text-xs font-bold uppercase tracking-wider ${
                        isPassion ? "text-stone-400" : "text-gray-400"
                      }`}
                    >
                      Email
                    </p>
                    <p
                      className={`text-sm font-medium ${
                        isPassion ? "text-white" : "text-ink"
                      }`}
                    >
                      contact@shalimarmehra.com
                    </p>
                  </div>
                </a>
              </div>
            </div>

            {/* Social handles */}
            <div
              className={`border-t pt-8 mt-8 ${
                isPassion ? "border-white/10" : "border-warm-gray-200"
              }`}
            >
              <p
                className={`text-xs font-bold uppercase tracking-wider mb-4 ${
                  isPassion ? "text-stone-400" : "text-gray-400"
                }`}
              >
                Follow my social profiles
              </p>
              <div className="flex flex-wrap gap-2.5">
                {[
                  {
                    href: "https://github.com/shalimarmehra",
                    label: "GitHub",
                    icon: <FaGithub className="text-base" />,
                  },
                  {
                    href: "https://www.linkedin.com/in/shalimarmehra/",
                    label: "LinkedIn",
                    icon: <IoLogoLinkedin className="text-base" />,
                  },
                  {
                    href: "https://www.instagram.com/shalimarmehra/",
                    label: "Instagram",
                    icon: <FaSquareInstagram className="text-base" />,
                  },
                  {
                    href: "https://youtube.com/@shalimarmehra",
                    label: "YouTube",
                    icon: <IoLogoYoutube className="text-base" />,
                  },
                ].map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    aria-label={s.label}
                    className={`p-2.5 rounded-xl border hover:-translate-y-1 transition-all ${
                      isPassion
                        ? "bg-[#0E1A16]/90 border-white/10 text-stone-200 hover:text-amber-400 hover:border-amber-400/50"
                        : "bg-white border-warm-gray-200 text-ink hover:text-crimson"
                    }`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {s.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Column 2: The Contact Form */}
          <div className="flex-1 order-1 lg:order-2">
            <div
              className={`backdrop-blur-xl p-5 sm:p-7 rounded-3xl border relative overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-500 group/form ${
                isPassion
                  ? "bg-[#0E1A16]/90 border-white/10"
                  : "bg-white/80 border-warm-gray-200"
              }`}
            >
              {/* Premium gradient glow accent */}
              <div
                className={`absolute -top-20 -right-20 w-40 h-40 rounded-full blur-3xl pointer-events-none transition-all duration-700 ${
                  isPassion
                    ? "bg-gradient-to-br from-amber-500/15 to-emerald-500/15"
                    : "bg-gradient-to-br from-crimson/10 to-violet-500/10 group-hover/form:from-crimson/15 group-hover/form:to-violet-500/15"
                }`}
              />
              <div
                className={`absolute -bottom-16 -left-16 w-32 h-32 rounded-full blur-3xl pointer-events-none ${
                  isPassion
                    ? "bg-gradient-to-tr from-emerald-500/10 to-amber-500/10"
                    : "bg-gradient-to-tr from-amber-500/5 to-crimson/10"
                }`}
              />
              <h3
                className={`font-serif text-2xl font-bold mb-6 ${
                  isPassion ? "text-white" : "text-ink"
                }`}
              >
                Send a Message
              </h3>

              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Name */}
                <div>
                  <label
                    className={`block mb-2 text-xs font-bold uppercase tracking-wider ${
                      isPassion ? "text-stone-400" : "text-gray-400"
                    }`}
                  >
                    Full Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    minLength={2}
                    placeholder="Enter your name"
                    className={`block w-full px-4 py-3 border rounded-xl focus:outline-none transition-all text-sm font-medium ${
                      isPassion
                        ? "bg-black/35 border-white/10 text-white placeholder-stone-500 focus:border-amber-400 focus:ring-2 focus:ring-amber-400/15"
                        : "bg-cream border-warm-gray-200 text-ink placeholder-gray-400 focus:border-crimson focus:ring-2 focus:ring-crimson/10"
                    }`}
                  />
                </div>

                {/* Email */}
                <div>
                  <label
                    className={`block mb-2 text-xs font-bold uppercase tracking-wider ${
                      isPassion ? "text-stone-400" : "text-gray-400"
                    }`}
                  >
                    Email address
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="you@example.com"
                    className={`block w-full px-4 py-3 border rounded-xl focus:outline-none transition-all text-sm font-medium ${
                      isPassion
                        ? "bg-black/35 border-white/10 text-white placeholder-stone-500 focus:border-amber-400 focus:ring-2 focus:ring-amber-400/15"
                        : "bg-cream border-warm-gray-200 text-ink placeholder-gray-400 focus:border-crimson focus:ring-2 focus:ring-crimson/10"
                    }`}
                  />
                </div>

                {/* Message */}
                <div>
                  <label
                    className={`block mb-2 text-xs font-bold uppercase tracking-wider ${
                      isPassion ? "text-stone-400" : "text-gray-400"
                    }`}
                  >
                    Message
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    minLength={5}
                    rows={4}
                    placeholder="What would you like to discuss?"
                    className={`block w-full px-4 py-3 border rounded-xl focus:outline-none transition-all text-sm font-medium resize-none ${
                      isPassion
                        ? "bg-black/35 border-white/10 text-white placeholder-stone-500 focus:border-amber-400 focus:ring-2 focus:ring-amber-400/15"
                        : "bg-cream border-warm-gray-200 text-ink placeholder-gray-400 focus:border-crimson focus:ring-2 focus:ring-crimson/10"
                    }`}
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`w-full py-3.5 font-bold text-sm tracking-wide rounded-xl shadow-md transition-all active:scale-95 flex items-center justify-center gap-2 disabled:opacity-50 ${
                    isPassion
                      ? "bg-gradient-to-r from-amber-500 to-emerald-500 hover:brightness-110 text-[#07100D]"
                      : "bg-crimson hover:bg-crimson-dark text-white"
                  }`}
                  data-cursor-text="SEND"
                >
                  {isSubmitting ? "Sending..." : "Send Message"}
                </button>
              </form>
            </div>
          </div>
        </div>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;
