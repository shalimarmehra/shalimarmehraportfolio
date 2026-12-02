"use client";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

const PROFESSION_SECTIONS = [
  { id: "quick-bio", label: "Bio" },
  { id: "projects", label: "Projects" },
  { id: "devdossier", label: "DevDossier" },
  { id: "youtube", label: "YouTube" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "creative", label: "Creative" },
  { id: "testimonials", label: "Testimonials" },
  { id: "playground", label: "Playground" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
];

const PASSION_SECTIONS = [
  { id: "creative-overview", label: "3D Atlas" },
  { id: "creative-videos", label: "Videos" },
  { id: "creative-gaming", label: "Gaming" },
  { id: "creative-hobbies", label: "Landscapes" },
  { id: "church-media", label: "Church Media" },
  { id: "contact", label: "Connect" },
];

const SectionNavigator = () => {
  const [active, setActive] = useState("");
  const [visible, setVisible] = useState(false);
  const [viewState, setViewState] = useState("profession");
  const pathname = usePathname();

  useEffect(() => {
    const saved = localStorage.getItem("portfolioViewState");
    if (saved === "passion" || saved === "profession") {
      setViewState(saved);
    }

    const handleViewChange = (e) => {
      const nextView = e.detail && e.detail.view ? e.detail.view : e.detail;
      if (nextView === "passion" || nextView === "profession") {
        setViewState(nextView);
      }
      setActive("");
    };

    window.addEventListener("portfolio-view-change", handleViewChange);
    return () =>
      window.removeEventListener("portfolio-view-change", handleViewChange);
  }, []);

  const isPassion = viewState === "passion";
  const currentSections = isPassion ? PASSION_SECTIONS : PROFESSION_SECTIONS;

  useEffect(() => {
    if (pathname !== "/") {
      setVisible(false);
      return;
    }

    const handleScroll = () => {
      setVisible(window.scrollY > 300);

      const ids = currentSections.map((s) => s.id);
      let found = "";
      for (let i = ids.length - 1; i >= 0; i--) {
        const el = document.getElementById(ids[i]);
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.5) {
          found = ids[i];
          break;
        }
      }
      setActive(found);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    const raf = requestAnimationFrame(handleScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", handleScroll);
    };
  }, [currentSections, pathname]);

  if (pathname !== "/") return null;

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      const navOffset = document.getElementById("portfolio-toggle-container")
        ? 118
        : 76;
      const offsetPosition =
        el.getBoundingClientRect().top + window.scrollY - navOffset;
      window.scrollTo({ top: Math.max(0, offsetPosition), behavior: "smooth" });
    }
  };

  return (
    <div
      className={`fixed right-5 top-1/2 -translate-y-1/2 z-40 hidden lg:flex flex-col items-center gap-3 transition-all duration-500 ${
        visible
          ? "opacity-100 translate-x-0"
          : "opacity-0 translate-x-8 pointer-events-none"
      }`}
    >
      {currentSections.map((section) => (
        <button
          key={section.id}
          onClick={() => scrollTo(section.id)}
          title={section.label}
          aria-label={`Jump to ${section.label}`}
          className="group relative flex items-center justify-end gap-2"
        >
          {/* Label tooltip */}
          <span
            className={`absolute right-6 text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full shadow-sm whitespace-nowrap opacity-0 group-hover:opacity-100 transition-all duration-200 pointer-events-none border ${
              isPassion
                ? "text-amber-200 bg-[#0D1A16] border-amber-500/30"
                : "text-ink bg-white border-warm-gray-200"
            }`}
          >
            {section.label}
          </span>

          {/* Dot indicator */}
          <span
            className={`block rounded-full transition-all duration-300 ${
              active === section.id
                ? !isPassion
                  ? "w-3 h-3 bg-crimson shadow-[0_0_8px_rgba(var(--accent-primary-rgb),0.6)]"
                  : "w-3 h-3 bg-amber-400 shadow-[0_0_10px_rgba(245,158,11,0.75)]"
                : isPassion
                  ? "w-1.5 h-1.5 bg-white/25 group-hover:bg-amber-400/70 group-hover:scale-125"
                  : "w-1.5 h-1.5 bg-warm-gray-300 group-hover:bg-crimson/60 group-hover:scale-125"
            }`}
          />
        </button>
      ))}
    </div>
  );
};

export default SectionNavigator;
