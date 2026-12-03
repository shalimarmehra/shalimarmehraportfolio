"use client";
import { useState, useEffect, useCallback } from "react";
import ContactForm from "@/components/ContactForm";
import Footer from "@/components/Footer";
import NavBar from "@/components/NavBar";

const ContactPage = () => {
  const [viewState, setViewState] = useState("profession");

  const handleSwitchView = useCallback((nextView) => {
    if (nextView !== "passion" && nextView !== "profession") return;
    document.documentElement.dataset.persona = nextView;
    localStorage.setItem("portfolioViewState", nextView);
    setViewState(nextView);
    window.dispatchEvent(
      new CustomEvent("portfolio-view-change", { detail: nextView }),
    );
  }, []);

  useEffect(() => {
    const saved = localStorage.getItem("portfolioViewState");
    if (saved === "passion" || saved === "profession") {
      setViewState(saved);
      document.documentElement.dataset.persona = saved;
    }

    const handleViewChange = (e) => {
      const next = e.detail?.viewState ?? e.detail?.view ?? e.detail;
      if (next === "passion" || next === "profession") {
        setViewState(next);
        document.documentElement.dataset.persona = next;
      }
    };

    window.addEventListener("portfolio-view-change", handleViewChange);
    return () =>
      window.removeEventListener("portfolio-view-change", handleViewChange);
  }, []);

  const isPassion = viewState === "passion";

  return (
    <div
      className={`min-h-screen transition-colors duration-150 ${
        isPassion ? "bg-[#080F0D] text-stone-100" : "bg-cream text-ink"
      }`}
    >
      <NavBar viewState={viewState} onSwitchView={handleSwitchView} />
      <div className="pt-[60px] sm:pt-[68px]">
        <ContactForm sectionNumber="01" />
        <Footer viewState={viewState} />
      </div>
    </div>
  );
};

export default ContactPage;
