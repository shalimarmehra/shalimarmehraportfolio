"use client";
import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import {
  FaGithub,
  FaAngleUp,
  FaMapMarkerAlt,
  FaHeart,
  FaGlobe,
  FaYoutube,
  FaCompass,
  FaWhatsapp,
} from "react-icons/fa";
import {
  IoLogoLinkedin,
  IoLogoYoutube,
  IoMdMail,
  IoMdCheckmark,
} from "react-icons/io";
import { FaSquareInstagram } from "react-icons/fa6";

const Footer = ({ viewState: propViewState }) => {
  const [internalViewState, setInternalViewState] = useState("profession");
  const [currentYear, setCurrentYear] = useState(2026);
  const [greeting, setGreeting] = useState("");
  const [emailCopied, setEmailCopied] = useState(false);
  const copyTimerRef = useRef(null);
  const pathname = usePathname();
  const router = useRouter();

  const viewState = propViewState ?? internalViewState;
  const isPassion = viewState === "passion";

  useEffect(() => {
    if (propViewState) return;
    const saved = localStorage.getItem("portfolioViewState");
    if (saved === "passion" || saved === "profession") {
      setInternalViewState(saved);
    }
    const handleViewChange = (e) => {
      const nextView = e.detail?.viewState ?? e.detail?.view ?? e.detail;
      if (nextView === "passion" || nextView === "profession") {
        setInternalViewState(nextView);
      }
    };
    window.addEventListener("portfolio-view-change", handleViewChange);
    return () =>
      window.removeEventListener("portfolio-view-change", handleViewChange);
  }, [propViewState]);

  useEffect(() => {
    const now = new Date();
    setCurrentYear(now.getFullYear());
    const hour = now.getHours();
    if (hour < 6) setGreeting("Burning the midnight oil? 🌙");
    else if (hour < 12) setGreeting("Good morning! ☕");
    else if (hour < 17) setGreeting("Good afternoon! ☀️");
    else if (hour < 21) setGreeting("Good evening! 🌆");
    else setGreeting("Night owl mode! 🦉");

    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  const handleScrollTo = (id) => {
    if (id === "top") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const element = document.getElementById(id);
    if (element) {
      const navOffset = document.getElementById("portfolio-toggle-container")
        ? 118
        : 76;
      const offsetPosition =
        element.getBoundingClientRect().top + window.scrollY - navOffset;
      window.scrollTo({ top: Math.max(0, offsetPosition), behavior: "smooth" });
      return;
    }

    if (pathname !== "/") {
      router.push(`/#${id}`);
    }
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard?.writeText("shalimarmehra@outlook.com");
      setEmailCopied(true);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(() => setEmailCopied(false), 2000);
    } catch (e) {}
  };

  const socials = [
    {
      icon: <FaGithub className="text-base" />,
      link: "https://github.com/shalimarmehra",
      label: "GitHub",
    },
    {
      icon: <IoLogoLinkedin className="text-base" />,
      link: "https://www.linkedin.com/in/shalimarmehra/",
      label: "LinkedIn",
    },
    {
      icon: <FaSquareInstagram className="text-base" />,
      link: "https://www.instagram.com/shalimarmehra/",
      label: "Instagram",
    },
    {
      icon: <IoLogoYoutube className="text-base" />,
      link: "https://youtube.com/@shalimarmehra",
      label: "YouTube",
    },
  ];

  const professionLinks = [
    { label: "Bio", id: "quick-bio", icon: null },
    { label: "Projects", id: "projects", icon: null },
    { label: "DevDossier", id: "devdossier", icon: null },
    { label: "Experience", id: "experience", icon: null },
    { label: "Skills", id: "skills", icon: null },
    { label: "About", id: "about", icon: null },
    { label: "Contact", id: "contact", icon: null },
  ];

  const passionLinks = [
    {
      label: "3D Atlas",
      id: "creative-overview",
      icon: <FaGlobe className="text-[10px]" />,
    },
    {
      label: "Videos",
      id: "creative-videos",
      icon: <FaYoutube className="text-[10px]" />,
    },
    {
      label: "Travel",
      id: "creative-hobbies",
      icon: <FaCompass className="text-[10px]" />,
    },
    {
      label: "Contact",
      id: "contact",
      icon: <IoMdMail className="text-[10px]" />,
    },
  ];

  const navLinks = isPassion ? passionLinks : professionLinks;

  return (
    <footer
      className={`text-white relative overflow-hidden transition-colors duration-150 ease-out ${
        isPassion ? "bg-[#040A08]" : "bg-[#111114]"
      }`}
    >
      {/* Top Horizon Accent Line */}
      <div
        className={`h-px w-full bg-gradient-to-r from-transparent to-transparent ${
          isPassion ? "via-amber-500/70" : "via-crimson opacity-60"
        }`}
      />

      {/* Distinct Mode Background Pattern */}
      {isPassion ? (
        <>
          <div className="absolute inset-0 bg-topo-contours opacity-50 pointer-events-none" />
          <div className="absolute -bottom-32 left-1/2 -translate-x-1/2 w-[700px] h-[280px] rounded-full bg-emerald-500/10 blur-[130px] pointer-events-none" />
        </>
      ) : (
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-[0.06] pointer-events-none"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(255,255,255,0.2) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.2) 1px, transparent 1px)",
            backgroundSize: "64px 64px",
          }}
        />
      )}

      {/* Large background watermark */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden">
        <span className="font-serif font-bold text-[12vw] text-white/[0.025] whitespace-nowrap tracking-tight">
          {isPassion ? "KEEP EXPLORING" : "SHALIMAR MEHRA"}
        </span>
      </div>

      <div className="relative w-[90%] mx-auto pt-12 pb-8">
        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10 mb-10 sm:mb-12">
          {/* Col 1+2 — Brand block */}
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center gap-3">
              <div className="shrink-0 flex items-center justify-center">
                <Image
                  src="/logo-light.png"
                  alt="SM Monogram"
                  width={48}
                  height={26}
                  className="w-10 sm:w-12 h-auto object-contain"
                />
              </div>
              <div>
                <p className="font-serif font-bold text-lg text-white leading-none">
                  Shalimar Mehra
                </p>
                <p className="text-[10px] text-white/45 uppercase tracking-widest font-medium mt-1">
                  {isPassion
                    ? "Traveler · Videographer · Visual Storyteller"
                    : "Full-Stack Developer · Founder @ DevDossier"}
                </p>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-white/55 leading-relaxed max-w-sm">
              {isPassion
                ? "Field dispatches beyond the terminal — exploring high-altitude trails, cinematic frames, and visual travel stories."
                : "Building high-performance digital architectures and refined interfaces at the intersection of engineering and AI."}
            </p>

            <div className="flex items-center gap-2 text-white/45 text-xs font-medium font-mono">
              <FaMapMarkerAlt
                className={`${isPassion ? "text-amber-400" : "text-crimson"} shrink-0`}
              />
              <span>
                {isPassion
                  ? "Basecamp: 28.6139° N, 77.2090° E · New Delhi"
                  : "New Delhi, India"}
              </span>
            </div>

            {/* Availability Status */}
            <div className="flex items-center gap-2 text-xs font-medium">
              <span
                className={`w-2 h-2 rounded-full animate-pulse ${
                  isPassion
                    ? "bg-amber-400 shadow-[0_0_8px_rgba(245,158,11,0.6)]"
                    : "bg-emerald-500 shadow-[0_0_6px_rgba(16,185,129,0.6)]"
                }`}
              />
              <span
                className={
                  isPassion ? "text-amber-300/90" : "text-emerald-400/85"
                }
              >
                {isPassion
                  ? "Day 1 · Starting Fresh from New Delhi"
                  : "Available for Projects"}
              </span>
            </div>

            {/* Time Greeting */}
            {greeting && (
              <p className="text-white/30 text-xs font-medium">{greeting}</p>
            )}

            {/* Social icon row */}
            <div className="flex items-center gap-2">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className={`w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/55 transition-all duration-200 ${
                    isPassion
                      ? "hover:text-[#040A08] hover:bg-amber-400 hover:border-amber-400"
                      : "hover:text-white hover:bg-crimson hover:border-crimson"
                  }`}
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Col 3 — Quick links */}
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/35 mb-5">
              {isPassion ? "Expedition Log" : "Studio Index"}
            </p>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => handleScrollTo(link.id)}
                    className="flex items-center gap-2 text-white/55 hover:text-white text-sm font-medium transition-colors duration-200 group"
                  >
                    {link.icon && (
                      <span
                        className={
                          isPassion ? "text-amber-400" : "text-crimson"
                        }
                      >
                        {link.icon}
                      </span>
                    )}
                    <span className="group-hover:translate-x-0.5 transition-transform duration-200">
                      {link.label}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4 — Contact / Connect */}
          <div>
            {!isPassion ? (
              <>
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/35 mb-5">
                  Let&apos;s Talk
                </p>
                <div className="space-y-4">
                  <button
                    onClick={copyEmail}
                    title="Click to copy email"
                    className="flex items-start gap-2.5 group text-left"
                  >
                    {emailCopied ? (
                      <IoMdCheckmark className="text-emerald-400 mt-0.5 shrink-0" />
                    ) : (
                      <IoMdMail className="text-crimson mt-0.5 shrink-0" />
                    )}
                    <span className="text-sm text-white/55 group-hover:text-white transition-colors break-all">
                      {emailCopied
                        ? "Copied to clipboard!"
                        : "shalimarmehra@outlook.com"}
                    </span>
                  </button>
                  <a
                    href="https://wa.me/919560362339"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-2.5 group"
                  >
                    <FaWhatsapp className="text-emerald-400 mt-0.5 shrink-0 text-base" />
                    <span className="text-sm text-white/55 group-hover:text-white transition-colors">
                      +91 95603 62339 (WhatsApp Only)
                    </span>
                  </a>
                  <div className="pt-2">
                    <a
                      href="/resume-protected.pdf"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-crimson hover:bg-crimson/80 text-white text-xs font-bold uppercase tracking-widest px-5 py-2.5 rounded-full transition-all duration-200 shadow-md shadow-crimson/20"
                    >
                      Download CV
                    </a>
                  </div>
                </div>
              </>
            ) : (
              <>
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/35 mb-5">
                  Field Dispatch
                </p>
                <div className="space-y-3.5">
                  <p className="text-sm text-white/55 leading-relaxed">
                    Up for a road trip, travel film, photo expedition, or
                    outdoor creative story? Drop a signal.
                  </p>
                  <button
                    onClick={copyEmail}
                    title="Click to copy"
                    className="flex items-center gap-2 text-amber-400 hover:text-white text-sm font-medium transition-colors"
                  >
                    {emailCopied ? (
                      <IoMdCheckmark className="text-emerald-400 shrink-0" />
                    ) : (
                      <IoMdMail className="shrink-0" />
                    )}
                    <span className="break-all">
                      {emailCopied
                        ? "Copied to clipboard!"
                        : "shalimarmehra@outlook.com"}
                    </span>
                  </button>
                  <a
                    href="https://wa.me/919560362339"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-emerald-300/85 hover:text-white text-sm font-medium transition-colors"
                  >
                    <FaWhatsapp className="text-emerald-400 shrink-0 text-base" />
                    <span>+91 95603 62339 (WhatsApp Only)</span>
                  </a>
                  <div className="pt-1">
                    <a
                      href="https://youtube.com/@shalimarmehra"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 border border-amber-500/30 hover:border-amber-400 bg-amber-500/10 text-amber-300 hover:text-white text-xs font-bold uppercase tracking-widest px-5 py-2.5 rounded-full transition-all duration-200"
                    >
                      Watch Vlogs →
                    </a>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-white/[0.08] mb-8" />

        {/* Bottom Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[11px] text-white/35 font-medium">
            © {currentYear} Shalimar Mehra — All rights reserved.
          </p>

          <p className="text-[10px] text-white/25 uppercase tracking-widest font-medium flex items-center gap-1.5">
            {isPassion ? (
              <>
                Explored with{" "}
                <FaCompass className="text-amber-400 animate-pulse" /> across
                horizons
              </>
            ) : (
              <>
                Crafted with <FaHeart className="text-crimson animate-pulse" />{" "}
                using Next.js & Tailwind
              </>
            )}
          </p>

          <button
            onClick={() => handleScrollTo("top")}
            className="flex items-center gap-2 text-white/35 hover:text-white text-xs font-medium transition-colors group"
          >
            <span>Back to top</span>
            <span
              className={`w-7 h-7 bg-white/5 border border-white/10 rounded-full flex items-center justify-center transition-all ${
                isPassion
                  ? "group-hover:bg-amber-500 group-hover:text-[#040A08] group-hover:border-amber-400"
                  : "group-hover:bg-crimson group-hover:border-crimson"
              }`}
            >
              <FaAngleUp className="text-xs" />
            </span>
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
