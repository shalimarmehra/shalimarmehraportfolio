"use client";
import Image from "next/image";
import React, { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import Card3D from "../Card3D";
import {
  FaSearch,
  FaGithub,
  FaExternalLinkAlt,
  FaThLarge,
  FaList,
  FaLayerGroup,
  FaStar,
  FaTimes,
  FaArrowRight,
  FaCheckCircle,
  FaFilter,
  FaSortAmountDown,
  FaExpandAlt,
  FaLaptopCode,
  FaUndoAlt,
  FaChevronLeft,
  FaChevronRight,
} from "react-icons/fa";

// Projects dataset with rich metrics, architecture notes, and collector finishes
const PROJECTS = [
  {
    id: 1,
    title: "Dev Dossier Business Website",
    shortTitle: "Dev Dossier",
    category: "Full-Stack Web App",
    year: "2024",
    cardFinish: "crimson",
    description:
      "Premium digital agency platform built with Next.js 15 & Tailwind CSS—engineered for SSR speed, structured SEO, and high client conversion.",
    longDescription:
      "Dev Dossier is a high-impact business platform showcasing web engineering services, client portfolios, and automated lead generation pipelines with custom micro-interactions.",
    image: "/project1b.jpg",
    tags: ["Next.js", "React", "Tailwind CSS", "GSAP", "Vercel"],
    metrics: [
      { label: "Lighthouse", value: "99/100" },
      { label: "Load", value: "<0.8s" },
      { label: "Leads", value: "+140%" },
    ],
    features: [
      "Server-Side Rendering (SSR) & Static Generation",
      "Interactive Agency Showcase & Service Catalog",
      "Automated Lead Capture & Contact Pipelines",
      "Structured Dynamic SEO & Schema Markup",
    ],
    architecture: "Next.js 15 · React 19 · Tailwind CSS · Vercel",
    link: "https://devdossier.in/",
    github: "https://github.com/shalimarmehra",
    featured: true,
  },
  {
    id: 2,
    title: "Personal Developer Portfolio",
    shortTitle: "SM Portfolio",
    category: "Frontend Web App",
    year: "2024",
    cardFinish: "light",
    description:
      "Dual-persona developer portfolio featuring live Profession/Passion switching, interactive 3D atlas, CLI terminal, and command palette.",
    longDescription:
      "Engineered to blend editorial minimalism with rich interactive surfaces—including an in-browser CLI console, Cmd+K palette, dynamic theme switching, and live API telemetry.",
    image: "/hero-img.jpeg",
    tags: ["Next.js", "React", "Tailwind CSS", "GSAP", "Analytics"],
    metrics: [
      { label: "Frame Rate", value: "60 FPS" },
      { label: "Personas", value: "Dual" },
      { label: "A11y Score", value: "100%" },
    ],
    features: [
      "Dual Persona Switching (Profession & Passion)",
      "Interactive CLI Terminal & Command Palette",
      "Live Accent Theme & Mode Customizers",
      "Dynamic YouTube & Case Study Showcases",
    ],
    architecture: "React 19 · Next.js App Router · Tailwind · GSAP",
    link: "https://shalimarmehra.vercel.app/",
    github: "https://github.com/shalimarmehra/port",
    featured: true,
  },
  {
    id: 3,
    title: "24/7 Delivery Experts Logistics",
    shortTitle: "Delivery 24/7",
    category: "CMS Platforms",
    year: "2023",
    cardFinish: "dark",
    description:
      "Corporate B2B/B2C logistics platform with custom freight quote workflows, interactive fleet catalogs, and Cloudflare edge caching.",
    longDescription:
      "Designed to streamline B2B and B2C logistics inquiries for a high-volume delivery service with custom multi-step quote calculators and automated lead routing.",
    image: "/project3.jpg",
    tags: ["WordPress", "Elementor", "SEO", "Responsive UI", "PHP"],
    metrics: [
      { label: "Uptime", value: "99.9%" },
      { label: "Leads", value: "+210%" },
      { label: "Mobile", value: "100%" },
    ],
    features: [
      "Instant Logistics & Freight Quote Calculator",
      "Interactive Fleet & Delivery Service Catalog",
      "Custom Multi-Step Booking Pipeline",
      "Cloudflare CDN & Asset Caching",
    ],
    architecture: "WordPress CMS · Custom PHP · Elementor · Cloudflare",
    link: "https://247deliveryexperts.com",
    github: "",
    featured: false,
  },
  {
    id: 4,
    title: "The Lamen - News & Media Portal",
    shortTitle: "The Lamen",
    category: "Publishing Platform",
    year: "2023",
    cardFinish: "light",
    description:
      "High-traffic editorial news portal featuring Google News structured schemas, Redis object caching, and sub-second mobile reading.",
    longDescription:
      "Built for rapid news publishing and high reader throughput, pairing verified Google News schema markup with clean typographic grids and object caching.",
    image: "/project4.jpg",
    tags: ["WordPress", "Elementor", "On-Page SEO", "Speed Optimization", "PHP"],
    metrics: [
      { label: "Readers", value: "50k+/mo" },
      { label: "First Load", value: "<1.0s" },
      { label: "Schema", value: "Verified" },
    ],
    features: [
      "Google News & Structured Data Markup",
      "Instant Mobile Reader Article Layout",
      "Optimized Monetization & Ad Placements",
      "Editorial Category Taxonomy & Filtering",
    ],
    architecture: "WordPress Engine · Redis Object Cache · Custom CSS",
    link: "https://thelamen.com/",
    github: "",
    featured: false,
  },
  {
    id: 5,
    title: "VibeSync Social Networking Site",
    shortTitle: "VibeSync",
    category: "Full-Stack Web App",
    year: "2022",
    cardFinish: "dark",
    description:
      "Custom relational social platform featuring user sessions, friend request pipelines, activity feeds, and real-time AJAX messaging.",
    longDescription:
      "Full-stack social web app built around custom PHP session security, normalized MySQL relational schemas, bcrypt authentication, and async DOM updates.",
    image: "/project5.png",
    tags: ["HTML5", "CSS3", "JavaScript", "PHP", "MySQL"],
    metrics: [
      { label: "Backend", value: "Full CRUD" },
      { label: "Security", value: "Bcrypt" },
      { label: "Database", value: "MySQL" },
    ],
    features: [
      "User Registration, Auth & Session Security",
      "Dynamic Activity Feed & Post Engine",
      "Friend Request & Network Graph Pipelines",
      "Direct Messaging & Instant Notifications",
    ],
    architecture: "Native PHP 8 · MySQL Relational · Async Fetch JS",
    link: "https://github.com/shalimarmehra/social-networking-site",
    github: "https://github.com/shalimarmehra/social-networking-site",
    featured: false,
  },
  {
    id: 6,
    title: "DevFlow AI & Automation Platform",
    shortTitle: "DevFlow AI",
    category: "AI & SaaS",
    year: "2024",
    cardFinish: "crimson",
    description:
      "Intelligent SaaS telemetry dashboard for AI agent orchestration, live WebSocket pipeline monitoring, and node-based task automation.",
    longDescription:
      "Modern SaaS workspace interface combining multi-model AI task orchestration, low-latency WebSocket telemetry streams, and interactive workflow builders.",
    image: "/project6.jpg",
    tags: ["Next.js", "React", "Tailwind CSS", "TypeScript", "AI Integration"],
    metrics: [
      { label: "API Latency", value: "<90ms" },
      { label: "Stream", value: "Real-Time" },
      { label: "Engine", value: "Multi-AI" },
    ],
    features: [
      "AI Task Orchestration & Code Workflows",
      "Real-Time Telemetry & Status Streams",
      "Interactive Node-Based Workflow Canvas",
      "Modular Multi-Panel SaaS Architecture",
    ],
    architecture: "Next.js · TypeScript · OpenAI API · WebSockets",
    link: "https://github.com/shalimarmehra",
    github: "https://github.com/shalimarmehra",
    featured: true,
  },
];

const CATEGORIES = [
  "All",
  "Full-Stack Web App",
  "Frontend Web App",
  "CMS Platforms",
  "Publishing Platform",
  "AI & SaaS",
];

const TECH_TAGS = [
  "All Tech",
  "Next.js",
  "React",
  "Tailwind CSS",
  "WordPress",
  "PHP",
  "MySQL",
  "GSAP",
];

// Circular shortest distance in [-floor(n/2) .. +ceil(n/2)]
function getCircularOffset(index, activeIndex, total) {
  if (total <= 1) return 0;
  let diff = index - activeIndex;
  const half = total / 2;
  if (diff > half) diff -= total;
  if (diff < -half) diff += total;
  return diff;
}

const Projects = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedTech, setSelectedTech] = useState("All Tech");
  const [viewMode, setViewMode] = useState("deck"); // 'deck' | 'grid' | 'list'
  const [sortBy, setSortBy] = useState("featured"); // 'featured' | 'newest' | 'title'
  const [activeDeckIdx, setActiveDeckIdx] = useState(1);
  const [selectedProjectModal, setSelectedProjectModal] = useState(null);

  useEffect(() => {
    if (!selectedProjectModal) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setSelectedProjectModal(null);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedProjectModal]);

  const scrollToContact = (e) => {
    e.preventDefault();
    const el = document.getElementById("contact");
    if (el) {
      const navOffset = document.getElementById("portfolio-toggle-container")
        ? 116
        : 76;
      const offsetPosition =
        el.getBoundingClientRect().top + window.scrollY - navOffset;
      window.scrollTo({ top: Math.max(0, offsetPosition), behavior: "smooth" });
    }
  };

  const hasActiveFilters =
    searchQuery.trim() !== "" ||
    selectedCategory !== "All" ||
    selectedTech !== "All Tech";

  const resetFilters = () => {
    setSearchQuery("");
    setSelectedCategory("All");
    setSelectedTech("All Tech");
    setActiveDeckIdx(1);
  };

  const filteredProjects = PROJECTS.filter((project) => {
    const q = searchQuery.toLowerCase();
    const matchesSearch =
      project.title.toLowerCase().includes(q) ||
      project.description.toLowerCase().includes(q) ||
      project.tags.some((t) => t.toLowerCase().includes(q));

    const matchesCategory =
      selectedCategory === "All" || project.category === selectedCategory;

    const matchesTech =
      selectedTech === "All Tech" || project.tags.includes(selectedTech);

    return matchesSearch && matchesCategory && matchesTech;
  }).sort((a, b) => {
    if (sortBy === "featured") {
      return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
    }
    if (sortBy === "newest") {
      return parseInt(b.year, 10) - parseInt(a.year, 10);
    }
    if (sortBy === "title") {
      return a.title.localeCompare(b.title);
    }
    return 0;
  });

  const safeActiveIdx =
    filteredProjects.length > 0
      ? Math.min(activeDeckIdx, filteredProjects.length - 1)
      : 0;
  const activeDeckProject = filteredProjects[safeActiveIdx] || null;

  const handleDeckPrev = () => {
    if (filteredProjects.length === 0) return;
    setActiveDeckIdx(
      (safeActiveIdx - 1 + filteredProjects.length) % filteredProjects.length,
    );
  };

  const handleDeckNext = () => {
    if (filteredProjects.length === 0) return;
    setActiveDeckIdx((safeActiveIdx + 1) % filteredProjects.length);
  };

  return (
    <section
      id="projects"
      className="py-12 sm:py-14 lg:py-16 bg-transparent relative overflow-x-clip theme-transition scroll-mt-32"
    >
      <div className="w-[90%] mx-auto relative">
        {/* Background watermark matching 01–07 editorial alignment */}
        <div
          aria-hidden="true"
          className="scroll-watermark absolute -top-5 sm:-top-8 -left-3 sm:-left-7 font-serif font-light text-[72px] xs:text-[90px] sm:text-[124px] md:text-[148px] leading-none text-warm-gray-300/55 pointer-events-none select-none z-0"
          data-speed="-0.15"
        >
          02
        </div>

        <div className="relative z-10">
          {/* Compact Editorial Header + Search + View Switcher */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-5">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="w-7 h-[2px] bg-crimson inline-block" />
                <span className="text-crimson text-[10px] sm:text-xs font-mono tracking-widest uppercase font-bold">
                  Shipped Projects
                </span>
              </div>
              <h2 className="font-serif text-2xl xs:text-3xl sm:text-4xl font-bold text-ink tracking-tight leading-tight">
                Selected Works
              </h2>
              <p className="text-gray-500 font-sans mt-1 text-xs sm:text-sm max-w-lg leading-snug">
                Production web platforms, client builds &amp; engineering case studies I&apos;ve shipped.
              </p>
            </div>

            <div className="flex flex-wrap sm:flex-nowrap items-center gap-2.5">
              {/* Compact Pill Search */}
              <div className="relative flex-1 sm:w-52 md:w-56 flex items-center bg-white/90 border border-warm-gray-200/80 focus-within:border-crimson rounded-full px-3 py-1.5 shadow-2xs transition-colors">
                <FaSearch className="text-gray-400 text-[11px] mr-2 shrink-0" />
                <input
                  type="text"
                  placeholder="Filter builds..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-transparent text-ink placeholder-gray-400 focus:outline-none text-xs font-medium"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    className="text-gray-400 hover:text-ink text-[10px] pl-1 cursor-pointer"
                    aria-label="Clear filter"
                  >
                    <FaTimes />
                  </button>
                )}
              </div>

              {/* Compact Segmented View Switcher */}
              <div className="flex items-center bg-white/90 border border-warm-gray-200/80 rounded-full p-0.5 shadow-2xs shrink-0">
                {[
                  { id: "deck", label: "Deck", icon: <FaLayerGroup /> },
                  { id: "grid", label: "Grid", icon: <FaThLarge /> },
                  { id: "list", label: "List", icon: <FaList /> },
                ].map((mode) => {
                  const active = viewMode === mode.id;
                  return (
                    <button
                      key={mode.id}
                      type="button"
                      onClick={() => setViewMode(mode.id)}
                      className={`px-2.5 sm:px-3 py-1 rounded-full text-[10px] sm:text-[11px] font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
                        active
                          ? mode.id === "deck"
                            ? "bg-crimson text-white shadow-xs"
                            : "bg-ink text-white shadow-xs"
                          : "text-gray-500 hover:text-ink"
                      }`}
                    >
                      <span className="text-[10px]">{mode.icon}</span>
                      <span className="hidden xs:inline">{mode.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Single-Row Unified Category + Stack + Sort Strip */}
          <div className="bg-white/80 backdrop-blur-md border border-warm-gray-200/75 rounded-2xl px-3 py-2 sm:px-3.5 sm:py-2.5 mb-5 sm:mb-6 shadow-2xs flex flex-col md:flex-row md:items-center justify-between gap-2.5">
            {/* Scrollable Category Pills */}
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-0.5">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setSelectedCategory(cat);
                    setActiveDeckIdx(0);
                  }}
                  className={`px-2.5 py-1 text-[10px] sm:text-[11px] font-semibold rounded-full whitespace-nowrap transition-all cursor-pointer ${
                    selectedCategory === cat
                      ? "bg-crimson text-white shadow-xs"
                      : "bg-warm-gray-100/70 text-gray-600 hover:bg-warm-gray-200/80 hover:text-ink"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Right Controls: Tech Dropdown, Sort Dropdown, Count */}
            <div className="flex items-center justify-between md:justify-end gap-2 sm:gap-2.5 shrink-0 pt-2 md:pt-0 border-t md:border-t-0 border-warm-gray-100">
              <div className="flex items-center gap-1.5 bg-warm-gray-50 border border-warm-gray-200/80 rounded-full px-2.5 py-1">
                <FaFilter className="text-crimson text-[9px] shrink-0" />
                <select
                  aria-label="Filter by technology"
                  value={selectedTech}
                  onChange={(e) => {
                    setSelectedTech(e.target.value);
                    setActiveDeckIdx(0);
                  }}
                  className="bg-transparent text-[10px] sm:text-[11px] font-mono font-semibold text-ink focus:outline-none cursor-pointer"
                >
                  {TECH_TAGS.map((tech) => (
                    <option key={tech} value={tech}>
                      {tech}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex items-center gap-1.5 bg-warm-gray-50 border border-warm-gray-200/80 rounded-full px-2.5 py-1">
                <FaSortAmountDown className="text-crimson text-[9px] shrink-0" />
                <select
                  aria-label="Sort projects"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="bg-transparent text-[10px] sm:text-[11px] font-semibold text-ink focus:outline-none cursor-pointer"
                >
                  <option value="featured">Featured</option>
                  <option value="newest">Newest</option>
                  <option value="title">A–Z</option>
                </select>
              </div>

              <span className="text-[10px] font-mono font-bold text-gray-500 bg-warm-gray-100 px-2.5 py-1 rounded-full whitespace-nowrap">
                {filteredProjects.length}/{PROJECTS.length}
              </span>

              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={resetFilters}
                  title="Reset filters"
                  className="p-1.5 rounded-full bg-crimson/10 text-crimson hover:bg-crimson hover:text-white transition-colors text-[10px] cursor-pointer"
                >
                  <FaUndoAlt />
                </button>
              )}
            </div>
          </div>

          {/* Projects Display Area */}
          {filteredProjects.length > 0 ? (
            <>
              {/* VIEW MODE 1: SWISS GRAPHIC POSTER & INTERACTIVE FAN DECK */}
              {viewMode === "deck" && activeDeckProject && (
                <div className="rounded-3xl bg-[#ECEAE5] border border-warm-gray-200/90 shadow-[0_24px_70px_-18px_rgba(17,24,39,0.16)] overflow-hidden relative">
                  {/* Subtle Swiss Studio Architectural Grid */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 opacity-65"
                    style={{
                      backgroundImage:
                        "linear-gradient(to right, rgba(26,26,26,0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(26,26,26,0.045) 1px, transparent 1px)",
                      backgroundSize: "72px 72px",
                    }}
                  />

                  {/* Bold Vertical Crimson Central Pillar */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-20 xs:w-24 sm:w-32 md:w-40 h-[220px] xs:h-[245px] sm:h-[295px] md:h-[320px] bg-crimson z-0 shadow-[0_10px_30px_rgba(var(--accent-primary-rgb),0.22)]"
                  />

                  {/* Top Graphic Typography Zone */}
                  <div className="relative z-10 px-4 pt-5 pb-3 sm:px-8 sm:pt-7 sm:pb-4">
                    {/* Top Bar: Project Ownership Label & SM Logo */}
                    <div className="flex items-start justify-between gap-4 mb-3 sm:mb-4">
                      <div className="text-[10px] xs:text-[11px] sm:text-xs font-sans font-extrabold uppercase tracking-[0.14em] text-ink leading-tight">
                        <span className="block">BUILT</span>
                        <span className="block">BY ME</span>
                      </div>

                      <Image
                        src="/logo-dark.png"
                        alt="SM Monogram"
                        width={40}
                        height={22}
                        className="w-7 sm:w-9 h-auto object-contain opacity-90"
                      />
                    </div>

                    {/* Side Margin Triangles + Stacked Kinetic Display Typography */}
                    <div className="relative flex items-center justify-center py-2 sm:py-3">
                      <span
                        aria-hidden="true"
                        className="hidden xs:inline-block w-0 h-0 border-y-[4px] border-y-transparent border-l-[6px] border-l-ink shrink-0"
                      />

                      <div className="flex-1 flex flex-col items-center justify-center select-none pointer-events-none">
                        <div className="font-sans font-black italic uppercase tracking-[-0.04em] text-[30px] xs:text-[42px] sm:text-[58px] md:text-[72px] lg:text-[84px] leading-[0.84] whitespace-nowrap -rotate-2">
                          <span className="text-ink">PRO</span>
                          <span
                            className="text-transparent"
                            style={{ WebkitTextStroke: "1.5px #1A1A1A" }}
                          >
                            JECTS
                          </span>
                        </div>
                        <div className="font-sans font-black italic uppercase tracking-[-0.04em] text-[30px] xs:text-[42px] sm:text-[58px] md:text-[72px] lg:text-[84px] leading-[0.84] whitespace-nowrap rotate-1 -mt-1 sm:-mt-2 translate-x-2 sm:translate-x-5">
                          <span
                            className="text-transparent"
                            style={{ WebkitTextStroke: "1.5px #1A1A1A" }}
                          >
                            PROJ
                          </span>
                          <span className="text-ink">ECTS</span>
                        </div>
                      </div>

                      <span
                        aria-hidden="true"
                        className="hidden xs:inline-block w-0 h-0 border-y-[4px] border-y-transparent border-r-[6px] border-r-ink shrink-0"
                      />
                    </div>

                    {/* Bottom Swiss Credit Line Flanking Crimson Pillar */}
                    <div className="flex items-center justify-between gap-2 pt-3 sm:pt-4 text-[8.5px] xs:text-[9.5px] sm:text-[10.5px] font-mono font-bold uppercase tracking-[0.16em] text-ink/75">
                      <span>SHALIMAR MEHRA</span>
                      <span className="hidden sm:inline text-white/95 font-extrabold">
                        {String(filteredProjects.length).padStart(2, "0")} SHIPPED
                      </span>
                      <span className="text-right">CLIENT &amp; WEB BUILDS</span>
                    </div>
                  </div>

                  {/* Fanned Semicircular Collector Card Stage */}
                  <div className="relative z-10 pt-4 sm:pt-6 pb-16 sm:pb-20 px-2 overflow-hidden">
                    {/* Arc Viewport */}
                    <div className="relative h-[235px] xs:h-[270px] sm:h-[310px] md:h-[330px] w-full flex items-center justify-center">
                      {filteredProjects.map((project, idx) => {
                        const offset = getCircularOffset(
                          idx,
                          safeActiveIdx,
                          filteredProjects.length,
                        );
                        const absOffset = Math.abs(offset);
                        const isCenter = offset === 0;
                        const isVisible = absOffset <= 2.5;

                        // Fan arc geometry: angle + X spread + Y downward curve
                        const angle = offset * 12;
                        const translateY = absOffset * absOffset * 11;
                        const scale = isCenter
                          ? 1.04
                          : Math.max(0.84, 1 - absOffset * 0.06);
                        const zIndex = 30 - Math.round(absOffset * 6);

                        const finishClasses =
                          project.cardFinish === "crimson"
                            ? "bg-crimson border-crimson-light/40 text-white"
                            : project.cardFinish === "dark"
                              ? "bg-[#121317] border-white/15 text-white"
                              : "bg-white border-warm-gray-200 text-ink";

                        return (
                          <button
                            key={project.id}
                            type="button"
                            onClick={() => {
                              if (isCenter) {
                                setSelectedProjectModal(project);
                              } else {
                                setActiveDeckIdx(idx);
                              }
                            }}
                            aria-label={
                              isCenter
                                ? `Open ${project.title} case study`
                                : `Focus ${project.title}`
                            }
                            style={{
                              zIndex,
                              opacity: isVisible ? 1 : 0,
                              pointerEvents: isVisible ? "auto" : "none",
                              transform: `translate3d(calc(${offset} * clamp(50px, 11vw, 118px)), ${translateY}px, 0) rotate(${angle}deg) scale(${scale})`,
                            }}
                            className={`group absolute top-2 w-[142px] xs:w-[164px] sm:w-[194px] md:w-[214px] aspect-[3/4] rounded-2xl sm:rounded-3xl border p-2 sm:p-2.5 flex flex-col justify-between text-left cursor-pointer transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                              isCenter
                                ? "shadow-[0_26px_60px_rgba(0,0,0,0.28)] ring-2 ring-crimson/35"
                                : "shadow-[0_18px_40px_rgba(0,0,0,0.18)] hover:brightness-105"
                            } ${finishClasses}`}
                            data-cursor-text={isCenter ? "OPEN" : "VIEW"}
                          >
                            {/* Card Micro Top Metadata */}
                            <div className="flex items-center justify-between gap-1 px-1 pt-0.5 text-[8px] sm:text-[9px] font-mono uppercase tracking-wider opacity-85 shrink-0">
                              <span className="font-bold">
                                #{String(project.id).padStart(2, "0")} ·{" "}
                                {project.year}
                              </span>
                              {project.featured && (
                                <FaStar className="text-[8px] text-amber-400 shrink-0" />
                              )}
                            </div>

                            {/* Inner Visual Frame */}
                            <div className="relative w-full flex-1 my-1.5 rounded-xl overflow-hidden bg-black/15">
                              <Image
                                src={project.image}
                                alt={project.title}
                                fill
                                sizes="(max-width: 640px) 170px, 220px"
                                className={`object-cover transition-transform duration-500 ${
                                  isCenter
                                    ? "group-hover:scale-105"
                                    : "grayscale-[25%] group-hover:grayscale-0"
                                }`}
                              />
                              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />

                              {isCenter && (
                                <span className="absolute bottom-2 right-2 px-2 py-0.5 rounded-full bg-white/95 text-ink text-[8px] font-mono font-bold uppercase tracking-wider flex items-center gap-1 shadow-sm opacity-95 group-hover:bg-crimson group-hover:text-white transition-colors">
                                  <FaExpandAlt className="text-[7px]" />
                                  Open
                                </span>
                              )}
                            </div>

                            {/* Card Bottom Title Stamp */}
                            <div className="px-1 pb-0.5 shrink-0">
                              <p className="text-[8px] font-mono uppercase tracking-wider opacity-70 truncate">
                                {project.category}
                              </p>
                              <h3 className="font-serif text-xs sm:text-sm font-bold leading-tight truncate">
                                {project.shortTitle || project.title}
                              </h3>
                            </div>
                          </button>
                        );
                      })}
                    </div>

                    {/* Circular Dashed Dial Ring anchored below Fan Center (matching ▲ ME ring) */}
                    <div className="pointer-events-none absolute -bottom-24 sm:-bottom-28 left-1/2 -translate-x-1/2 w-52 h-52 sm:w-64 sm:h-64 rounded-full border border-dashed border-ink/25 flex items-start justify-center pt-3 sm:pt-3.5 bg-[#EAE8E3]/45 backdrop-blur-xs z-20">
                      <div className="pointer-events-auto flex items-center gap-2 sm:gap-3">
                        <button
                          type="button"
                          onClick={handleDeckPrev}
                          aria-label="Previous project card"
                          className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white border border-warm-gray-200 hover:bg-crimson hover:text-white hover:border-crimson text-ink flex items-center justify-center transition-all shadow-xs cursor-pointer active:scale-95"
                        >
                          <FaChevronLeft className="text-[10px]" />
                        </button>

                        <div className="flex flex-col items-center leading-none">
                          <span
                            aria-hidden="true"
                            className="w-0 h-0 border-x-[4px] border-x-transparent border-b-[6px] border-b-crimson mb-1"
                          />
                          <span className="text-[10px] sm:text-xs font-mono font-black tracking-[0.18em] text-ink uppercase">
                            {String(safeActiveIdx + 1).padStart(2, "0")} /{" "}
                            {String(filteredProjects.length).padStart(2, "0")}
                          </span>
                        </div>

                        <button
                          type="button"
                          onClick={handleDeckNext}
                          aria-label="Next project card"
                          className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white border border-warm-gray-200 hover:bg-crimson hover:text-white hover:border-crimson text-ink flex items-center justify-center transition-all shadow-xs cursor-pointer active:scale-95"
                        >
                          <FaChevronRight className="text-[10px]" />
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Active Card Quick Readout & Case Study Bar */}
                  <div className="relative z-20 bg-white/95 backdrop-blur-md border-t border-warm-gray-200 px-4 py-4 sm:px-7 sm:py-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <span className="px-2 py-0.5 rounded bg-ink text-white text-[9px] font-mono font-bold">
                          PROJECT #{String(activeDeckProject.id).padStart(2, "0")}
                        </span>
                        <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-crimson">
                          {activeDeckProject.category} · {activeDeckProject.year}
                        </span>
                        <div className="hidden sm:flex items-center gap-1">
                          {activeDeckProject.tags.slice(0, 3).map((tag) => (
                            <span
                              key={tag}
                              className="px-1.5 py-0.5 rounded bg-warm-gray-100 text-gray-600 text-[9px] font-mono"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                      <h3
                        onClick={() => setSelectedProjectModal(activeDeckProject)}
                        className="font-serif text-lg sm:text-xl font-bold text-ink hover:text-crimson transition-colors cursor-pointer truncate"
                      >
                        {activeDeckProject.title}
                      </h3>
                      <p className="text-gray-500 text-xs leading-relaxed line-clamp-1 mt-0.5 max-w-2xl">
                        {activeDeckProject.description}
                      </p>
                    </div>

                    {/* Active Metrics + Action Buttons */}
                    <div className="flex flex-wrap sm:flex-nowrap items-center justify-between lg:justify-end gap-3 shrink-0">
                      {activeDeckProject.metrics && (
                        <div className="grid grid-cols-3 divide-x divide-warm-gray-200 bg-warm-gray-50 border border-warm-gray-200/70 rounded-xl px-2 py-1.5">
                          {activeDeckProject.metrics.map((m, i) => (
                            <div key={i} className="px-2.5 text-center">
                              <div className="text-[11px] font-mono font-bold text-ink leading-tight">
                                {m.value}
                              </div>
                              <div className="text-[8px] uppercase tracking-wider text-gray-400 font-semibold">
                                {m.label}
                              </div>
                            </div>
                          ))}
                        </div>
                      )}

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setSelectedProjectModal(activeDeckProject)}
                          className="px-4 py-2 bg-crimson hover:bg-crimson-dark text-white text-[11px] font-bold uppercase tracking-wider rounded-full shadow-sm transition-all flex items-center gap-1.5 cursor-pointer"
                        >
                          <span>Case Study</span>
                          <FaArrowRight className="text-[9px]" />
                        </button>
                        {activeDeckProject.link && (
                          <a
                            href={activeDeckProject.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-2 rounded-full bg-warm-gray-100 hover:bg-ink hover:text-white text-ink transition-colors"
                            title="Visit Live Site"
                          >
                            <FaExternalLinkAlt className="text-[10px]" />
                          </a>
                        )}
                        {activeDeckProject.github && (
                          <a
                            href={activeDeckProject.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-2 rounded-full bg-warm-gray-100 hover:bg-ink hover:text-white text-gray-600 transition-colors"
                            title="View GitHub Code"
                          >
                            <FaGithub className="text-xs" />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* VIEW MODE 2: COMPACT 3-COLUMN EDITORIAL GRID */}
              {viewMode === "grid" && (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-5">
                  {filteredProjects.map((project) => (
                    <Card3D
                      key={project.id}
                      intensity={5}
                      scale={1.012}
                      glareColor="rgba(var(--accent-primary-rgb), 0.08)"
                      className="rounded-2xl flex flex-col"
                    >
                      <div className="group flex flex-col flex-1 bg-white/95 border border-warm-gray-200/80 rounded-2xl overflow-hidden hover:border-crimson/45 hover:shadow-[0_18px_40px_-14px_rgba(17,24,39,0.14)] transition-all duration-300 relative">
                        <div
                          onClick={() => setSelectedProjectModal(project)}
                          className="relative aspect-[16/9] w-full overflow-hidden bg-warm-gray-100 cursor-pointer"
                        >
                          <Image
                            src={project.image}
                            alt={project.title}
                            fill
                            sizes="(max-width: 768px) 90vw, (max-width: 1280px) 45vw, 30vw"
                            className="object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/15 to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-300" />

                          <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between gap-2 z-10 pointer-events-none">
                            <div className="flex items-center gap-1.5">
                              <span className="px-2 py-0.5 rounded-full bg-ink/85 backdrop-blur-md text-white text-[9px] font-mono font-bold">
                                {String(project.id).padStart(2, "0")}
                              </span>
                              {project.featured && (
                                <span className="px-2 py-0.5 rounded-full bg-amber-400/95 text-[#141414] text-[8.5px] font-bold uppercase tracking-wider flex items-center gap-1 shadow-xs">
                                  <FaStar className="text-[8px]" /> Featured
                                </span>
                              )}
                            </div>

                            <span className="px-2.5 py-0.5 rounded-full bg-white/95 backdrop-blur-md text-ink text-[9px] font-bold uppercase tracking-wider shadow-xs">
                              {project.category}
                            </span>
                          </div>

                          <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between z-10 pointer-events-none">
                            <span className="text-[9px] font-mono text-white/85 bg-black/45 backdrop-blur-xs px-2 py-0.5 rounded">
                              {project.year}
                            </span>
                            <span className="text-white text-[10px] font-bold uppercase tracking-wider flex items-center gap-1.5 opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                              <FaExpandAlt className="text-crimson-light text-[9px]" /> Inspect
                            </span>
                          </div>
                        </div>

                        <div className="p-3.5 sm:p-4 flex flex-col flex-grow bg-white">
                          <h3
                            onClick={() => setSelectedProjectModal(project)}
                            className="font-serif text-base sm:text-lg font-bold text-ink hover:text-crimson transition-colors leading-snug cursor-pointer line-clamp-1 mb-1"
                          >
                            {project.title}
                          </h3>

                          <p className="text-gray-500 text-[11px] sm:text-xs leading-relaxed mb-3 line-clamp-2">
                            {project.description}
                          </p>

                          {project.metrics && (
                            <div className="grid grid-cols-3 divide-x divide-warm-gray-200/70 py-1.5 px-1 bg-warm-gray-50/90 rounded-lg border border-warm-gray-100 mb-3">
                              {project.metrics.map((m, i) => (
                                <div key={i} className="text-center px-1">
                                  <div className="text-[11px] font-bold text-ink font-mono leading-tight">
                                    {m.value}
                                  </div>
                                  <div className="text-[8.5px] uppercase tracking-wider text-gray-400 font-semibold truncate">
                                    {m.label}
                                  </div>
                                </div>
                              ))}
                            </div>
                          )}

                          <div className="flex items-center gap-1 mb-3 overflow-hidden">
                            {project.tags.slice(0, 3).map((tag) => (
                              <span
                                key={tag}
                                className="px-2 py-0.5 text-[9.5px] font-mono font-medium rounded bg-warm-gray-100 text-gray-600 whitespace-nowrap"
                              >
                                {tag}
                              </span>
                            ))}
                            {project.tags.length > 3 && (
                              <span className="text-[9.5px] font-mono text-gray-400 font-semibold pl-0.5">
                                +{project.tags.length - 3}
                              </span>
                            )}
                          </div>

                          <div className="mt-auto pt-2.5 border-t border-warm-gray-100 flex items-center justify-between">
                            <button
                              type="button"
                              onClick={() => setSelectedProjectModal(project)}
                              className="text-[11px] font-bold text-crimson hover:underline flex items-center gap-1 cursor-pointer"
                            >
                              <span>Case Study</span>
                              <FaArrowRight className="text-[9px]" />
                            </button>

                            <div className="flex items-center gap-3">
                              {project.link && (
                                <a
                                  href={project.link}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="text-[11px] font-bold text-ink hover:text-crimson transition-colors flex items-center gap-1"
                                  title="Visit Live Website"
                                >
                                  <span>Live</span>
                                  <FaExternalLinkAlt className="text-[9px]" />
                                </a>
                              )}
                              {project.github && (
                                <a
                                  href={project.github}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="text-[11px] font-bold text-gray-400 hover:text-ink transition-colors flex items-center gap-1"
                                  title="View Code Repository"
                                >
                                  <FaGithub className="text-xs" />
                                  <span>Code</span>
                                </a>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    </Card3D>
                  ))}
                </div>
              )}

              {/* VIEW MODE 3: ULTRA-COMPACT ARCHITECTURAL LIST */}
              {viewMode === "list" && (
                <div className="flex flex-col divide-y divide-warm-gray-200/80 border border-warm-gray-200/80 bg-white/95 rounded-2xl overflow-hidden shadow-xs">
                  {filteredProjects.map((project) => (
                    <div
                      key={project.id}
                      className="px-4 py-3 sm:px-5 sm:py-3.5 hover:bg-warm-gray-50/90 transition-colors flex flex-col md:flex-row md:items-center justify-between gap-3 group"
                    >
                      <div className="flex items-center gap-3.5 min-w-0">
                        <div
                          className="relative w-16 h-11 rounded-lg overflow-hidden shrink-0 bg-warm-gray-100 cursor-pointer border border-warm-gray-200"
                          onClick={() => setSelectedProjectModal(project)}
                        >
                          <Image
                            src={project.image}
                            alt={project.title}
                            fill
                            sizes="64px"
                            className="object-cover group-hover:scale-110 transition-transform duration-500"
                          />
                        </div>
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2 mb-0.5">
                            <span className="text-[10px] font-mono font-bold text-crimson">
                              {String(project.id).padStart(2, "0")}
                            </span>
                            <h3
                              onClick={() => setSelectedProjectModal(project)}
                              className="font-serif text-sm sm:text-base font-bold text-ink group-hover:text-crimson transition-colors cursor-pointer truncate"
                            >
                              {project.title}
                            </h3>
                            <span className="text-[9px] font-semibold uppercase px-2 py-0.5 bg-warm-gray-100 text-gray-600 rounded-full">
                              {project.category}
                            </span>
                          </div>
                          <p className="text-gray-500 text-[11px] line-clamp-1 max-w-xl">
                            {project.description}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center justify-between md:justify-end gap-3 shrink-0 pt-2 md:pt-0 border-t md:border-t-0 border-warm-gray-100">
                        <div className="hidden lg:flex items-center gap-1">
                          {project.tags.slice(0, 3).map((tag) => (
                            <span
                              key={tag}
                              className="px-2 py-0.5 text-[9.5px] font-mono bg-warm-gray-100 text-gray-600 rounded"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => setSelectedProjectModal(project)}
                            className="px-3 py-1 bg-warm-gray-100 hover:bg-crimson hover:text-white text-ink text-[11px] font-bold rounded-full transition-colors cursor-pointer"
                          >
                            Case Study
                          </button>
                          {project.link && (
                            <a
                              href={project.link}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="p-1.5 text-ink hover:text-crimson transition-colors"
                              title="Live Site"
                            >
                              <FaExternalLinkAlt className="text-[11px]" />
                            </a>
                          )}
                          {project.github && (
                            <a
                              href={project.github}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="p-1.5 text-gray-400 hover:text-ink transition-colors"
                              title="Code Repo"
                            >
                              <FaGithub className="text-xs" />
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </>
          ) : (
            /* Compact Empty State */
            <div className="py-12 text-center bg-white/95 border border-warm-gray-200/80 rounded-2xl shadow-2xs">
              <div className="w-10 h-10 rounded-full bg-warm-gray-100 flex items-center justify-center mx-auto mb-3 text-gray-400 text-sm">
                <FaSearch />
              </div>
              <h3 className="font-serif text-base font-bold text-ink mb-1">
                No project matches found
              </h3>
              <p className="text-gray-500 text-xs max-w-xs mx-auto mb-4">
                Try clearing your keyword, category, or stack filter.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="px-4 py-2 bg-crimson hover:bg-crimson-dark text-white text-xs font-bold rounded-full transition-colors shadow-xs cursor-pointer"
              >
                Reset All Filters
              </button>
            </div>
          )}

          {/* Sleek Compact Editorial CTA Strip */}
          <div className="mt-6 sm:mt-8 bg-[#0F1115] text-white rounded-2xl px-5 py-4 sm:px-6 sm:py-5 relative overflow-hidden shadow-lg border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3.5">
            <div className="absolute -right-10 -top-10 w-40 h-40 bg-crimson/20 rounded-full blur-2xl pointer-events-none" />
            <div className="relative z-10 min-w-0">
              <span className="text-crimson-light text-[9.5px] font-mono font-bold uppercase tracking-widest block mb-0.5">
                Custom Engineering &amp; Product Builds
              </span>
              <div className="flex flex-col sm:flex-row sm:items-baseline sm:gap-2.5">
                <h3 className="font-serif text-base sm:text-lg font-bold text-white tracking-tight">
                  Have a vision for your next web product?
                </h3>
                <span className="text-warm-gray-400 text-[11px] sm:text-xs">
                  Next.js apps, SaaS platforms &amp; custom CMS systems.
                </span>
              </div>
            </div>
            <a
              href="#contact"
              onClick={scrollToContact}
              className="relative z-10 shrink-0 px-5 py-2.5 bg-crimson hover:bg-crimson-dark text-white text-[11px] uppercase font-bold tracking-wider rounded-full shadow-md transition-all flex items-center justify-center gap-1.5"
            >
              <span>Initiate Project</span>
              <FaArrowRight className="text-[10px]" />
            </a>
          </div>
        </div>
      </div>

      {/* COMPACT PROJECT CASE STUDY MODAL (Portaled above navbar & stacking contexts) */}
      {selectedProjectModal &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            onClick={() => setSelectedProjectModal(null)}
            className="fixed inset-0 z-[9995] flex items-center justify-center p-4 sm:p-6 bg-ink/75 backdrop-blur-md animate-fade-in overflow-y-auto"
          >
            <div
              className="bg-white text-ink w-[90%] max-w-2xl rounded-2xl overflow-hidden shadow-2xl relative border border-warm-gray-200 animate-scale-in max-h-[88dvh] flex flex-col"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header Bar */}
              <div className="sticky top-0 z-30 bg-white/95 backdrop-blur-md px-5 py-3.5 border-b border-warm-gray-100 flex items-center justify-between shrink-0">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-crimson inline-block" />
                  <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-gray-500">
                    Case Study {String(selectedProjectModal.id).padStart(2, "0")} ·{" "}
                    {selectedProjectModal.year}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProjectModal(null)}
                  className="w-7 h-7 rounded-full bg-warm-gray-100 hover:bg-crimson hover:text-white text-gray-600 flex items-center justify-center transition-colors cursor-pointer"
                  title="Close modal (Esc)"
                >
                  <FaTimes className="text-xs" />
                </button>
              </div>

              {/* Scrollable Body */}
              <div className="p-4 sm:p-6 overflow-y-auto space-y-5">
                {/* Compact Cinematic 21:9 Banner */}
                <div className="relative aspect-[21/9] w-full rounded-xl overflow-hidden bg-warm-gray-100 border border-warm-gray-200 shadow-xs">
                  <Image
                    src={selectedProjectModal.image}
                    alt={selectedProjectModal.title}
                    fill
                    sizes="(max-width: 768px) 90vw, 672px"
                    className="object-cover"
                  />
                  <div className="absolute bottom-3 left-3 flex items-center gap-2 pointer-events-none">
                    <span className="px-2.5 py-0.5 bg-ink/90 backdrop-blur-md text-white text-[10px] font-bold rounded-full">
                      {selectedProjectModal.category}
                    </span>
                  </div>
                </div>

                {/* Title & Summary */}
                <div>
                  <h2 className="font-serif text-xl sm:text-2xl font-bold text-ink mb-2 leading-tight">
                    {selectedProjectModal.title}
                  </h2>
                  <p className="text-gray-600 text-xs sm:text-sm leading-relaxed">
                    {selectedProjectModal.longDescription ||
                      selectedProjectModal.description}
                  </p>
                </div>

                {/* Performance Metrics Strip */}
                {selectedProjectModal.metrics && (
                  <div className="grid grid-cols-3 divide-x divide-warm-gray-200/80 py-2.5 px-2 bg-warm-gray-50 rounded-xl border border-warm-gray-200/60">
                    {selectedProjectModal.metrics.map((m, i) => (
                      <div key={i} className="text-center px-2">
                        <div className="text-sm sm:text-base font-bold font-mono text-ink">
                          {m.value}
                        </div>
                        <div className="text-[10px] text-gray-500 font-medium">
                          {m.label}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Key Deliverables Grid */}
                {selectedProjectModal.features && (
                  <div>
                    <h4 className="text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-2 font-mono">
                      Key Deliverables
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {selectedProjectModal.features.map((feat, i) => (
                        <div
                          key={i}
                          className="flex items-start gap-2 text-xs text-gray-700 p-2 bg-warm-gray-50/70 border border-warm-gray-100 rounded-lg"
                        >
                          <FaCheckCircle className="text-crimson text-[10px] shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Stack Strip */}
                <div className="p-3.5 bg-[#0F1115] text-white rounded-xl text-xs space-y-2.5">
                  <div className="flex items-center gap-2 text-crimson-light font-mono font-semibold text-[11px]">
                    <FaLaptopCode />
                    <span>{selectedProjectModal.architecture}</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5 pt-2 border-t border-white/10">
                    {selectedProjectModal.tags.map((t) => (
                      <span
                        key={t}
                        className="px-2 py-0.5 text-[10px] font-mono bg-white/10 text-warm-gray-200 rounded"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Modal Footer */}
              <div className="px-5 py-3.5 bg-warm-gray-50 border-t border-warm-gray-200 flex flex-wrap items-center justify-between gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() => setSelectedProjectModal(null)}
                  className="px-3 py-1.5 text-xs font-bold text-gray-500 hover:text-ink transition-colors cursor-pointer"
                >
                  Close
                </button>

                <div className="flex items-center gap-2.5">
                  {selectedProjectModal.github && (
                    <a
                      href={selectedProjectModal.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3.5 py-2 bg-white border border-warm-gray-200 text-ink text-xs font-bold rounded-full hover:border-ink transition-all flex items-center gap-1.5 shadow-2xs"
                    >
                      <FaGithub />
                      <span>Code</span>
                    </a>
                  )}
                  {selectedProjectModal.link && (
                    <a
                      href={selectedProjectModal.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2 bg-crimson hover:bg-crimson-dark text-white text-xs font-bold rounded-full shadow-sm transition-all flex items-center gap-1.5"
                    >
                      <span>Visit Live</span>
                      <FaExternalLinkAlt className="text-[10px]" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </section>
  );
};

export default Projects;
