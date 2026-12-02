import React from "react";
import Hero from "../professionsections/Hero";
import TechTicker from "../TechTicker";
import Projects from "../professionsections/Projects";
import DevDossierSection from "../professionsections/DevDossierSection";
import YouTubeSection from "../professionsections/YouTubeSection";
import Experience from "../professionsections/Experience";
import Skills from "../professionsections/Skills";
import PinterestSection from "../professionsections/PinterestSection";
import Testimonials from "../professionsections/Testimonials";
import Playground from "../professionsections/Playground";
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

        {/* 04 — Dev Dossier YouTube Channel */}
        <YouTubeSection />

        {/* 05 — Professional Journey */}
        <Experience />

        {/* 06 — Technical Expertise */}
        <Skills />

        {/* 07 — Design Inspiration (Pinterest) */}
        <PinterestSection />

        {/* 08 — Client Testimonials */}
        <Testimonials />

        {/* 09 — Live Code Playground */}
        <Playground />

        {/* 10 — About Me */}
        <About />

        {/* 11 — Contact */}
        <ContactForm themeVariant="profession" sectionNumber="10" />
      </div>
    </div>
  );
};

export default Profession;
