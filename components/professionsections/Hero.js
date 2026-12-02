"use client";
import Link from "next/link";
import Image from "next/image";
import { FaGithub, FaLaptopCode } from "react-icons/fa";
import { HiLightningBolt } from "react-icons/hi";
import { useState, useEffect, useRef } from "react";
import gsap from "gsap";
import { IoLogoLinkedin, IoLogoYoutube } from "react-icons/io";
import { FaSquareInstagram } from "react-icons/fa6";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import Card3D from "../Card3D";

const ROLES = [
  "Full-Stack Developer",
  "AI Enthusiast",
  "Content Creator",
  "Entrepreneur",
  "Open Source Builder",
];

// Animated counter component for hero stats
const HeroAnimatedCount = ({ value, suffix = "" }) => {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const currentRef = ref.current;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.3 },
    );
    if (currentRef) observer.observe(currentRef);
    return () => {
      if (currentRef) observer.unobserve(currentRef);
    };
  }, []);

  useEffect(() => {
    if (!isVisible) return;
    const target = parseInt(value, 10);
    if (isNaN(target)) {
      setCount(value);
      return;
    }
    let start = 0;
    const duration = 1500;
    const stepTime = 30;
    const totalSteps = duration / stepTime;
    const increment = target / totalSteps;
    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else setCount(Math.floor(start));
    }, stepTime);
    return () => clearInterval(timer);
  }, [isVisible, value]);

  const formatted =
    typeof count === "number" && count < 10 ? `0${count}` : count;
  return (
    <span ref={ref}>
      {formatted}
      {suffix}
    </span>
  );
};

const Hero = () => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [stageTilt, setStageTilt] = useState({ rx: 0, ry: 0 });

  const heroRef = useRef(null);
  const btnRef = useRef(null);
  const btnTextRef = useRef(null);
  const stageRef = useRef(null);

  const handleHeroMouseMove = (e) => {
    if (!heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  const handleStageMouseMove = (e) => {
    if (!stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setStageTilt({
      rx: Number((-py * 14).toFixed(2)),
      ry: Number((px * 14).toFixed(2)),
    });
  };

  const handleStageMouseLeave = () => {
    setStageTilt({ rx: 0, ry: 0 });
  };

  // Role ticker
  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((i) => (i + 1) % ROLES.length);
    }, 2200);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

      tl.fromTo(
        ".hero-badge",
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.8 },
      )
        .fromTo(
          ".char-reveal",
          { opacity: 0, y: 40, rotateX: -90 },
          {
            opacity: 1,
            y: 0,
            rotateX: 0,
            duration: 1,
            stagger: 0.02,
            ease: "back.out(1.7)",
          },
          "-=0.4",
        )
        .fromTo(
          ".hero-desc",
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 1 },
          "-=0.6",
        )
        .fromTo(
          ".hero-cta",
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.8, stagger: 0.1 },
          "-=0.8",
        )
        .fromTo(
          ".hero-stage-3d",
          { opacity: 0, y: 30, scale: 0.94 },
          { opacity: 1, y: 0, scale: 1, duration: 1 },
          "-=0.9",
        )
        .fromTo(
          ".hero-stat",
          { opacity: 0, y: 25 },
          { opacity: 1, y: 0, duration: 0.8, stagger: 0.1 },
          "-=0.8",
        )
        .fromTo(
          ".hero-socials",
          { opacity: 0, y: 15 },
          { opacity: 1, y: 0, duration: 0.8 },
          "-=0.6",
        )
        .fromTo(
          ".bg-marquee",
          { opacity: 0 },
          { opacity: 0.03, duration: 2 },
          "-=1",
        );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const handleScrollTo = (id) => {
    const element = document.getElementById(id);
    if (element) {
      const navOffset = document.getElementById("portfolio-toggle-container")
        ? 118
        : 76;
      const offsetPosition =
        element.getBoundingClientRect().top + window.scrollY - navOffset;
      window.scrollTo({ top: Math.max(0, offsetPosition), behavior: "smooth" });
    }
  };

  // Magnetic Button Effect
  const handleBtnMouseMove = (e) => {
    if (!btnRef.current || !btnTextRef.current) return;
    const { left, top, width, height } = btnRef.current.getBoundingClientRect();
    const x = e.clientX - (left + width / 2);
    const y = e.clientY - (top + height / 2);

    gsap.to(btnRef.current, {
      x: x * 0.3,
      y: y * 0.3,
      ease: "power2.out",
      duration: 0.4,
    });

    gsap.to(btnTextRef.current, {
      x: x * 0.15,
      y: y * 0.15,
      ease: "power2.out",
      duration: 0.4,
    });
  };

  const handleBtnMouseLeave = () => {
    if (!btnRef.current || !btnTextRef.current) return;
    gsap.to(btnRef.current, {
      x: 0,
      y: 0,
      ease: "elastic.out(1, 0.3)",
      duration: 1,
    });
    gsap.to(btnTextRef.current, {
      x: 0,
      y: 0,
      ease: "elastic.out(1, 0.3)",
      duration: 1,
    });
  };

  // Split text preserving word boundaries
  const splitText = (text) => {
    const words = text.split(" ");
    return words.map((word, wordIdx) => (
      <span key={wordIdx} className="inline-block whitespace-nowrap">
        {word.split("").map((char, charIdx) => (
          <span key={charIdx} className="char-reveal inline-block">
            {char}
          </span>
        ))}
        {wordIdx < words.length - 1 && (
          <span className="char-reveal inline-block">&nbsp;</span>
        )}
      </span>
    ));
  };

  return (
    <section
      ref={heroRef}
      onMouseMove={handleHeroMouseMove}
      id="quick-bio"
      className="relative min-h-[calc(100vh-80px)] bg-transparent overflow-hidden pt-8 sm:pt-12 pb-16 perspective-1200 scroll-mt-32"
    >
      {/* Interactive spotlight glow */}
      <div
        className="absolute pointer-events-none z-0 w-[600px] h-[600px] rounded-full blur-[120px] transition-opacity duration-300 opacity-0 md:opacity-100"
        style={{
          left: `${mousePos.x - 300}px`,
          top: `${mousePos.y - 300}px`,
          background:
            "radial-gradient(circle, rgba(var(--accent-primary-rgb),0.06) 0%, rgba(var(--accent-primary-rgb),0.01) 60%, transparent 100%)",
          transform: "translate3d(0, 0, 0)",
        }}
      />

      {/* 3D Perspective Architectural Floor Plane */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-72 opacity-30 z-0"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(var(--accent-primary-rgb), 0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(var(--accent-primary-rgb), 0.12) 1px, transparent 1px)",
          backgroundSize: "52px 52px",
          transform: "perspective(550px) rotateX(62deg) scale(1.6)",
          transformOrigin: "bottom center",
          maskImage: "linear-gradient(to top, black 10%, transparent 90%)",
          WebkitMaskImage:
            "linear-gradient(to top, black 10%, transparent 90%)",
        }}
      />

      {/* Infinite Scrolling Background Marquee */}
      <div
        aria-hidden="true"
        className="bg-marquee absolute top-[20%] left-0 w-max whitespace-nowrap opacity-0 pointer-events-none select-none z-0 transform -rotate-2 mix-blend-multiply"
      >
        <div className="flex animate-marquee">
          <span className="text-[160px] sm:text-[210px] font-black text-ink font-serif uppercase tracking-tighter inline-block pr-12 leading-none">
            DEVELOPER • DESIGNER • CREATOR • ENTREPRENEUR •
          </span>
          <span className="text-[160px] sm:text-[210px] font-black text-ink font-serif uppercase tracking-tighter inline-block pr-12 leading-none">
            DEVELOPER • DESIGNER • CREATOR • ENTREPRENEUR •
          </span>
        </div>
      </div>

      {/* Large section number */}
      <div
        className="scroll-watermark absolute top-2 left-4 lg:top-4 lg:left-12 font-serif font-light text-[100px] sm:text-[140px] md:text-[180px] leading-none text-warm-gray-300 pointer-events-none select-none z-0"
        data-speed="-0.15"
      >
        01
      </div>

      {/* Animated Gradient Orbs */}
      <div
        className="absolute -top-20 -right-20 w-[500px] h-[500px] rounded-full pointer-events-none z-0"
        style={{
          background:
            "radial-gradient(circle, rgba(var(--accent-primary-rgb),0.08) 0%, transparent 70%)",
        }}
      />
      <div
        className="absolute bottom-0 -left-20 w-[400px] h-[400px] rounded-full pointer-events-none z-0"
        style={{
          background:
            "radial-gradient(circle, rgba(var(--accent-primary-rgb),0.05) 0%, transparent 70%)",
        }}
      />

      {/* Cross markers */}
      <span
        aria-hidden="true"
        className="cross-marker absolute top-24 right-16 text-warm-gray-300 select-none pointer-events-none hidden lg:inline-flex"
      />
      <span
        aria-hidden="true"
        className="cross-marker absolute bottom-40 left-12 text-warm-gray-300 select-none pointer-events-none hidden lg:inline-flex"
      />

      <div className="max-w-6xl mx-auto px-6 lg:px-10 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* LEFT COLUMN: Editorial Hero Content */}
          <div className="lg:col-span-7 flex flex-col text-left">
            {/* Available + Pursuing AI badges */}
            <div className="flex flex-wrap items-center gap-2 mb-4">
              <div className="hero-badge inline-flex items-center gap-2 border border-warm-gray-200 rounded-full px-3 py-1.5 text-xs font-semibold text-gray-500 tracking-wide bg-white/70 backdrop-blur-sm">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_8px_rgba(16,185,129,0.6)]" />
                <span>Available for Hire</span>
              </div>

              <div className="hero-badge inline-flex items-center gap-2 border border-violet-200 rounded-full px-3 py-1.5 text-xs font-semibold text-violet-600 tracking-wide bg-violet-50/70 backdrop-blur-sm">
                <span className="text-sm">📚</span>
                <span>Pursuing AI / ML</span>
              </div>
            </div>

            {/* Animated Role Ticker */}
            <div className="hero-badge flex items-center gap-3 mb-5">
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400">
                I am a
              </span>
              <div className="overflow-hidden h-6 relative">
                <span
                  key={roleIndex}
                  className="inline-block text-crimson font-bold text-sm animate-slide-left tracking-wide"
                >
                  {ROLES[roleIndex]}
                </span>
              </div>
            </div>

            {/* Editorial headline */}
            <h1 className="mb-6 perspective-1000">
              <span className="block font-serif text-4xl xs:text-5xl sm:text-6xl xl:text-[74px] font-black text-ink tracking-tight leading-[0.95]">
                {splitText("FULL-STACK")}
              </span>
              <span className="block font-serif text-4xl xs:text-5xl sm:text-6xl xl:text-[74px] font-black text-ink tracking-tight leading-[0.95] mt-1">
                {splitText("DEVELOPER")}
              </span>
              <span className="block font-serif text-4xl xs:text-5xl sm:text-6xl xl:text-[74px] font-black italic text-crimson tracking-tight leading-[0.95] mt-1">
                {splitText("& AI EXPLORER")}
              </span>
            </h1>

            {/* Description */}
            <p className="hero-desc font-sans text-gray-600 text-sm sm:text-base leading-relaxed mb-8 max-w-2xl bg-white/65 backdrop-blur-md p-5 rounded-2xl border border-warm-gray-200/70 shadow-xs">
              I am a full-stack developer with a Bachelor&apos;s in Computer
              Applications, currently pursuing AI and furthering my studies. I
              craft high-performance, modern web applications from concept to
              deployment. Through my business{" "}
              <strong className="text-crimson font-semibold">
                Dev Dossier
              </strong>{" "}
              and my developer channels, I explore state-of-the-art technologies
              — from React and Next.js to machine learning — and deliver clean
              design systems that scale.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 mb-10">
              <button
                ref={btnRef}
                onMouseMove={handleBtnMouseMove}
                onMouseLeave={handleBtnMouseLeave}
                onClick={() => handleScrollTo("projects")}
                className="hero-cta px-8 py-4 bg-crimson text-white text-sm font-bold rounded-full transition-shadow duration-300 shadow-[0_4px_14px_0_rgba(var(--accent-primary-rgb),0.39)] hover:shadow-[0_6px_20px_rgba(var(--accent-primary-rgb),0.23)] hover:bg-crimson/90 relative"
                data-cursor-text="EXPLORE"
              >
                <span
                  ref={btnTextRef}
                  className="block relative z-10 pointer-events-none"
                >
                  Explore My Work →
                </span>
              </button>
              <button
                onClick={() => handleScrollTo("about")}
                className="hero-cta px-8 py-4 border border-ink text-ink text-sm font-semibold rounded-full hover:bg-ink hover:text-white transition-all duration-300 active:scale-95 bg-white/50 backdrop-blur-sm"
                data-cursor-text="ABOUT"
              >
                More About Me
              </button>
            </div>

            {/* Social Links */}
            <div className="hero-socials border-t border-warm-gray-200 pt-6 max-w-xl">
              <p className="text-xs text-gray-400 font-bold uppercase tracking-widest mb-4">
                Connect with me
              </p>
              <div className="flex flex-wrap items-center gap-5">
                <Link
                  href="https://github.com/shalimarmehra"
                  className="flex items-center gap-1.5 text-gray-400 hover:text-crimson transition-colors text-sm group"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FaGithub className="text-base group-hover:scale-110 transition-transform" />
                  <span className="text-xs font-medium">GitHub</span>
                </Link>
                <Link
                  href="https://www.linkedin.com/in/shalimarmehra/"
                  className="flex items-center gap-1.5 text-gray-400 hover:text-crimson transition-colors text-sm group"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <IoLogoLinkedin className="text-base group-hover:scale-110 transition-transform" />
                  <span className="text-xs font-medium">LinkedIn</span>
                </Link>
                <Link
                  href="https://www.instagram.com/shalimarmehra/"
                  className="flex items-center gap-1.5 text-gray-400 hover:text-crimson transition-colors text-sm group"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FaSquareInstagram className="text-base group-hover:scale-110 transition-transform" />
                  <span className="text-xs font-medium">Instagram</span>
                </Link>
                <Link
                  href="https://youtube.com/@shalimarmehra"
                  className="flex items-center gap-1.5 text-gray-400 hover:text-crimson transition-colors text-sm group"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <IoLogoYoutube className="text-base group-hover:scale-110 transition-transform" />
                  <span className="text-xs font-medium">YouTube</span>
                </Link>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Interactive 3D Developer Monolith */}
          <div className="lg:col-span-5 hero-stage-3d flex justify-center items-center">
            <div
              ref={stageRef}
              onMouseMove={handleStageMouseMove}
              onMouseLeave={handleStageMouseLeave}
              className="relative w-full max-w-[380px] sm:max-w-[400px] perspective-1200 py-4"
            >
              <div
                className="relative preserve-3d transition-transform duration-300 ease-out"
                style={{
                  transform: `rotateX(${stageTilt.rx}deg) rotateY(${stageTilt.ry}deg)`,
                }}
              >
                {/* Back 3D Depth Plate */}
                <div
                  aria-hidden="true"
                  className="absolute -inset-3 rounded-3xl bg-crimson/10 border border-crimson/20 -rotate-3 translate-z-[-20px] pointer-events-none"
                />

                {/* Core Portrait & Studio Telemetry Card */}
                <div className="relative rounded-3xl bg-white border border-warm-gray-200 p-3 shadow-[0_28px_70px_rgba(26,26,26,0.14)] overflow-hidden">
                  <div className="relative aspect-[4/5] w-full rounded-2xl overflow-hidden bg-warm-gray-100">
                    <Image
                      src="/hero-img.jpeg"
                      fill
                      priority
                      sizes="(max-width: 1024px) 380px, 400px"
                      alt="Shalimar Mehra — Full-Stack Developer"
                      className="object-cover"
                      data-cursor-text="HI"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/15 to-transparent" />

                    {/* Bottom Nameplate inside Card */}
                    <div className="absolute bottom-4 left-4 right-4 text-white">
                      <p className="text-[10px] font-mono uppercase tracking-[0.22em] text-crimson-light font-bold mb-1">
                        ARCHITECT // ENGINEER
                      </p>
                      <p className="font-serif text-xl font-bold leading-tight">
                        Shalimar Mehra
                      </p>
                      <p className="text-[11px] text-white/75 font-mono mt-1">
                        Next.js 15 · React 19 · AI/ML Systems
                      </p>
                    </div>
                  </div>
                </div>

                {/* Floating 3D HUD Pill — Top Right */}
                <div className="hidden sm:flex items-center gap-2 px-3.5 py-2 rounded-2xl bg-white/95 backdrop-blur-md border border-warm-gray-200 shadow-xl absolute -top-3 -right-4 translate-z-[40px] pointer-events-none">
                  <HiLightningBolt className="text-crimson text-sm" />
                  <div className="text-left">
                    <p className="text-[9px] font-mono uppercase tracking-wider text-gray-400 leading-none">
                      Performance
                    </p>
                    <p className="text-xs font-bold text-ink leading-tight mt-0.5">
                      99/100 Core Vitals
                    </p>
                  </div>
                </div>

                {/* Floating 3D HUD Card — Bottom Left */}
                <div className="hidden sm:flex items-center gap-2.5 px-4 py-2.5 rounded-2xl bg-ink text-white border border-white/10 shadow-2xl absolute -bottom-4 -left-5 translate-z-[50px] pointer-events-none">
                  <div className="w-7 h-7 rounded-lg bg-crimson/20 text-crimson-light flex items-center justify-center">
                    <FaLaptopCode className="text-xs" />
                  </div>
                  <div>
                    <p className="text-[9px] font-mono uppercase tracking-wider text-white/50 leading-none">
                      Studio Lead
                    </p>
                    <p className="text-xs font-bold text-white leading-tight mt-0.5">
                      Dev Dossier · New Delhi
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ─── Bottom 3D Stats Row ─── */}
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-6 relative z-10">
          <Card3D
            intensity={7}
            glareColor="rgba(var(--accent-primary-rgb), 0.08)"
            className="hero-stat rounded-2xl"
          >
            <div className="border border-warm-gray-200 hover:border-crimson p-6 rounded-2xl bg-white/80 backdrop-blur-md transition-colors duration-300 text-center shadow-sm hover:shadow-lg group">
              <p className="font-serif text-4xl font-bold text-crimson mb-1 group-hover:scale-110 transition-transform">
                <HeroAnimatedCount value="3" suffix="+" />
              </p>
              <p className="text-xs uppercase tracking-widest text-gray-500 font-medium">
                Years Experience
              </p>
            </div>
          </Card3D>
          <Card3D
            intensity={7}
            glareColor="rgba(var(--accent-primary-rgb), 0.08)"
            className="hero-stat rounded-2xl"
          >
            <div className="border border-warm-gray-200 hover:border-crimson p-6 rounded-2xl bg-white/80 backdrop-blur-md transition-colors duration-300 text-center shadow-sm hover:shadow-lg group">
              <p className="font-serif text-4xl font-bold text-crimson mb-1 group-hover:scale-110 transition-transform">
                <HeroAnimatedCount value="10" suffix="+" />
              </p>
              <p className="text-xs uppercase tracking-widest text-gray-500 font-medium">
                Deliveries
              </p>
            </div>
          </Card3D>
          <Card3D
            intensity={7}
            glareColor="rgba(var(--accent-primary-rgb), 0.08)"
            className="hero-stat rounded-2xl"
          >
            <div className="border border-warm-gray-200 hover:border-crimson p-6 rounded-2xl bg-white/80 backdrop-blur-md transition-colors duration-300 text-center shadow-sm hover:shadow-lg group">
              <p className="font-serif text-4xl font-bold text-crimson mb-1 group-hover:scale-110 transition-transform">
                <HeroAnimatedCount value="18" suffix="+" />
              </p>
              <p className="text-xs uppercase tracking-widest text-gray-500 font-medium">
                Technologies
              </p>
            </div>
          </Card3D>
        </div>

        <div className="editorial-divider mt-16" />
      </div>
    </section>
  );
};

export default Hero;
