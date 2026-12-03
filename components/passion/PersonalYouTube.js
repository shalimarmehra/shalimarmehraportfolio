"use client";
import React, { useRef, useEffect, useState } from "react";
import { FaYoutube } from "react-icons/fa";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";

const formatNumber = (num) => {
  if (num === null || num === undefined || num === "") return "0";
  const parsed = Number(num);
  if (isNaN(parsed)) return String(num);
  return new Intl.NumberFormat("en-US", {
    notation: "compact",
    compactDisplay: "short",
  }).format(parsed);
};

const PersonalYouTube = () => {
  const sectionRef = useRef(null);
  const [stats, setStats] = useState(null);

  useEffect(() => {
    let active = true;
    async function fetchStats() {
      try {
        const res = await fetch(`/api/youtube/shalimarmehra`);
        if (res.ok && active) {
          const data = await res.json();
          setStats(data);
        }
      } catch (err) {
        console.error(err);
      }
    }
    fetchStats();
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".personal-yt-header",
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power3.out",
          clearProps: "opacity,transform",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 85%",
            once: true,
          },
        },
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const suffix = stats?.isFallback ? "+" : "";

  return (
    <div
      ref={sectionRef}
      id="personal-youtube"
      className="py-8 px-5 sm:py-10 sm:px-8 bg-[#0E1A16]/90 border border-white/10 rounded-3xl relative overflow-hidden shadow-2xl my-6 text-left backdrop-blur-xl"
    >
      {/* Subtle background print glow */}
      <div className="absolute -top-32 -left-32 w-[400px] h-[400px] rounded-full bg-amber-500/10 blur-[120px] pointer-events-none" />

      {/* Watermark */}
      <div className="absolute top-2 left-4 lg:top-4 lg:left-10 font-serif font-light text-[68px] xs:text-[88px] sm:text-[120px] md:text-[150px] leading-none text-white/[0.03] pointer-events-none select-none z-0">
        ▶
      </div>

      <div className="relative z-10 w-full">
        {/* Header */}
        <div className="personal-yt-header flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-500/10 border border-amber-500/25 rounded-full text-[10px] sm:text-[11px] font-bold uppercase tracking-widest text-amber-300 mb-3">
              <FaYoutube className="text-sm text-rose-500" />
              Personal Channel · Shalimar Mehra
            </div>
            <h2 className="font-serif text-2xl xs:text-3xl sm:text-4xl lg:text-[44px] font-bold text-white tracking-tight">
              My Personal Channel
            </h2>
            <p className="text-stone-300 mt-2.5 font-sans text-xs sm:text-sm md:text-[15px] max-w-xl">
              Travel vlogs, life stories, workspace tours, and field
              perspectives. A genuine look at the explorer behind the code.
            </p>
          </div>

          {/* Stats */}
          <div className="flex flex-wrap gap-4 shrink-0">
            <div className="text-center px-6 py-3 bg-black/35 border border-white/10 rounded-2xl">
              <p className="font-serif text-2xl font-bold text-amber-400">
                {stats ? `${formatNumber(stats.subscriberCount)}${suffix}` : "3.2K+"}
              </p>
              <p className="text-[10px] uppercase tracking-widest text-stone-400 mt-1">
                Subscribers
              </p>
            </div>
            <div className="text-center px-6 py-3 bg-black/35 border border-white/10 rounded-2xl">
              <p className="font-serif text-2xl font-bold text-white">
                {stats ? `${formatNumber(stats.viewCount)}${suffix}` : "25K+"}
              </p>
              <p className="text-[10px] uppercase tracking-widest text-stone-400 mt-1">
                Total Views
              </p>
            </div>
            <div className="text-center px-6 py-3 bg-black/35 border border-white/10 rounded-2xl">
              <p className="font-serif text-2xl font-bold text-emerald-400">
                {stats ? `${formatNumber(stats.videoCount)}${suffix}` : "15+"}
              </p>
              <p className="text-[10px] uppercase tracking-widest text-stone-400 mt-1">
                Videos
              </p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-8 flex justify-center">
          <a
            href="https://youtube.com/@shalimarmehra"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-7 py-3.5 bg-gradient-to-r from-amber-500 to-emerald-500 hover:brightness-110 text-[#07100D] rounded-full text-sm font-bold transition-all shadow-lg shadow-amber-500/20 hover:-translate-y-0.5"
            data-cursor-text="SUBSCRIBE"
          >
            <FaYoutube className="text-base" />
            Subscribe to @shalimarmehra
          </a>
        </div>
      </div>
    </div>
  );
};

export default PersonalYouTube;
