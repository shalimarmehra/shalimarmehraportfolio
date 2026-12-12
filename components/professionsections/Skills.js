"use client";
import React, { useEffect, useState, useRef, useMemo } from "react";
import {
  FaHtml5,
  FaJs,
  FaReact,
  FaNodeJs,
  FaGitAlt,
  FaFigma,
  FaWordpress,
  FaPython,
  FaBrain,
  FaSearch,
  FaTimes,
  FaCloud,
  FaBolt,
  FaShieldAlt,
  FaCode,
  FaChartLine,
  FaChevronLeft,
  FaChevronRight,
  FaLayerGroup,
} from "react-icons/fa";
import {
  SiNextdotjs,
  SiTailwindcss,
  SiExpress,
  SiMysql,
  SiMongodb,
  SiTensorflow,
  SiOpenai,
  SiJsonwebtokens,
} from "react-icons/si";

const DOMAIN_GROUPS = [
  { id: "ALL", label: "All Domains", short: "All" },
  { id: "FRONTEND", label: "Frontend Engineering", short: "Frontend" },
  { id: "BACKEND", label: "Backend & Databases", short: "Backend" },
  { id: "AI_ML", label: "AI & Machine Learning", short: "AI / ML" },
  { id: "TOOLS_OPS", label: "Tools & Cloud Ops", short: "Tools" },
];

const SKILL_CATALOG = [
  // Frontend Engineering
  {
    id: "nextjs",
    name: "Next.js 15",
    category: "FRONTEND",
    categoryLabel: "Frontend",
    level: 85,
    desc: "App Router, SSR/ISR architecture, edge API routes, and 99/100 Core Web Vitals.",
    usedIn: "Dev Dossier · Portfolio",
    icon: <SiNextdotjs />,
  },
  {
    id: "react",
    name: "React.js",
    category: "FRONTEND",
    categoryLabel: "Frontend",
    level: 88,
    desc: "Modular component design, custom hooks, portals, and fluid GPU-accelerated UIs.",
    usedIn: "All Production Apps",
    icon: <FaReact />,
  },
  {
    id: "tailwind",
    name: "Tailwind CSS",
    category: "FRONTEND",
    categoryLabel: "Frontend",
    level: 90,
    desc: "Token-driven editorial design systems, responsive utilities, and live palette switching.",
    usedIn: "Design Systems",
    icon: <SiTailwindcss />,
  },
  {
    id: "javascript",
    name: "JavaScript ES6+",
    category: "FRONTEND",
    categoryLabel: "Frontend",
    level: 90,
    desc: "Async concurrency, GSAP animation orchestration, state logic, and Web APIs.",
    usedIn: "Core Web Runtime",
    icon: <FaJs />,
  },
  {
    id: "html-css",
    name: "HTML5 / CSS3",
    category: "FRONTEND",
    categoryLabel: "Frontend",
    level: 95,
    desc: "Accessible semantic markup, Grid/Flexbox precision, 3D transforms, and View Transitions.",
    usedIn: "UI Foundation",
    icon: <FaHtml5 />,
  },
  {
    id: "figma",
    name: "Figma UI/UX",
    category: "FRONTEND",
    categoryLabel: "Frontend",
    level: 75,
    desc: "Interactive wireframes, editorial typography hierarchies, and component handoff.",
    usedIn: "Prototyping",
    icon: <FaFigma />,
  },

  // Backend & Databases
  {
    id: "nodejs",
    name: "Node.js",
    category: "BACKEND",
    categoryLabel: "Backend & Data",
    level: 80,
    desc: "Serverless API route handlers, SMTP/Resend pipelines, and backend orchestration.",
    usedIn: "Server Runtime",
    icon: <FaNodeJs />,
  },
  {
    id: "express",
    name: "Express.js",
    category: "BACKEND",
    categoryLabel: "Backend & Data",
    level: 78,
    desc: "Clean middleware architecture, input validation, and modular REST endpoints.",
    usedIn: "API Services",
    icon: <SiExpress />,
  },
  {
    id: "rest-apis",
    name: "REST APIs",
    category: "BACKEND",
    categoryLabel: "Backend & Data",
    level: 85,
    desc: "Resilient API integrations (YouTube Data API, Resend), caching & fallback guards.",
    usedIn: "Live Telemetry",
    icon: <FaCode />,
  },
  {
    id: "mysql",
    name: "MySQL / Postgres",
    category: "BACKEND",
    categoryLabel: "Backend & Data",
    level: 75,
    desc: "Relational database schemas, complex joins, query indexing, and transactional safety.",
    usedIn: "Relational Data",
    icon: <SiMysql />,
  },
  {
    id: "mongodb",
    name: "MongoDB",
    category: "BACKEND",
    categoryLabel: "Backend & Data",
    level: 70,
    desc: "Document schema design, aggregation pipelines, and indexed Atlas cluster queries.",
    usedIn: "Full-Stack Storage",
    icon: <SiMongodb />,
  },
  {
    id: "jwt-oauth",
    name: "JWT / OAuth",
    category: "BACKEND",
    categoryLabel: "Backend & Data",
    level: 72,
    desc: "Stateless token rotation, OAuth callbacks, session validation, and route protection.",
    usedIn: "Auth & Security",
    icon: <SiJsonwebtokens />,
  },

  // AI & Machine Learning
  {
    id: "python",
    name: "Python",
    category: "AI_ML",
    categoryLabel: "AI & ML",
    level: 75,
    desc: "Algorithmic logic, dataset workflows, backend automation scripts, and ML prototyping.",
    usedIn: "AI / ML Study & Labs",
    icon: <FaPython />,
  },
  {
    id: "openai-llm",
    name: "NLP / LLMs",
    category: "AI_ML",
    categoryLabel: "AI & ML",
    level: 65,
    desc: "Prompt workflows, structured tool calling, agent pipelines, and AI assistants.",
    usedIn: "LLM Workflows",
    icon: <SiOpenai />,
  },
  {
    id: "tensorflow",
    name: "TF / PyTorch",
    category: "AI_ML",
    categoryLabel: "AI & ML",
    level: 60,
    desc: "Neural network experiments, tensor computation, evaluation metrics, and inference.",
    usedIn: "Deep Learning Study",
    icon: <SiTensorflow />,
  },
  {
    id: "machine-learning",
    name: "Machine Learning",
    category: "AI_ML",
    categoryLabel: "AI & ML",
    level: 60,
    desc: "Supervised & unsupervised algorithms, feature engineering, and model validation.",
    usedIn: "Academic Research",
    icon: <FaBrain />,
  },
  {
    id: "data-science",
    name: "Data Science",
    category: "AI_ML",
    categoryLabel: "AI & ML",
    level: 62,
    desc: "Exploratory analysis, dataset cleaning, structured extraction, and trend metrics.",
    usedIn: "Analytics",
    icon: <FaChartLine />,
  },
  {
    id: "ai-integration",
    name: "AI Integration",
    category: "AI_ML",
    categoryLabel: "AI & ML",
    level: 68,
    desc: "Embedding real-time model endpoints and intelligent automation inside web apps.",
    usedIn: "Product Features",
    icon: <SiOpenai />,
  },

  // Tools & Cloud Ops
  {
    id: "git",
    name: "Git & GitHub",
    category: "TOOLS_OPS",
    categoryLabel: "Tools & Cloud",
    level: 92,
    desc: "Feature branching, pull requests, release tags, and maintainable codebase history.",
    usedIn: "Version Control",
    icon: <FaGitAlt />,
  },
  {
    id: "cloud",
    name: "Cloud & Vercel",
    category: "TOOLS_OPS",
    categoryLabel: "Tools & Cloud",
    level: 78,
    desc: "Edge deployments, Cloudflare DNS/CDN optimization, and production env workflows.",
    usedIn: "Vercel · Cloudflare",
    icon: <FaCloud />,
  },
  {
    id: "wordpress",
    name: "WordPress CMS",
    category: "TOOLS_OPS",
    categoryLabel: "Tools & Cloud",
    level: 88,
    desc: "High-speed corporate & editorial portals with Redis object caching and Elementor.",
    usedIn: "Client CMS Builds",
    icon: <FaWordpress />,
  },
  {
    id: "seo",
    name: "Technical SEO",
    category: "TOOLS_OPS",
    categoryLabel: "Tools & Cloud",
    level: 82,
    desc: "Structured schema markup, metadata routes, canonical rules, and Google News readiness.",
    usedIn: "Search Visibility",
    icon: <FaSearch />,
  },
  {
    id: "perf-audits",
    name: "Perf Audits",
    category: "TOOLS_OPS",
    categoryLabel: "Tools & Cloud",
    level: 82,
    desc: "Lighthouse 99/100 tuning, asset optimization, CSS efficiency, and runtime profiling.",
    usedIn: "Core Web Vitals",
    icon: <FaBolt />,
  },
  {
    id: "tooling",
    name: "Dev Tooling",
    category: "TOOLS_OPS",
    categoryLabel: "Tools & Cloud",
    level: 95,
    desc: "VS Code ecosystems, ESLint quality gates, DevTools debugging, and CLI automation.",
    usedIn: "Daily Workflow",
    icon: <FaShieldAlt />,
  },
];

const AnimatedCount = ({ value, suffix = "", isVisible }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isVisible) return;
    const target = parseInt(value, 10);
    if (isNaN(target)) {
      setCount(value);
      return;
    }

    let start = 0;
    const duration = 1200;
    const stepTime = 30;
    const totalSteps = duration / stepTime;
    const increment = target / totalSteps;

    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [isVisible, value]);

  const formatted =
    typeof count === "number" && count < 10 ? `0${count}` : count;
  return (
    <>
      {formatted}
      {suffix}
    </>
  );
};

const Skills = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [activeCategory, setActiveCategory] = useState("ALL");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeSkillId, setActiveSkillId] = useState("nextjs");

  const sectionRef = useRef(null);

  useEffect(() => {
    const el = sectionRef.current;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setIsVisible(true);
        });
      },
      { threshold: 0.04 },
    );
    if (el) observer.observe(el);
    return () => {
      if (el) observer.unobserve(el);
    };
  }, []);

  const filteredSkills = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return SKILL_CATALOG.filter((item) => {
      const catMatch =
        activeCategory === "ALL" || item.category === activeCategory;
      const queryMatch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.desc.toLowerCase().includes(q) ||
        item.categoryLabel.toLowerCase().includes(q) ||
        item.usedIn.toLowerCase().includes(q);
      return catMatch && queryMatch;
    });
  }, [activeCategory, searchQuery]);

  const activeIndex = useMemo(() => {
    const idx = filteredSkills.findIndex((s) => s.id === activeSkillId);
    return idx >= 0 ? idx : 0;
  }, [filteredSkills, activeSkillId]);

  const inspectedSkill = filteredSkills[activeIndex] || SKILL_CATALOG[0];

  const handleDomainSelect = (domainId) => {
    setActiveCategory(domainId);
    const firstMatch =
      domainId === "ALL"
        ? SKILL_CATALOG[0]
        : SKILL_CATALOG.find((s) => s.category === domainId);
    if (firstMatch) setActiveSkillId(firstMatch.id);
  };

  const handleStepSkill = (dir) => {
    if (filteredSkills.length === 0) return;
    const nextIdx =
      (activeIndex + dir + filteredSkills.length) % filteredSkills.length;
    setActiveSkillId(filteredSkills[nextIdx].id);
  };

  const domainColumns = useMemo(
    () => DOMAIN_GROUPS.filter((g) => g.id !== "ALL"),
    [],
  );

  const showGroupedBento = activeCategory === "ALL" && !searchQuery.trim();

  return (
    <section
      ref={sectionRef}
      id="skills"
      className="py-12 sm:py-16 lg:py-20 relative overflow-x-clip scroll-mt-32"
    >
      <div className="w-[90%] mx-auto relative">
        {/* Large Section Watermark */}
        <div
          aria-hidden="true"
          className="scroll-watermark absolute -top-5 sm:-top-8 -left-3 sm:-left-7 font-serif font-light text-[72px] xs:text-[90px] sm:text-[124px] md:text-[148px] leading-none text-warm-gray-300/55 pointer-events-none select-none z-0"
          data-speed="-0.15"
        >
          05
        </div>

        <div className="relative z-10">
          {/* Compact Editorial Section Header */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-3 mb-5 sm:mb-7">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="w-7 h-[2px] bg-crimson inline-block" />
                <span className="text-crimson text-[10px] sm:text-xs font-mono tracking-widest uppercase font-bold">
                  Capabilities &amp; Stack
                </span>
              </div>
              <h2 className="font-serif text-2xl xs:text-3xl sm:text-4xl font-bold text-ink tracking-tight leading-tight">
                Technical Expertise
              </h2>
              <p className="text-gray-500 font-sans mt-1 text-xs sm:text-sm max-w-xl leading-snug">
                Interactive stack matrix organized across core engineering
                domains &mdash; select any capability to inspect.
              </p>
            </div>

            <div className="flex items-center gap-2 text-[10px] font-mono font-bold text-gray-500 shrink-0">
              <span className="px-2.5 py-1 rounded-full bg-white/85 border border-warm-gray-200 shadow-2xs inline-flex items-center gap-1.5">
                <FaLayerGroup className="text-crimson text-[10px]" />
                <span>4 Domains</span>
              </span>
              <span className="px-2.5 py-1 rounded-full bg-crimson/10 border border-crimson/20 text-crimson shadow-2xs">
                {SKILL_CATALOG.length} Capabilities
              </span>
            </div>
          </div>

          {/* ════════════════════════════════════════════════════════════════
              COMPACT THEME-SYNCED BENTO MATRIX & LIVE CAPABILITY INSPECTOR
             ════════════════════════════════════════════════════════════════ */}
          <div
            className={`rounded-3xl bg-white/95 backdrop-blur-xl border border-warm-gray-200/90 shadow-[0_22px_60px_-18px_rgba(26,26,26,0.09)] overflow-hidden transition-all duration-700 ${
              isVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-6"
            }`}
          >
            {/* Theme Accent Top Hairline Rule */}
            <div className="h-[3px] w-full bg-gradient-to-r from-crimson via-crimson-light to-crimson/30" />

            {/* Top Filter Bar + Search Control */}
            <div className="px-4 py-3 sm:px-6 sm:py-3.5 bg-cream/75 border-b border-warm-gray-200/80 flex flex-col md:flex-row md:items-center justify-between gap-2.5">
              {/* Domain Tabs */}
              <div className="flex items-center gap-1 p-1 rounded-full bg-white border border-warm-gray-200/90 overflow-x-auto no-scrollbar max-w-full shadow-2xs">
                {DOMAIN_GROUPS.map((group) => {
                  const active = activeCategory === group.id;
                  return (
                    <button
                      key={group.id}
                      type="button"
                      onClick={() => handleDomainSelect(group.id)}
                      className={`px-3 py-1 rounded-full text-[10px] sm:text-[11px] font-mono font-bold uppercase tracking-wider whitespace-nowrap transition-all cursor-pointer ${
                        active
                          ? "bg-crimson text-white shadow-xs"
                          : "text-gray-500 hover:text-ink hover:bg-cream"
                      }`}
                    >
                      {group.short}
                    </button>
                  );
                })}
              </div>

              {/* Search Pill */}
              <div className="flex items-center gap-2 w-full md:w-56 lg:w-64 bg-white border border-warm-gray-200 focus-within:border-crimson rounded-full px-3.5 py-1.5 shadow-2xs transition-colors">
                <FaSearch className="text-crimson/80 text-[11px] shrink-0" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Filter stack..."
                  aria-label="Filter technical capabilities"
                  className="w-full bg-transparent text-xs text-ink placeholder-gray-400 focus:outline-none"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    aria-label="Clear filter"
                    className="text-gray-400 hover:text-crimson text-[11px] cursor-pointer"
                  >
                    <FaTimes />
                  </button>
                )}
              </div>
            </div>

            {/* Compact Two-Zone Workspace (Mobile Inspector top -> Bento Matrix) */}
            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* RIGHT / MOBILE-TOP ZONE: Compact Live Capability Inspector */}
              <div className="lg:col-span-4 order-1 lg:order-2 bg-cream/60 border-b lg:border-b-0 lg:border-l border-warm-gray-200/80 p-4 sm:p-6 flex flex-col justify-between">
                {filteredSkills.length > 0 && inspectedSkill ? (
                  <div key={inspectedSkill.id} className="animate-fade-in">
                    {/* Inspector Top Row: Icon Squircle + Mastery Badge */}
                    <div className="flex items-start justify-between gap-3 mb-3.5">
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-11 h-11 rounded-2xl bg-crimson text-white flex items-center justify-center text-xl shadow-md shrink-0">
                          {inspectedSkill.icon}
                        </div>
                        <div className="min-w-0">
                          <span className="text-[9.5px] font-mono font-bold uppercase tracking-widest text-crimson block">
                            {inspectedSkill.categoryLabel}
                          </span>
                          <h3 className="font-serif text-lg sm:text-xl font-bold text-ink leading-tight truncate">
                            {inspectedSkill.name}
                          </h3>
                        </div>
                      </div>

                      <span className="px-2.5 py-1 rounded-full bg-white border border-crimson/25 text-crimson font-mono text-xs font-black shadow-2xs shrink-0">
                        {inspectedSkill.level}%
                      </span>
                    </div>

                    {/* Visual Progress Bar */}
                    <div className="mb-3.5">
                      <div className="h-1.5 w-full bg-warm-gray-200/80 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-crimson to-crimson-light rounded-full transition-all duration-500 ease-out"
                          style={{ width: `${inspectedSkill.level}%` }}
                        />
                      </div>
                    </div>

                    {/* Production Context */}
                    <p className="text-xs sm:text-[13px] text-gray-600 leading-relaxed mb-3.5">
                      {inspectedSkill.desc}
                    </p>

                    <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white border border-warm-gray-200 text-[10px] font-mono font-semibold text-gray-600">
                      <span className="w-1.5 h-1.5 rounded-full bg-crimson" />
                      <span>Applied in: {inspectedSkill.usedIn}</span>
                    </div>
                  </div>
                ) : (
                  <div className="py-6 text-center text-xs text-gray-500">
                    No matching skills found.
                  </div>
                )}

                {/* Quick Stepper Bar */}
                {filteredSkills.length > 0 && (
                  <div className="mt-4 pt-3.5 border-t border-warm-gray-200/80 flex items-center justify-between gap-2">
                    <span className="text-[9.5px] font-mono uppercase tracking-wider text-gray-400">
                      Inspect ({String(activeIndex + 1).padStart(2, "0")}/
                      {String(filteredSkills.length).padStart(2, "0")})
                    </span>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => handleStepSkill(-1)}
                        aria-label="Previous capability"
                        className="w-7 h-7 rounded-full bg-white border border-warm-gray-200 hover:border-crimson hover:bg-crimson hover:text-white text-ink flex items-center justify-center transition-all cursor-pointer active:scale-95"
                      >
                        <FaChevronLeft className="text-[9px]" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleStepSkill(1)}
                        aria-label="Next capability"
                        className="w-7 h-7 rounded-full bg-white border border-warm-gray-200 hover:border-crimson hover:bg-crimson hover:text-white text-ink flex items-center justify-center transition-all cursor-pointer active:scale-95"
                      >
                        <FaChevronRight className="text-[9px]" />
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* LEFT / MAIN ZONE: Compact Bento Skill Chip Matrix */}
              <div className="lg:col-span-8 order-2 lg:order-1 p-4 sm:p-6">
                {filteredSkills.length === 0 ? (
                  <div className="py-10 text-center">
                    <p className="font-serif text-lg font-bold text-ink mb-1">
                      No matching capabilities
                    </p>
                    <p className="text-xs text-gray-500 mb-3">
                      Clear your search query to view all 24 tools.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setActiveCategory("ALL");
                        setSearchQuery("");
                        setActiveSkillId("nextjs");
                      }}
                      className="px-4 py-1.5 rounded-full bg-crimson text-white text-[11px] font-bold uppercase tracking-wider cursor-pointer"
                    >
                      Reset Filter
                    </button>
                  </div>
                ) : showGroupedBento ? (
                  /* 2x2 Compact Domain Bento Grid (shows all 24 capabilities at a glance!) */
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 sm:gap-4">
                    {domainColumns.map((domain, dIdx) => {
                      const items = SKILL_CATALOG.filter(
                        (s) => s.category === domain.id,
                      );
                      return (
                        <div
                          key={domain.id}
                          className="rounded-2xl bg-cream/55 border border-warm-gray-200/80 p-3.5 sm:p-4 hover:border-crimson/35 transition-colors"
                        >
                          <div className="flex items-center justify-between gap-2 mb-2.5 pb-2 border-b border-warm-gray-200/70">
                            <div className="flex items-center gap-2 min-w-0">
                              <span className="text-[10px] font-mono font-bold text-crimson">
                                {String(dIdx + 1).padStart(2, "0")}
                              </span>
                              <h4 className="font-serif text-sm sm:text-[15px] font-bold text-ink truncate">
                                {domain.label}
                              </h4>
                            </div>
                            <button
                              type="button"
                              onClick={() => handleDomainSelect(domain.id)}
                              className="text-[9.5px] font-mono font-semibold text-gray-400 hover:text-crimson uppercase tracking-wider cursor-pointer shrink-0"
                            >
                              Focus →
                            </button>
                          </div>

                          {/* Tight Interactive Tech Chip Cluster */}
                          <div className="flex flex-wrap gap-1.5">
                            {items.map((skill) => {
                              const selected =
                                inspectedSkill?.id === skill.id;
                              return (
                                <button
                                  key={skill.id}
                                  type="button"
                                  onClick={() => setActiveSkillId(skill.id)}
                                  onMouseEnter={() =>
                                    setActiveSkillId(skill.id)
                                  }
                                  className={`group inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border text-[11px] font-medium transition-all duration-200 cursor-pointer active:scale-95 ${
                                    selected
                                      ? "bg-crimson text-white border-crimson shadow-xs"
                                      : "bg-white text-ink border-warm-gray-200/90 hover:border-crimson/50 hover:text-crimson"
                                  }`}
                                  data-cursor-text="PICK"
                                >
                                  <span
                                    className={`text-xs shrink-0 ${
                                      selected
                                        ? "text-white"
                                        : "text-crimson group-hover:scale-110 transition-transform"
                                    }`}
                                  >
                                    {skill.icon}
                                  </span>
                                  <span className="font-semibold whitespace-nowrap">
                                    {skill.name}
                                  </span>
                                  <span
                                    className={`text-[9px] font-mono ${
                                      selected
                                        ? "text-white/85"
                                        : "text-gray-400"
                                    }`}
                                  >
                                    {skill.level}%
                                  </span>
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  /* Focused Filtered View (Grid of Compact Selectable Skill Cards) */
                  <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-3 gap-2.5 sm:gap-3">
                    {filteredSkills.map((skill) => {
                      const selected = inspectedSkill?.id === skill.id;
                      return (
                        <button
                          key={skill.id}
                          type="button"
                          onClick={() => setActiveSkillId(skill.id)}
                          onMouseEnter={() => setActiveSkillId(skill.id)}
                          className={`group rounded-2xl border p-3 text-left transition-all duration-200 cursor-pointer active:scale-[0.98] ${
                            selected
                              ? "bg-crimson-50 border-crimson shadow-xs"
                              : "bg-cream/55 border-warm-gray-200/85 hover:bg-white hover:border-crimson/45"
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2 mb-2">
                            <span
                              className={`w-8 h-8 rounded-xl flex items-center justify-center text-sm shrink-0 transition-colors ${
                                selected
                                  ? "bg-crimson text-white"
                                  : "bg-white border border-warm-gray-200 text-crimson"
                              }`}
                            >
                              {skill.icon}
                            </span>
                            <span
                              className={`text-[10px] font-mono font-bold ${
                                selected ? "text-crimson" : "text-gray-400"
                              }`}
                            >
                              {skill.level}%
                            </span>
                          </div>
                          <p className="font-serif text-sm font-bold text-ink truncate">
                            {skill.name}
                          </p>
                          <div className="mt-2 h-1 w-full bg-warm-gray-200/75 rounded-full overflow-hidden">
                            <div
                              className="h-full bg-crimson rounded-full"
                              style={{ width: `${skill.level}%` }}
                            />
                          </div>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>

            {/* Compact Theme-Matched Metrics Bar */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-px bg-warm-gray-200/80 border-t border-warm-gray-200/80">
              {[
                { value: "3", suffix: "+", label: "Years Exp" },
                { value: "10", suffix: "+", label: "Deliveries" },
                { value: "24", suffix: "+", label: "Capabilities" },
                { value: "100", suffix: "%", label: "Craft Focus" },
              ].map((metric) => (
                <div
                  key={metric.label}
                  className="bg-cream/95 hover:bg-white px-3 py-3 sm:py-3.5 text-center group transition-colors"
                >
                  <p className="font-serif text-lg xs:text-xl sm:text-2xl font-black text-crimson leading-none mb-1 group-hover:scale-105 transition-transform">
                    <AnimatedCount
                      value={metric.value}
                      suffix={metric.suffix}
                      isVisible={isVisible}
                    />
                  </p>
                  <p className="text-[9px] sm:text-[10px] uppercase tracking-widest text-gray-500 font-semibold">
                    {metric.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
