"use client";
import Footer from "@/components/Footer";
import NavBar from "@/components/NavBar";
import { useState, useEffect, useCallback, useRef } from "react";
import { flushSync } from "react-dom";
import PreLoader from "@/components/PreLoader";
import PassionAndProfessionToggle from "@/components/PassionAndProfessionToggle";

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);
  const [viewState, setViewState] = useState("profession");
  const viewStateRef = useRef("profession");
  const activeVtRef = useRef(null);

  const handlePreloaderComplete = useCallback(() => {
    setIsLoading(false);
  }, []);

  const switchView = useCallback((nextView) => {
    if (
      (nextView !== "passion" && nextView !== "profession") ||
      nextView === viewStateRef.current
    ) {
      return;
    }

    const commitUpdate = () => {
      viewStateRef.current = nextView;
      document.documentElement.dataset.persona = nextView;
      localStorage.setItem("portfolioViewState", nextView);
      setViewState(nextView);
      window.dispatchEvent(
        new CustomEvent("portfolio-view-change", { detail: nextView }),
      );
    };

    if (
      typeof document !== "undefined" &&
      typeof document.startViewTransition === "function" &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      document.documentElement.classList.add("persona-switching");
      const vt = document.startViewTransition(() => {
        flushSync(commitUpdate);
      });
      activeVtRef.current = vt;
      vt.finished
        .catch(() => {})
        .finally(() => {
          if (activeVtRef.current === vt) {
            document.documentElement.classList.remove("persona-switching");
          }
        });
    } else {
      commitUpdate();
    }
  }, []);

  // Keep navbar, toggle, body & footer synchronized via single atomic state
  useEffect(() => {
    const saved = localStorage.getItem("portfolioViewState");
    if (saved === "passion" || saved === "profession") {
      viewStateRef.current = saved;
      setViewState(saved);
      document.documentElement.dataset.persona = saved;
    }

    if (window.location.hash) {
      setIsLoading(false);
    }

    const handleViewChange = (e) => {
      const nextView = e.detail?.viewState ?? e.detail?.view ?? e.detail;
      if (
        (nextView === "passion" || nextView === "profession") &&
        nextView !== viewStateRef.current
      ) {
        switchView(nextView);
      }
    };
    window.addEventListener("portfolio-view-change", handleViewChange);
    return () =>
      window.removeEventListener("portfolio-view-change", handleViewChange);
  }, [switchView]);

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
      className={`z-0 min-h-screen transition-colors duration-150 ease-out ${
        viewState === "passion"
          ? "bg-[#080F0D] text-stone-100"
          : "bg-cream text-ink"
      }`}
    >
      {isLoading ? (
        <PreLoader onComplete={handlePreloaderComplete} />
      ) : (
        <>
          <NavBar viewState={viewState} onSwitchView={switchView} />
          <div className="pt-[60px] sm:pt-[68px]">
            <PassionAndProfessionToggle
              viewState={viewState}
              onSwitchView={switchView}
            />
            <Footer viewState={viewState} />
          </div>
        </>
      )}
    </div>
  );
}
