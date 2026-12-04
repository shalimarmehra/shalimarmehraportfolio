"use client";
import React, {
  useState,
  useEffect,
  useRef,
  useMemo,
  useCallback,
} from "react";
import Image from "next/image";
import { useRouter, usePathname } from "next/navigation";
import {
  FaSearch,
  FaUser,
  FaLaptopCode,
  FaBriefcase,
  FaTools,
  FaInfoCircle,
  FaEnvelope,
  FaYoutube,
  FaTerminal,
  FaExternalLinkAlt,
  FaCopy,
  FaCheck,
  FaFileDownload,
  FaToggleOn,
  FaPalette,
  FaChevronRight,
  FaCompass,
  FaMapMarkerAlt,
  FaCamera,
  FaLayerGroup,
  FaReact,
  FaNodeJs,
  FaPython,
  FaGitAlt,
  FaMountain,
} from "react-icons/fa";
import { BsStars } from "react-icons/bs";
import { themes, applyThemeToDocument } from "./ThemeCustomizer";

const PROFESSION_CATEGORIES = [
  "All",
  "Navigation",
  "Projects",
  "Skills",
  "Experience",
  "Actions",
  "Themes",
];

const PASSION_CATEGORIES = [
  "All",
  "Navigation",
  "Atlas",
  "Media",
  "Actions",
];

export default function CommandPalette() {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [copied, setCopied] = useState(false);
  const [viewState, setViewState] = useState("profession");

  const inputRef = useRef(null);
  const itemsListRef = useRef(null);
  const itemRefs = useRef([]);

  const pathname = usePathname();
  const router = useRouter();

  const isPassion = viewState === "passion";

  // Sync viewState with localStorage & live switcher events
  useEffect(() => {
    const syncViewState = () => {
      const saved =
        typeof window !== "undefined"
          ? localStorage.getItem("portfolioViewState") || "profession"
          : "profession";
      setViewState(saved === "passion" ? "passion" : "profession");
    };

    syncViewState();

    const handleViewChange = (e) => {
      const next = e.detail?.viewState ?? e.detail?.view ?? e.detail;
      if (next === "profession" || next === "passion") {
        setViewState(next);
        document.documentElement.dataset.persona = next;
        setActiveCategory("All");
        setSelectedIndex(0);
      }
    };

    window.addEventListener("portfolio-view-change", handleViewChange);
    return () =>
      window.removeEventListener("portfolio-view-change", handleViewChange);
  }, []);

  // Scroll + cross-route + optional cross-mode view switch + optional section event
  const navigateToSection = useCallback(
    (sectionId, options = {}) => {
      const { requiredView = null, customEvent = null } = options;
      setIsOpen(false);

      const currentView =
        typeof window !== "undefined"
          ? localStorage.getItem("portfolioViewState") || "profession"
          : "profession";
      const needsViewSwitch = requiredView && requiredView !== currentView;

      if (needsViewSwitch && typeof window !== "undefined") {
        document.documentElement.dataset.persona = requiredView;
        localStorage.setItem("portfolioViewState", requiredView);
        setViewState(requiredView);
        window.dispatchEvent(
          new CustomEvent("portfolio-view-change", {
            detail: requiredView,
          })
        );
      }

      if (pathname !== "/") {
        router.push(`/#${sectionId}`);
        if (customEvent && typeof window !== "undefined") {
          setTimeout(() => {
            window.dispatchEvent(
              new CustomEvent(customEvent.name, { detail: customEvent.detail })
            );
          }, 350);
        }
        return;
      }

      const performScrollAndFocus = () => {
        if (customEvent && typeof window !== "undefined") {
          window.dispatchEvent(
            new CustomEvent(customEvent.name, { detail: customEvent.detail })
          );
        }
        const el = document.getElementById(sectionId);
        if (el) {
          const hasSwitcher = Boolean(
            document.getElementById("portfolio-toggle-container")
          );
          const navOffset = hasSwitcher ? 116 : 76;
          const y =
            el.getBoundingClientRect().top + window.scrollY - navOffset;
          window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
        }
      };

      if (needsViewSwitch) {
        // Wait for the target persona sections to mount before scrolling/focusing
        setTimeout(performScrollAndFocus, 110);
      } else {
        performScrollAndFocus();
      }
    },
    [pathname, router]
  );

  const togglePortfolioView = useCallback(() => {
    const currentView =
      typeof window !== "undefined"
        ? localStorage.getItem("portfolioViewState") || "profession"
        : "profession";
    const nextView = currentView === "profession" ? "passion" : "profession";
    document.documentElement.dataset.persona = nextView;
    localStorage.setItem("portfolioViewState", nextView);
    setViewState(nextView);
    window.dispatchEvent(
      new CustomEvent("portfolio-view-change", {
        detail: nextView,
      })
    );
    setIsOpen(false);
    if (pathname !== "/") {
      router.push("/");
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [pathname, router]);

  const handleCopyEmail = useCallback(() => {
    navigator.clipboard.writeText("shalimarmehra@outlook.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  }, []);

  // Indexable command dataset across both Profession (01-07) and Passion (01-06)
  const commandItems = useMemo(
    () => [
      // ── PROFESSION: NAVIGATION (01 - 07) ──────────────────────────────────
      {
        id: "prof-nav-bio",
        mode: "profession",
        category: "Navigation",
        badge: "01",
        title: "01 · Hero & Quick Bio",
        subtitle: "Full-Stack Engineer & Entrepreneur profile overview",
        keywords: ["hero", "bio", "home", "intro", "overview", "profile"],
        icon: <FaUser className="text-crimson" />,
        action: () =>
          navigateToSection("quick-bio", { requiredView: "profession" }),
      },
      {
        id: "prof-nav-projects",
        mode: "profession",
        category: "Navigation",
        badge: "02",
        title: "02 · Selected Works & Projects",
        subtitle: "6 full-stack case studies, filter & live metrics",
        keywords: ["work", "portfolio", "case study", "apps", "websites"],
        icon: <FaLaptopCode className="text-crimson" />,
        action: () =>
          navigateToSection("projects", { requiredView: "profession" }),
      },
      {
        id: "prof-nav-devdossier",
        mode: "profession",
        category: "Navigation",
        badge: "03",
        title: "03 · Dev Dossier Digital Agency",
        subtitle: "Engineering studio capabilities & engagement workflow",
        keywords: ["agency", "founder", "services", "studio", "client"],
        icon: <FaLayerGroup className="text-crimson" />,
        action: () =>
          navigateToSection("devdossier", { requiredView: "profession" }),
      },
      {
        id: "prof-nav-experience",
        mode: "profession",
        category: "Navigation",
        badge: "04",
        title: "04 · Experience Timeline",
        subtitle: "Career progression from freelance builder to founder",
        keywords: ["career", "work history", "timeline", "jobs", "roles"],
        icon: <FaBriefcase className="text-crimson" />,
        action: () =>
          navigateToSection("experience", { requiredView: "profession" }),
      },
      {
        id: "prof-nav-skills",
        mode: "profession",
        category: "Navigation",
        badge: "05",
        title: "05 · Tech Stack & Skills",
        subtitle: "Frontend, Backend & Systems, Tools, AI & Emerging Tech",
        keywords: ["stack", "technologies", "languages", "frameworks"],
        icon: <FaTools className="text-crimson" />,
        action: () =>
          navigateToSection("skills", { requiredView: "profession" }),
      },
      {
        id: "prof-nav-about",
        mode: "profession",
        category: "Navigation",
        badge: "06",
        title: "06 · About, Education & Credentials",
        subtitle: "Personal philosophy, BCA (IGNOU) & industry certifications",
        keywords: ["story", "academics", "degree", "ignou", "certs", "about"],
        icon: <FaInfoCircle className="text-crimson" />,
        action: () =>
          navigateToSection("about", { requiredView: "profession" }),
      },
      {
        id: "prof-nav-contact",
        mode: "profession",
        category: "Navigation",
        badge: "07",
        title: "07 · Direct Contact & Inquiry",
        subtitle: "Project inquiries, consulting & direct collaboration",
        keywords: ["hire", "email", "message", "inquiry", "get in touch"],
        icon: <FaEnvelope className="text-crimson" />,
        action: () =>
          navigateToSection("contact", { requiredView: "profession" }),
      },

      // ── PROFESSION: PROJECTS (6 Builds) ───────────────────────────────────
      {
        id: "proj-devdossier-web",
        mode: "profession",
        category: "Projects",
        badge: "Next.js 15",
        title: "Dev Dossier Business Website",
        subtitle: "Full-Stack Web App · 99 Lighthouse · <0.8s Load",
        keywords: ["devdossier", "agency", "tailwind", "gsap", "vercel"],
        icon: <FaLaptopCode className="text-crimson" />,
        action: () =>
          navigateToSection("projects", { requiredView: "profession" }),
      },
      {
        id: "proj-portfolio",
        mode: "profession",
        category: "Projects",
        badge: "Dual Persona",
        title: "Personal Developer Portfolio",
        subtitle: "Frontend Web App · 60 FPS · CLI & Command Palette",
        keywords: ["react 19", "next.js", "gsap", "terminal", "portfolio"],
        icon: <BsStars className="text-crimson" />,
        action: () =>
          navigateToSection("projects", { requiredView: "profession" }),
      },
      {
        id: "proj-delivery-experts",
        mode: "profession",
        category: "Projects",
        badge: "CMS / PHP",
        title: "24/7 Delivery Experts Logistics",
        subtitle: "Corporate logistics platform · WordPress · +210% Leads",
        keywords: ["wordpress", "elementor", "logistics", "seo", "php"],
        icon: <FaLaptopCode className="text-emerald-600" />,
        action: () =>
          navigateToSection("projects", { requiredView: "profession" }),
      },
      {
        id: "proj-thelamen",
        mode: "profession",
        category: "Projects",
        badge: "50k+ Readers",
        title: "The Lamen - News & Media Portal",
        subtitle: "Publishing Platform · Google News Schema · Redis Cache",
        keywords: ["news", "media", "wordpress", "seo", "publishing"],
        icon: <FaLaptopCode className="text-sky-600" />,
        action: () =>
          navigateToSection("projects", { requiredView: "profession" }),
      },
      {
        id: "proj-vibesync",
        mode: "profession",
        category: "Projects",
        badge: "PHP & MySQL",
        title: "VibeSync Social Networking Site",
        subtitle: "Full-Stack Web App · Relational DB, Auth & Live Feed",
        keywords: ["social", "mysql", "php", "javascript", "bcrypt"],
        icon: <FaLaptopCode className="text-indigo-600" />,
        action: () =>
          navigateToSection("projects", { requiredView: "profession" }),
      },
      {
        id: "proj-devflow-ai",
        mode: "profession",
        category: "Projects",
        badge: "AI & SaaS",
        title: "DevFlow AI & Automation Platform",
        subtitle: "Multi-model AI workflow dashboard · TypeScript & WebSockets",
        keywords: ["ai", "saas", "openai", "typescript", "websockets"],
        icon: <BsStars className="text-violet-600" />,
        action: () =>
          navigateToSection("projects", { requiredView: "profession" }),
      },

      // ── PROFESSION: SKILLS ────────────────────────────────────────────────
      {
        id: "skill-frontend",
        mode: "profession",
        category: "Skills",
        badge: "95% Core",
        title: "Frontend Engineering · React, Next.js & Tailwind",
        subtitle: "HTML5/CSS3, ES6+, React 19, Next.js App Router, Figma",
        keywords: ["react", "nextjs", "tailwind", "javascript", "html", "css", "figma"],
        icon: <FaReact className="text-cyan-500" />,
        action: () =>
          navigateToSection("skills", { requiredView: "profession" }),
      },
      {
        id: "skill-backend",
        mode: "profession",
        category: "Skills",
        badge: "Systems",
        title: "Backend & Databases · Node.js, Express & SQL",
        subtitle: "REST APIs, MySQL / PostgreSQL, MongoDB, JWT / OAuth",
        keywords: ["node", "express", "mysql", "mongodb", "api", "postgres", "auth"],
        icon: <FaNodeJs className="text-green-600" />,
        action: () =>
          navigateToSection("skills", { requiredView: "profession" }),
      },
      {
        id: "skill-tools",
        mode: "profession",
        category: "Skills",
        badge: "Ops & CMS",
        title: "Tools & Operations · Git, WordPress & SEO",
        subtitle: "Git & GitHub, Elementor, Performance Audits, Cloud Deployments",
        keywords: ["git", "github", "wordpress", "seo", "performance", "vercel"],
        icon: <FaGitAlt className="text-orange-500" />,
        action: () =>
          navigateToSection("skills", { requiredView: "profession" }),
      },
      {
        id: "skill-ai",
        mode: "profession",
        category: "Skills",
        badge: "Emerging",
        title: "AI & Emerging Tech · Python, TensorFlow & ML",
        subtitle: "Python workflows, PyTorch / TensorFlow & OpenAI integrations",
        keywords: ["python", "tensorflow", "pytorch", "machine learning", "ai", "data"],
        icon: <FaPython className="text-amber-500" />,
        action: () =>
          navigateToSection("skills", { requiredView: "profession" }),
      },

      // ── PROFESSION: EXPERIENCE & CREDENTIALS ──────────────────────────────
      {
        id: "exp-devdossier-founder",
        mode: "profession",
        category: "Experience",
        badge: "Agency",
        title: "Founder & Lead Developer @ Dev Dossier",
        subtitle: "Web Engineering, Mobile Apps, UI/UX & Technical SEO",
        keywords: ["devdossier", "founder", "agency", "lead", "entrepreneur"],
        icon: <FaBriefcase className="text-crimson" />,
        action: () =>
          navigateToSection("experience", { requiredView: "profession" }),
      },
      {
        id: "exp-freelance",
        mode: "profession",
        category: "Experience",
        badge: "Client Builds",
        title: "Freelance Web Developer & Consultants",
        subtitle: "Custom WordPress, conversion-driven sites & client scaling",
        keywords: ["freelance", "wordpress", "clients", "consulting"],
        icon: <FaBriefcase className="text-amber-600" />,
        action: () =>
          navigateToSection("experience", { requiredView: "profession" }),
      },
      {
        id: "exp-education",
        mode: "profession",
        category: "Experience",
        badge: "Academics",
        title: "BCA (IGNOU) & Master Diploma in Info Tech",
        subtitle: "Academic background & CS fundamentals in About section",
        keywords: ["bca", "ignou", "education", "diploma", "degree", "college"],
        icon: <FaInfoCircle className="text-sky-600" />,
        action: () =>
          navigateToSection("about", { requiredView: "profession" }),
      },
      {
        id: "exp-certs",
        mode: "profession",
        category: "Experience",
        badge: "4 Verified",
        title: "Certifications · React JS, MySQL, Accenture & TCS",
        subtitle: "Udemy technical tracks & enterprise job simulations",
        keywords: ["certificates", "udemy", "accenture", "tcs", "mysql", "react"],
        icon: <FaCheck className="text-emerald-600" />,
        action: () =>
          navigateToSection("about", { requiredView: "profession" }),
      },

      // ── PASSION: NAVIGATION (01 - 04) ─────────────────────────────────────
      {
        id: "pas-nav-overview",
        mode: "passion",
        category: "Navigation",
        badge: "01",
        title: "01 · 3D Travel Atlas & Explorer Overview",
        subtitle: "Interactive 3D globe waypoints & off-screen field guide",
        keywords: ["atlas", "3d", "globe", "travel", "explorer", "hero", "map"],
        icon: <FaCompass className="text-amber-400" />,
        action: () =>
          navigateToSection("creative-overview", { requiredView: "passion" }),
      },
      {
        id: "pas-nav-videos",
        mode: "passion",
        category: "Navigation",
        badge: "02",
        title: "02 · Travel Films & YouTube",
        subtitle: "Travel vlogs, visual stories & personal channel metrics",
        keywords: ["youtube", "videos", "vlogs", "creator", "storytelling"],
        icon: <FaYoutube className="text-rose-400" />,
        action: () =>
          navigateToSection("creative-videos", { requiredView: "passion" }),
      },
      {
        id: "pas-nav-hobbies",
        mode: "passion",
        category: "Navigation",
        badge: "03",
        title: "03 · Photography & Scenic Landscapes",
        subtitle: "Field gallery with EXIF metadata & interactive lightbox",
        keywords: ["photography", "photos", "landscapes", "gallery", "camera", "hiking"],
        icon: <FaCamera className="text-emerald-400" />,
        action: () =>
          navigateToSection("creative-hobbies", { requiredView: "passion" }),
      },
      {
        id: "pas-nav-contact",
        mode: "passion",
        category: "Navigation",
        badge: "04",
        title: "04 · Connect on Travel & Creative Media",
        subtitle: "Collaborate on shoots, expeditions, or storytelling",
        keywords: ["contact", "message", "collab", "expedition", "connect"],
        icon: <FaEnvelope className="text-emerald-400" />,
        action: () =>
          navigateToSection("contact", { requiredView: "passion" }),
      },

      // ── PASSION: 3D TRAVEL ATLAS WAYPOINTS ────────────────────────────────
      {
        id: "atlas-delhi",
        mode: "passion",
        category: "Atlas",
        badge: "216 m · HQ",
        title: "New Delhi — HQ & Studio",
        subtitle: "Home Base · North India · Spin 3D Atlas to waypoint",
        keywords: ["delhi", "home", "india", "studio", "architecture", "street"],
        icon: <FaMapMarkerAlt className="text-amber-400" />,
        action: () =>
          navigateToSection("creative-overview", {
            requiredView: "passion",
            customEvent: {
              name: "focus-atlas-destination",
              detail: "delhi",
            },
          }),
      },
      {
        id: "atlas-ladakh",
        mode: "passion",
        category: "Atlas",
        badge: "3,524 m",
        title: "Ladakh & Nubra — High-Altitude Passes",
        subtitle: "Trans-Himalaya · Night skies & mountain frames",
        keywords: ["ladakh", "nubra", "himalaya", "mountains", "roadtrip", "high altitude"],
        icon: <FaMountain className="text-emerald-400" />,
        action: () =>
          navigateToSection("creative-overview", {
            requiredView: "passion",
            customEvent: {
              name: "focus-atlas-destination",
              detail: "ladakh",
            },
          }),
      },
      {
        id: "atlas-rishikesh",
        mode: "passion",
        category: "Atlas",
        badge: "372 m",
        title: "Rishikesh & Garhwal — Trail & River",
        subtitle: "Himalayan Foothills · Misty ridge hikes & reflection",
        keywords: ["rishikesh", "garhwal", "river", "ganga", "foothills", "trek"],
        icon: <FaCompass className="text-sky-400" />,
        action: () =>
          navigateToSection("creative-overview", {
            requiredView: "passion",
            customEvent: {
              name: "focus-atlas-destination",
              detail: "rishikesh",
            },
          }),
      },
      {
        id: "atlas-jaipur",
        mode: "passion",
        category: "Atlas",
        badge: "431 m",
        title: "Jaipur — Rajasthan Heritage Trail",
        subtitle: "Terracotta geometry & golden hour sandstone forts",
        keywords: ["jaipur", "rajasthan", "forts", "heritage", "architecture"],
        icon: <FaMapMarkerAlt className="text-rose-400" />,
        action: () =>
          navigateToSection("creative-overview", {
            requiredView: "passion",
            customEvent: {
              name: "focus-atlas-destination",
              detail: "jaipur",
            },
          }),
      },
      {
        id: "atlas-goa",
        mode: "passion",
        category: "Atlas",
        badge: "12 m",
        title: "Goa Coastline — Coastal Horizon",
        subtitle: "Arabian Sea · Coastal highways & travel color grading",
        keywords: ["goa", "beach", "coast", "ocean", "sea", "sunset"],
        icon: <FaCompass className="text-emerald-300" />,
        action: () =>
          navigateToSection("creative-overview", {
            requiredView: "passion",
            customEvent: {
              name: "focus-atlas-destination",
              detail: "goa",
            },
          }),
      },
      {
        id: "atlas-spiti",
        mode: "passion",
        category: "Atlas",
        badge: "4,270 m",
        title: "Spiti & Himachal — Alpine Expedition",
        subtitle: "Alpine Valley · Overland terrain & high-altitude monasteries",
        keywords: ["spiti", "himachal", "expedition", "alpine", "valley", "monastery"],
        icon: <FaMountain className="text-violet-400" />,
        action: () =>
          navigateToSection("creative-overview", {
            requiredView: "passion",
            customEvent: {
              name: "focus-atlas-destination",
              detail: "spiti",
            },
          }),
      },

      // ── PASSION: MEDIA & PHOTOGRAPHY ──────────────────────────────────────
      {
        id: "media-yt-personal",
        mode: "passion",
        category: "Media",
        badge: "@shalimarmehra",
        title: "Personal Travel & Creative YouTube",
        subtitle: "Stories, mountain frames, & behind-the-scenes cinema",
        keywords: ["youtube", "vlog", "channel", "shalimarmehra", "video"],
        icon: <FaYoutube className="text-rose-400" />,
        action: () =>
          navigateToSection("creative-videos", { requiredView: "passion" }),
      },
      {
        id: "media-landscapes",
        mode: "passion",
        category: "Media",
        badge: "6 Frames",
        title: "Field Journal · Floating Travel Photography",
        subtitle: "Himalayan Ridge, Arabian Coast, Garhwal Valley, Alpine Trail & passes",
        keywords: ["photos", "gallery", "mountain", "coast", "valley", "forest", "exif", "field journal"],
        icon: <FaCamera className="text-emerald-400" />,
        action: () =>
          navigateToSection("creative-hobbies", { requiredView: "passion" }),
      },

      // ── SHARED ACTIONS ────────────────────────────────────────────────────
      {
        id: "act-switch-view",
        mode: "shared",
        category: "Actions",
        badge: isPassion ? "Profession" : "Passion",
        title: isPassion
          ? "Switch to Profession View"
          : "Switch to Passion & Explorer View",
        subtitle: isPassion
          ? "Jump to Engineering Portfolio, Case Studies & DevDossier"
          : "Explore 3D Travel Atlas, Vlogs & Visual Storytelling",
        keywords: ["switch", "toggle", "mode", "profession", "passion", "persona"],
        icon: (
          <FaToggleOn
            className={isPassion ? "text-amber-400" : "text-crimson"}
          />
        ),
        action: togglePortfolioView,
      },
      {
        id: "act-center-switcher",
        mode: "shared",
        category: "Actions",
        badge: "Intro",
        title: "Open Center Mode Switcher",
        subtitle: "Replay the center Profession vs Passion chooser animation",
        keywords: ["switcher", "choose", "center", "intro", "mode", "profession", "passion"],
        icon: <BsStars className="text-amber-400" />,
        action: () => {
          setIsOpen(false);
          sessionStorage.removeItem("portfolioPersonaEntered");
          if (pathname !== "/") {
            router.push("/");
          } else {
            window.dispatchEvent(new CustomEvent("open-persona-switcher"));
          }
        },
      },
      {
        id: "act-terminal",
        mode: "shared",
        category: "Actions",
        badge: "Cmd+~",
        title: "Open Interactive Terminal Console",
        subtitle: "Run CLI commands like help, status, ls & ping",
        keywords: ["cli", "terminal", "shell", "console", "commands"],
        icon: <FaTerminal className="text-emerald-500" />,
        action: () => {
          setIsOpen(false);
          window.dispatchEvent(new CustomEvent("open-terminal"));
        },
      },
      {
        id: "act-copy-email",
        mode: "shared",
        category: "Actions",
        badge: copied ? "Copied" : "Copy",
        title: copied ? "Email Copied to Clipboard!" : "Copy Direct Email Address",
        subtitle: "shalimarmehra@outlook.com",
        keywords: ["email", "mail", "copy", "clipboard", "address"],
        icon: copied ? (
          <FaCheck className="text-emerald-500" />
        ) : (
          <FaCopy className="text-amber-500" />
        ),
        action: handleCopyEmail,
      },
      {
        id: "act-contact-page",
        mode: "shared",
        category: "Actions",
        badge: "/contact",
        title: "Open Full Contact & Inquiry Page",
        subtitle: "Dedicated inquiry page for projects & collaborations",
        keywords: ["contact page", "form", "hire", "message"],
        icon: <FaEnvelope className="text-sky-500" />,
        action: () => {
          setIsOpen(false);
          router.push("/contact");
        },
      },
      {
        id: "act-resume",
        mode: "profession",
        category: "Actions",
        badge: "PDF",
        title: "Download Official Resume PDF",
        subtitle: "Full Curriculum Vitae in print format",
        keywords: ["cv", "resume", "pdf", "download"],
        icon: <FaFileDownload className="text-crimson" />,
        action: () => {
          window.open(
            "/resume-protected.pdf",
            "_blank",
            "noopener,noreferrer"
          );
          setIsOpen(false);
        },
      },
      {
        id: "act-youtube-ext",
        mode: "passion",
        category: "Actions",
        badge: "External",
        title: "Open @shalimarmehra on YouTube",
        subtitle: "Watch full videos & travel reels directly on YouTube",
        keywords: ["youtube", "watch", "channel", "external", "video"],
        icon: <FaYoutube className="text-rose-500" />,
        action: () => {
          window.open(
            "https://www.youtube.com/@shalimarmehra",
            "_blank",
            "noopener,noreferrer"
          );
          setIsOpen(false);
        },
      },

      // ── PROFESSION THEMES ─────────────────────────────────────────────────
      ...themes.map((t) => ({
        id: `theme-${t.id}`,
        mode: "profession",
        category: "Themes",
        badge: "Theme",
        title: `Theme: ${t.name}`,
        subtitle: `Apply "${t.name}" palette accent & contrast tokens`,
        keywords: ["theme", "color", "palette", "accent", t.name.toLowerCase()],
        icon: <FaPalette style={{ color: t.hex }} />,
        action: () => {
          applyThemeToDocument(t);
          localStorage.setItem("portfolioTheme", t.id);
          window.dispatchEvent(
            new CustomEvent("theme-change", { detail: { theme: t } })
          );
          setIsOpen(false);
        },
      })),
    ],
    [
      isPassion,
      copied,
      navigateToSection,
      togglePortfolioView,
      handleCopyEmail,
      pathname,
      router,
    ]
  );

  // Compute filtered list (active mode first; cross-mode surfaces on search query)
  const filteredItems = useMemo(() => {
    const trimmed = search.trim().toLowerCase();
    const activeModeKey = isPassion ? "passion" : "profession";

    const matchesQuery = (item) => {
      if (!trimmed) return true;
      const haystack = [
        item.title,
        item.subtitle,
        item.category,
        item.badge || "",
        ...(item.keywords || []),
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(trimmed);
    };

    if (!trimmed) {
      return commandItems.filter((item) => {
        const modeOk = item.mode === activeModeKey || item.mode === "shared";
        const catOk =
          activeCategory === "All" || item.category === activeCategory;
        return modeOk && catOk;
      });
    }

    const primary = [];
    const crossMode = [];

    for (const item of commandItems) {
      if (isPassion && item.id === "act-resume") continue;
      const catOk =
        activeCategory === "All" || item.category === activeCategory;
      if (!catOk || !matchesQuery(item)) continue;

      if (item.mode === activeModeKey || item.mode === "shared") {
        primary.push(item);
      } else {
        crossMode.push({ ...item, isCrossMode: true });
      }
    }

    return [...primary, ...crossMode];
  }, [commandItems, activeCategory, isPassion, search]);

  // Global keyboard shortcuts (Cmd+K / Ctrl+K / open-command-palette / Esc)
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setIsOpen(false);
      }
    };

    const handleCustomOpen = () => {
      const saved =
        localStorage.getItem("portfolioViewState") || "profession";
      setViewState(saved === "passion" ? "passion" : "profession");
      setActiveCategory("All");
      setSearch("");
      setIsOpen(true);
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("open-command-palette", handleCustomOpen);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("open-command-palette", handleCustomOpen);
    };
  }, []);

  // Sync & focus input when opened
  useEffect(() => {
    if (isOpen) {
      const saved =
        localStorage.getItem("portfolioViewState") || "profession";
      setViewState(saved === "passion" ? "passion" : "profession");
      setSelectedIndex(0);
      setActiveCategory("All");
      setSearch("");
      setTimeout(() => inputRef.current?.focus(), 30);
    }
  }, [isOpen]);

  // Clamp selection index whenever filtered list changes
  useEffect(() => {
    setSelectedIndex(0);
  }, [filteredItems.length, activeCategory, isPassion]);

  // Arrow key navigation inside modal
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setSelectedIndex((prev) =>
          filteredItems.length > 0 ? (prev + 1) % filteredItems.length : 0
        );
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setSelectedIndex((prev) =>
          filteredItems.length > 0
            ? (prev - 1 + filteredItems.length) % filteredItems.length
            : 0
        );
      } else if (e.key === "Enter" && filteredItems[selectedIndex]) {
        e.preventDefault();
        filteredItems[selectedIndex].action();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, filteredItems, selectedIndex]);

  // Keep highlighted row visible in scrollable viewport
  useEffect(() => {
    const activeEl = itemRefs.current[selectedIndex];
    if (activeEl) {
      activeEl.scrollIntoView({ block: "nearest", behavior: "smooth" });
    }
  }, [selectedIndex]);

  if (!isOpen) return null;

  const categories = isPassion ? PASSION_CATEGORIES : PROFESSION_CATEGORIES;

  return (
    <div className="fixed inset-0 z-[9999] flex items-start justify-center pt-[9vh] sm:pt-[13vh] font-sans select-none">
      {/* Mode-Matched Backdrop Overlay */}
      <div
        className={`fixed inset-0 backdrop-blur-md transition-opacity animate-fade-in ${
          isPassion ? "bg-[#040A08]/80" : "bg-ink/60"
        }`}
        onClick={() => setIsOpen(false)}
      />

      {/* Responsive 90% Width Command Palette Shell */}
      <div
        className={`relative w-[90%] max-w-xl overflow-hidden rounded-2xl border shadow-2xl flex flex-col max-h-[82vh] sm:max-h-[540px] theme-transition z-10 animate-reveal-up ${
          isPassion
            ? "bg-[#0B1512]/95 border-amber-500/25 text-stone-100 backdrop-blur-2xl shadow-[0_24px_70px_rgba(0,0,0,0.75)]"
            : "bg-[#FAF8F5] border-warm-gray-200 text-ink shadow-[0_24px_60px_rgba(0,0,0,0.18)]"
        }`}
      >
        {/* Top Search Input Row */}
        <div
          className={`flex items-center gap-2.5 sm:gap-3 px-3.5 sm:px-5 py-3 sm:py-4 border-b ${
            isPassion
              ? "border-white/10 bg-[#07100D]/80"
              : "border-warm-gray-200 bg-white/80"
          }`}
        >
          <FaSearch
            className={`text-sm sm:text-base shrink-0 ${
              isPassion ? "text-amber-400" : "text-crimson"
            }`}
          />
          <input
            ref={inputRef}
            type="text"
            placeholder={
              isPassion
                ? "Search 3D atlas, Ladakh, videos, or trails..."
                : "Search projects, DevDossier, skills, bio, or themes..."
            }
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className={`w-full bg-transparent text-xs sm:text-sm focus:outline-none font-medium ${
              isPassion
                ? "text-white placeholder-stone-500"
                : "text-ink placeholder-gray-400"
            }`}
          />
          <span
            className={`hidden sm:inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[9px] font-mono font-bold uppercase tracking-wider shrink-0 border ${
              isPassion
                ? "bg-amber-500/15 text-amber-300 border-amber-400/30"
                : "bg-crimson/10 text-crimson border-crimson/20"
            }`}
          >
            <Image
              src={isPassion ? "/logo-light.png" : "/logo-dark.png"}
              alt="SM"
              width={18}
              height={10}
              className="w-4 h-auto object-contain"
            />
            {isPassion ? "Passion" : "Profession"}
          </span>
          <button
            onClick={() => setIsOpen(false)}
            className={`px-2 py-0.5 rounded-md text-[9px] sm:text-[10px] font-mono border shrink-0 transition-colors cursor-pointer ${
              isPassion
                ? "bg-white/5 border-white/15 text-stone-400 hover:text-white"
                : "bg-warm-gray-100 border-warm-gray-200 text-gray-500 hover:text-ink"
            }`}
          >
            ESC
          </button>
        </div>

        {/* Category Filter Tabs */}
        <div
          className={`flex items-center gap-1.5 px-3.5 sm:px-4 py-2 sm:py-2.5 border-b overflow-x-auto no-scrollbar ${
            isPassion
              ? "bg-[#08120E]/90 border-white/10"
              : "bg-cream border-warm-gray-200"
          }`}
        >
          {categories.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-2.5 sm:px-3 py-1 rounded-full text-[9px] sm:text-[10px] font-bold uppercase tracking-wider whitespace-nowrap transition-all duration-200 cursor-pointer ${
                  isPassion
                    ? isActive
                      ? "bg-gradient-to-r from-amber-500 to-emerald-500 text-[#07100D] shadow-xs"
                      : "text-stone-400 hover:text-white hover:bg-white/10"
                    : isActive
                      ? "bg-crimson text-white shadow-xs"
                      : "text-gray-500 hover:text-ink hover:bg-warm-gray-200"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Results Viewport */}
        <div
          ref={itemsListRef}
          className="overflow-y-auto flex-1 p-2 sm:p-2.5 space-y-1 no-scrollbar"
        >
          {filteredItems.length === 0 ? (
            <div className="py-10 sm:py-12 text-center flex flex-col items-center justify-center gap-2">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center border text-sm ${
                  isPassion
                    ? "bg-white/5 border-white/10 text-stone-400"
                    : "bg-warm-gray-100 border-warm-gray-200 text-gray-400"
                }`}
              >
                <FaSearch />
              </div>
              <p
                className={`text-xs sm:text-sm font-medium ${
                  isPassion ? "text-stone-300" : "text-gray-600"
                }`}
              >
                No matches found for &ldquo;{search}&rdquo;
              </p>
              <button
                onClick={() => {
                  setSearch("");
                  setActiveCategory("All");
                }}
                className={`text-[11px] font-bold hover:underline cursor-pointer ${
                  isPassion ? "text-amber-400" : "text-crimson"
                }`}
              >
                Reset search & filters
              </button>
            </div>
          ) : (
            filteredItems.map((item, idx) => {
              const isSelected = selectedIndex === idx;
              return (
                <button
                  key={item.id}
                  ref={(el) => (itemRefs.current[idx] = el)}
                  onClick={() => item.action()}
                  onMouseEnter={() => setSelectedIndex(idx)}
                  className={`w-full flex items-center justify-between px-2.5 sm:px-3.5 py-2 sm:py-2.5 rounded-xl transition-all duration-150 text-left group cursor-pointer ${
                    isPassion
                      ? isSelected
                        ? "bg-amber-500/15 border border-amber-400/35 shadow-xs"
                        : "hover:bg-white/[0.05] border border-transparent"
                      : isSelected
                        ? "bg-crimson/10 border border-crimson/20 shadow-xs"
                        : "hover:bg-warm-gray-100/80 border border-transparent"
                  }`}
                >
                  <div className="flex items-center gap-2.5 sm:gap-3.5 min-w-0 pr-2">
                    <div
                      className={`w-8 h-8 sm:w-9 sm:h-9 rounded-lg flex items-center justify-center border shrink-0 text-xs sm:text-sm transition-colors ${
                        isPassion
                          ? isSelected
                            ? "bg-[#07100D] border-amber-400/40"
                            : "bg-white/[0.04] border-white/10 group-hover:bg-white/10"
                          : isSelected
                            ? "bg-white border-crimson/30"
                            : "bg-white border-warm-gray-200 group-hover:bg-warm-gray-50"
                      }`}
                    >
                      {item.icon}
                    </div>
                    <div className="min-w-0">
                      <div
                        className={`text-xs sm:text-sm font-semibold truncate flex items-center gap-1.5 ${
                          isPassion
                            ? isSelected
                              ? "text-amber-300"
                              : "text-white"
                            : isSelected
                              ? "text-crimson"
                              : "text-ink"
                        }`}
                      >
                        <span className="truncate">{item.title}</span>
                        {item.id === "act-resume" ||
                        item.id === "act-youtube-ext" ? (
                          <FaExternalLinkAlt className="text-[9px] opacity-60 shrink-0" />
                        ) : null}
                      </div>
                      <p
                        className={`text-[10px] sm:text-xs truncate ${
                          isPassion ? "text-stone-400" : "text-gray-500"
                        }`}
                      >
                        {item.subtitle}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    {item.isCrossMode ? (
                      <span
                        className={`text-[8px] sm:text-[9px] uppercase tracking-wider font-mono px-1.5 py-0.5 rounded font-bold border ${
                          item.mode === "passion"
                            ? "bg-amber-500/15 text-amber-400 border-amber-500/30"
                            : "bg-crimson/10 text-crimson border-crimson/25"
                        }`}
                      >
                        {item.mode === "passion"
                          ? "Switch → Passion"
                          : "Switch → Profession"}
                      </span>
                    ) : (
                      <span
                        className={`text-[8px] sm:text-[9px] uppercase tracking-wider font-mono px-1.5 py-0.5 rounded hidden sm:inline-block ${
                          isPassion
                            ? "bg-white/[0.06] text-stone-300"
                            : "bg-warm-gray-200/80 text-gray-600"
                        }`}
                      >
                        {item.badge || item.category}
                      </span>
                    )}
                    <FaChevronRight
                      className={`text-[9px] sm:text-[10px] transition-transform duration-200 ${
                        isSelected
                          ? `translate-x-0.5 ${isPassion ? "text-amber-400" : "text-crimson"}`
                          : isPassion
                            ? "text-stone-600 group-hover:text-stone-400"
                            : "text-gray-400 group-hover:text-gray-600"
                      }`}
                    />
                  </div>
                </button>
              );
            })
          )}
        </div>

        {/* Footer Controls Bar */}
        <div
          className={`flex items-center justify-between px-3.5 sm:px-5 py-2 sm:py-2.5 border-t text-[9px] sm:text-[10px] font-mono ${
            isPassion
              ? "bg-[#07100D]/90 border-white/10 text-stone-400"
              : "bg-cream border-warm-gray-200 text-gray-500"
          }`}
        >
          <div className="flex items-center gap-2.5 sm:gap-3">
            <span className="flex items-center gap-1">
              <kbd
                className={`px-1 py-0.5 rounded border text-[9px] ${
                  isPassion
                    ? "bg-white/5 border-white/15 text-stone-300"
                    : "bg-white border-warm-gray-200 text-ink"
                }`}
              >
                ↑↓
              </kbd>{" "}
              navigate
            </span>
            <span className="flex items-center gap-1">
              <kbd
                className={`px-1 py-0.5 rounded border text-[9px] ${
                  isPassion
                    ? "bg-white/5 border-white/15 text-stone-300"
                    : "bg-white border-warm-gray-200 text-ink"
                }`}
              >
                ↵
              </kbd>{" "}
              select
            </span>
          </div>
          <button
            type="button"
            onClick={togglePortfolioView}
            className={`font-semibold tracking-wider uppercase cursor-pointer transition-colors ${
              isPassion
                ? "text-amber-400 hover:text-amber-300"
                : "text-crimson hover:opacity-80"
            }`}
          >
            {isPassion ? "Mode: Passion ⇄" : "Mode: Profession ⇄"}
          </button>
        </div>
      </div>
    </div>
  );
}
