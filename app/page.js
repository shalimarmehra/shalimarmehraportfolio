"use client";
import Footer from "@/components/Footer";
import NavBar from "@/components/NavBar";
import { useState, useEffect, useCallback } from "react";
import PreLoader from "@/components/PreLoader";
import PassionAndProfessionToggle from "@/components/PassionAndProfessionToggle";

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);
  const [viewState, setViewState] = useState("profession");

  const handlePreloaderComplete = useCallback(() => {
    setIsLoading(false);
  }, []);

  // Keep footer & watermark parallax in sync with the passion/profession toggle,
  // and skip preloader when arriving via a direct section hash (e.g. from /contact).
  useEffect(() => {
    const saved = localStorage.getItem("portfolioViewState");
    if (saved === "passion" || saved === "profession") {
      setViewState(saved);
    }

    if (window.location.hash) {
      setIsLoading(false);
    }

    const handleViewChange = (e) => {
      const nextView = e.detail && e.detail.view ? e.detail.view : e.detail;
      if (nextView === "passion" || nextView === "profession") {
        setViewState(nextView);
      }
    };
    window.addEventListener("portfolio-view-change", handleViewChange);
    return () =>
      window.removeEventListener("portfolio-view-change", handleViewChange);
  }, []);

  // Scroll to hash target once main content is mounted
  useEffect(() => {
    if (isLoading || !window.location.hash) return;
    const id = window.location.hash.slice(1);
    const timer = setTimeout(() => {
      const el = document.getElementById(id);
      if (el) {
        const offset = document.getElementById("portfolio-toggle-container")
          ? 124
          : 76;
        const top =
          el.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: "smooth" });
      }
    }, 100);
    return () => clearTimeout(timer);
  }, [isLoading, viewState]);

  useEffect(() => {
    if (isLoading) return;

    let ctx;
    let cancelled = false;

    const initParallax = async () => {
      try {
        const { default: gsap } = await import("gsap");
        const { ScrollTrigger } = await import("gsap/dist/ScrollTrigger");
        if (cancelled) return;

        gsap.registerPlugin(ScrollTrigger);

        ctx = gsap.context(() => {
          const watermarks = gsap.utils.toArray(".scroll-watermark");

          watermarks.forEach((watermark) => {
            const speed = parseFloat(
              watermark.getAttribute("data-speed") || "-0.15",
            );

            gsap.fromTo(
              watermark,
              { y: 0 },
              {
                yPercent: speed * 100,
                ease: "none",
                scrollTrigger: {
                  trigger: watermark.parentElement,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: true,
                },
              },
            );
          });
        });

        ScrollTrigger.refresh();
      } catch (err) {
        console.error("GSAP ScrollTrigger loading failed:", err);
      }
    };

    const rafId = requestAnimationFrame(() => {
      initParallax();
    });

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
      if (ctx) {
        ctx.revert();
      }
    };
  }, [isLoading, viewState]);

  return (
    <div
      className={`z-0 min-h-screen transition-colors duration-700 ${
        viewState === "passion"
          ? "bg-[#080F0D] text-stone-100"
          : "bg-cream text-ink"
      }`}
    >
      {isLoading ? (
        <PreLoader onComplete={handlePreloaderComplete} />
      ) : (
        <>
          <NavBar />
          <div className="pt-[72px] sm:pt-[76px]">
            <PassionAndProfessionToggle />
            <Footer viewState={viewState} />
          </div>
        </>
      )}
    </div>
  );
}
