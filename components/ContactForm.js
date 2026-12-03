"use client";
import React, { useState, useEffect, useRef } from "react";
import {
  FaMapMarkerAlt,
  FaWhatsapp,
  FaEnvelope,
  FaGithub,
  FaBriefcase,
  FaCompass,
  FaLaptopCode,
  FaRocket,
  FaBrain,
  FaUser,
  FaCamera,
  FaYoutube,
  FaCopy,
  FaCheck,
  FaArrowRight,
} from "react-icons/fa";
import { IoLogoLinkedin, IoLogoYoutube } from "react-icons/io";
import { FaSquareInstagram } from "react-icons/fa6";
import { IoMdCheckmarkCircleOutline, IoMdAlert } from "react-icons/io";

const INQUIRY_TRACKS = {
  profession: {
    label: "Profession · Work & Tech",
    shortLabel: "Profession",
    categories: [
      {
        id: "Web / Full-Stack Build",
        label: "Web / Full-Stack Build",
        icon: <FaLaptopCode className="text-[11px]" />,
        placeholder:
          "Share your product idea, key features needed, or live site URL...",
      },
      {
        id: "Dev Dossier Agency",
        label: "Dev Dossier Agency",
        icon: <FaRocket className="text-[11px]" />,
        placeholder:
          "Tell us about your business website, redesign goals, or SEO scope...",
      },
      {
        id: "AI & Automation",
        label: "AI & Automation",
        icon: <FaBrain className="text-[11px]" />,
        placeholder:
          "Describe the workflow, LLM/API integration, or automation challenge...",
      },
      {
        id: "Hiring / Role Inquiry",
        label: "Hiring / Role",
        icon: <FaBriefcase className="text-[11px]" />,
        placeholder:
          "Share role details, tech stack, location/remote options, or timeline...",
      },
      {
        id: "General Question",
        label: "General Inquiry",
        icon: <FaUser className="text-[11px]" />,
        placeholder: "What tech topic or question would you like to discuss?",
      },
    ],
  },
  passion: {
    label: "Passion · Travel & Media",
    shortLabel: "Passion",
    categories: [
      {
        id: "Travel & Expedition",
        label: "Travel & Trails",
        icon: <FaCompass className="text-[11px]" />,
        placeholder:
          "Share a destination, mountain route, road-trip idea, or travel tip...",
      },
      {
        id: "Photography & Field Journal",
        label: "Photography",
        icon: <FaCamera className="text-[11px]" />,
        placeholder:
          "Interested in a photo shoot, visual journal collaboration, or locations?",
      },
      {
        id: "YouTube & Reels Collab",
        label: "YouTube & Reels",
        icon: <FaYoutube className="text-[11px]" />,
        placeholder:
          "Let's collaborate on a travel film, short reel, or visual story...",
      },
      {
        id: "Just Say Hi",
        label: "Say Hello",
        icon: <FaUser className="text-[11px]" />,
        placeholder:
          "Drop a friendly note or swap stories from your latest adventure...",
      },
    ],
  },
};

const TIMELINE_OPTIONS = ["Urgent (< 2 wks)", "1–2 Months", "Flexible"];
const REPLY_OPTIONS = ["Email", "WhatsApp", "Video Meet"];
const MAX_MESSAGE_CHARS = 1000;

const ContactForm = ({
  sectionNumber = "07",
  themeVariant = null,
}) => {
  const [syncedPersona, setSyncedPersona] = useState("profession");
  const effectiveTheme = themeVariant ?? syncedPersona;
  const isPassionTheme = effectiveTheme === "passion";

  const [inquiryTrack, setInquiryTrack] = useState(
    themeVariant === "passion" ? "passion" : "profession",
  );
  const [selectedCategory, setSelectedCategory] = useState(
    INQUIRY_TRACKS[themeVariant === "passion" ? "passion" : "profession"]
      .categories[0].id,
  );
  const [timeline, setTimeline] = useState("Flexible");
  const [preferredReply, setPreferredReply] = useState("Email");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    topic: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);
  const [submittedReceipt, setSubmittedReceipt] = useState(null);
  const [toast, setToast] = useState({
    show: false,
    message: "",
    type: "success",
  });

  const isMountedRef = useRef(true);
  const toastTimerRef = useRef(null);

  // Sync with portfolioViewState when rendered standalone (e.g. on /contact)
  useEffect(() => {
    if (themeVariant) {
      const normalized =
        themeVariant === "passion" ? "passion" : "profession";
      setInquiryTrack(normalized);
      setSelectedCategory(INQUIRY_TRACKS[normalized].categories[0].id);
      return;
    }

    const saved = localStorage.getItem("portfolioViewState");
    if (saved === "passion" || saved === "profession") {
      setSyncedPersona(saved);
      setInquiryTrack(saved);
      setSelectedCategory(INQUIRY_TRACKS[saved].categories[0].id);
    }

    const handleViewChange = (e) => {
      const nextView = e.detail?.viewState ?? e.detail?.view ?? e.detail;
      if (nextView === "passion" || nextView === "profession") {
        setSyncedPersona(nextView);
        setInquiryTrack(nextView);
        setSelectedCategory(INQUIRY_TRACKS[nextView].categories[0].id);
      }
    };

    window.addEventListener("portfolio-view-change", handleViewChange);
    return () =>
      window.removeEventListener("portfolio-view-change", handleViewChange);
  }, [themeVariant]);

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
    }, 4200);
  };

  const handleTrackSwitch = (nextTrack) => {
    if (nextTrack === inquiryTrack) return;
    setInquiryTrack(nextTrack);
    setSelectedCategory(INQUIRY_TRACKS[nextTrack].categories[0].id);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === "message" && value.length > MAX_MESSAGE_CHARS) return;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleCopyEmail = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      await navigator.clipboard?.writeText("shalimarmehra@outlook.com");
      setEmailCopied(true);
      setTimeout(() => {
        if (isMountedRef.current) setEmailCopied(false);
      }, 2000);
    } catch {}
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    setIsSubmitting(true);
    try {
      const payload = {
        name: formData.name,
        email: formData.email,
        topic: formData.topic,
        message: formData.message,
        track: inquiryTrack,
        category: selectedCategory,
        timeline: inquiryTrack === "profession" ? timeline : "",
        preferredReply,
      };

      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok) {
        showToast(
          data.error || "Please check your inputs and try again.",
          "error",
        );
        return;
      }

      if (data.delivered === false && data.fallbackEmail) {
        const subject = encodeURIComponent(
          data.subject ||
            `[${INQUIRY_TRACKS[inquiryTrack].shortLabel} · ${selectedCategory}] Inquiry from ${formData.name.trim()}`,
        );
        const body = encodeURIComponent(
          data.plainBody ||
            `Track: ${INQUIRY_TRACKS[inquiryTrack].shortLabel}\nCategory: ${selectedCategory}\nName: ${formData.name.trim()}\nEmail: ${formData.email.trim()}\n\n${formData.message.trim()}`,
        );
        window.location.href = `mailto:${data.fallbackEmail}?subject=${subject}&body=${body}`;
        showToast(
          `Opening your mail app to email ${data.fallbackEmail}`,
          "success",
        );
        return;
      }

      if (isMountedRef.current) {
        setSubmittedReceipt({
          name: formData.name.trim(),
          trackLabel: INQUIRY_TRACKS[inquiryTrack].shortLabel,
          category: selectedCategory,
        });
        setFormData({ name: "", email: "", topic: "", message: "" });
      }
      showToast(
        data.message || "Message sent! I'll get back to you soon.",
        "success",
      );
    } catch {
      showToast("Network error. Please try emailing directly.", "error");
    } finally {
      if (isMountedRef.current) {
        setIsSubmitting(false);
      }
    }
  };

  const activeTrackConfig = INQUIRY_TRACKS[inquiryTrack];
  const activeCategoryObj =
    activeTrackConfig.categories.find((c) => c.id === selectedCategory) ||
    activeTrackConfig.categories[0];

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
              isPassionTheme ? "text-white/[0.08]" : "text-warm-gray-300/55"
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
              isPassionTheme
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

          {/* Top Editorial Header (always anchored right over sequence watermark) */}
          <div className="mb-7 sm:mb-9">
            <div className="flex items-center gap-2 mb-1.5">
              <span
                className={`w-7 h-[2px] inline-block ${
                  isPassionTheme ? "bg-amber-400" : "bg-crimson"
                }`}
              />
              <span
                className={`text-[10px] sm:text-xs font-mono tracking-widest uppercase font-bold ${
                  isPassionTheme ? "text-amber-400" : "text-crimson"
                }`}
              >
                {isPassionTheme ? "Field Dispatch" : "Direct Inquiry"}
              </span>
            </div>
            <h2
              className={`font-serif text-2xl xs:text-3xl sm:text-4xl lg:text-[44px] font-bold tracking-tight mb-2 ${
                isPassionTheme ? "text-white" : "text-ink"
              }`}
            >
              {isPassionTheme ? "Send a Field Signal" : "Let's Connect"}
            </h2>
            <p
              className={`font-sans text-xs sm:text-sm md:text-[15px] leading-relaxed max-w-2xl ${
                isPassionTheme ? "text-stone-300" : "text-gray-500"
              }`}
            >
              {isPassionTheme
                ? "Looking to collaborate on a travel film, photography expedition, or outdoor reel—or want to ask a dev question? Select a category and drop a note."
                : "Whether it's a web product, Dev Dossier build, hiring role, or a creative travel collab—choose your category below so it lands neatly tagged."}
            </p>
          </div>

          {/* Aligned 12-Column Contact Cards Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
            {/* Column 1: Direct Contact Hub (Matched Equal-Height Card) */}
            <div className="lg:col-span-5 flex order-2 lg:order-1">
              <div
                className={`w-full h-full flex flex-col justify-between backdrop-blur-xl p-5 sm:p-7 rounded-3xl border shadow-lg transition-shadow duration-300 relative overflow-hidden ${
                  isPassionTheme
                    ? "bg-[#0E1A16]/90 border-white/10"
                    : "bg-white/90 border-warm-gray-200"
                }`}
              >
                {/* Header & Status Row aligned with Form Header */}
                <div>
                  <div
                    className={`flex flex-wrap items-center justify-between gap-2 pb-4 mb-5 border-b border-dashed ${
                      isPassionTheme
                        ? "border-white/15"
                        : "border-warm-gray-200"
                    }`}
                  >
                    <div>
                      <h3
                        className={`font-serif text-xl sm:text-2xl font-bold leading-tight ${
                          isPassionTheme ? "text-white" : "text-ink"
                        }`}
                      >
                        Direct Channels
                      </h3>
                      <p
                        className={`text-[11px] mt-0.5 ${
                          isPassionTheme ? "text-stone-400" : "text-gray-500"
                        }`}
                      >
                        Fast responses · Messages &amp; email only
                      </p>
                    </div>
                    <span
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-[10px] font-mono font-semibold shrink-0 ${
                        isPassionTheme
                          ? "bg-emerald-500/10 border-emerald-500/25 text-emerald-300"
                          : "bg-emerald-50 border-emerald-200 text-emerald-700"
                      }`}
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                      <span>&lt; 24h reply</span>
                    </span>
                  </div>

                  <div className="space-y-3">
                    {/* Location */}
                    <div
                      className={`flex items-center gap-3.5 p-3.5 sm:p-4 rounded-2xl border transition-colors ${
                        isPassionTheme
                          ? "bg-black/30 border-white/10 hover:border-amber-400/50"
                          : "bg-cream/80 border-warm-gray-200/80 hover:border-crimson"
                      }`}
                    >
                      <div
                        className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                          isPassionTheme
                            ? "bg-amber-500/15 text-amber-400"
                            : "bg-crimson/10 text-crimson"
                        }`}
                      >
                        <FaMapMarkerAlt />
                      </div>
                      <div className="min-w-0">
                        <p
                          className={`text-[10px] font-bold uppercase tracking-wider ${
                            isPassionTheme ? "text-stone-400" : "text-gray-400"
                          }`}
                        >
                          Location
                        </p>
                        <p
                          className={`text-sm font-medium ${
                            isPassionTheme ? "text-white" : "text-ink"
                          }`}
                        >
                          New Delhi, India
                        </p>
                      </div>
                    </div>

                    {/* WhatsApp Message Only */}
                    <a
                      href="https://wa.me/919560362339"
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`flex items-center justify-between gap-3 p-3.5 sm:p-4 rounded-2xl border transition-colors group ${
                        isPassionTheme
                          ? "bg-black/30 border-white/10 hover:border-emerald-400/50"
                          : "bg-cream/80 border-warm-gray-200/80 hover:border-emerald-500/60"
                      }`}
                      data-cursor-text="WHATSAPP"
                    >
                      <div className="flex items-center gap-3.5 min-w-0">
                        <div
                          className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform ${
                            isPassionTheme
                              ? "bg-emerald-500/15 text-emerald-400"
                              : "bg-emerald-500/10 text-emerald-600"
                          }`}
                        >
                          <FaWhatsapp className="text-lg" />
                        </div>
                        <div className="min-w-0">
                          <p
                            className={`text-[10px] font-bold uppercase tracking-wider ${
                              isPassionTheme
                                ? "text-stone-400"
                                : "text-gray-400"
                            }`}
                          >
                            WhatsApp Chat
                          </p>
                          <p
                            className={`text-sm font-medium ${
                              isPassionTheme ? "text-white" : "text-ink"
                            }`}
                          >
                            +91 95603 62339
                          </p>
                        </div>
                      </div>
                      <span
                        className={`px-2 py-0.5 rounded-full text-[9px] font-mono font-bold uppercase tracking-wider shrink-0 border ${
                          isPassionTheme
                            ? "bg-emerald-500/10 text-emerald-300 border-emerald-500/25"
                            : "bg-emerald-50 text-emerald-700 border-emerald-200"
                        }`}
                      >
                        Msg Only
                      </span>
                    </a>

                    {/* Email with Quick Copy */}
                    <div
                      className={`flex items-center justify-between gap-3 p-3.5 sm:p-4 rounded-2xl border transition-colors group ${
                        isPassionTheme
                          ? "bg-black/30 border-white/10 hover:border-amber-400/50"
                          : "bg-cream/80 border-warm-gray-200/80 hover:border-crimson"
                      }`}
                    >
                      <a
                        href="mailto:shalimarmehra@outlook.com"
                        className="flex items-center gap-3.5 min-w-0 flex-1"
                        data-cursor-text="MAIL"
                      >
                        <div
                          className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform ${
                            isPassionTheme
                              ? "bg-amber-500/15 text-amber-400"
                              : "bg-crimson/10 text-crimson"
                          }`}
                        >
                          <FaEnvelope />
                        </div>
                        <div className="min-w-0">
                          <p
                            className={`text-[10px] font-bold uppercase tracking-wider ${
                              isPassionTheme
                                ? "text-stone-400"
                                : "text-gray-400"
                            }`}
                          >
                            Direct Email
                          </p>
                          <p
                            className={`text-sm font-medium truncate ${
                              isPassionTheme ? "text-white" : "text-ink"
                            }`}
                          >
                            shalimarmehra@outlook.com
                          </p>
                        </div>
                      </a>

                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        title="Copy email address"
                        aria-label="Copy shalimarmehra@outlook.com"
                        className={`px-2.5 py-1.5 rounded-lg border text-[10px] font-mono font-bold flex items-center gap-1 shrink-0 transition-colors cursor-pointer ${
                          emailCopied
                            ? "bg-emerald-500/15 border-emerald-400/40 text-emerald-400"
                            : isPassionTheme
                              ? "bg-white/[0.04] border-white/10 text-stone-300 hover:text-amber-300"
                              : "bg-white border-warm-gray-200 text-gray-500 hover:text-crimson"
                        }`}
                      >
                        {emailCopied ? (
                          <>
                            <FaCheck className="text-[9px]" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <FaCopy className="text-[9px]" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>

                {/* Social handles pinned cleanly at bottom */}
                <div
                  className={`border-t pt-5 mt-6 flex flex-col sm:flex-row lg:flex-col xl:flex-row sm:items-center lg:items-start xl:items-center justify-between gap-3 ${
                    isPassionTheme ? "border-white/10" : "border-warm-gray-200"
                  }`}
                >
                  <div>
                    <p
                      className={`text-[10px] font-bold uppercase tracking-wider ${
                        isPassionTheme ? "text-stone-400" : "text-gray-400"
                      }`}
                    >
                      Connect Online
                    </p>
                    <p
                      className={`text-[10px] mt-0.5 ${
                        isPassionTheme ? "text-stone-500" : "text-gray-400"
                      }`}
                    >
                      Social links &amp; channels
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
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
                        className={`p-2.5 rounded-xl border hover:-translate-y-0.5 transition-all ${
                          isPassionTheme
                            ? "bg-black/30 border-white/10 text-stone-200 hover:text-amber-400 hover:border-amber-400/50"
                            : "bg-cream/80 border-warm-gray-200 text-ink hover:text-crimson"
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
            </div>

            {/* Column 2: Advanced Categorized Contact Form (Equal-Height Card) */}
            <div className="lg:col-span-7 flex order-1 lg:order-2">
              <div
                className={`w-full h-full flex flex-col backdrop-blur-xl p-5 sm:p-7 rounded-3xl border relative overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 ${
                  isPassionTheme
                    ? "bg-[#0E1A16]/90 border-white/10"
                    : "bg-white/90 border-warm-gray-200"
                }`}
              >
                {/* Ambient glow */}
                <div
                  className={`pointer-events-none absolute -top-24 -right-24 w-48 h-48 rounded-full blur-3xl ${
                    isPassionTheme
                      ? "bg-gradient-to-br from-amber-500/15 to-emerald-500/15"
                      : "bg-gradient-to-br from-crimson/10 to-violet-500/10"
                  }`}
                />

                {/* Form Header + Profession / Passion Inquiry Track Switcher */}
                <div
                  className={`relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 mb-5 border-b border-dashed ${
                    isPassionTheme ? "border-white/15" : "border-warm-gray-200"
                  }`}
                >
                  <div>
                    <h3
                      className={`font-serif text-xl sm:text-2xl font-bold leading-tight ${
                        isPassionTheme ? "text-white" : "text-ink"
                      }`}
                    >
                      Send a Structured Inquiry
                    </h3>
                    <p
                      className={`text-[11px] mt-0.5 ${
                        isPassionTheme ? "text-stone-400" : "text-gray-500"
                      }`}
                    >
                      Routes directly to{" "}
                      <span className="font-mono font-semibold">
                        shalimarmehra@outlook.com
                      </span>
                    </p>
                  </div>

                  {/* Profession / Passion Mode Track Pill */}
                  <div
                    role="group"
                    aria-label="Inquiry Mode Category"
                    className={`inline-flex p-1 rounded-full border shrink-0 self-start sm:self-auto ${
                      isPassionTheme
                        ? "bg-black/45 border-white/15"
                        : "bg-warm-gray-100 border-warm-gray-200"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => handleTrackSwitch("profession")}
                      className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider flex items-center gap-1.5 transition-all cursor-pointer ${
                        inquiryTrack === "profession"
                          ? isPassionTheme
                            ? "bg-white text-[#07100D] shadow-xs"
                            : "bg-crimson text-white shadow-xs"
                          : isPassionTheme
                            ? "text-stone-400 hover:text-white"
                            : "text-gray-500 hover:text-ink"
                      }`}
                    >
                      <FaBriefcase className="text-[9px]" />
                      <span>Profession</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleTrackSwitch("passion")}
                      className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider flex items-center gap-1.5 transition-all cursor-pointer ${
                        inquiryTrack === "passion"
                          ? "bg-gradient-to-r from-amber-500 to-emerald-500 text-[#07100D] shadow-xs"
                          : isPassionTheme
                            ? "text-stone-400 hover:text-white"
                            : "text-gray-500 hover:text-ink"
                      }`}
                    >
                      <FaCompass className="text-[9px]" />
                      <span>Passion</span>
                    </button>
                  </div>
                </div>

                {submittedReceipt ? (
                  /* Clear In-Card Confirmation State */
                  <div className="relative z-10 py-10 text-center space-y-4">
                    <div
                      className={`w-14 h-14 mx-auto rounded-full flex items-center justify-center text-2xl ${
                        isPassionTheme
                          ? "bg-emerald-500/15 text-emerald-400 border border-emerald-500/30"
                          : "bg-emerald-50 text-emerald-600 border border-emerald-200"
                      }`}
                    >
                      <IoMdCheckmarkCircleOutline />
                    </div>
                    <div>
                      <span
                        className={`inline-block px-3 py-1 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider mb-2 ${
                          isPassionTheme
                            ? "bg-amber-500/15 text-amber-300 border border-amber-400/30"
                            : "bg-crimson/10 text-crimson border border-crimson/20"
                        }`}
                      >
                        {submittedReceipt.trackLabel} ·{" "}
                        {submittedReceipt.category}
                      </span>
                      <h4
                        className={`font-serif text-xl sm:text-2xl font-bold ${
                          isPassionTheme ? "text-white" : "text-ink"
                        }`}
                      >
                        Thanks, {submittedReceipt.name}!
                      </h4>
                      <p
                        className={`text-xs sm:text-sm mt-1.5 max-w-md mx-auto ${
                          isPassionTheme ? "text-stone-300" : "text-gray-600"
                        }`}
                      >
                        Your inquiry has been delivered cleanly with its{" "}
                        <strong>{submittedReceipt.category}</strong> tag. I&apos;ll
                        follow up soon!
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSubmittedReceipt(null)}
                      className={`px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                        isPassionTheme
                          ? "bg-white/10 hover:bg-white/15 text-white border border-white/15"
                          : "bg-ink hover:bg-crimson text-white"
                      }`}
                    >
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <form
                    onSubmit={handleSubmit}
                    className="relative z-10 space-y-4"
                  >
                    {/* Step 1: Inquiry Category Pills */}
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <label
                          className={`text-[10px] sm:text-xs font-bold uppercase tracking-wider ${
                            isPassionTheme ? "text-stone-400" : "text-gray-500"
                          }`}
                        >
                          Inquiry Category{" "}
                          <span
                            className={`font-mono font-normal ${
                              isPassionTheme
                                ? "text-amber-300/80"
                                : "text-crimson/80"
                            }`}
                          >
                            ({activeTrackConfig.label})
                          </span>
                        </label>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {activeTrackConfig.categories.map((cat) => {
                          const active = selectedCategory === cat.id;
                          return (
                            <button
                              key={cat.id}
                              type="button"
                              aria-pressed={active}
                              onClick={() => setSelectedCategory(cat.id)}
                              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-semibold border transition-all cursor-pointer ${
                                active
                                  ? inquiryTrack === "passion"
                                    ? "bg-gradient-to-r from-amber-500 to-emerald-500 text-[#07100D] border-transparent shadow-xs"
                                    : "bg-crimson text-white border-crimson shadow-xs"
                                  : isPassionTheme
                                    ? "bg-black/30 border-white/10 text-stone-300 hover:border-amber-400/50 hover:text-white"
                                    : "bg-cream border-warm-gray-200 text-gray-600 hover:border-crimson/40 hover:text-ink"
                              }`}
                            >
                              {cat.icon}
                              <span>{cat.label}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Step 2: Name & Email Row */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      <div>
                        <label
                          className={`block mb-1.5 text-[11px] font-bold uppercase tracking-wider ${
                            isPassionTheme ? "text-stone-400" : "text-gray-500"
                          }`}
                        >
                          Full Name *
                        </label>
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          required
                          minLength={2}
                          placeholder="Your name"
                          className={`block w-full px-3.5 py-2.5 border rounded-xl focus:outline-none transition-all text-xs sm:text-sm font-medium ${
                            isPassionTheme
                              ? "bg-black/35 border-white/10 text-white placeholder-stone-500 focus:border-amber-400 focus:ring-2 focus:ring-amber-400/15"
                              : "bg-cream border-warm-gray-200 text-ink placeholder-gray-400 focus:border-crimson focus:ring-2 focus:ring-crimson/10"
                          }`}
                        />
                      </div>

                      <div>
                        <label
                          className={`block mb-1.5 text-[11px] font-bold uppercase tracking-wider ${
                            isPassionTheme ? "text-stone-400" : "text-gray-500"
                          }`}
                        >
                          Your Email *
                        </label>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          required
                          placeholder="you@example.com"
                          className={`block w-full px-3.5 py-2.5 border rounded-xl focus:outline-none transition-all text-xs sm:text-sm font-medium ${
                            isPassionTheme
                              ? "bg-black/35 border-white/10 text-white placeholder-stone-500 focus:border-amber-400 focus:ring-2 focus:ring-amber-400/15"
                              : "bg-cream border-warm-gray-200 text-ink placeholder-gray-400 focus:border-crimson focus:ring-2 focus:ring-crimson/10"
                          }`}
                        />
                      </div>
                    </div>

                    {/* Step 3: Contextual Metadata (Subject + Timeline / Preferred Reply) */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      <div>
                        <label
                          className={`block mb-1.5 text-[11px] font-bold uppercase tracking-wider ${
                            isPassionTheme ? "text-stone-400" : "text-gray-500"
                          }`}
                        >
                          {inquiryTrack === "passion"
                            ? "Location / Handle (Optional)"
                            : "Company or Subject (Optional)"}
                        </label>
                        <input
                          type="text"
                          name="topic"
                          value={formData.topic}
                          onChange={handleChange}
                          placeholder={
                            inquiryTrack === "passion"
                              ? "e.g. Spiti Valley / @channel"
                              : "e.g. Dev Dossier SaaS build"
                          }
                          className={`block w-full px-3.5 py-2.5 border rounded-xl focus:outline-none transition-all text-xs sm:text-sm font-medium ${
                            isPassionTheme
                              ? "bg-black/35 border-white/10 text-white placeholder-stone-500 focus:border-amber-400 focus:ring-2 focus:ring-amber-400/15"
                              : "bg-cream border-warm-gray-200 text-ink placeholder-gray-400 focus:border-crimson focus:ring-2 focus:ring-crimson/10"
                          }`}
                        />
                      </div>

                      <div>
                        <label
                          className={`block mb-1.5 text-[11px] font-bold uppercase tracking-wider ${
                            isPassionTheme ? "text-stone-400" : "text-gray-500"
                          }`}
                        >
                          Preferred Reply
                        </label>
                        <div className="grid grid-cols-3 gap-1.5">
                          {REPLY_OPTIONS.map((opt) => {
                            const active = preferredReply === opt;
                            return (
                              <button
                                key={opt}
                                type="button"
                                onClick={() => setPreferredReply(opt)}
                                className={`py-2.5 px-2 rounded-xl border text-[10px] sm:text-[11px] font-semibold text-center transition-all cursor-pointer truncate ${
                                  active
                                    ? isPassionTheme
                                      ? "bg-amber-500/20 border-amber-400 text-amber-300"
                                      : "bg-crimson/10 border-crimson text-crimson font-bold"
                                    : isPassionTheme
                                      ? "bg-black/30 border-white/10 text-stone-400 hover:text-white"
                                      : "bg-cream border-warm-gray-200 text-gray-500 hover:text-ink"
                                }`}
                              >
                                {opt}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </div>

                    {/* Timeline pills (shown neatly when inquiry track is Profession) */}
                    {inquiryTrack === "profession" && (
                      <div>
                        <label
                          className={`block mb-1.5 text-[11px] font-bold uppercase tracking-wider ${
                            isPassionTheme ? "text-stone-400" : "text-gray-500"
                          }`}
                        >
                          Target Timeline
                        </label>
                        <div className="flex flex-wrap gap-1.5">
                          {TIMELINE_OPTIONS.map((opt) => {
                            const active = timeline === opt;
                            return (
                              <button
                                key={opt}
                                type="button"
                                onClick={() => setTimeline(opt)}
                                className={`px-3 py-1 rounded-full text-[10px] font-mono font-semibold border transition-all cursor-pointer ${
                                  active
                                    ? isPassionTheme
                                      ? "bg-white text-[#07100D] border-white"
                                      : "bg-ink text-white border-ink"
                                    : isPassionTheme
                                      ? "bg-black/25 border-white/10 text-stone-400 hover:text-white"
                                      : "bg-warm-gray-50 border-warm-gray-200 text-gray-500 hover:text-ink"
                                }`}
                              >
                                {opt}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    {/* Message Textarea + Live Counter */}
                    <div>
                      <div className="flex items-center justify-between mb-1.5">
                        <label
                          className={`text-[11px] font-bold uppercase tracking-wider ${
                            isPassionTheme ? "text-stone-400" : "text-gray-500"
                          }`}
                        >
                          Message *
                        </label>
                        <span
                          className={`text-[10px] font-mono ${
                            isPassionTheme ? "text-stone-500" : "text-gray-400"
                          }`}
                        >
                          {formData.message.length}/{MAX_MESSAGE_CHARS}
                        </span>
                      </div>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        minLength={5}
                        rows={4}
                        placeholder={activeCategoryObj.placeholder}
                        className={`block w-full px-3.5 py-2.5 border rounded-xl focus:outline-none transition-all text-xs sm:text-sm font-medium resize-none ${
                          isPassionTheme
                            ? "bg-black/35 border-white/10 text-white placeholder-stone-500 focus:border-amber-400 focus:ring-2 focus:ring-amber-400/15"
                            : "bg-cream border-warm-gray-200 text-ink placeholder-gray-400 focus:border-crimson focus:ring-2 focus:ring-crimson/10"
                        }`}
                      />
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className={`w-full py-3.5 font-bold text-xs sm:text-sm uppercase tracking-wider rounded-xl shadow-md transition-all active:scale-[0.99] flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer ${
                        inquiryTrack === "passion"
                          ? "bg-gradient-to-r from-amber-500 to-emerald-500 hover:brightness-110 text-[#07100D]"
                          : "bg-crimson hover:bg-crimson-dark text-white"
                      }`}
                      data-cursor-text="SEND"
                    >
                      <span>
                        {isSubmitting
                          ? "Sending Inquiry..."
                          : `Send ${activeTrackConfig.shortLabel} Inquiry`}
                      </span>
                      <FaArrowRight className="text-xs" />
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;
