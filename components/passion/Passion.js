"use client";
import React, { useState, useEffect, useCallback } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import ContactForm from "../ContactForm";
import PersonalYouTube, { formatNumber } from "./PersonalYouTube";
import TravelAtlas3D from "./TravelAtlas3D";
import Card3D from "../Card3D";
import { BsHeartFill } from "react-icons/bs";
import {
  FaCompass,
  FaCamera,
  FaTimes,
  FaMapMarkerAlt,
  FaChevronLeft,
  FaChevronRight,
  FaPause,
  FaPlay,
  FaExpandAlt,
} from "react-icons/fa";

const FIELD_PHOTOS = [
  {
    src: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=85",
    caption: "Mountain Telemetries",
    location: "Himalayan Ridge",
    coords: "32.24° N · 78.03° E",
    exif: "24mm · f/4.0 · 1/1000s",
    story:
      "First golden light breaking across jagged high-altitude ridges above thin morning clouds.",
    tiltClass: "-rotate-1 sm:-rotate-2 translate-y-2",
    sizeClass: "w-[210px] xs:w-[235px] sm:w-[270px] aspect-[4/5]",
  },
  {
    src: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=85",
    caption: "Scenic Shorelines",
    location: "Arabian Coast",
    coords: "15.29° N · 74.12° E",
    exif: "35mm · f/2.8 · Golden Hour",
    story:
      "Warm pastel horizons and slow Atlantic/Arabian swells captured right before sunset.",
    tiltClass: "rotate-1 sm:rotate-2 -translate-y-2",
    sizeClass: "w-[225px] xs:w-[250px] sm:w-[290px] aspect-[5/4]",
  },
  {
    src: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1200&q=85",
    caption: "Misty Valley Ridges",
    location: "Garhwal Valley",
    coords: "30.08° N · 78.26° E",
    exif: "50mm · f/2.0 · Dawn Mist",
    story:
      "Quiet foothill ridges suspended in rolling morning mist before the trail wakes up.",
    tiltClass: "-rotate-1 translate-y-1",
    sizeClass: "w-[210px] xs:w-[235px] sm:w-[270px] aspect-[4/5]",
  },
  {
    src: "https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?auto=format&fit=crop&w=1200&q=85",
    caption: "Forest Pathways",
    location: "Alpine Pine Trail",
    coords: "32.10° N · 77.18° E",
    exif: "28mm · f/3.5 · Canopy Light",
    story:
      "Filtered sunbeams cutting diagonally through tall timber along mountain backroads.",
    tiltClass: "rotate-1 sm:rotate-2 -translate-y-1",
    sizeClass: "w-[225px] xs:w-[250px] sm:w-[290px] aspect-[5/4]",
  },
  {
    src: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1200&q=85",
    caption: "Mirror Alpine Tarn",
    location: "Highland Pass",
    coords: "34.15° N · 77.57° E",
    exif: "24mm · f/5.6 · Blue Hour",
    story:
      "Still glacier waters reflecting surrounding peaks under crystal cobalt twilight skies.",
    tiltClass: "-rotate-1 sm:-rotate-2 translate-y-2",
    sizeClass: "w-[215px] xs:w-[240px] sm:w-[275px] aspect-[4/5]",
  },
  {
    src: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=1200&q=85",
    caption: "Open Overland Route",
    location: "Desert & Canyon Highway",
    coords: "26.91° N · 75.78° E",
    exif: "35mm · f/4.0 · Midday",
    story:
      "Endless asphalt ribbon stretching toward distant horizons—built for slow travel stories.",
    tiltClass: "rotate-1 -translate-y-2",
    sizeClass: "w-[225px] xs:w-[250px] sm:w-[290px] aspect-[5/4]",
  },
];

const FALLBACK_FIELD_IMAGE = "/about-bg.png";

// ─── WIDGET 1: LEFT-TO-RIGHT FLOATING FIELD JOURNAL & IMMERSIVE LIGHTBOX ───
const PhotographyShowcase = ({ isPaused, onHoverChange }) => {
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [isHovered, setIsHovered] = useState(false);
  const [failedSrcs, setFailedSrcs] = useState({});

  const resolveSrc = (src) => (failedSrcs[src] ? FALLBACK_FIELD_IMAGE : src);
  const markFailed = (src) => {
    setFailedSrcs((prev) => (prev[src] ? prev : { ...prev, [src]: true }));
  };

  const selectedPhoto =
    selectedIndex !== null ? FIELD_PHOTOS[selectedIndex] : null;

  const isAnimationPaused =
    Boolean(isPaused) ||
    isHovered ||
    selectedIndex !== null;

  const handleNext = () => {
    setSelectedIndex((prev) =>
      prev === null ? 0 : (prev + 1) % FIELD_PHOTOS.length,
    );
  };

  const handlePrev = () => {
    setSelectedIndex((prev) =>
      prev === null
        ? 0
        : (prev - 1 + FIELD_PHOTOS.length) % FIELD_PHOTOS.length,
    );
  };

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setSelectedIndex(null);
      } else if (e.key === "ArrowRight") {
        setSelectedIndex((prev) =>
          prev === null ? 0 : (prev + 1) % FIELD_PHOTOS.length,
        );
      } else if (e.key === "ArrowLeft") {
        setSelectedIndex((prev) =>
          prev === null
            ? 0
            : (prev - 1 + FIELD_PHOTOS.length) % FIELD_PHOTOS.length,
        );
      }
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedIndex]);

  const setHoveredState = (next) => {
    setIsHovered(next);
    if (onHoverChange) onHoverChange(next);
  };

  const renderTrack = (trackKey) => (
    <div
      key={trackKey}
      className="flex shrink-0 items-center gap-4 sm:gap-6 pr-4 sm:pr-6"
    >
      {FIELD_PHOTOS.map((photo, idx) => (
        <button
          key={`${trackKey}-${photo.caption}`}
          type="button"
          onClick={() => setSelectedIndex(idx)}
          className={`group relative ${photo.sizeClass} ${photo.tiltClass} shrink-0 rounded-2xl sm:rounded-3xl overflow-hidden border border-white/15 bg-[#0E1A16] shadow-[0_20px_50px_rgba(0,0,0,0.55)] transition-all duration-500 ease-out hover:rotate-0 hover:translate-y-0 hover:scale-[1.03] hover:border-amber-400/70 hover:shadow-[0_25px_60px_rgba(245,158,11,0.2)] text-left cursor-pointer focus:outline-none focus:ring-2 focus:ring-amber-400/70`}
          data-cursor-text="OPEN"
        >
          <Image
            src={resolveSrc(photo.src)}
            alt={photo.caption}
            fill
            sizes="(max-width: 640px) 250px, 300px"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
            onError={() => markFailed(photo.src)}
          />

          {/* Cinematic vignette gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-black/15 transition-opacity duration-300" />

          {/* Corner Viewfinder Reticles (on hover) */}
          <span className="pointer-events-none absolute top-2.5 left-2.5 w-3 h-3 border-t-2 border-l-2 border-amber-400/0 group-hover:border-amber-400/90 transition-colors duration-300 rounded-tl-xs" />
          <span className="pointer-events-none absolute top-2.5 right-2.5 w-3 h-3 border-t-2 border-r-2 border-amber-400/0 group-hover:border-amber-400/90 transition-colors duration-300 rounded-tr-xs" />

          {/* Top Frame Counter & Expand Cue */}
          <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2 z-10 pointer-events-none">
            <span className="px-2 py-0.5 rounded-full bg-black/55 backdrop-blur-md border border-white/15 text-[9px] font-mono font-bold text-stone-200">
              #{String(idx + 1).padStart(2, "0")}
            </span>
            <span className="w-7 h-7 rounded-full bg-amber-500/90 text-[#07100D] flex items-center justify-center opacity-0 scale-90 group-hover:opacity-100 group-hover:scale-100 transition-all duration-300 shadow-lg">
              <FaExpandAlt className="text-[10px]" />
            </span>
          </div>

          {/* Bottom Field Metadata Overlay */}
          <div className="absolute bottom-0 inset-x-0 p-3.5 sm:p-4 z-10">
            <span className="text-[9px] font-mono uppercase tracking-widest text-amber-400 flex items-center gap-1 mb-0.5">
              <FaMapMarkerAlt className="text-[8px] shrink-0" />
              <span className="truncate">{photo.location}</span>
            </span>
            <h3 className="text-white font-serif text-sm sm:text-base font-bold leading-snug group-hover:text-amber-200 transition-colors">
              {photo.caption}
            </h3>
            <p className="text-white/55 text-[9px] font-mono mt-1 flex items-center gap-1">
              <FaCamera className="text-[8px] shrink-0" />
              <span className="truncate">{photo.exif}</span>
            </p>
          </div>
        </button>
      ))}
    </div>
  );

  return (
    <>
      {/* Feathered Horizontal Left-to-Right Exhibition Stream */}
      <div
        onMouseEnter={() => setHoveredState(true)}
        onMouseLeave={() => setHoveredState(false)}
        className="relative w-full overflow-hidden py-5 sm:py-7 [mask-image:linear-gradient(to_right,transparent,black_5%,black_95%,transparent)]"
      >
        <div
          className="flex w-max animate-float-ltr will-change-transform"
          style={{
            animationPlayState: isAnimationPaused ? "paused" : "running",
          }}
        >
          {renderTrack("track-a")}
          {renderTrack("track-b")}
        </div>
      </div>

      {/* Immersive Darkroom Lightbox Modal (Portaled above navbar & stacking contexts) */}
      {selectedPhoto &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            onClick={() => setSelectedIndex(null)}
            className="fixed inset-0 z-[9995] flex items-center justify-center p-3 sm:p-6 bg-[#030706]/92 backdrop-blur-xl animate-fade-in overflow-y-auto"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative w-[94%] sm:w-[90%] max-w-4xl bg-[#0A1411] border border-white/15 rounded-2xl sm:rounded-3xl overflow-hidden shadow-[0_30px_100px_rgba(0,0,0,0.85)] animate-scale-in max-h-[92dvh] flex flex-col"
            >
              {/* Top Lightbox HUD Bar */}
              <div className="px-4 py-3 sm:px-6 sm:py-3.5 bg-black/45 border-b border-white/10 flex items-center justify-between gap-2 shrink-0">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="px-2.5 py-0.5 rounded-full bg-amber-500/15 border border-amber-400/30 text-amber-300 text-[10px] font-mono font-bold shrink-0">
                    FRAME {String(selectedIndex + 1).padStart(2, "0")} /{" "}
                    {String(FIELD_PHOTOS.length).padStart(2, "0")}
                  </span>
                  <span className="text-[10px] font-mono text-stone-400 truncate hidden xs:inline">
                    {selectedPhoto.coords}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedIndex(null)}
                  aria-label="Close photo preview"
                  className="w-8 h-8 rounded-full bg-white/10 hover:bg-amber-500 text-white hover:text-[#07100D] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <FaTimes className="text-xs" />
                </button>
              </div>

              {/* Main Photo Stage with Prev/Next Immersive Controls */}
              <div className="relative aspect-[16/10] sm:aspect-[16/9] w-full bg-black overflow-hidden shrink-0">
                <Image
                  src={resolveSrc(selectedPhoto.src)}
                  alt={selectedPhoto.caption}
                  fill
                  sizes="(max-width: 768px) 94vw, 896px"
                  className="object-cover"
                  priority
                  onError={() => markFailed(selectedPhoto.src)}
                />

                {/* Left / Right Arrow Navigatior Controls */}
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous travel photo"
                  className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-black/60 hover:bg-amber-500 text-white hover:text-[#07100D] border border-white/20 backdrop-blur-md flex items-center justify-center transition-all cursor-pointer active:scale-95"
                >
                  <FaChevronLeft className="text-xs sm:text-sm" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next travel photo"
                  className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-black/60 hover:bg-amber-500 text-white hover:text-[#07100D] border border-white/20 backdrop-blur-md flex items-center justify-center transition-all cursor-pointer active:scale-95"
                >
                  <FaChevronRight className="text-xs sm:text-sm" />
                </button>
              </div>

              {/* Caption, Field Note & Contact Sheet Thumbnail Strip */}
              <div className="p-4 sm:p-6 space-y-4 overflow-y-auto">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                  <div>
                    <p className="text-[10px] font-mono uppercase tracking-widest text-amber-400 flex items-center gap-1.5">
                      <FaMapMarkerAlt /> {selectedPhoto.location}
                    </p>
                    <h4 className="font-serif text-lg sm:text-2xl font-bold text-white mt-0.5">
                      {selectedPhoto.caption}
                    </h4>
                    <p className="text-stone-300 text-xs sm:text-sm mt-1 leading-relaxed">
                      {selectedPhoto.story}
                    </p>
                  </div>
                  <span className="text-[11px] font-mono text-emerald-300 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1.5 rounded-full flex items-center gap-1.5 shrink-0 w-fit">
                    <FaCamera /> {selectedPhoto.exif}
                  </span>
                </div>

                {/* Contact Sheet Quick Thumbnail Switcher */}
                <div className="pt-3 border-t border-white/10 flex items-center gap-2 overflow-x-auto no-scrollbar">
                  {FIELD_PHOTOS.map((thumb, idx) => {
                    const active = idx === selectedIndex;
                    return (
                      <button
                        key={`thumb-${thumb.caption}`}
                        type="button"
                        onClick={() => setSelectedIndex(idx)}
                        className={`relative w-14 h-10 sm:w-16 sm:h-11 rounded-lg overflow-hidden shrink-0 border-2 transition-all cursor-pointer ${
                          active
                            ? "border-amber-400 scale-105 shadow-[0_0_12px_rgba(245,158,11,0.4)]"
                            : "border-white/10 opacity-55 hover:opacity-100"
                        }`}
                        aria-label={`View ${thumb.caption}`}
                      >
                        <Image
                          src={resolveSrc(thumb.src)}
                          alt={thumb.caption}
                          fill
                          sizes="64px"
                          className="object-cover"
                          onError={() => markFailed(thumb.src)}
                        />
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </>
  );
};

// ─── WIDGET 2: DYNAMIC BIDIRECTIONAL MARQUEE BAND ───
const CreativeTicker = () => {
  const row1Items = [
    "STARTING FROM SCRATCH",
    "FIRST MILES ON THE ROAD",
    "REELS UPLOADING SOON",
    "VISUAL STORYTELLING",
    "TRAVEL PHOTOGRAPHY",
  ];

  const row2Items = [
    "DAY 01 · BASECAMP DELHI",
    "3D ROUTE WISHLIST",
    "BUILDING @SHALIMARMEHRA",
    "EVERY STEP FROM ZERO",
    "KEEP EXPLORING",
  ];

  return (
    <div className="w-full border-y border-white/10 bg-[#0A1411] py-4 sm:py-5 overflow-hidden select-none relative z-10 my-8 sm:my-12 flex flex-col gap-3">
      {/* Row 1: Scrolling Left */}
      <div className="flex animate-marquee whitespace-nowrap gap-16 text-stone-100 uppercase font-serif text-[11px] sm:text-xs tracking-[0.25em] font-extrabold">
        {[...row1Items, ...row1Items, ...row1Items].map((item, idx) => (
          <div key={`row1-${idx}`} className="flex items-center gap-16">
            <span>{item}</span>
            <span className="text-amber-400 text-sm sm:text-base animate-pulse">
              ✦
            </span>
          </div>
        ))}
      </div>

      {/* Row 2: Scrolling Right */}
      <div className="flex animate-[marquee_24s_linear_infinite_reverse] whitespace-nowrap gap-16 text-emerald-300/60 uppercase font-mono text-[9px] sm:text-[10px] tracking-[0.2em] border-t border-white/10 pt-4">
        {[...row2Items, ...row2Items, ...row2Items].map((item, idx) => (
          <div key={`row2-${idx}`} className="flex items-center gap-16">
            <span>{item}</span>
            <span className="text-amber-400 text-xs">★</span>
          </div>
        ))}
      </div>
    </div>
  );
};

const Passion = () => {
  const [ytStats, setYtStats] = useState(null);
  const [isRefreshingYt, setIsRefreshingYt] = useState(false);
  const [isJournalPaused, setIsJournalPaused] = useState(false);
  const [isJournalHovered, setIsJournalHovered] = useState(false);

  const loadYouTubeStats = useCallback(async (forceRefresh = false) => {
    setIsRefreshingYt(true);
    try {
      const url = forceRefresh
        ? "/api/youtube/shalimarmehra?refresh=1"
        : "/api/youtube/shalimarmehra";
      const res = await fetch(url);
      if (res.ok) {
        const data = await res.json();
        setYtStats(data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsRefreshingYt(false);
    }
  }, []);

  useEffect(() => {
    loadYouTubeStats(false);
  }, [loadYouTubeStats]);

  return (
    <div className="relative pb-12 w-full overflow-x-clip bg-[#080F0D] text-stone-100">
      {/* Topographic Expedition Background Overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 bg-topo-contours opacity-75 z-0"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-1/4 w-[650px] h-[650px] rounded-full bg-emerald-500/[0.06] blur-[150px] z-0"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed bottom-0 right-1/4 w-[550px] h-[550px] rounded-full bg-amber-500/[0.06] blur-[140px] z-0"
      />

      <div className="relative z-10">
        {/* SECTION 01: Expedition Hero & 3D Globe Atlas */}
        <section
          id="creative-overview"
          className="pt-12 sm:pt-14 pb-12 sm:pb-16 relative overflow-x-clip bg-transparent scroll-mt-32"
        >
          <div className="w-[90%] mx-auto relative">
            <div
              aria-hidden="true"
              className="scroll-watermark passion-scroll-watermark absolute -top-5 sm:-top-8 -left-3 sm:-left-7 font-serif font-light text-[72px] xs:text-[90px] sm:text-[124px] md:text-[148px] leading-none text-white/[0.08] pointer-events-none select-none z-0"
              data-speed="-0.15"
            >
              01
            </div>

            <div className="relative z-10 space-y-10 sm:space-y-12">
              <div className="flex flex-col lg:flex-row lg:items-start gap-8 lg:gap-12">
                <div className="flex-1 text-left">
                  <div className="flex flex-wrap items-center gap-2.5 mb-2.5">
                    <Image
                      src="/logo-light.png"
                      alt="SM Monogram"
                      width={32}
                      height={17}
                      className="w-7 h-auto object-contain opacity-95"
                    />
                    <span className="w-6 h-[2px] bg-amber-400 inline-block" />
                    <span className="text-amber-400 text-[10px] sm:text-xs font-mono tracking-widest uppercase font-bold">
                      Expedition &amp; Visual Diary
                    </span>
                  </div>
                  <h1 className="font-serif text-[28px] xs:text-[34px] sm:text-5xl lg:text-[54px] font-black text-white tracking-tight mb-4 leading-[1.06]">
                    Chasing Horizons,{" "}
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-amber-400 to-emerald-400 italic">
                      Frames &amp; Trails
                    </span>
                  </h1>
                  <p className="text-stone-300 text-xs sm:text-sm md:text-[15px] leading-relaxed mb-5 font-sans">
                    Starting this creative chapter from scratch—stepping out
                    onto new roads, capturing visual stories behind the lens,
                    and prepping my very first travel reels for{" "}
                    <span className="text-amber-300 font-semibold">
                      @shalimarmehra
                    </span>
                    . Building every mile and upload from ground zero.
                  </p>
                  <div className="h-px w-20 bg-gradient-to-r from-amber-400 to-transparent" />
                </div>

                {/* 4 3D Expedition Telemetry Tiles (Day-1 / Starting From Scratch) */}
                <div className="flex-1 w-full grid grid-cols-2 gap-3 sm:gap-4">
                  <Card3D
                    intensity={8}
                    glareColor="rgba(245, 158, 11, 0.16)"
                    className="rounded-2xl sm:rounded-3xl"
                  >
                    <div className="bg-[#0E1A16]/90 border border-white/10 rounded-2xl sm:rounded-3xl p-4 sm:p-5 hover:border-amber-400/50 transition-colors group text-center shadow-xl backdrop-blur-md">
                      <h3 className="font-serif text-xl sm:text-3xl font-black text-amber-400 mb-0.5 sm:mb-1 group-hover:scale-105 transition-transform duration-300">
                        01
                      </h3>
                      <p className="text-[9px] sm:text-[10px] uppercase font-bold text-stone-400 tracking-wider">
                        Cities · Starting Out
                      </p>
                    </div>
                  </Card3D>
                  <Card3D
                    intensity={8}
                    glareColor="rgba(16, 185, 129, 0.16)"
                    className="rounded-2xl sm:rounded-3xl"
                  >
                    <div className="bg-[#0E1A16]/90 border border-white/10 rounded-2xl sm:rounded-3xl p-4 sm:p-5 hover:border-emerald-400/50 transition-colors group text-center shadow-xl backdrop-blur-md">
                      <h3 className="font-serif text-xl sm:text-3xl font-black text-emerald-400 mb-0.5 sm:mb-1 group-hover:scale-105 transition-transform duration-300">
                        {ytStats && ytStats.isFallback === false
                          ? formatNumber(ytStats.subscriberCount)
                          : "0"}
                      </h3>
                      <p className="text-[9px] sm:text-[10px] uppercase font-bold text-stone-400 tracking-wider">
                        Channel Subscribers
                      </p>
                    </div>
                  </Card3D>
                  <Card3D
                    intensity={8}
                    glareColor="rgba(56, 189, 248, 0.16)"
                    className="rounded-2xl sm:rounded-3xl"
                  >
                    <div className="bg-[#0E1A16]/90 border border-white/10 rounded-2xl sm:rounded-3xl p-4 sm:p-5 hover:border-sky-400/50 transition-colors group text-center shadow-xl backdrop-blur-md">
                      <h3 className="font-serif text-xl sm:text-3xl font-black text-sky-400 mb-0.5 sm:mb-1 group-hover:scale-105 transition-transform duration-300">
                        {ytStats && Number(ytStats.videoCount) > 0
                          ? formatNumber(ytStats.videoCount)
                          : "Soon"}
                      </h3>
                      <p className="text-[9px] sm:text-[10px] uppercase font-bold text-stone-400 tracking-wider">
                        Reels &amp; Vlogs
                      </p>
                    </div>
                  </Card3D>
                  <Card3D
                    intensity={8}
                    glareColor="rgba(251, 113, 133, 0.16)"
                    className="rounded-2xl sm:rounded-3xl"
                  >
                    <div className="bg-[#0E1A16]/90 border border-white/10 rounded-2xl sm:rounded-3xl p-4 sm:p-5 hover:border-rose-400/50 transition-colors group text-center shadow-xl backdrop-blur-md">
                      <h3 className="font-serif text-xl sm:text-3xl font-black text-rose-400 mb-0.5 sm:mb-1 group-hover:scale-105 transition-transform duration-300">
                        05
                      </h3>
                      <p className="text-[9px] sm:text-[10px] uppercase font-bold text-stone-400 tracking-wider">
                        Wishlist Routes
                      </p>
                    </div>
                  </Card3D>
                </div>
              </div>

              {/* Interactive 3D Globe & Travel Atlas */}
              <TravelAtlas3D />
            </div>
          </div>
        </section>

        {/* Symmetric Ticker Banner */}
        <CreativeTicker />

        {/* SECTION 02: Personal Video Channels & Travelling */}
        <section
          id="creative-videos"
          className="py-14 sm:py-16 lg:py-20 relative overflow-x-clip bg-transparent scroll-mt-32"
        >
          <div className="w-[90%] mx-auto relative">
            <div
              aria-hidden="true"
              className="scroll-watermark passion-scroll-watermark absolute -top-5 sm:-top-8 -left-3 sm:-left-7 font-serif font-light text-[72px] xs:text-[90px] sm:text-[124px] md:text-[148px] leading-none text-white/[0.08] pointer-events-none select-none z-0"
              data-speed="-0.15"
            >
              02
            </div>

            <div className="relative z-10">
              <div className="max-w-2xl mb-8 sm:mb-10 text-left">
                <div className="flex items-center gap-2 mb-1.5">
                  <span className="w-7 h-[2px] bg-amber-400 inline-block" />
                  <span className="text-amber-400 text-[10px] sm:text-xs font-mono tracking-widest uppercase font-bold">
                    Video &amp; Storytelling
                  </span>
                </div>
                <h2 className="font-serif text-2xl xs:text-3xl sm:text-4xl lg:text-[44px] font-bold text-white tracking-tight mb-3">
                  Travel Films &amp; YouTube
                </h2>
                <p className="text-stone-300 text-xs sm:text-sm md:text-[15px] leading-relaxed font-sans">
                  Capturing road trips, mountain sunrises, and everyday travel
                  diaries on my personal YouTube channel—sharing stories, local
                  culture, and visual experiments behind the lens.
                </p>
              </div>

              <PersonalYouTube
                stats={ytStats}
                onRefresh={() => loadYouTubeStats(true)}
                isRefreshing={isRefreshingYt}
              />
            </div>
          </div>
        </section>

        <div className="h-px bg-white/10 w-[90%] mx-auto" />

        {/* SECTION 03: Field Journal — Left-to-Right Floating Travel Stream */}
        <section
          id="creative-hobbies"
          className="py-14 sm:py-16 lg:py-20 relative overflow-x-clip bg-transparent scroll-mt-32"
        >
          <div className="w-[90%] mx-auto relative">
            <div
              aria-hidden="true"
              className="scroll-watermark passion-scroll-watermark absolute -top-5 sm:-top-8 -left-3 sm:-left-7 font-serif font-light text-[72px] xs:text-[90px] sm:text-[124px] md:text-[148px] leading-none text-white/[0.08] pointer-events-none select-none z-0"
              data-speed="-0.15"
            >
              03
            </div>

            <div className="relative z-10">
              {/* Top Header Row + Live Stream Control */}
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6 sm:mb-8">
                <div className="max-w-2xl text-left">
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className="w-7 h-[2px] bg-emerald-400 inline-block" />
                    <span className="text-emerald-400 text-[10px] sm:text-xs font-mono tracking-widest uppercase font-bold">
                      Field Journal · Photography
                    </span>
                  </div>
                  <h2 className="font-serif text-2xl xs:text-3xl sm:text-4xl lg:text-[44px] font-bold text-white tracking-tight mb-2.5">
                    Cinematic Landscapes &amp; Frames
                  </h2>
                  <p className="text-stone-300 text-xs sm:text-sm md:text-[15px] leading-relaxed font-sans">
                    Focused purely on travel photography for now—curated frames
                    drifting left to right. Hover any photograph to pause the
                    reel, or tap to open the full-screen darkroom.
                  </p>
                </div>

                {/* Interactive Play/Pause & Frame Count Controls */}
                <div className="flex items-center gap-2 shrink-0 self-start md:self-auto">
                  <button
                    type="button"
                    onClick={() => setIsJournalPaused((prev) => !prev)}
                    className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-full border text-[10px] sm:text-[11px] font-mono font-bold uppercase tracking-wider transition-all cursor-pointer ${
                      isJournalPaused || isJournalHovered
                        ? "bg-amber-500/15 border-amber-400/40 text-amber-300"
                        : "bg-white/[0.05] border-white/15 text-stone-200 hover:border-emerald-400/50"
                    }`}
                  >
                    {isJournalPaused || isJournalHovered ? (
                      <>
                        <FaPlay className="text-[9px]" />
                        <span>
                          {isJournalHovered && !isJournalPaused
                            ? "Hovered · Paused"
                            : "Resume Drift"}
                        </span>
                      </>
                    ) : (
                      <>
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                        <FaPause className="text-[9px] text-emerald-300" />
                        <span>Live Drift</span>
                      </>
                    )}
                  </button>

                  <span className="px-3 py-2 rounded-full bg-black/40 border border-white/10 text-[10px] font-mono font-bold text-stone-400">
                    {FIELD_PHOTOS.length} Frames
                  </span>
                </div>
              </div>

              {/* Left-to-Right Floating Image Reel */}
              <PhotographyShowcase
                isPaused={isJournalPaused}
                onHoverChange={setIsJournalHovered}
              />
            </div>
          </div>
        </section>

        <div className="h-px bg-white/10 w-[90%] mx-auto" />

        {/* SECTION 04: Let's Connect */}
        <ContactForm themeVariant="passion" sectionNumber="04" />

        {/* Passion Footer Banner */}
        <div className="mt-6 text-center pb-8">
          <p className="text-xs text-stone-400 font-bold uppercase tracking-widest flex items-center justify-center gap-2">
            <span>Always curious</span>
            <BsHeartFill className="text-amber-400 text-base animate-pulse" />
            <span>Keep exploring new horizons.</span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Passion;
