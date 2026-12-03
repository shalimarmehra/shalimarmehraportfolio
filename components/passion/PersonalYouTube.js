"use client";
import React, { useRef, useEffect, useState, useCallback } from "react";
import { FaYoutube, FaSyncAlt } from "react-icons/fa";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";

export const formatNumber = (num) => {
  if (num === null || num === undefined || num === "") return "0";
  const parsed = Number(num);
  if (isNaN(parsed)) return String(num);
  return new Intl.NumberFormat("en-US", {
    notation: "compact",
    compactDisplay: "short",
  }).format(parsed);
};

const PersonalYouTube = ({
  stats: controlledStats,
  onRefresh,
  isRefreshing: controlledRefreshing = false,
}) => {
  const sectionRef = useRef(null);
  const [internalStats, setInternalStats] = useState(null);
  const [internalRefreshing, setInternalRefreshing] = useState(false);

  const stats = controlledStats ?? internalStats;
  const isRefreshing = onRefresh ? controlledRefreshing : internalRefreshing;

  const fetchOwnStats = useCallback(async (forceRefresh = false) => {
    setInternalRefreshing(true);
    try {
      const url = forceRefresh
        ? "/api/youtube/shalimarmehra?refresh=1"
        : "/api/youtube/shalimarmehra";
      const res = await fetch(url);
      if (res.ok) {
        const data = await res.json();
        setInternalStats(data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setInternalRefreshing(false);
    }
  }, []);

  useEffect(() => {
    if (controlledStats !== undefined) return;
    fetchOwnStats(false);
  }, [controlledStats, fetchOwnStats]);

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

  const isLive = Boolean(stats && stats.isFallback === false);
  const handleUrl = stats?.customUrl
    ? `https://youtube.com/${stats.customUrl.startsWith("@") ? stats.customUrl : "@" + stats.customUrl}`
    : "https://youtube.com/@shalimarmehra";

  const handleRefresh = () => {
    if (onRefresh) {
      onRefresh();
    } else {
      fetchOwnStats(true);
    }
  };

  return (
    <div
      ref={sectionRef}
      id="personal-youtube"
      className="py-7 px-4 sm:py-10 sm:px-8 bg-[#0E1A16]/90 border border-white/10 rounded-3xl relative overflow-hidden shadow-2xl my-6 text-left backdrop-blur-xl"
    >
      {/* Subtle background glow */}
      <div className="absolute -top-32 -left-32 w-[400px] h-[400px] rounded-full bg-amber-500/10 blur-[120px] pointer-events-none" />

      {/* Vector icon silhouette in upper-right corner (never an iOS Unicode emoji) */}
      <FaYoutube
        aria-hidden="true"
        className="pointer-events-none select-none absolute -top-3 -right-3 text-[96px] sm:text-[140px] text-white/[0.035] -rotate-12 z-0"
      />

      <div className="relative z-10 w-full">
        {/* Header & Stats */}
        <div className="personal-yt-header flex flex-col md:flex-row md:items-end justify-between gap-6 mb-7">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-500/10 border border-amber-500/25 rounded-full text-[9.5px] sm:text-[11px] font-bold uppercase tracking-widest text-amber-300">
                {stats?.thumbnailUrl ? (
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img
                    src={stats.thumbnailUrl}
                    alt={stats.title || "Shalimar Mehra"}
                    className="w-4 h-4 rounded-full object-cover border border-amber-400/50"
                  />
                ) : (
                  <FaYoutube className="text-xs sm:text-sm text-rose-500 shrink-0" />
                )}
                <span>
                  {stats?.title || "Personal Channel"} ·{" "}
                  {isLive ? "Live Synced" : "Day 1 Launch"}
                </span>
              </div>
              <button
                type="button"
                onClick={handleRefresh}
                disabled={isRefreshing}
                aria-label="Refresh YouTube statistics"
                title="Refresh live YouTube stats"
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/[0.05] hover:bg-white/10 border border-white/10 text-[9px] font-mono uppercase tracking-wider text-stone-300 transition-colors cursor-pointer disabled:opacity-50"
              >
                <FaSyncAlt
                  className={`text-[9px] text-emerald-400 ${isRefreshing ? "animate-spin" : ""}`}
                />
                <span>{isRefreshing ? "Syncing" : "Refresh"}</span>
              </button>
            </div>
            <h2 className="font-serif text-2xl xs:text-3xl sm:text-4xl lg:text-[42px] font-bold text-white tracking-tight">
              My Personal Channel
            </h2>
            <p className="text-stone-300 mt-2 font-sans text-xs sm:text-sm md:text-[15px] max-w-xl leading-relaxed">
              {stats?.description || (
                <>
                  Starting from scratch on{" "}
                  <span className="text-amber-300 font-semibold">
                    @shalimarmehra
                  </span>
                  —prepping my first travel reels, mountain edits, and candid
                  visual stories.
                </>
              )}
            </p>
          </div>

          {/* 3-Column Symmetric Stats Row across Mobile & Desktop */}
          <div className="grid grid-cols-3 gap-2 sm:gap-3 w-full md:w-auto shrink-0">
            <div className="text-center px-2 py-2.5 sm:px-5 sm:py-3 bg-black/35 border border-white/10 rounded-xl sm:rounded-2xl">
              <p className="font-serif text-lg sm:text-2xl font-bold text-amber-400">
                {stats ? formatNumber(stats.subscriberCount) : "0"}
              </p>
              <p className="text-[8.5px] sm:text-[10px] uppercase tracking-wider sm:tracking-widest text-stone-400 mt-0.5 truncate">
                Subscribers
              </p>
            </div>
            <div className="text-center px-2 py-2.5 sm:px-5 sm:py-3 bg-black/35 border border-white/10 rounded-xl sm:rounded-2xl">
              <p className="font-serif text-lg sm:text-2xl font-bold text-white">
                {stats ? formatNumber(stats.viewCount) : "0"}
              </p>
              <p className="text-[8.5px] sm:text-[10px] uppercase tracking-wider sm:tracking-widest text-stone-400 mt-0.5 truncate">
                Total Views
              </p>
            </div>
            <div className="text-center px-2 py-2.5 sm:px-5 sm:py-3 bg-black/35 border border-white/10 rounded-xl sm:rounded-2xl">
              <p className="font-serif text-lg sm:text-2xl font-bold text-emerald-400">
                {stats && Number(stats.videoCount) > 0
                  ? formatNumber(stats.videoCount)
                  : "Soon"}
              </p>
              <p className="text-[8.5px] sm:text-[10px] uppercase tracking-wider sm:tracking-widest text-stone-400 mt-0.5 truncate">
                Reels &amp; Vlogs
              </p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-6 flex justify-center">
          <a
            href={handleUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 sm:px-7 sm:py-3.5 bg-gradient-to-r from-amber-500 to-emerald-500 hover:brightness-110 text-[#07100D] rounded-full text-xs sm:text-sm font-bold transition-all shadow-lg shadow-amber-500/20 hover:-translate-y-0.5"
            data-cursor-text="SUBSCRIBE"
          >
            <FaYoutube className="text-base" />
            {isLive ? "Subscribe on YouTube" : "Join @shalimarmehra Early"}
          </a>
        </div>
      </div>
    </div>
  );
};

export default PersonalYouTube;
