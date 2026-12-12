"use client";
import React, { useState, useEffect, useRef, useMemo } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import {
  FaBriefcase,
  FaRocket,
  FaBrain,
  FaLaptopCode,
  FaCheckCircle,
  FaChevronLeft,
  FaChevronRight,
  FaChevronDown,
  FaExternalLinkAlt,
  FaCalendarAlt,
  FaMapMarkerAlt,
  FaArrowRight,
} from "react-icons/fa";

const TRACK_FILTERS = [
  { id: "ALL", label: "Full Journey" },
  { id: "WORK", label: "Work & Studio" },
  { id: "GROWTH", label: "AI & Foundation" },
];

const JOURNEY_MILESTONES = [
  {
    id: "devdossier",
    index: "01",
    track: "WORK",
    badge: "Active Leadership",
    statusType: "live",
    role: "Founder & Lead Developer",
    company: "Dev Dossier",
    location: "New Delhi · Digital Studio",
    period: "July 2024 – Present",
    duration: "Active",
    icon: <FaRocket />,
    summary:
      "Founded and operate Dev Dossier, an end-to-end web engineering studio delivering fast, search-structured, and conversion-focused digital platforms.",
    highlights: [
      "Architect full-stack web applications using Next.js 15 App Router, React, and Tailwind CSS design systems.",
      "Own direct client discovery, technical scoping, milestone planning, and Vercel/Cloudflare production rollouts.",
      "Collaborate with developers and designers while enforcing responsive UI audits, performance standards, and clean code.",
    ],
    stack: ["Next.js 15", "React 19", "Tailwind CSS", "Node.js", "Vercel"],
    ctaLabel: "Visit Dev Dossier",
    ctaHref: "https://devdossier.in/",
    external: true,
  },
  {
    id: "ai-studies",
    index: "02",
    track: "GROWTH",
    badge: "Current Focus",
    statusType: "learning",
    role: "AI & Machine Learning Explorer",
    company: "Post-BCA Specialization & R&D",
    location: "New Delhi · Continuous Research",
    period: "2024 – Present",
    duration: "Ongoing",
    icon: <FaBrain />,
    summary:
      "Pursuing deeper studies in Artificial Intelligence & Machine Learning—bridging modern full-stack engineering with intelligent data and LLM workflows.",
    highlights: [
      "Building practical foundations in Python, data analysis pipelines, and supervised learning concepts.",
      "Experimenting with TensorFlow / PyTorch model workflows alongside prompt orchestration and AI API integrations.",
      "Designing interactive interfaces that surface streaming AI responses and automation cleanly on the web.",
    ],
    stack: ["Python", "Machine Learning", "TensorFlow", "NLP / LLMs", "REST APIs"],
    ctaLabel: "Inspect AI Capabilities",
    ctaTargetId: "skills",
    external: false,
  },
  {
    id: "freelance",
    index: "03",
    track: "WORK",
    badge: "Client Delivery",
    statusType: "milestone",
    role: "Freelance Web Developer",
    company: "Independent Client Practice",
    location: "India & Global Clients · Remote",
    period: "July 2023 – May 2024",
    duration: "11 mos",
    icon: <FaLaptopCode />,
    summary:
      "Designed, built, and maintained custom digital experiences and corporate portals for logistics, publishing, and growing service businesses.",
    highlights: [
      "Engineered logistics freight workflows (24/7 Delivery Experts) and high-traffic media publishing systems (The Lamen).",
      "Implemented responsive mobile-first layouts, Elementor/WordPress customizations, PHP integrations, and Cloudflare edge caching.",
      "Tuned on-page SEO schema, Redis object caching, and Core Web Vitals for faster load speed and higher lead capture.",
    ],
    stack: ["JavaScript", "HTML5 / CSS3", "WordPress", "PHP", "Cloudflare SEO"],
    ctaLabel: "View Client Builds",
    ctaTargetId: "projects",
    external: false,
  },
  {
    id: "ventures-bca",
    index: "04",
    track: "GROWTH",
    badge: "Early Craft & BCA",
    statusType: "milestone",
    role: "Web Developer & Side Ventures",
    company: "Self-Initiated Builds · IGNOU BCA",
    location: "New Delhi · Foundation Years",
    period: "Feb 2022 – Feb 2023",
    duration: "1 year",
    icon: <FaBriefcase />,
    summary:
      "Launched independent web blogs, affiliate portals, and utility comparison tools while completing BCA (June 2019–2022) and developer simulations.",
    highlights: [
      "Shipped end-to-end editorial sites and comparison tools while mastering debugging, traffic SEO, and analytics.",
      "Graduated with a Bachelor of Computer Applications (IGNOU) alongside a Master Diploma in Computer Engineering.",
      "Completed Accenture Developer Virtual Experience & database engineering training (MySQL & React).",
    ],
    stack: ["HTML5 / CSS3", "JavaScript", "MySQL", "On-Page SEO", "C++ / PHP"],
    ctaLabel: "Read Full Credentials",
    ctaTargetId: "about",
    external: false,
  },
];

const VELOCITY_METRICS = [
  { code: "01", label: "Venture Founded", value: "Dev Dossier" },
  { code: "02", label: "Active Tenure", value: "3+ Years" },
  { code: "03", label: "Current Track", value: "Full-Stack + AI" },
  { code: "04", label: "Delivery Scope", value: "Design to Deploy" },
];

const MilestoneActionLink = ({ item, onScrollToSection, variant = "inline" }) => {
  const pillClasses =
    variant === "pill"
      ? item.external
        ? "px-5 py-2.5 rounded-full bg-crimson hover:bg-crimson-dark text-white text-xs font-bold uppercase tracking-wider inline-flex items-center gap-2 shadow-sm transition-all"
        : "px-5 py-2.5 rounded-full bg-ink hover:bg-crimson text-white text-xs font-bold uppercase tracking-wider inline-flex items-center gap-2 shadow-sm transition-all cursor-pointer"
      : "inline-flex items-center gap-1.5 text-xs font-bold text-crimson hover:underline cursor-pointer";

  if (item.external) {
    return (
      <a
        href={item.ctaHref}
        target="_blank"
        rel="noopener noreferrer"
        className={pillClasses}
      >
        <span>{item.ctaLabel}</span>
        <FaExternalLinkAlt className="text-[10px]" />
      </a>
    );
  }

  return (
    <button
      type="button"
      onClick={() => onScrollToSection(item.ctaTargetId)}
      className={pillClasses}
    >
      <span>{item.ctaLabel}</span>
      <FaArrowRight className="text-[10px]" />
    </button>
  );
};

const Experience = () => {
  const [activeTrack, setActiveTrack] = useState("ALL");
  const [activeId, setActiveId] = useState(JOURNEY_MILESTONES[0].id);

  const sectionRef = useRef(null);
  const lineRef = useRef(null);

  const filteredMilestones = useMemo(() => {
    if (activeTrack === "ALL") return JOURNEY_MILESTONES;
    return JOURNEY_MILESTONES.filter((item) => item.track === activeTrack);
  }, [activeTrack]);

  const activeIndex = useMemo(() => {
    const found = filteredMilestones.findIndex((m) => m.id === activeId);
    return found >= 0 ? found : 0;
  }, [filteredMilestones, activeId]);

  const activeMilestone = filteredMilestones[activeIndex] || JOURNEY_MILESTONES[0];

  useEffect(() => {
    const reducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reducedMotion) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      if (lineRef.current) {
        gsap.fromTo(
          lineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: ".journey-rail-container",
              start: "top 80%",
              end: "bottom 60%",
              scrub: 1.1,
            },
          },
        );
      }

      gsap.from(".journey-node-card", {
        scrollTrigger: {
          trigger: ".journey-rail-container",
          start: "top 88%",
          once: true,
        },
        y: 18,
        opacity: 0,
        duration: 0.55,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "opacity,transform",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleTrackChange = (trackId) => {
    setActiveTrack(trackId);
    const nextList =
      trackId === "ALL"
        ? JOURNEY_MILESTONES
        : JOURNEY_MILESTONES.filter((m) => m.track === trackId);
    if (nextList.length > 0) {
      setActiveId(nextList[0].id);
    }
  };

  const handleStep = (dir) => {
    if (filteredMilestones.length === 0) return;
    const nextIdx =
      (activeIndex + dir + filteredMilestones.length) %
      filteredMilestones.length;
    setActiveId(filteredMilestones[nextIdx].id);
  };

  const handleScrollToSection = (targetId) => {
    const el = document.getElementById(targetId);
    if (el) {
      const navOffset = document.getElementById("portfolio-toggle-container")
        ? 118
        : 76;
      const top = el.getBoundingClientRect().top + window.scrollY - navOffset;
      window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
    }
  };

  return (
    <section
      ref={sectionRef}
      id="experience"
      className="py-14 sm:py-16 lg:py-20 relative overflow-x-clip scroll-mt-32"
    >
      <div className="w-[90%] mx-auto relative">
        {/* Large section number watermark */}
        <div
          aria-hidden="true"
          className="scroll-watermark absolute -top-5 sm:-top-8 -left-3 sm:-left-7 font-serif font-light text-[72px] xs:text-[90px] sm:text-[124px] md:text-[148px] leading-none text-warm-gray-300/55 pointer-events-none select-none z-0"
          data-speed="-0.15"
        >
          04
        </div>

        <div className="relative z-10">
          {/* Header + Track Filter Pills */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-6 sm:mb-8">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="w-7 h-[2px] bg-crimson inline-block" />
                <span className="text-crimson text-[10px] sm:text-xs font-mono tracking-widest uppercase font-bold">
                  Career Timeline
                </span>
              </div>
              <h2 className="font-serif text-2xl xs:text-3xl sm:text-4xl lg:text-[42px] font-bold text-ink tracking-tight leading-tight">
                Professional Journey
              </h2>
              <p className="text-gray-500 font-sans mt-1.5 text-xs sm:text-sm max-w-xl leading-snug">
                Interactive progression from foundation projects and client
                platforms to founding Dev Dossier &amp; advancing into AI/ML.
              </p>
            </div>

            {/* Interactive Track Selector Pills */}
            <div className="flex items-center gap-1 p-1 rounded-full bg-white/85 border border-warm-gray-200/90 shadow-2xs w-fit max-w-full overflow-x-auto no-scrollbar shrink-0">
              {TRACK_FILTERS.map((tab) => {
                const active = activeTrack === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => handleTrackChange(tab.id)}
                    className={`px-3 sm:px-4 py-1.5 rounded-full text-[10px] sm:text-[11px] font-mono font-bold uppercase tracking-wider whitespace-nowrap transition-all cursor-pointer ${
                      active
                        ? "bg-crimson text-white shadow-xs"
                        : "text-gray-500 hover:text-ink"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Career Velocity Telemetry Strip */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3.5 mb-7 sm:mb-9">
            {VELOCITY_METRICS.map((item) => (
              <div
                key={item.code}
                className="rounded-2xl bg-white/85 backdrop-blur-md border border-warm-gray-200/80 px-3.5 py-3 sm:px-4 sm:py-3.5 shadow-2xs hover:border-crimson/40 transition-colors"
              >
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="text-[9px] font-mono font-bold uppercase tracking-widest text-gray-400">
                    {item.label}
                  </span>
                  <span className="text-[9px] font-mono font-bold text-crimson/70">
                    {item.code}
                  </span>
                </div>
                <p className="font-serif text-sm xs:text-base sm:text-lg font-bold text-ink truncate">
                  {item.value}
                </p>
              </div>
            ))}
          </div>

          {/* Interactive Master-Detail Stage (Mobile Accordion Timeline + Desktop 5/7 Inspector) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
            {/* LEFT COLUMN: Vertical Scrubbed Timeline Rail + Selectable Milestones */}
            <div className="lg:col-span-5 journey-rail-container relative pl-6 sm:pl-7 space-y-3.5 sm:space-y-4">
              {/* Background Vertical Rail */}
              <div
                aria-hidden="true"
                className="absolute left-[7px] top-4 bottom-4 w-[2px] bg-warm-gray-200 rounded-full"
              />
              {/* Animated Scroll-Scrubbed Progress Line */}
              <div
                ref={lineRef}
                aria-hidden="true"
                className="absolute left-[7px] top-4 bottom-4 w-[2px] bg-crimson origin-top rounded-full z-10"
              />

              {filteredMilestones.map((item) => {
                const isSelected = activeMilestone.id === item.id;
                const isLive = item.statusType === "live";

                return (
                  <div key={item.id} className="journey-node-card relative">
                    {/* Interactive Timeline Dot */}
                    <span
                      aria-hidden="true"
                      className={`absolute -left-6 sm:-left-7 top-5 w-4 h-4 rounded-full border-[3px] border-cream transition-all duration-300 z-20 flex items-center justify-center ${
                        isSelected
                          ? "bg-crimson scale-110 shadow-[0_0_0_4px_rgba(var(--accent-primary-rgb),0.15)]"
                          : "bg-white border-warm-gray-300"
                      }`}
                    >
                      {isLive && isSelected && (
                        <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                      )}
                    </span>

                    {/* Selector / Mobile Accordion Card */}
                    <div
                      className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                        isSelected
                          ? "bg-white border-crimson/55 shadow-[0_16px_38px_-14px_rgba(var(--accent-primary-rgb),0.22)]"
                          : "bg-white/80 border-warm-gray-200/85 hover:bg-white hover:border-warm-gray-300"
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => setActiveId(item.id)}
                        aria-expanded={isSelected}
                        className="w-full text-left p-4 sm:p-5 cursor-pointer focus:outline-none"
                        data-cursor-text={isSelected ? "ACTIVE" : "INSPECT"}
                      >
                        <div className="flex items-start justify-between gap-2.5">
                          <div className="flex items-start gap-3 min-w-0">
                            <span
                              className={`w-9 h-9 rounded-xl flex items-center justify-center text-sm shrink-0 transition-colors ${
                                isSelected
                                  ? "bg-crimson text-white shadow-xs"
                                  : "bg-warm-gray-100 text-gray-600"
                              }`}
                            >
                              {item.icon}
                            </span>

                            <div className="min-w-0">
                              <div className="flex flex-wrap items-center gap-1.5 mb-0.5">
                                <span className="text-[9px] font-mono font-bold text-gray-400">
                                  {item.index}
                                </span>
                                <span
                                  className={`px-2 py-0.5 rounded-full text-[8.5px] font-mono font-bold uppercase tracking-wider ${
                                    isLive
                                      ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                                      : item.statusType === "learning"
                                        ? "bg-violet-50 text-violet-700 border border-violet-200"
                                        : "bg-warm-gray-100 text-gray-600"
                                  }`}
                                >
                                  {item.badge}
                                </span>
                              </div>

                              <h3
                                className={`font-serif text-base sm:text-[17px] font-bold leading-snug ${
                                  isSelected ? "text-ink" : "text-ink/85"
                                }`}
                              >
                                {item.role}
                              </h3>
                              <p className="text-crimson font-semibold text-xs truncate">
                                {item.company}
                              </p>
                            </div>
                          </div>

                          <div className="flex flex-col items-end shrink-0 gap-1">
                            <span className="text-[9.5px] font-mono font-semibold text-gray-500 bg-cream px-2 py-0.5 rounded-full border border-warm-gray-200">
                              {item.duration}
                            </span>
                            <FaChevronDown
                              className={`lg:hidden text-[10px] text-gray-400 transition-transform duration-300 mt-1 ${
                                isSelected ? "rotate-180 text-crimson" : ""
                              }`}
                            />
                          </div>
                        </div>

                        <div className="mt-2.5 flex items-center gap-1.5 text-[10.5px] font-mono text-gray-400">
                          <FaCalendarAlt className="text-[9px] text-crimson/70 shrink-0" />
                          <span>{item.period}</span>
                        </div>
                      </button>

                      {/* Mobile/Tablet (< lg) Inline Expandable Details Accordion */}
                      {isSelected && (
                        <div className="lg:hidden px-4 pb-4 pt-2 border-t border-warm-gray-100 space-y-3.5 animate-fade-in">
                          <p className="text-gray-600 text-xs leading-relaxed">
                            {item.summary}
                          </p>

                          <div className="space-y-2">
                            <p className="text-[9.5px] font-mono font-bold uppercase tracking-wider text-gray-400">
                              Key Impact &amp; Execution
                            </p>
                            <ul className="space-y-1.5">
                              {item.highlights.map((bullet, idx) => (
                                <li
                                  key={idx}
                                  className="flex items-start gap-2 text-xs text-gray-600 leading-relaxed"
                                >
                                  <FaCheckCircle className="text-crimson text-[10px] mt-1 shrink-0" />
                                  <span>{bullet}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div className="flex flex-wrap gap-1.5 pt-1">
                            {item.stack.map((tech) => (
                              <span
                                key={tech}
                                className="px-2 py-0.5 rounded-md bg-warm-gray-100 text-gray-700 text-[10px] font-mono font-medium"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>

                          <div className="pt-1">
                            <MilestoneActionLink
                              item={item}
                              onScrollToSection={handleScrollToSection}
                              variant="inline"
                            />
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* RIGHT COLUMN (Desktop lg+): Sticky Interactive Chapter Spotlight Dossier */}
            <div className="hidden lg:block lg:col-span-7 lg:sticky lg:top-32">
              <div
                key={activeMilestone.id}
                className="animate-fade-in rounded-3xl bg-white border border-warm-gray-200/90 shadow-[0_26px_70px_-20px_rgba(17,24,39,0.14)] overflow-hidden"
              >
                {/* Dark Obsidian Dossier Top Band */}
                <div className="bg-[#111317] text-white px-6 py-6 sm:px-8 relative overflow-hidden">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-12 -right-12 w-52 h-52 rounded-full bg-crimson/20 blur-3xl"
                  />

                  <div className="relative z-10 flex items-start justify-between gap-4">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-2">
                        <span className="px-2.5 py-0.5 rounded-full bg-crimson text-white text-[10px] font-mono font-bold uppercase tracking-wider">
                          Chapter {activeMilestone.index}
                        </span>
                        <span className="px-2.5 py-0.5 rounded-full bg-white/10 border border-white/15 text-stone-200 text-[10px] font-mono uppercase tracking-wider">
                          {activeMilestone.badge}
                        </span>
                      </div>

                      <h3 className="font-serif text-2xl xl:text-[28px] font-bold text-white leading-tight">
                        {activeMilestone.role}
                      </h3>
                      <p className="text-crimson-light font-semibold text-sm mt-1">
                        {activeMilestone.company}
                      </p>
                    </div>

                    <div className="w-12 h-12 rounded-2xl bg-white/10 border border-white/15 text-crimson-light flex items-center justify-center text-xl shrink-0">
                      {activeMilestone.icon}
                    </div>
                  </div>

                  {/* Meta Row */}
                  <div className="relative z-10 mt-5 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 text-[11px] font-mono text-stone-300">
                    <span className="inline-flex items-center gap-1.5">
                      <FaCalendarAlt className="text-crimson-light text-[10px]" />
                      {activeMilestone.period} ·{" "}
                      <strong className="text-white">
                        {activeMilestone.duration}
                      </strong>
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-stone-400">
                      <FaMapMarkerAlt className="text-crimson-light text-[10px]" />
                      {activeMilestone.location}
                    </span>
                  </div>
                </div>

                {/* Light Editorial Spotlight Body */}
                <div className="p-6 sm:p-8 space-y-6">
                  <div>
                    <p className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-gray-400 mb-2">
                      Role Overview
                    </p>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {activeMilestone.summary}
                    </p>
                  </div>

                  <div>
                    <p className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-gray-400 mb-3">
                      Key Contributions &amp; Impact
                    </p>
                    <ul className="space-y-2.5">
                      {activeMilestone.highlights.map((bullet, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2.5 text-[13px] text-gray-700 leading-relaxed"
                        >
                          <FaCheckCircle className="text-crimson text-xs mt-1 shrink-0" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <p className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-gray-400 mb-2.5">
                      Core Stack &amp; Focus Areas
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {activeMilestone.stack.map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1 rounded-full bg-cream border border-warm-gray-200 text-ink text-[11px] font-mono font-semibold"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Footer Controls: Previous / Next Chapter + Contextual Deep Action */}
                  <div className="pt-5 border-t border-warm-gray-100 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleStep(-1)}
                        aria-label="Previous milestone"
                        className="w-9 h-9 rounded-full border border-warm-gray-200 hover:border-crimson hover:bg-crimson hover:text-white text-ink flex items-center justify-center transition-all cursor-pointer active:scale-95"
                      >
                        <FaChevronLeft className="text-[11px]" />
                      </button>
                      <span className="text-[11px] font-mono font-bold text-gray-500 px-1.5">
                        {String(activeIndex + 1).padStart(2, "0")} /{" "}
                        {String(filteredMilestones.length).padStart(2, "0")}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleStep(1)}
                        aria-label="Next milestone"
                        className="w-9 h-9 rounded-full border border-warm-gray-200 hover:border-crimson hover:bg-crimson hover:text-white text-ink flex items-center justify-center transition-all cursor-pointer active:scale-95"
                      >
                        <FaChevronRight className="text-[11px]" />
                      </button>
                    </div>

                    <MilestoneActionLink
                      item={activeMilestone}
                      onScrollToSection={handleScrollToSection}
                      variant="pill"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
