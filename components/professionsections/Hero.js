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
      const tl = gsap.timeline({
        defaults: { ease: "power3.out", clearProps: "transform" },
      });

      tl.fromTo(".hero-badge", { y: 8 }, { y: 0, duration: 0.3 })
        .fromTo(
          ".char-reveal",
          { y: 12 },
          { y: 0, duration: 0.35, stagger: 0.006 },
          "-=0.22",
        )
        .fromTo(".hero-desc", { y: 8 }, { y: 0, duration: 0.3 }, "-=0.25")
        .fromTo(
          ".hero-cta",
          { y: 8 },
          { y: 0, duration: 0.3, stagger: 0.05 },
          "-=0.25",
        )
        .fromTo(
          ".hero-stage-3d",
          { y: 12, scale: 0.985 },
          { y: 0, scale: 1, duration: 0.35 },
          "-=0.28",
        )
        .fromTo(
          ".hero-stat",
          { y: 10 },
          { y: 0, duration: 0.3, stagger: 0.04 },
          "-=0.25",
        )
        .fromTo(".hero-socials", { y: 8 }, { y: 0, duration: 0.25 }, "-=0.2")
        .set(".bg-marquee", { opacity: 0.03 }, 0);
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
      className="relative bg-transparent overflow-x-clip pt-10 sm:pt-14 pb-10 sm:pb-14 perspective-1200 scroll-mt-32"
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

      <div className="w-[90%] mx-auto relative">
        {/* Large section number */}
        <div
          aria-hidden="true"
          className="scroll-watermark absolute -top-7 sm:-top-10 -left-3 sm:-left-7 font-serif font-light text-[68px] xs:text-[84px] sm:text-[116px] md:text-[138px] leading-none text-warm-gray-300/45 pointer-events-none select-none z-0"
          data-speed="-0.15"
        >
          01
        </div>
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* LEFT COLUMN: Editorial Hero Content */}
          <div className="lg:col-span-7 flex flex-col text-left">
            {/* Available + Pursuing AI badges */}
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <div className="hero-badge inline-flex items-center gap-1.5 border border-warm-gray-200 rounded-full px-2.5 py-1 text-[10px] sm:text-xs font-semibold text-gray-500 tracking-wide bg-white/70 backdrop-blur-sm">
                <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_8px_rgba(16,185,129,0.6)]" />
                <span>Available for Hire</span>
              </div>

              <div className="hero-badge inline-flex items-center gap-1.5 border border-violet-200 rounded-full px-2.5 py-1 text-[10px] sm:text-xs font-semibold text-violet-600 tracking-wide bg-violet-50/70 backdrop-blur-sm">
                <span className="text-xs sm:text-sm">📚</span>
                <span>Pursuing AI / ML</span>
              </div>
            </div>

            {/* Animated Role Ticker */}
            <div className="hero-badge inline-flex items-center gap-2.5 mb-3 sm:mb-4 px-3 py-1 rounded-full bg-white/75 backdrop-blur-sm border border-warm-gray-200/80 w-fit shadow-2xs">
              <span className="text-[9.5px] sm:text-[10px] font-mono font-bold uppercase tracking-[0.18em] text-gray-500 leading-none shrink-0">
                I am a
              </span>
              <span
                aria-hidden="true"
                className="h-3 w-[1px] bg-warm-gray-300 shrink-0"
              />
              <div className="overflow-hidden h-5 flex items-center">
                <span
                  key={roleIndex}
                  className="inline-flex items-center text-crimson font-bold text-xs sm:text-sm leading-none animate-slide-left tracking-wide whitespace-nowrap"
                >
                  {ROLES[roleIndex]}
                </span>
              </div>
            </div>

            {/* Editorial headline */}
            <h1 className="mb-4 sm:mb-5 perspective-1000">
              <span className="block font-serif text-[30px] xs:text-[38px] sm:text-5xl lg:text-6xl xl:text-[68px] font-black text-ink tracking-tight leading-[0.96]">
                {splitText("FULL-STACK")}
              </span>
              <span className="block font-serif text-[30px] xs:text-[38px] sm:text-5xl lg:text-6xl xl:text-[68px] font-black text-ink tracking-tight leading-[0.96] mt-1">
                {splitText("DEVELOPER")}
              </span>
              <span className="block font-serif text-[30px] xs:text-[38px] sm:text-5xl lg:text-6xl xl:text-[68px] font-black italic text-crimson tracking-tight leading-[0.96] mt-1">
                {splitText("& AI EXPLORER")}
              </span>
            </h1>

            {/* Description */}
            <p className="hero-desc font-sans text-gray-600 text-xs sm:text-sm md:text-[15px] leading-relaxed mb-6 max-w-2xl bg-white/65 backdrop-blur-md p-4 sm:p-5 rounded-2xl border border-warm-gray-200/70 shadow-xs">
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
            <div className="flex flex-wrap gap-3 mb-7">
              <button
                ref={btnRef}
                onMouseMove={handleBtnMouseMove}
                onMouseLeave={handleBtnMouseLeave}
                onClick={() => handleScrollTo("projects")}
                className="hero-cta px-5 py-2.5 sm:px-7 sm:py-3.5 bg-crimson text-white text-xs sm:text-sm font-bold rounded-full transition-shadow duration-300 shadow-[0_4px_14px_0_rgba(var(--accent-primary-rgb),0.39)] hover:shadow-[0_6px_20px_rgba(var(--accent-primary-rgb),0.23)] hover:bg-crimson/90 relative"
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
                className="hero-cta px-5 py-2.5 sm:px-7 sm:py-3.5 border border-ink text-ink text-xs sm:text-sm font-semibold rounded-full hover:bg-ink hover:text-white transition-all duration-300 active:scale-95 bg-white/50 backdrop-blur-sm"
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
          <div className="lg:col-span-5 hero-stage-3d flex justify-center items-center w-full">
            <div
              ref={stageRef}
              onMouseMove={handleStageMouseMove}
              onMouseLeave={handleStageMouseLeave}
              className="relative w-full max-w-[260px] xs:max-w-[300px] sm:max-w-[340px] lg:max-w-[375px] mx-auto perspective-1200 py-2 sm:py-3"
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
                  className="absolute -inset-2 sm:-inset-3 rounded-2xl sm:rounded-3xl bg-crimson/10 border border-crimson/20 -rotate-2 sm:-rotate-3 translate-z-[-20px] pointer-events-none"
                />

                {/* Core Portrait & Studio Telemetry Card */}
                <div className="relative rounded-2xl sm:rounded-3xl bg-white border border-warm-gray-200 p-2 sm:p-3 shadow-[0_24px_60px_rgba(26,26,26,0.13)] overflow-hidden">
                  <div className="relative aspect-square xs:aspect-[4/5] w-full rounded-xl sm:rounded-2xl overflow-hidden bg-warm-gray-100">
                    <Image
                      src="/hero-img.jpeg"
                      fill
                      priority
                      sizes="(max-width: 640px) 300px, (max-width: 1024px) 340px, 380px"
                      alt="Shalimar Mehra — Full-Stack Developer"
                      className="object-cover"
                      data-cursor-text="HI"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/20 to-transparent" />

                    {/* Top-Left Brand Crest (transparent logo) */}
                    <div className="absolute top-3.5 left-3.5 pointer-events-none">
                      <Image
                        src="/logo-light.png"
                        alt="SM"
                        width={36}
                        height={19}
                        className="w-8 h-auto object-contain drop-shadow-[0_2px_10px_rgba(0,0,0,0.75)]"
                      />
                    </div>

                    {/* Bottom Nameplate inside Card */}
                    <div className="absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-4 sm:right-4 text-white">
                      <p className="text-[9px] sm:text-[10px] font-mono uppercase tracking-[0.18em] sm:tracking-[0.22em] text-crimson-light font-bold mb-0.5 sm:mb-1">
                        FULL-STACK DEVELOPER
                      </p>
                      <p className="font-serif text-lg sm:text-xl font-bold leading-tight">
                        Shalimar Mehra
                      </p>
                      <p className="text-[10px] sm:text-[11px] text-white/80 font-mono mt-0.5 sm:mt-1 truncate">
                        Next.js 15 · React 19 · AI/ML Systems
                      </p>
                    </div>
                  </div>

                  {/* Compact Mobile Studio Strip (shown below portrait only on < sm) */}
                  <div className="sm:hidden grid grid-cols-2 gap-1.5 pt-2">
                    <div className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-warm-gray-50 border border-warm-gray-200/80">
                      <HiLightningBolt className="text-crimson text-xs shrink-0" />
                      <span className="text-[10px] font-bold text-ink truncate">
                        99/100 Vitals
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-ink text-white">
                      <FaLaptopCode className="text-crimson-light text-[10px] shrink-0" />
                      <span className="text-[10px] font-bold truncate">
                        Dev Dossier
                      </span>
                    </div>
                  </div>
                </div>

                {/* Floating 3D HUD Pill — Top Right (Tablet/Desktop) */}
                <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 lg:px-3.5 lg:py-2 rounded-2xl bg-white/95 backdrop-blur-md border border-warm-gray-200 shadow-xl absolute -top-3 -right-2 lg:-right-3 translate-z-[40px] pointer-events-none">
                  <HiLightningBolt className="text-crimson text-xs lg:text-sm" />
                  <div className="text-left">
                    <p className="text-[8.5px] lg:text-[9px] font-mono uppercase tracking-wider text-gray-400 leading-none">
                      Performance
                    </p>
                    <p className="text-[11px] lg:text-xs font-bold text-ink leading-tight mt-0.5">
                      99/100 Core Vitals
                    </p>
                  </div>
                </div>

                {/* Floating 3D HUD Card — Bottom Left (Tablet/Desktop) */}
                <div className="hidden sm:flex items-center gap-2 px-3.5 py-2 rounded-2xl bg-ink text-white border border-white/10 shadow-2xl absolute -bottom-3 -left-2 lg:-left-4 translate-z-[50px] pointer-events-none">
                  <div className="w-6 h-6 lg:w-7 lg:h-7 rounded-lg bg-crimson/20 text-crimson-light flex items-center justify-center shrink-0">
                    <FaLaptopCode className="text-[11px] lg:text-xs" />
                  </div>
                  <div>
                    <p className="text-[8.5px] lg:text-[9px] font-mono uppercase tracking-wider text-white/50 leading-none">
                      Founder &amp; Dev
                    </p>
                    <p className="text-[11px] lg:text-xs font-bold text-white leading-tight mt-0.5">
                      Dev Dossier · New Delhi
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ─── Bottom 3D Stats Row ─── */}
        <div className="mt-8 sm:mt-12 grid grid-cols-3 gap-2 sm:gap-5 relative z-10">
          <Card3D
            intensity={7}
            glareColor="rgba(var(--accent-primary-rgb), 0.08)"
            className="hero-stat rounded-2xl h-full"
          >
            <div className="h-full border border-warm-gray-200 hover:border-crimson p-2.5 xs:p-3.5 sm:p-5 rounded-xl sm:rounded-2xl bg-white/80 backdrop-blur-md transition-colors duration-300 text-center shadow-sm hover:shadow-lg group">
              <p className="font-serif text-lg xs:text-2xl sm:text-4xl font-bold text-crimson mb-0.5 sm:mb-1 group-hover:scale-110 transition-transform">
                <HeroAnimatedCount value="3" suffix="+" />
              </p>
              <p className="text-[8.5px] xs:text-[9.5px] sm:text-xs uppercase tracking-wider sm:tracking-widest text-gray-500 font-medium">
                Years Exp
              </p>
            </div>
          </Card3D>
          <Card3D
            intensity={7}
            glareColor="rgba(var(--accent-primary-rgb), 0.08)"
            className="hero-stat rounded-2xl h-full"
          >
            <div className="h-full border border-warm-gray-200 hover:border-crimson p-2.5 xs:p-3.5 sm:p-5 rounded-xl sm:rounded-2xl bg-white/80 backdrop-blur-md transition-colors duration-300 text-center shadow-sm hover:shadow-lg group">
              <p className="font-serif text-lg xs:text-2xl sm:text-4xl font-bold text-crimson mb-0.5 sm:mb-1 group-hover:scale-110 transition-transform">
                <HeroAnimatedCount value="10" suffix="+" />
              </p>
              <p className="text-[8.5px] xs:text-[9.5px] sm:text-xs uppercase tracking-wider sm:tracking-widest text-gray-500 font-medium">
                Deliveries
              </p>
            </div>
          </Card3D>
          <Card3D
            intensity={7}
            glareColor="rgba(var(--accent-primary-rgb), 0.08)"
            className="hero-stat rounded-2xl h-full"
          >
            <div className="h-full border border-warm-gray-200 hover:border-crimson p-2.5 xs:p-3.5 sm:p-5 rounded-xl sm:rounded-2xl bg-white/80 backdrop-blur-md transition-colors duration-300 text-center shadow-sm hover:shadow-lg group">
              <p className="font-serif text-lg xs:text-2xl sm:text-4xl font-bold text-crimson mb-0.5 sm:mb-1 group-hover:scale-110 transition-transform">
                <HeroAnimatedCount value="18" suffix="+" />
              </p>
              <p className="text-[8.5px] xs:text-[9.5px] sm:text-xs uppercase tracking-wider sm:tracking-widest text-gray-500 font-medium">
                Tech Stack
              </p>
            </div>
          </Card3D>
        </div>

        <div className="editorial-divider mt-10 sm:mt-12" />
      </div>
    </section>
  );
};

export default Hero;
