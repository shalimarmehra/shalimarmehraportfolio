"use client";
import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { BsBriefcaseFill } from "react-icons/bs";
import {
  FaCompass,
  FaArrowRight,
  FaCode,
  FaYoutube,
  FaExchangeAlt,
} from "react-icons/fa";

const PASSION_PREVIEW_IMG =
  "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=300&q=80";

export default function PersonaCenterChooser({
  initialPersona = "profession",
  stage = "choosing",
  onSelect,
}) {
  const [previewSide, setPreviewSide] = useState(
    initialPersona === "passion" ? "passion" : "profession",
  );
  // Real-time touch scrub offset (-1..1 around center or 0..100 slider position)
  const [isDraggingPill, setIsDraggingPill] = useState(false);
  const [sliderPct, setSliderPct] = useState(
    initialPersona === "passion" ? 100 : 0,
  );
  const [passionThumbSrc, setPassionThumbSrc] = useState(PASSION_PREVIEW_IMG);

  const centerPillRef = useRef(null);
  const touchStartRef = useRef(null);
  const sliderPctRef = useRef(initialPersona === "passion" ? 100 : 0);
  const lastPreviewRef = useRef(previewSide);

  const choosing = stage === "choosing";
  const isPassionPreview = previewSide === "passion";

  // Keep slider resting synced when previewSide flips cleanly via hover/tap/keys
  useEffect(() => {
    if (!isDraggingPill) {
      setSliderPct(previewSide === "passion" ? 100 : 0);
    }
    lastPreviewRef.current = previewSide;
  }, [previewSide, isDraggingPill]);

  // Lock background scroll cleanly while user chooses at center stage
  useEffect(() => {
    if (!choosing) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow || "";
    };
  }, [choosing]);

  const pulseHaptic = () => {
    try {
      if (typeof navigator !== "undefined" && navigator.vibrate) {
        navigator.vibrate(8);
      }
    } catch {
      // Ignore unsupported environments
    }
  };

  const handleChoose = (mode) => {
    if (!choosing || !onSelect) return;
    setPreviewSide(mode);
    setIsDraggingPill(false);
    setSliderPct(mode === "passion" ? 100 : 0);
    pulseHaptic();

    const rect = centerPillRef.current
      ? centerPillRef.current.getBoundingClientRect()
      : null;
    onSelect(mode, rect);
  };

  // Interactive Touch Scrub / Swipe on Mobile (Pill + Stage)
  const handleTouchStart = (e) => {
    if (!choosing || !e.touches?.[0]) return;
    const t = e.touches[0];
    const pillRect = centerPillRef.current
      ? centerPillRef.current.getBoundingClientRect()
      : null;
    const startedInsidePill = Boolean(
      pillRect &&
        t.clientX >= pillRect.left &&
        t.clientX <= pillRect.right &&
        t.clientY >= pillRect.top &&
        t.clientY <= pillRect.bottom,
    );

    touchStartRef.current = {
      x: t.clientX,
      y: t.clientY,
      startSide: previewSide,
      insidePill: startedInsidePill,
      moved: false,
    };
  };

  const handleTouchMove = (e) => {
    if (!choosing || !touchStartRef.current || !e.touches?.[0]) return;
    const t = e.touches[0];
    const dx = t.clientX - touchStartRef.current.x;
    const dy = t.clientY - touchStartRef.current.y;

    // Only capture intentional horizontal gestures so vertical scrolling remains natural
    if (!touchStartRef.current.moved && Math.abs(dx) < 10) return;
    if (!touchStartRef.current.moved && Math.abs(dy) > Math.abs(dx)) {
      touchStartRef.current = null;
      return;
    }

    touchStartRef.current.moved = true;
    setIsDraggingPill(true);

    const trackWidth = centerPillRef.current
      ? centerPillRef.current.offsetWidth * 0.5
      : 140;
    const basePct = touchStartRef.current.startSide === "passion" ? 100 : 0;
    const nextPct = Math.max(
      0,
      Math.min(100, basePct + (dx / Math.max(trackWidth, 90)) * 100),
    );
    sliderPctRef.current = nextPct;
    setSliderPct(nextPct);

    const crossed = nextPct >= 50 ? "passion" : "profession";
    if (crossed !== lastPreviewRef.current) {
      lastPreviewRef.current = crossed;
      setPreviewSide(crossed);
      pulseHaptic();
    }
  };

  const handleTouchEnd = () => {
    if (!choosing || !touchStartRef.current) return;
    const wasMoved = touchStartRef.current.moved;
    touchStartRef.current = null;
    setIsDraggingPill(false);

    if (wasMoved) {
      const target = sliderPctRef.current >= 50 ? "passion" : "profession";
      sliderPctRef.current = target === "passion" ? 100 : 0;
      setPreviewSide(target);
      setSliderPct(sliderPctRef.current);
    }
  };

  const handleKeyDown = (e) => {
    if (!choosing) return;
    if (e.key === "ArrowRight") {
      e.preventDefault();
      setPreviewSide("passion");
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      setPreviewSide("profession");
    } else if (e.key === "Enter") {
      e.preventDefault();
      handleChoose(previewSide);
    }
  };

  return (
    <>
      {/* Adaptive Backdrop Curtain (Blueprint Ivory vs Topographic Obsidian) */}
      <div
        aria-hidden={!choosing}
        className={`fixed inset-0 z-[9950] transition-all duration-500 ease-out overflow-hidden ${
          choosing
            ? isPassionPreview
              ? "opacity-100 bg-[#07100D]/95 backdrop-blur-2xl"
              : "opacity-100 bg-[#FAF8F5]/95 backdrop-blur-2xl"
            : "opacity-0 pointer-events-none backdrop-blur-none"
        }`}
      >
        {/* Dynamic Pattern Layer */}
        <div
          className={`pointer-events-none absolute inset-0 transition-opacity duration-500 ${
            choosing
              ? isPassionPreview
                ? "bg-topo-contours opacity-75"
                : "bg-arch-grid opacity-75"
              : "opacity-0"
          }`}
        />

        {/* Dynamic Radial Spotlight Aura */}
        <div
          className={`pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[320px] sm:w-[560px] h-[320px] sm:h-[560px] rounded-full blur-[120px] transition-colors duration-500 ${
            isPassionPreview ? "bg-amber-500/20" : "bg-crimson/15"
          }`}
        />
      </div>

      {/* Centered Interactive Switcher Stage */}
      {choosing && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Choose Profession or Passion View"
          onKeyDown={handleKeyDown}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          className="fixed inset-0 z-[9960] flex flex-col items-center justify-center px-4 py-5 sm:py-8 overflow-y-auto select-none animate-fade-in touch-pan-y"
        >
          {/* Compact Top Live Coordinate Tag */}
          <div
            className={`mb-4 inline-flex items-center gap-2 px-3 py-1 rounded-full border text-[9px] sm:text-[10px] font-mono uppercase tracking-[0.2em] transition-colors duration-300 ${
              isPassionPreview
                ? "bg-white/[0.06] border-amber-400/25 text-amber-300"
                : "bg-white/80 border-warm-gray-200/90 text-gray-500 shadow-2xs"
            }`}
          >
            <span
              className={`w-1.5 h-1.5 rounded-full animate-pulse ${
                isPassionPreview ? "bg-amber-400" : "bg-emerald-500"
              }`}
            />
            <span>
              {isPassionPreview
                ? "28.61° N · Creative Horizon"
                : "Full-Stack · AI Systems"}
            </span>
          </div>

          {/* Editorial Prompt Heading */}
          <div className="flex flex-col items-center text-center mb-5 sm:mb-6 max-w-md">
            <Image
              src={isPassionPreview ? "/logo-light.png" : "/logo-dark.png"}
              alt="Shalimar Mehra"
              width={44}
              height={24}
              priority
              className="w-8 sm:w-10 h-auto object-contain mb-2.5 transition-all duration-300"
            />
            <h2
              className={`font-serif text-[26px] xs:text-3xl sm:text-4xl font-bold tracking-tight leading-tight transition-colors duration-300 ${
                isPassionPreview ? "text-white" : "text-ink"
              }`}
            >
              Two Sides.{" "}
              <span
                className={`italic transition-colors duration-300 ${
                  isPassionPreview ? "text-amber-400" : "text-crimson"
                }`}
              >
                Pick Yours.
              </span>
            </h2>
            <p
              className={`text-[11.5px] sm:text-sm mt-1.5 transition-colors duration-300 max-w-xs sm:max-w-sm ${
                isPassionPreview ? "text-stone-300" : "text-gray-600"
              }`}
            >
              {isPassionPreview
                ? "Stories, cinema reels, 3D globe routes & travel journal."
                : "Shipped systems, DevDossier builds, AI & engineering CV."}
            </p>
          </div>

          {/* CENTERED TACTILE PROFESSION | PASSION SWITCHER PILL */}
          <div
            ref={centerPillRef}
            role="tablist"
            aria-label="Select Portfolio Mode"
            className={`relative flex items-center w-[280px] xs:w-[324px] sm:w-[372px] p-1.5 rounded-full border backdrop-blur-2xl transition-colors duration-300 shadow-[0_24px_60px_rgba(0,0,0,0.24)] ${
              isPassionPreview
                ? "bg-[#0D1A16]/95 border-amber-500/40 shadow-[0_20px_50px_rgba(0,0,0,0.6),0_0_32px_rgba(245,158,11,0.18)]"
                : "bg-white/95 border-warm-gray-200 shadow-[0_24px_60px_rgba(26,26,26,0.14)]"
            }`}
          >
            {/* Active Liquid Gradient Slider Capsule (tracks real touch scrub!) */}
            <div
              className={`absolute top-1.5 bottom-1.5 left-1.5 w-[calc(50%-6px)] rounded-full ${
                isDraggingPill
                  ? "transition-none"
                  : "transition-transform duration-300 ease-out"
              } ${
                isPassionPreview
                  ? "bg-gradient-to-r from-amber-500 to-emerald-500 shadow-[0_4px_18px_rgba(245,158,11,0.45)]"
                  : "bg-gradient-to-r from-crimson to-crimson-dark shadow-[0_4px_18px_rgba(var(--accent-primary-rgb),0.4)]"
              }`}
              style={{
                transform: `translate3d(${sliderPct}%, 0, 0)`,
              }}
            />

            {/* Profession Tab */}
            <button
              type="button"
              role="tab"
              aria-selected={!isPassionPreview}
              onMouseEnter={() => setPreviewSide("profession")}
              onFocus={() => setPreviewSide("profession")}
              onClick={() => handleChoose("profession")}
              className={`relative z-10 flex-1 flex items-center justify-center gap-2 py-2.5 sm:py-3 rounded-full text-xs sm:text-sm font-sans font-bold uppercase tracking-wider transition-colors duration-200 cursor-pointer active:scale-95 ${
                !isPassionPreview
                  ? "text-white"
                  : "text-stone-400 hover:text-white"
              }`}
              data-cursor-text="WORK"
            >
              <BsBriefcaseFill className="text-xs sm:text-sm shrink-0" />
              <span>Profession</span>
            </button>

            {/* Passion Tab */}
            <button
              type="button"
              role="tab"
              aria-selected={isPassionPreview}
              onMouseEnter={() => setPreviewSide("passion")}
              onFocus={() => setPreviewSide("passion")}
              onClick={() => handleChoose("passion")}
              className={`relative z-10 flex-1 flex items-center justify-center gap-2 py-2.5 sm:py-3 rounded-full text-xs sm:text-sm font-sans font-bold uppercase tracking-wider transition-colors duration-200 cursor-pointer active:scale-95 ${
                isPassionPreview
                  ? "text-[#07100D]"
                  : "text-gray-500 hover:text-ink"
              }`}
              data-cursor-text="LIFE"
            >
              <FaCompass className="text-xs sm:text-sm shrink-0" />
              <span>Passion</span>
            </button>
          </div>

          {/* Mobile Quick Atmosphere Peek Toggle + Primary Launch Cue */}
          <div className="mt-3 flex items-center gap-2 md:hidden">
            <button
              type="button"
              onClick={() => {
                const next = isPassionPreview ? "profession" : "passion";
                setPreviewSide(next);
                pulseHaptic();
              }}
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-[10px] font-mono font-semibold uppercase tracking-wider cursor-pointer transition-all active:scale-95 ${
                isPassionPreview
                  ? "bg-white/[0.08] border-white/15 text-stone-200"
                  : "bg-white/90 border-warm-gray-200 text-gray-700 shadow-2xs"
              }`}
            >
              <FaExchangeAlt className="text-[9px]" />
              <span>
                Peek {isPassionPreview ? "Profession" : "Passion"}
              </span>
            </button>
          </div>

          {/* Rich Interactive Thumbnail Preview Cards (Both Worlds Visualized) */}
          <div className="mt-4 sm:mt-5 grid grid-cols-1 xs:grid-cols-2 gap-2.5 sm:gap-3 w-full max-w-[380px] sm:max-w-[490px]">
            {/* Card 1: Profession Preview */}
            <button
              type="button"
              onMouseEnter={() => setPreviewSide("profession")}
              onClick={() => handleChoose("profession")}
              className={`group rounded-2xl p-2.5 sm:p-3 text-left border transition-all duration-300 cursor-pointer active:scale-[0.98] flex items-center gap-3 ${
                !isPassionPreview
                  ? "bg-white border-crimson/45 shadow-[0_14px_30px_-10px_rgba(198,40,40,0.2)]"
                  : "bg-white/[0.05] border-white/10 hover:border-white/25"
              }`}
            >
              <div className="relative w-11 h-11 sm:w-12 sm:h-12 rounded-xl overflow-hidden bg-warm-gray-100 shrink-0">
                <Image
                  src="/project1b.jpg"
                  alt="Dev Dossier Engineering Preview"
                  fill
                  sizes="56px"
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-1">
                  <span
                    className={`inline-flex items-center gap-1 text-[9px] font-mono font-bold uppercase tracking-wider ${
                      !isPassionPreview ? "text-crimson" : "text-stone-300"
                    }`}
                  >
                    <FaCode className="text-[8px]" />
                    Profession
                  </span>
                  <FaArrowRight
                    className={`text-[9px] transition-transform group-hover:translate-x-0.5 ${
                      !isPassionPreview ? "text-crimson" : "text-stone-400"
                    }`}
                  />
                </div>
                <p
                  className={`font-serif text-xs sm:text-sm font-bold truncate mt-0.5 ${
                    !isPassionPreview ? "text-ink" : "text-white"
                  }`}
                >
                  Work &amp; Builds
                </p>
                <p
                  className={`text-[10px] truncate ${
                    !isPassionPreview ? "text-gray-500" : "text-stone-400"
                  }`}
                >
                  Projects · DevDossier · CV
                </p>
              </div>
            </button>

            {/* Card 2: Passion Preview */}
            <button
              type="button"
              onMouseEnter={() => setPreviewSide("passion")}
              onClick={() => handleChoose("passion")}
              className={`group rounded-2xl p-2.5 sm:p-3 text-left border transition-all duration-300 cursor-pointer active:scale-[0.98] flex items-center gap-3 ${
                isPassionPreview
                  ? "bg-[#0D1A16] border-amber-400/55 shadow-[0_14px_30px_-10px_rgba(245,158,11,0.25)]"
                  : "bg-white/75 border-warm-gray-200/90 hover:border-warm-gray-300"
              }`}
            >
              <div className="relative w-11 h-11 sm:w-12 sm:h-12 rounded-xl overflow-hidden bg-[#0E1A16] shrink-0">
                <Image
                  src={passionThumbSrc}
                  alt="Himalayan Expedition Preview"
                  fill
                  sizes="56px"
                  onError={() => setPassionThumbSrc("/about-bg.png")}
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-1">
                  <span
                    className={`inline-flex items-center gap-1 text-[9px] font-mono font-bold uppercase tracking-wider ${
                      isPassionPreview ? "text-amber-400" : "text-gray-600"
                    }`}
                  >
                    <FaYoutube className="text-[9px]" />
                    Passion
                  </span>
                  <FaArrowRight
                    className={`text-[9px] transition-transform group-hover:translate-x-0.5 ${
                      isPassionPreview ? "text-amber-400" : "text-gray-500"
                    }`}
                  />
                </div>
                <p
                  className={`font-serif text-xs sm:text-sm font-bold truncate mt-0.5 ${
                    isPassionPreview ? "text-white" : "text-ink"
                  }`}
                >
                  Creator &amp; Atlas
                </p>
                <p
                  className={`text-[10px] truncate ${
                    isPassionPreview ? "text-stone-300" : "text-gray-500"
                  }`}
                >
                  YouTube · 3D Globe · Reels
                </p>
              </div>
            </button>
          </div>

          {/* Subtle Hint Line */}
          <p
            className={`mt-4 text-[9.5px] sm:text-[10px] font-mono uppercase tracking-[0.16em] text-center transition-colors duration-300 ${
              isPassionPreview ? "text-stone-500" : "text-gray-400"
            }`}
          >
            <span className="md:hidden">
              Swipe horizontally to preview &middot; Tap any option to launch
            </span>
            <span className="hidden md:inline">
              Hover to preview &middot; Arrow keys or click to dock &amp; explore
            </span>
          </p>
        </div>
      )}
    </>
  );
}
