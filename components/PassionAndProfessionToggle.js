"use client";
import React, { useState, useEffect } from "react";
import Passion from "./passion/Passion";
import Profession from "./profession/Profession";
import { BsBriefcaseFill } from "react-icons/bs";
import { FaCompass } from "react-icons/fa";

const PassionAndProfessionToggle = ({
  viewState: controlledViewState,
  onSwitchView,
}) => {
  const [internalViewState, setInternalViewState] = useState("profession");
  const [isSticky, setIsSticky] = useState(false);

  const viewState = controlledViewState ?? internalViewState;

  useEffect(() => {
    if (controlledViewState) return;

    const saved = localStorage.getItem("portfolioViewState");
    if (saved === "passion" || saved === "profession") {
      setInternalViewState(saved);
      document.documentElement.dataset.persona = saved;
    }

    const handleViewChange = (e) => {
      const nextView = e.detail?.viewState ?? e.detail?.view ?? e.detail;
      if (nextView === "passion" || nextView === "profession") {
        setInternalViewState(nextView);
        document.documentElement.dataset.persona = nextView;
      }
    };

    window.addEventListener("portfolio-view-change", handleViewChange);
    return () => {
      window.removeEventListener("portfolio-view-change", handleViewChange);
    };
  }, [controlledViewState]);

  useEffect(() => {
    const handleScroll = () => {
      setIsSticky(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleView = (view) => {
    if (view === viewState) return;

    if (onSwitchView) {
      onSwitchView(view);
      return;
    }

    document.documentElement.dataset.persona = view;
    localStorage.setItem("portfolioViewState", view);
    setInternalViewState(view);

    if (typeof window !== "undefined") {
      window.dispatchEvent(
        new CustomEvent("portfolio-view-change", { detail: view }),
      );
    }
  };

  const handleKeyDown = (e, view) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      toggleView(view);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      toggleView("passion");
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      toggleView("profession");
    }
  };

  const isPassion = viewState === "passion";

  return (
    <>
      {/* Ultra-minimal floating glass switcher pill */}
      <div
        id="portfolio-toggle-container"
        className={`sticky top-[62px] sm:top-[70px] z-40 w-fit mx-auto pointer-events-auto transition-transform duration-150 ease-out ${
          isSticky ? "mt-2 scale-[0.95]" : "mt-2.5 sm:mt-3"
        }`}
      >
        <div
          role="tablist"
          aria-label="Portfolio Mode Switcher"
          className={`relative flex items-center w-[216px] sm:w-[236px] p-1 rounded-full border backdrop-blur-2xl transition-colors duration-150 ease-out ${
            isPassion
              ? "bg-[#0D1A16]/90 border-amber-500/30 shadow-[0_8px_28px_rgba(0,0,0,0.5),_0_0_20px_rgba(245,158,11,0.12)]"
              : "bg-white/85 border-warm-gray-200/90 shadow-[0_8px_24px_rgba(26,26,26,0.08)]"
          }`}
        >
          {/* Sliding 3D Pill Indicator */}
          <div
            className={`absolute top-1 bottom-1 left-1 w-[calc(50%-4px)] rounded-full transition-transform duration-150 ease-out ${
              isPassion
                ? "bg-gradient-to-r from-amber-500 to-emerald-500 shadow-[0_2px_12px_rgba(245,158,11,0.4)]"
                : "bg-gradient-to-r from-crimson to-crimson-dark shadow-[0_2px_12px_rgba(var(--accent-primary-rgb),0.35)]"
            }`}
            style={{
              transform: isPassion ? "translateX(100%)" : "translateX(0)",
            }}
          />

          {/* Profession Tab */}
          <button
            role="tab"
            id="tab-profession"
            aria-selected={!isPassion}
            aria-controls="panel-profession"
            tabIndex={0}
            onClick={() => toggleView("profession")}
            onKeyDown={(e) => handleKeyDown(e, "profession")}
            className={`relative z-10 flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-full text-[10px] font-sans font-bold uppercase tracking-wider transition-colors duration-150 ${
              !isPassion
                ? "text-white"
                : "text-stone-400 hover:text-white"
            }`}
          >
            <BsBriefcaseFill className="text-[11px]" />
            <span>Profession</span>
          </button>

          {/* Passion Tab */}
          <button
            role="tab"
            id="tab-passion"
            aria-selected={isPassion}
            aria-controls="panel-passion"
            tabIndex={0}
            onClick={() => toggleView("passion")}
            onKeyDown={(e) => handleKeyDown(e, "passion")}
            className={`relative z-10 flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-full text-[10px] font-sans font-bold uppercase tracking-wider transition-colors duration-150 ${
              isPassion
                ? "text-[#07100D]"
                : "text-gray-500 hover:text-ink"
            }`}
          >
            <FaCompass className="text-[11px]" />
            <span>Passion</span>
          </button>
        </div>
      </div>

      {/* Render active view cleanly over synchronized page background */}
      <div
        id={isPassion ? "panel-passion" : "panel-profession"}
        role="tabpanel"
        aria-labelledby={isPassion ? "tab-passion" : "tab-profession"}
        className={`w-full ${isPassion ? "bg-[#080F0D]" : "bg-cream"}`}
      >
        {isPassion ? <Passion /> : <Profession />}
      </div>
    </>
  );
};

export default PassionAndProfessionToggle;
