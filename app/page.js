"use client";
import Footer from "@/components/Footer";
import NavBar from "@/components/NavBar";
import { useState, useEffect, useCallback, useRef } from "react";
import { flushSync } from "react-dom";
import PreLoader from "@/components/PreLoader";
import PersonaCenterChooser from "@/components/PersonaCenterChooser";
import PassionAndProfessionToggle from "@/components/PassionAndProfessionToggle";

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);
  const [chooserStage, setChooserStage] = useState("done"); // "choosing" | "docking" | "done"
  const [flipSourceRect, setFlipSourceRect] = useState(null);
  const [viewState, setViewState] = useState("profession");
  const viewStateRef = useRef("profession");
  const shouldPromptChooserRef = useRef(true);
  const activeVtRef = useRef(null);

  const applyPersona = useCallback((nextView) => {
    viewStateRef.current = nextView;
    document.documentElement.dataset.persona = nextView;
    localStorage.setItem("portfolioViewState", nextView);
    setViewState(nextView);
    window.dispatchEvent(
      new CustomEvent("portfolio-view-change", { detail: nextView }),
    );
  }, []);

  const handlePreloaderComplete = useCallback(() => {
    setIsLoading(false);
    if (shouldPromptChooserRef.current) {
      window.scrollTo(0, 0);
      setChooserStage("choosing");
    }
  }, []);

  const switchView = useCallback(
    (nextView) => {
      if (
        (nextView !== "passion" && nextView !== "profession") ||
        nextView === viewStateRef.current
      ) {
        return;
      }

      if (
        typeof document !== "undefined" &&
        typeof document.startViewTransition === "function" &&
        !window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ) {
        document.documentElement.classList.add("persona-switching");
        const vt = document.startViewTransition(() => {
          flushSync(() => applyPersona(nextView));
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
        applyPersona(nextView);
      }
    },
    [applyPersona],
  );

  const handleChooserSelect = useCallback(
    (selectedMode, sourceRect) => {
      const mode = selectedMode === "passion" ? "passion" : "profession";
      sessionStorage.setItem("portfolioPersonaEntered", "true");
      shouldPromptChooserRef.current = false;
      window.scrollTo(0, 0);

      flushSync(() => {
        applyPersona(mode);
        setFlipSourceRect(sourceRect);
        setChooserStage(sourceRect ? "docking" : "done");
      });
    },
    [applyPersona],
  );

  const handleDockComplete = useCallback(() => {
    setFlipSourceRect(null);
    setChooserStage("done");
  }, []);

  // Keep navbar, toggle, body & footer synchronized via single atomic state
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const urlMode = params.get("mode");
    const saved = localStorage.getItem("portfolioViewState");
    const initialPersona =
      urlMode === "passion" || urlMode === "profession"
        ? urlMode
        : saved === "passion" || saved === "profession"
          ? saved
          : null;

    if (initialPersona) {
      viewStateRef.current = initialPersona;
      setViewState(initialPersona);
      document.documentElement.dataset.persona = initialPersona;
      if (urlMode) {
        localStorage.setItem("portfolioViewState", initialPersona);
      }
    }

    const alreadyEntered =
      sessionStorage.getItem("portfolioPersonaEntered") === "true";

    if (
      urlMode === "passion" ||
      urlMode === "profession" ||
      window.location.hash ||
      alreadyEntered
    ) {
      if (urlMode === "passion" || urlMode === "profession") {
        sessionStorage.setItem("portfolioPersonaEntered", "true");
      }
      shouldPromptChooserRef.current = false;
      setChooserStage("done");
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

    const handleOpenSwitcher = () => {
      shouldPromptChooserRef.current = true;
      setFlipSourceRect(null);
      setIsLoading(false);
      window.scrollTo(0, 0);
      setChooserStage("choosing");
    };

    window.addEventListener("portfolio-view-change", handleViewChange);
    window.addEventListener("open-persona-switcher", handleOpenSwitcher);
    return () => {
      window.removeEventListener("portfolio-view-change", handleViewChange);
      window.removeEventListener("open-persona-switcher", handleOpenSwitcher);
    };
  }, [switchView]);

  // Scroll to hash target once main content is mounted
  useEffect(() => {
    if (isLoading || chooserStage !== "done" || !window.location.hash) return;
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
  }, [isLoading, chooserStage, viewState]);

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
          {chooserStage !== "done" && (
            <PersonaCenterChooser
              initialPersona={viewState}
              stage={chooserStage}
              onSelect={handleChooserSelect}
            />
          )}
          <NavBar viewState={viewState} onSwitchView={switchView} />
          <div className="pt-[60px] sm:pt-[68px]">
            <PassionAndProfessionToggle
              viewState={viewState}
              onSwitchView={switchView}
              flipFromRect={flipSourceRect}
              isDocking={chooserStage === "docking"}
              hideDockedPill={chooserStage === "choosing"}
              onFlipComplete={handleDockComplete}
            />
            <Footer viewState={viewState} />
          </div>
        </>
      )}
    </div>
  );
}
