import React from "react";
import Hero from "../professionsections/Hero";
import TechTicker from "../TechTicker";
import Projects from "../professionsections/Projects";
import DevDossierSection from "../professionsections/DevDossierSection";
import Experience from "../professionsections/Experience";
import Skills from "../professionsections/Skills";
import About from "../professionsections/About";
import ContactForm from "../ContactForm";

const Profession = () => {
  return (
    <div className="relative bg-cream text-ink overflow-x-clip">
      {/* Subtle Architectural 3D Grid Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 bg-arch-grid opacity-70 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_85%)] z-0"
      />

      <div className="relative z-10">
        {/* 01 — Hero */}
        <Hero />

        {/* Tech Ticker Band */}
        <TechTicker />

        {/* 02 — Selected Works */}
        <Projects />

        {/* 03 — DevDossier Digital Studio & Business */}
        <DevDossierSection />

        {/* 04 — Professional Journey */}
        <Experience />

        {/* 05 — Technical Expertise */}
        <Skills />

        {/* 06 — About Me */}
        <About />

        {/* 07 — Contact */}
        <ContactForm themeVariant="profession" sectionNumber="07" />
      </div>
    </div>
  );
};

export default Profession;
