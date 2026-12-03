"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import ContactForm from "../ContactForm";
import PersonalYouTube from "./PersonalYouTube";
import TravelAtlas3D from "./TravelAtlas3D";
import Card3D from "../Card3D";
import { BsHeartFill } from "react-icons/bs";
import {
  FaCompass,
  FaCamera,
  FaTimes,
  FaMapMarkerAlt,
} from "react-icons/fa";

// ─── WIDGET 1: 3D PHOTO GALLERY & LIGHTBOX ───
const PhotographyShowcase = () => {
  const [selectedPhoto, setSelectedPhoto] = useState(null);

  const photos = [
    {
      src: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1000&q=80",
      caption: "Mountain telemetries",
      location: "Himalayan Ridge",
      exif: "24mm · f/4.0 · 1/1000s",
      heightClass: "h-44 sm:h-64",
      col: 0,
    },
    {
      src: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1000&q=80",
      caption: "Scenic shorelines",
      location: "Arabian Coast",
      exif: "35mm · f/2.8 · Golden Hour",
      heightClass: "h-56 sm:h-72",
      col: 0,
    },
    {
      src: "https://images.unsplash.com/photo-1472214222541-d510753a4707?auto=format&fit=crop&w=1000&q=80",
      caption: "Lush valley fields",
      location: "Garhwal Valley",
      exif: "50mm · f/2.0 · Dawn Mist",
      heightClass: "h-60 sm:h-80",
      col: 1,
    },
    {
      src: "https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?auto=format&fit=crop&w=1000&q=80",
      caption: "Forest pathways",
      location: "Alpine Trail",
      exif: "28mm · f/3.5 · Canopy Light",
      heightClass: "h-40 sm:h-56",
      col: 1,
    },
  ];

  useEffect(() => {
    if (!selectedPhoto) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setSelectedPhoto(null);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedPhoto]);

  const renderPhotoCard = (photo) => (
    <Card3D
      key={photo.caption}
      intensity={8}
      glareColor="rgba(245, 158, 11, 0.16)"
      className="rounded-3xl"
    >
      <button
        type="button"
        onClick={() => setSelectedPhoto(photo)}
        className={`relative w-full ${photo.heightClass} rounded-3xl overflow-hidden group border border-white/15 shadow-2xl block text-left`}
        data-cursor-text="VIEW"
      >
        <Image
          src={photo.src}
          alt={photo.caption}
          fill
          sizes="(max-width: 1024px) 50vw, 25vw"
          className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent opacity-80 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
          <span className="text-[9px] font-mono uppercase tracking-widest text-amber-400 flex items-center gap-1 mb-0.5">
            <FaMapMarkerAlt className="text-[8px]" />
            {photo.location}
          </span>
          <span className="text-white font-serif text-sm font-bold leading-snug">
            {photo.caption}
          </span>
          <span className="text-white/50 text-[9px] font-mono mt-1 flex items-center gap-1">
            <FaCamera className="text-[8px]" />
            {photo.exif}
          </span>
        </div>
      </button>
    </Card3D>
  );

  return (
    <>
      <div className="grid grid-cols-2 gap-3 sm:gap-4 text-left w-full max-w-xl mx-auto">
        <div className="flex flex-col gap-4">
          {photos.filter((p) => p.col === 0).map(renderPhotoCard)}
        </div>
        <div className="flex flex-col gap-4 pt-8">
          {photos.filter((p) => p.col === 1).map(renderPhotoCard)}
        </div>
      </div>

      {/* Photo Lightbox Modal */}
      {selectedPhoto && (
        <div
          onClick={() => setSelectedPhoto(null)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fade-in"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-[90%] max-w-3xl bg-[#0E1A16] border border-white/15 rounded-3xl overflow-hidden shadow-2xl animate-scale-in"
          >
            <button
              onClick={() => setSelectedPhoto(null)}
              aria-label="Close photo preview"
              className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-black/70 border border-white/20 text-white hover:bg-amber-500 hover:text-[#07100D] flex items-center justify-center transition-colors"
            >
              <FaTimes className="text-xs" />
            </button>
            <div className="relative aspect-[16/10] w-full bg-black">
              <Image
                src={selectedPhoto.src}
                alt={selectedPhoto.caption}
                fill
                sizes="(max-width: 768px) 100vw, 768px"
                className="object-cover"
              />
            </div>
            <div className="p-6 flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-[10px] font-mono uppercase tracking-widest text-amber-400 flex items-center gap-1.5">
                  <FaMapMarkerAlt /> {selectedPhoto.location}
                </p>
                <h4 className="font-serif text-xl font-bold text-white mt-1">
                  {selectedPhoto.caption}
                </h4>
              </div>
              <span className="text-xs font-mono text-emerald-300 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1.5 rounded-full flex items-center gap-1.5">
                <FaCamera /> {selectedPhoto.exif}
              </span>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

// ─── WIDGET 2: DYNAMIC BIDIRECTIONAL MARQUEE BAND ───
const CreativeTicker = () => {
  const row1Items = [
    "VISUAL STORYTELLER",
    "MOUNTAIN & COAST EXPLORER",
    "HIMALAYAN ROADTRIPS",
    "CINEMATIC VLOGGER",
    "TRAVEL PHOTOGRAPHER",
  ];

  const row2Items = [
    "45+ CITIES EXPLORED",
    "3D ATLAS & EXPEDITIONS",
    "SCENIC LANDSCAPE JOURNAL",
    "TRAILS & HIGH PASSES",
    "ALWAYS CURIOUS",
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
                  <div className="flex items-center gap-2 mb-2.5">
                    <span className="w-7 h-[2px] bg-amber-400 inline-block" />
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
                    Beyond client engineering and software systems, I recharge
                    out on mountain roads, behind cinema lenses, and along
                    high-altitude trails. Traveling across 45+ cities and
                    filming personal travel vlogs give me a grounded, curious
                    lens on everything I create.
                  </p>
                  <div className="h-px w-20 bg-gradient-to-r from-amber-400 to-transparent" />
                </div>

                {/* 4 3D Expedition Telemetry Tiles */}
                <div className="flex-1 w-full grid grid-cols-2 gap-3 sm:gap-4">
                  <Card3D
                    intensity={8}
                    glareColor="rgba(245, 158, 11, 0.16)"
                    className="rounded-2xl sm:rounded-3xl"
                  >
                    <div className="bg-[#0E1A16]/90 border border-white/10 rounded-2xl sm:rounded-3xl p-4 sm:p-5 hover:border-amber-400/50 transition-colors group text-center shadow-xl backdrop-blur-md">
                      <h3 className="font-serif text-2xl sm:text-3xl font-black text-amber-400 mb-0.5 sm:mb-1 group-hover:scale-105 transition-transform duration-300">
                        45+
                      </h3>
                      <p className="text-[9px] sm:text-[10px] uppercase font-bold text-stone-400 tracking-wider">
                        Cities Explored
                      </p>
                    </div>
                  </Card3D>
                  <Card3D
                    intensity={8}
                    glareColor="rgba(16, 185, 129, 0.16)"
                    className="rounded-2xl sm:rounded-3xl"
                  >
                    <div className="bg-[#0E1A16]/90 border border-white/10 rounded-2xl sm:rounded-3xl p-4 sm:p-5 hover:border-emerald-400/50 transition-colors group text-center shadow-xl backdrop-blur-md">
                      <h3 className="font-serif text-2xl sm:text-3xl font-black text-emerald-400 mb-0.5 sm:mb-1 group-hover:scale-105 transition-transform duration-300">
                        3.2K+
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
                      <h3 className="font-serif text-2xl sm:text-3xl font-black text-sky-400 mb-0.5 sm:mb-1 group-hover:scale-105 transition-transform duration-300">
                        15+
                      </h3>
                      <p className="text-[9px] sm:text-[10px] uppercase font-bold text-stone-400 tracking-wider">
                        Travel Reels &amp; Vlogs
                      </p>
                    </div>
                  </Card3D>
                  <Card3D
                    intensity={8}
                    glareColor="rgba(251, 113, 133, 0.16)"
                    className="rounded-2xl sm:rounded-3xl"
                  >
                    <div className="bg-[#0E1A16]/90 border border-white/10 rounded-2xl sm:rounded-3xl p-4 sm:p-5 hover:border-rose-400/50 transition-colors group text-center shadow-xl backdrop-blur-md">
                      <h3 className="font-serif text-2xl sm:text-3xl font-black text-rose-400 mb-0.5 sm:mb-1 group-hover:scale-105 transition-transform duration-300">
                        4,270m
                      </h3>
                      <p className="text-[9px] sm:text-[10px] uppercase font-bold text-stone-400 tracking-wider">
                        Highest Alpine Pass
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

              <PersonalYouTube />
            </div>
          </div>
        </section>

        <div className="h-px bg-white/10 w-[90%] mx-auto" />

        {/* SECTION 03: Cinematic Landscapes */}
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
              <div className="flex flex-col lg:flex-row lg:items-start gap-8 lg:gap-12">
                <div className="flex-1 text-left">
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className="w-7 h-[2px] bg-emerald-400 inline-block" />
                    <span className="text-emerald-400 text-[10px] sm:text-xs font-mono tracking-widest uppercase font-bold">
                      Field Journal
                    </span>
                  </div>
                  <h2 className="font-serif text-2xl xs:text-3xl sm:text-4xl lg:text-[44px] font-bold text-white tracking-tight mb-3">
                    Cinematic Landscapes &amp; Exploration
                  </h2>
                  <p className="text-stone-300 text-xs sm:text-sm md:text-[15px] leading-relaxed mb-5 font-sans">
                    Hiking back-country trails and traveling to new environments
                    provides the essential life balance needed to stay creative.
                    I capture high-contrast travel photography along the way,
                    cataloging natural lighting, textures, and structural
                    scales. Click any frame to open the full field lightbox.
                  </p>
                  <div className="h-px w-20 bg-gradient-to-r from-emerald-400 to-transparent" />
                </div>

                <div className="flex-1 w-full">
                  <PhotographyShowcase />
                </div>
              </div>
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
