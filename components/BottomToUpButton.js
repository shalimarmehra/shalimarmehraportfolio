"use client";
import React, { useState, useEffect, useRef, useCallback } from "react";
import { FaArrowUp, FaCompass } from "react-icons/fa";
import gsap from "gsap";

const SCROLL_THRESHOLD = 280;
const PROGRESS_RADIUS = 20;
const PROGRESS_CIRCUMFERENCE = 2 * Math.PI * PROGRESS_RADIUS;

const BottomToUpButton = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [viewState, setViewState] = useState("profession");
  const buttonRef = useRef(null);
  const wasVisible = useRef(false);

  const isPassion = viewState === "passion";

  // Synchronize with Profession / Passion persona changes
  useEffect(() => {
    const syncPersona = () => {
      const domPersona = document.documentElement.dataset.persona;
      const savedPersona = localStorage.getItem("portfolioViewState");
      const active =
        domPersona === "passion" || domPersona === "profession"
          ? domPersona
          : savedPersona === "passion"
            ? "passion"
            : "profession";
      setViewState(active);
    };

    syncPersona();

    const handleViewChange = (e) => {
      const nextView = e.detail?.viewState ?? e.detail?.view ?? e.detail;
      if (nextView === "passion" || nextView === "profession") {
        setViewState(nextView);
      }
    };

    window.addEventListener("portfolio-view-change", handleViewChange);
    return () =>
      window.removeEventListener("portfolio-view-change", handleViewChange);
  }, []);

  // rAF-paced scroll listener
  const measureScroll = useCallback(() => {
    const scrollTop = window.scrollY;
    const docHeight =
      document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? Math.min(scrollTop / docHeight, 1) : 0;

    setScrollProgress(progress);
    setIsVisible(scrollTop > SCROLL_THRESHOLD);
  }, []);

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        measureScroll();
        ticking = false;
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    const rafId = requestAnimationFrame(measureScroll);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
    };
  }, [measureScroll, viewState]);

  // GSAP entrance/exit animations (respecting reduced motion)
  useEffect(() => {
    if (!buttonRef.current) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (reducedMotion) {
      gsap.set(buttonRef.current, {
        opacity: isVisible ? 1 : 0,
        y: 0,
        scale: 1,
      });
      wasVisible.current = isVisible;
      return;
    }

    if (!wasVisible.current && !isVisible) {
      gsap.set(buttonRef.current, { opacity: 0, y: 16, scale: 0.72 });
    }

    if (isVisible && !wasVisible.current) {
      gsap.fromTo(
        buttonRef.current,
        { opacity: 0, y: 20, scale: 0.72 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.42,
          ease: "back.out(1.7)",
        },
      );
    } else if (!isVisible && wasVisible.current) {
      gsap.to(buttonRef.current, {
        opacity: 0,
        y: 16,
        scale: 0.72,
        duration: 0.25,
        ease: "power2.in",
      });
    }

    wasVisible.current = isVisible;
  }, [isVisible]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      scrollToTop();
    }
  };

  const scrollPct = Math.round(scrollProgress * 100);
  const strokeDashoffset =
    PROGRESS_CIRCUMFERENCE - scrollProgress * PROGRESS_CIRCUMFERENCE;

  return (
    <div
      ref={buttonRef}
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40"
      style={{ pointerEvents: isVisible ? "auto" : "none" }}
    >
      <button
        type="button"
        onClick={scrollToTop}
        onKeyDown={handleKeyDown}
        data-cursor-text={isPassion ? "ASCEND" : "TOP"}
        aria-label={`Scroll back to top (${scrollPct}% read)`}
        tabIndex={isVisible ? 0 : -1}
        className={`relative flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 rounded-full backdrop-blur-xl border transition-all duration-300 hover:-translate-y-1 active:scale-95 focus-visible:outline-none focus-visible:ring-2 group cursor-pointer ${
          isPassion
            ? "bg-[#0D1A16]/90 border-amber-500/35 text-amber-300 shadow-[0_10px_30px_rgba(0,0,0,0.6),0_0_20px_rgba(245,158,11,0.14)] hover:border-amber-400 hover:bg-[#12241E] hover:text-amber-200 hover:shadow-[0_14px_34px_rgba(245,158,11,0.28)] focus-visible:ring-amber-400"
            : "bg-white/95 border-warm-gray-200/90 text-ink shadow-[0_10px_28px_rgba(26,26,26,0.12)] hover:border-crimson hover:text-crimson hover:shadow-[0_14px_32px_rgba(var(--accent-primary-rgb),0.22)] focus-visible:ring-crimson"
        }`}
      >
        {/* Left-Anchored Hover Telemetry Pill (Desktop/Tablet sm+) */}
        <span
          aria-hidden="true"
          className={`hidden sm:inline-flex items-center gap-1.5 absolute right-full mr-2.5 px-2.5 py-1 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider whitespace-nowrap border shadow-lg opacity-0 translate-x-1.5 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 pointer-events-none ${
            isPassion
              ? "bg-[#0D1A16]/95 border-amber-400/35 text-amber-300"
              : "bg-ink text-white border-ink/80"
          }`}
        >
          {isPassion && <FaCompass className="text-[9px] text-amber-400" />}
          <span>{isPassion ? "Base" : "Top"}</span>
          <span
            className={
              isPassion ? "text-emerald-400" : "text-crimson-light"
            }
          >
            {scrollPct}%
          </span>
        </span>

        {/* Circular Scroll Progress Track + Active Ring */}
        <svg
          className="absolute inset-0 w-full h-full -rotate-90 pointer-events-none"
          viewBox="0 0 48 48"
          aria-hidden="true"
        >
          {isPassion && (
            <defs>
              <linearGradient
                id="passionScrollGradient"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#F59E0B" />
                <stop offset="100%" stopColor="#10B981" />
              </linearGradient>
            </defs>
          )}

          {/* Background Ring Track */}
          <circle
            cx="24"
            cy="24"
            r={PROGRESS_RADIUS}
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className={
              isPassion ? "text-white/10" : "text-warm-gray-200/80"
            }
          />

          {/* Progress Arc */}
          <circle
            cx="24"
            cy="24"
            r={PROGRESS_RADIUS}
            fill="none"
            stroke={isPassion ? "url(#passionScrollGradient)" : "currentColor"}
            strokeWidth="2.25"
            strokeLinecap="round"
            strokeDasharray={PROGRESS_CIRCUMFERENCE}
            strokeDashoffset={strokeDashoffset}
            className={`transition-[stroke-dashoffset] duration-150 ease-out ${
              isPassion ? "opacity-90 group-hover:opacity-100" : "text-crimson opacity-85 group-hover:opacity-100"
            }`}
          />
        </svg>

        {/* Center Interactive Arrow + Hover Micro Percentage Swap on Small Screens */}
        <FaArrowUp className="w-3.5 h-3.5 sm:w-4 sm:h-4 transition-transform duration-300 group-hover:-translate-y-0.5" />
      </button>
    </div>
  );
};

export default BottomToUpButton;
