"use client";
import { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { IoMdMail } from "react-icons/io";
import {
  FaFileDownload,
  FaGlobe,
  FaYoutube,
  FaGamepad,
  FaCompass,
  FaChurch,
  FaSearch,
} from "react-icons/fa";
import { FiCommand } from "react-icons/fi";
import { BsBriefcaseFill, BsHeartFill } from "react-icons/bs";

const PROFESSION_LINKS = [
  { label: "Bio", id: "quick-bio", icon: null },
  { label: "Projects", id: "projects", icon: null },
  { label: "DevDossier", id: "devdossier", icon: null },
  { label: "Experience", id: "experience", icon: null },
  { label: "Skills", id: "skills", icon: null },
  { label: "About", id: "about", icon: null },
  { label: "Contact", id: "contact", icon: null },
];

const PASSION_LINKS = [
  {
    label: "Atlas",
    id: "creative-overview",
    icon: <FaGlobe className="text-[10px]" />,
  },
  {
    label: "Videos",
    id: "creative-videos",
    icon: <FaYoutube className="text-[10px]" />,
  },
  {
    label: "Gaming",
    id: "creative-gaming",
    icon: <FaGamepad className="text-[10px]" />,
  },
  {
    label: "Travel",
    id: "creative-hobbies",
    icon: <FaCompass className="text-[10px]" />,
  },
  {
    label: "Ministry",
    id: "church-media",
    icon: <FaChurch className="text-[10px]" />,
  },
  {
    label: "Connect",
    id: "contact",
    icon: <IoMdMail className="text-[10px]" />,
  },
];

const NavBar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [viewState, setViewState] = useState("profession");
  const [activeId, setActiveId] = useState("");
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  const isPassion = viewState === "passion";

  const handleSwitchView = (view) => {
    if (view === viewState) return;
    setViewState(view);
    localStorage.setItem("portfolioViewState", view);
    if (typeof window !== "undefined") {
      window.dispatchEvent(
        new CustomEvent("portfolio-view-change", { detail: view }),
      );
    }
    if (pathname !== "/") {
      router.push("/");
    }
  };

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
      setIsOpen(false);
      setActiveId("");
    };

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("portfolio-view-change", handleViewChange);
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener("portfolio-view-change", handleViewChange);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const handleScrollTo = (id) => {
    setIsOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const hasToggle = Boolean(
        document.getElementById("portfolio-toggle-container"),
      );
      const navOffset = hasToggle ? 118 : 76;
      const offsetPosition =
        element.getBoundingClientRect().top + window.scrollY - navOffset;
      window.scrollTo({ top: Math.max(0, offsetPosition), behavior: "smooth" });
      return;
    }

    if (pathname !== "/") {
      router.push(`/#${id}`);
    }
  };

  const handleOpenSearch = (initialQuery = "") => {
    setIsOpen(false);
    window.dispatchEvent(
      new CustomEvent("open-command-palette", { detail: initialQuery }),
    );
  };

  const navLinks = useMemo(
    () => (isPassion ? PASSION_LINKS : PROFESSION_LINKS),
    [isPassion],
  );

  useEffect(() => {
    const ids = navLinks.map((l) => l.id);
    const onScroll = () => {
      for (let i = ids.length - 1; i >= 0; i--) {
        const el = document.getElementById(ids[i]);
        if (el && el.getBoundingClientRect().top <= 165) {
          setActiveId(ids[i]);
          return;
        }
      }
      setActiveId("");
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    const raf = requestAnimationFrame(onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, [navLinks, pathname]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ease-in-out border-b ${
        isPassion
          ? isScrolled
            ? "h-[64px] sm:h-[68px] bg-[#0B1512]/92 border-amber-500/20 shadow-[0_12px_40px_rgba(0,0,0,0.5)] backdrop-blur-2xl"
            : "h-[72px] sm:h-[76px] bg-[#080F0D]/75 border-white/10 backdrop-blur-xl"
          : isScrolled
            ? "h-[64px] sm:h-[68px] bg-white/92 border-warm-gray-200/80 shadow-[0_10px_35px_rgba(26,26,26,0.06)] backdrop-blur-2xl"
            : "h-[72px] sm:h-[76px] bg-[#FAF8F5]/80 border-warm-gray-200/40 backdrop-blur-xl"
      }`}
    >
      <div className="flex items-center justify-between h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 gap-2 sm:gap-4">
        {/* BRAND BLOCK */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <Link
            href="/"
            className="flex items-center gap-2.5 group transition-transform duration-300 active:scale-95"
            onClick={(e) => {
              if (pathname === "/") {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: "smooth" });
              }
            }}
          >
            <div
              className={`w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center rounded-xl font-serif font-bold text-base sm:text-lg transition-all duration-500 border ${
                isPassion
                  ? "bg-gradient-to-br from-amber-500 to-emerald-500 text-[#07100D] border-amber-300/40 shadow-[0_4px_20px_rgba(245,158,11,0.3)] group-hover:scale-105"
                  : "bg-ink text-white border-white/10 shadow-[0_4px_14px_rgba(26,26,26,0.18)] group-hover:bg-crimson group-hover:shadow-[0_4px_20px_rgba(var(--accent-primary-rgb),0.35)]"
              }`}
            >
              {isPassion ? <FaCompass className="text-base" /> : "SM."}
            </div>
            <div className="flex flex-col">
              <span
                className={`font-serif text-sm sm:text-base md:text-lg font-bold tracking-tight leading-none hidden min-[380px]:inline ${
                  isPassion ? "text-white" : "text-ink"
                }`}
              >
                Shalimar{" "}
                <span
                  className={`transition-colors duration-500 hidden sm:inline ${
                    isPassion ? "text-amber-400" : "text-crimson"
                  }`}
                >
                  Mehra
                </span>
              </span>
              <div className="flex items-center gap-1.5 mt-1">
                {isPassion ? (
                  <>
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
                    <span className="text-[9px] font-mono font-semibold text-emerald-300/80 uppercase tracking-widest hidden xs:inline">
                      28.61°N · Explorer
                    </span>
                  </>
                ) : (
                  <>
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                    </span>
                    <span className="text-[9px] font-sans font-semibold text-emerald-700 uppercase tracking-wider hidden xs:inline">
                      Available for work
                    </span>
                  </>
                )}
              </div>
            </div>
          </Link>
        </div>

        {/* CENTER NAVIGATION CAPSULE (Desktop lg+) */}
        <div className="hidden lg:flex items-center justify-center flex-1 max-w-2xl px-2">
          <div
            className={`flex items-center gap-1 p-1 rounded-full border backdrop-blur-md overflow-x-auto no-scrollbar transition-colors duration-500 ${
              isPassion
                ? "bg-white/[0.05] border-white/10 shadow-[inset_0_1px_1px_rgba(255,255,255,0.06)]"
                : "bg-warm-gray-100/85 border-warm-gray-200/80 shadow-inner"
            }`}
          >
            {navLinks.map((link) => {
              const isActive = activeId === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => handleScrollTo(link.id)}
                  className={`relative uppercase tracking-widest text-[10px] font-sans font-bold px-3 py-1.5 rounded-full transition-all duration-300 whitespace-nowrap group flex items-center gap-1.5 border ${
                    isPassion
                      ? isActive
                        ? "text-amber-300 bg-amber-500/15 border-amber-400/35 shadow-[0_2px_12px_rgba(245,158,11,0.18)]"
                        : "text-stone-400 hover:text-white hover:bg-white/[0.06] border-transparent"
                      : isActive
                        ? "text-crimson bg-white border-crimson/20 shadow-[0_2px_10px_-2px_rgba(var(--accent-primary-rgb),0.2)]"
                        : "text-gray-500 hover:text-ink hover:bg-white/70 border-transparent"
                  }`}
                >
                  {link.icon && (
                    <span
                      className={`transition-transform duration-300 group-hover:scale-110 ${
                        isPassion
                          ? isActive
                            ? "text-amber-400"
                            : "text-emerald-400/70"
                          : isActive
                            ? "text-crimson"
                            : "text-gray-400"
                      }`}
                    >
                      {link.icon}
                    </span>
                  )}
                  {link.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* RIGHT ACTIONS */}
        <div className="flex items-center justify-end gap-2 sm:gap-2.5 shrink-0">
          {/* Desktop Search Pill */}
          <div
            onClick={() => handleOpenSearch()}
            className={`hidden md:flex items-center gap-2 px-3 py-1.5 rounded-full border shadow-xs cursor-pointer transition-all duration-200 group ${
              isPassion
                ? "border-white/15 bg-white/[0.05] hover:bg-white/10 text-stone-400 hover:text-white hover:border-amber-400/40"
                : "border-warm-gray-200/90 bg-white/80 hover:bg-white text-gray-500 hover:text-ink hover:border-gray-400"
            }`}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                handleOpenSearch();
              }
            }}
            aria-label="Open Search Command Palette"
          >
            <FaSearch
              className={`text-xs transition-colors ${
                isPassion
                  ? "text-amber-400/80 group-hover:text-amber-300"
                  : "text-gray-400 group-hover:text-crimson"
              }`}
            />
            <span
              className={`text-[11px] font-sans font-medium hidden xl:inline ${
                isPassion
                  ? "text-stone-400 group-hover:text-stone-200"
                  : "text-gray-400 group-hover:text-gray-600"
              }`}
            >
              {isPassion ? "Search atlas..." : "Search work..."}
            </span>
            <kbd
              className={`inline-flex items-center gap-0.5 px-1.5 py-0.5 text-[9px] font-mono font-semibold rounded shadow-2xs border ${
                isPassion
                  ? "text-amber-300 bg-black/40 border-white/15"
                  : "text-gray-500 bg-cream border-neutral-200/80"
              }`}
            >
              <FiCommand className="text-[9px]" /> K
            </kbd>
          </div>

          {/* Mobile Search Pill */}
          <button
            onClick={() => handleOpenSearch()}
            className={`md:hidden flex items-center gap-1.5 px-3 py-1.5 border rounded-full shadow-xs active:scale-95 transition-all text-xs font-sans font-medium ${
              isPassion
                ? "border-white/15 bg-white/[0.06] text-stone-200 hover:border-amber-400/50"
                : "border-warm-gray-200/80 bg-white/90 text-gray-600 hover:text-crimson"
            }`}
            aria-label="Search"
          >
            <FaSearch
              className={`text-xs ${isPassion ? "text-amber-400" : "text-crimson"}`}
            />
            <span className="text-[10px] uppercase font-bold tracking-wider hidden xs:inline">
              Search
            </span>
          </button>

          {/* Resume CTA */}
          <a
            href="/resume-protected.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className={`hidden sm:flex items-center gap-1.5 uppercase tracking-widest text-[10px] font-bold px-3.5 py-2 border rounded-full transition-all duration-200 shadow-xs hover:scale-[1.02] active:scale-95 ${
              isPassion
                ? "text-stone-200 hover:text-amber-300 border-white/15 hover:border-amber-400/50 bg-white/[0.05]"
                : "text-gray-600 hover:text-crimson border-warm-gray-200/80 hover:border-crimson/50 bg-white/90"
            }`}
          >
            <FaFileDownload
              className={`text-xs ${isPassion ? "text-emerald-400" : "text-gray-400"}`}
            />
            <span>Resume</span>
          </a>

          {/* Primary Contact CTA */}
          <button
            onClick={() => handleScrollTo("contact")}
            className={`hidden lg:flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest px-4 py-2 rounded-full shadow-sm hover:shadow-md transition-all duration-500 active:scale-95 ${
              isPassion
                ? "bg-gradient-to-r from-amber-500 to-emerald-500 text-[#07100D] hover:brightness-110 shadow-amber-500/20"
                : "bg-crimson hover:bg-crimson-dark text-white shadow-crimson/15"
            }`}
          >
            {isPassion ? "Collaborate" : "Contact"} <IoMdMail className="text-sm" />
          </button>

          {/* Mobile Hamburger Toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className={`lg:hidden w-9 h-9 sm:w-10 sm:h-10 flex flex-col justify-center items-center rounded-full border transition-all duration-300 shadow-xs active:scale-95 ${
              isOpen
                ? isPassion
                  ? "bg-gradient-to-r from-amber-500 to-emerald-500 text-[#07100D] border-amber-400"
                  : "bg-crimson text-white border-crimson shadow-crimson/25"
                : isPassion
                  ? "bg-white/[0.08] border-white/15 text-white hover:border-amber-400/50"
                  : "bg-white/90 border-warm-gray-200/90 text-ink hover:border-crimson/50 backdrop-blur-md"
            }`}
            aria-label="Toggle Menu"
            aria-expanded={isOpen}
          >
            <div className="flex flex-col justify-between w-4 h-3.5 relative">
              <span
                className={`h-[2px] w-full rounded-full transition-all duration-300 transform origin-center ${
                  isOpen
                    ? `${isPassion ? "bg-[#07100D]" : "bg-white"} rotate-45 translate-y-[6px]`
                    : "bg-current"
                }`}
              />
              <span
                className={`h-[2px] w-full rounded-full transition-all duration-300 ${
                  isOpen ? "opacity-0 scale-x-0" : "bg-current"
                }`}
              />
              <span
                className={`h-[2px] w-full rounded-full transition-all duration-300 transform origin-center ${
                  isOpen
                    ? `${isPassion ? "bg-[#07100D]" : "bg-white"} -rotate-45 -translate-y-[6px]`
                    : "bg-current"
                }`}
              />
            </div>
          </button>
        </div>
      </div>

      {/* MOBILE DRAWER BACKDROP */}
      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          className={`fixed inset-0 bg-black/40 backdrop-blur-xs transition-opacity duration-300 z-30 lg:hidden ${
            isScrolled ? "top-[64px] sm:top-[68px]" : "top-[72px] sm:top-[76px]"
          }`}
        />
      )}

      {/* MOBILE & TABLET DRAWER */}
      <div
        className={`absolute left-0 w-full transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] lg:hidden border-b shadow-2xl z-40 rounded-b-3xl ${
          isScrolled
            ? "top-[64px] sm:top-[68px]"
            : "top-[72px] sm:top-[76px]"
        } ${
          isPassion
            ? "bg-[#0B1512]/95 border-amber-500/20 backdrop-blur-3xl shadow-[0_20px_50px_rgba(0,0,0,0.65)]"
            : "bg-white/95 border-warm-gray-200/80 backdrop-blur-3xl shadow-[0_20px_50px_rgba(0,0,0,0.1)]"
        } ${
          isOpen
            ? "max-h-[calc(100dvh-76px)] overflow-y-auto opacity-100 py-6 px-5 sm:px-8"
            : "max-h-0 overflow-hidden opacity-0 pointer-events-none"
        }`}
      >
        <div className="flex flex-col gap-3 max-w-7xl mx-auto">
          {/* Mode Toggle & Status */}
          <div
            className={`flex items-center justify-between rounded-2xl p-2 border shadow-xs ${
              isPassion
                ? "bg-white/[0.04] border-white/10"
                : "bg-neutral-100/80 border-neutral-200/60"
            }`}
          >
            <div
              className={`flex items-center gap-1 p-1 rounded-xl border ${
                isPassion
                  ? "bg-black/40 border-white/10"
                  : "bg-white/90 border-neutral-200/70"
              }`}
            >
              <button
                onClick={() => handleSwitchView("profession")}
                className={`px-3 py-1.5 rounded-lg text-[9px] font-sans font-bold uppercase tracking-wider flex items-center gap-1.5 transition-all duration-300 ${
                  !isPassion
                    ? "bg-crimson text-white shadow-xs scale-[1.02]"
                    : "text-stone-400 hover:text-white"
                }`}
              >
                <BsBriefcaseFill className="text-[10px]" /> Profession
              </button>
              <button
                onClick={() => handleSwitchView("passion")}
                className={`px-3 py-1.5 rounded-lg text-[9px] font-sans font-bold uppercase tracking-wider flex items-center gap-1.5 transition-all duration-300 ${
                  isPassion
                    ? "bg-gradient-to-r from-amber-500 to-emerald-500 text-[#07100D] shadow-xs scale-[1.02]"
                    : "text-gray-500 hover:text-ink"
                }`}
              >
                <BsHeartFill className="text-[10px]" /> Passion
              </button>
            </div>

            <div
              className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full border ${
                isPassion
                  ? "bg-emerald-500/10 border-emerald-500/25"
                  : "bg-emerald-50 border-emerald-200/60"
              }`}
            >
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span
                className={`text-[9px] font-sans font-bold uppercase tracking-wider ${
                  isPassion ? "text-emerald-300" : "text-emerald-700"
                }`}
              >
                {isPassion ? "Exploring" : "Available"}
              </span>
            </div>
          </div>

          {/* Drawer Search Trigger */}
          <div
            onClick={() => handleOpenSearch()}
            className={`w-full flex items-center justify-between px-4 py-3 border rounded-2xl text-xs font-sans font-medium transition-all cursor-pointer shadow-2xs active:scale-[0.99] group ${
              isPassion
                ? "bg-white/[0.04] border-white/10 text-stone-300 hover:border-amber-400/40"
                : "bg-neutral-100/90 border-neutral-200/80 text-gray-600 hover:bg-white"
            }`}
          >
            <span className="flex items-center gap-2.5">
              <FaSearch
                className={`text-xs ${isPassion ? "text-amber-400" : "text-crimson"}`}
              />
              <span>Search sections, projects & skills...</span>
            </span>
            <kbd
              className={`inline-flex items-center gap-0.5 px-2 py-0.5 text-[9px] font-mono font-bold rounded-lg border ${
                isPassion
                  ? "text-amber-300 bg-black/40 border-white/15"
                  : "text-gray-500 bg-white border-neutral-200"
              }`}
            >
              <FiCommand className="text-[9px]" /> K
            </kbd>
          </div>

          {/* Drawer Links */}
          <div className="flex flex-col gap-1 my-1">
            <span
              className={`text-[9px] font-bold uppercase tracking-[0.2em] px-3 py-1 ${
                isPassion ? "text-stone-500" : "text-gray-400"
              }`}
            >
              {isPassion ? "Expedition Waypoints" : "Navigation Sections"}
            </span>
            {navLinks.map((link) => {
              const isActive = activeId === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => handleScrollTo(link.id)}
                  className={`w-full text-left font-serif text-base px-4 py-2.5 rounded-xl transition-all flex items-center justify-between group ${
                    isPassion
                      ? isActive
                        ? "text-amber-300 bg-amber-500/10 border-l-4 border-l-amber-400 font-bold pl-3.5"
                        : "text-stone-200 hover:text-amber-300 hover:bg-white/[0.04]"
                      : isActive
                        ? "text-crimson bg-crimson/5 border-l-4 border-l-crimson font-bold pl-3.5 shadow-2xs"
                        : "text-ink hover:text-crimson hover:bg-neutral-100/60"
                  }`}
                >
                  <span className="flex items-center gap-3">
                    {link.icon ? (
                      <span
                        className={`text-sm transition-transform duration-300 group-hover:scale-110 ${
                          isPassion
                            ? isActive
                              ? "text-amber-400"
                              : "text-emerald-400/70"
                            : isActive
                              ? "text-crimson"
                              : "text-gray-400"
                        }`}
                      >
                        {link.icon}
                      </span>
                    ) : (
                      <span
                        className={`w-1.5 h-1.5 rounded-full transition-all ${
                          isActive
                            ? "bg-crimson scale-125"
                            : "bg-gray-300 group-hover:bg-gray-400"
                        }`}
                      />
                    )}
                    <span className="font-medium text-sm sm:text-base">
                      {link.label}
                    </span>
                  </span>
                  <span
                    className={`text-xs font-sans font-bold transition-transform duration-300 ${
                      isPassion
                        ? isActive
                          ? "text-amber-400 translate-x-1"
                          : "text-stone-600 group-hover:text-amber-300 group-hover:translate-x-0.5"
                        : isActive
                          ? "text-crimson translate-x-1"
                          : "text-gray-300 group-hover:text-gray-500 group-hover:translate-x-0.5"
                    }`}
                  >
                    →
                  </span>
                </button>
              );
            })}
          </div>

          {/* Drawer Action CTAs */}
          <div
            className={`flex flex-col gap-2 mt-2 pt-2 border-t ${
              isPassion ? "border-white/10" : "border-neutral-200/60"
            }`}
          >
            <button
              onClick={() => handleScrollTo("contact")}
              className={`w-full font-sans font-bold uppercase tracking-widest text-xs py-3.5 rounded-full flex items-center justify-center gap-2 shadow-md transition-all duration-300 active:scale-95 ${
                isPassion
                  ? "bg-gradient-to-r from-amber-500 to-emerald-500 text-[#07100D]"
                  : "bg-crimson hover:bg-crimson-dark text-white shadow-crimson/20"
              }`}
            >
              Get In Touch <IoMdMail className="text-base" />
            </button>

            <a
              href="/resume-protected.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className={`flex sm:hidden items-center justify-center gap-2 py-3 border rounded-full text-[10px] font-bold shadow-2xs transition-all uppercase tracking-wider active:scale-95 ${
                isPassion
                  ? "border-white/15 bg-white/[0.04] text-stone-200 hover:border-amber-400/50"
                  : "border-warm-gray-200/90 bg-white text-gray-700 hover:text-crimson hover:border-crimson/50"
              }`}
            >
              <FaFileDownload className="text-xs opacity-60" /> Resume PDF
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default NavBar;
