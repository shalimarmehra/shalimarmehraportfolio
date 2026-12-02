"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import ContactForm from "../ContactForm";
import PersonalYouTube from "./PersonalYouTube";
import TravelAtlas3D from "./TravelAtlas3D";
import Card3D from "../Card3D";
import { BsHeartFill } from "react-icons/bs";
import {
  FaYoutube,
  FaChurch,
  FaVideo,
  FaSlidersH,
  FaTv,
  FaCompass,
  FaCamera,
  FaTimes,
  FaMapMarkerAlt,
} from "react-icons/fa";

const formatCompact = (num) => {
  if (num === null || num === undefined || num === "") return "0";
  const parsed = Number(num);
  if (isNaN(parsed)) return String(num);
  return new Intl.NumberFormat("en-US", {
    notation: "compact",
    compactDisplay: "short",
  }).format(parsed);
};

// ─── WIDGET 1: YOUTUBE EMBED & AUDIENCE STATS ───
const YoutubeShowcase = ({ isPersonal }) => {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    let active = true;
    const handle = isPersonal ? "shalimarmehra" : "devdossier";
    fetch(`/api/youtube/${handle}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && data) setStats(data);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [isPersonal]);

  const suffix = stats?.isFallback ? "+" : "";
  const subs = stats
    ? `${formatCompact(stats.subscriberCount)}${suffix}`
    : isPersonal
      ? "3.2K+"
      : "15.4K+";
  const views = stats
    ? `${formatCompact(stats.viewCount)}${suffix}`
    : isPersonal
      ? "25K+"
      : "120K+";

  return (
    <Card3D
      intensity={7}
      glareColor="rgba(245, 158, 11, 0.14)"
      className="w-full max-w-lg mx-auto rounded-3xl"
    >
      <div className="w-full bg-[#0E1A16]/90 border border-white/10 rounded-3xl p-6 shadow-2xl text-left backdrop-blur-xl">
        <div className="flex items-center justify-between mb-4">
          <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-amber-400 font-bold flex items-center gap-1.5">
            <FaYoutube className="text-rose-500 text-sm" />
            {stats?.title || "Dev Dossier Network"}
          </span>
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-black/35 border border-white/10 rounded-2xl p-6 text-center">
            <p className="font-serif text-2xl sm:text-3xl font-black text-amber-400 mb-1">
              {subs}
            </p>
            <p className="text-[10px] uppercase font-bold text-stone-400 tracking-wider">
              Subscribers
            </p>
          </div>
          <div className="bg-black/35 border border-white/10 rounded-2xl p-6 text-center">
            <p className="font-serif text-2xl sm:text-3xl font-black text-emerald-400 mb-1">
              {views}
            </p>
            <p className="text-[10px] uppercase font-bold text-stone-400 tracking-wider">
              Total Views
            </p>
          </div>
        </div>
      </div>
    </Card3D>
  );
};

// ─── WIDGET 2: GAMING SHOWCASE (DIGITAL & PHYSICAL) ───
const GamingShowcase = () => {
  const [activeTab, setActiveTab] = useState("digital");

  const digitalGames = [
    {
      title: "The Witcher 3: Wild Hunt",
      genre: "Open-World RPG",
      hours: "200+ hrs",
      image:
        "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=600&q=80",
    },
    {
      title: "Elden Ring",
      genre: "Action RPG",
      hours: "150+ hrs",
      image:
        "https://images.unsplash.com/photo-1538481199705-c710c4e965fc?auto=format&fit=crop&w=600&q=80",
    },
    {
      title: "Hades II",
      genre: "Rogue-like Action",
      hours: "60+ hrs",
      image:
        "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=600&q=80",
    },
    {
      title: "Cyberpunk 2077",
      genre: "Sci-Fi RPG",
      hours: "100+ hrs",
      image:
        "https://images.unsplash.com/photo-1553481187-be93c21490a9?auto=format&fit=crop&w=600&q=80",
    },
  ];

  const physicalGames = [
    {
      title: "Catan",
      genre: "Resource Strategy",
      players: "3-4 Players",
      image:
        "https://images.unsplash.com/photo-1610890716171-6b1bb98ffd09?auto=format&fit=crop&w=600&q=80",
    },
    {
      title: "Dungeons & Dragons",
      genre: "Tabletop RPG",
      players: "4-6 Players",
      image:
        "https://images.unsplash.com/photo-1608889175123-8ec330b86f84?auto=format&fit=crop&w=600&q=80",
    },
    {
      title: "Chess",
      genre: "Classic Strategy",
      players: "2 Players",
      image:
        "https://images.unsplash.com/photo-1529699211952-734e80c4d42b?auto=format&fit=crop&w=600&q=80",
    },
    {
      title: "Ticket to Ride",
      genre: "Tactical Route Building",
      players: "2-5 Players",
      image:
        "https://images.unsplash.com/photo-1606500549045-36272b0aa4f6?auto=format&fit=crop&w=600&q=80",
    },
  ];

  const games = activeTab === "digital" ? digitalGames : physicalGames;

  return (
    <div className="w-full max-w-lg mx-auto bg-[#0E1A16]/90 border border-white/10 rounded-3xl p-6 shadow-2xl flex flex-col gap-6 text-left backdrop-blur-xl">
      <div className="flex bg-black/40 p-1 rounded-2xl border border-white/10">
        <button
          onClick={() => setActiveTab("digital")}
          className={`flex-1 py-2.5 text-center text-xs font-bold uppercase tracking-wider rounded-xl transition-all duration-300 ${
            activeTab === "digital"
              ? "bg-gradient-to-r from-amber-500 to-emerald-500 text-[#07100D] shadow-sm"
              : "text-stone-400 hover:text-white"
          }`}
        >
          Digital Realm
        </button>
        <button
          onClick={() => setActiveTab("physical")}
          className={`flex-1 py-2.5 text-center text-xs font-bold uppercase tracking-wider rounded-xl transition-all duration-300 ${
            activeTab === "physical"
              ? "bg-gradient-to-r from-amber-500 to-emerald-500 text-[#07100D] shadow-sm"
              : "text-stone-400 hover:text-white"
          }`}
        >
          Physical Tabletop
        </button>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {games.map((game, idx) => (
          <Card3D
            key={idx}
            intensity={8}
            glareColor="rgba(245, 158, 11, 0.16)"
            className="rounded-2xl"
          >
            <div className="group relative aspect-[4/3] rounded-2xl overflow-hidden border border-white/10 shadow-lg bg-black/40">
              <Image
                src={game.image}
                alt={game.title}
                fill
                sizes="(max-width: 1024px) 50vw, 25vw"
                className="object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-transparent flex flex-col justify-end p-4 text-left">
                <span className="text-[9px] uppercase tracking-widest text-amber-400 font-bold mb-1">
                  {activeTab === "digital" ? game.hours : game.players}
                </span>
                <h4 className="text-white text-xs font-serif font-bold leading-tight group-hover:text-amber-200 transition-colors">
                  {game.title}
                </h4>
                <p className="text-white/60 text-[9px] mt-0.5 font-mono">
                  {game.genre}
                </p>
              </div>
            </div>
          </Card3D>
        ))}
      </div>
    </div>
  );
};

// ─── WIDGET 3: 3D PHOTO GALLERY & LIGHTBOX ───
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
      <div className="grid grid-cols-2 gap-4 text-left w-full max-w-lg mx-auto">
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
            className="relative max-w-3xl w-full bg-[#0E1A16] border border-white/15 rounded-3xl overflow-hidden shadow-2xl animate-scale-in"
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

// ─── WIDGET 4: CHURCH MEDIA SHOWCASE ───
const ChurchMediaShowcase = () => {
  const mediaRoles = [
    {
      icon: <FaVideo className="text-xl text-amber-400" />,
      title: "Camera Operations & Setup",
      desc: "Handling, operating, and setting up professional video cameras and equipment rigs to capture weekly services.",
    },
    {
      icon: <FaTv className="text-xl text-emerald-400" />,
      title: "Lyrics Presentation",
      desc: "Coordinating and running live lyric screens in real time, keeping in perfect sync with the worship team and congregation.",
    },
    {
      icon: <FaSlidersH className="text-xl text-rose-400" />,
      title: "Console Handling",
      desc: "Managing the video switcher and control console to transition between camera feeds, monitor streams, and direct live output.",
    },
  ];

  return (
    <Card3D
      intensity={6}
      glareColor="rgba(16, 185, 129, 0.14)"
      className="w-full max-w-lg mx-auto rounded-3xl"
    >
      <div className="w-full bg-[#0E1A16]/90 border border-white/10 rounded-3xl p-6 shadow-2xl flex flex-col gap-6 text-left relative overflow-hidden group backdrop-blur-xl">
        <div className="absolute -right-24 -bottom-24 w-52 h-52 rounded-full bg-amber-500/10 blur-[80px] pointer-events-none" />

        {/* Upper header card banner */}
        <div className="relative rounded-2xl overflow-hidden aspect-[16/9] border border-white/10 bg-black flex-shrink-0 select-none">
          <Image
            src="https://images.unsplash.com/photo-1515169067868-5387ec356754?auto=format&fit=crop&w=800&q=80"
            alt="Church Media Control Booth"
            fill
            sizes="(max-width: 1024px) 100vw, 512px"
            className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-transparent flex flex-col justify-end p-5">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-amber-500 text-[#07100D] rounded-full text-[9px] font-bold uppercase tracking-widest w-fit mb-2">
              <FaChurch /> Active Media Ministry
            </span>
            <h4 className="text-white text-base font-serif font-black tracking-tight leading-tight">
              Production Booth &amp; Broadcaster Control
            </h4>
          </div>
        </div>

        {/* Role list */}
        <div className="flex flex-col gap-4">
          {mediaRoles.map((role, idx) => (
            <div
              key={idx}
              className="flex gap-4 items-start p-3 rounded-2xl bg-black/30 border border-white/5"
            >
              <div className="p-3 bg-white/5 border border-white/10 rounded-2xl flex-shrink-0">
                {role.icon}
              </div>
              <div>
                <h5 className="font-serif text-sm font-bold text-white mb-1">
                  {role.title}
                </h5>
                <p className="text-stone-400 text-xs leading-relaxed font-sans">
                  {role.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Card3D>
  );
};

// ─── WIDGET 5: DYNAMIC BIDIRECTIONAL MARQUEE BAND ───
const CreativeTicker = () => {
  const row1Items = [
    "VISUAL STORYTELLER",
    "MOUNTAIN & COAST EXPLORER",
    "GAMER & TABLETOP STRATEGIST",
    "CINEMATIC VLOGGER",
    "TRAVEL PHOTOGRAPHER",
  ];

  const row2Items = [
    "45+ CITIES EXPLORED",
    "3D ATLAS & EXPEDITIONS",
    "DIGITAL & PHYSICAL REALMS",
    "LIVE MEDIA PRODUCTION",
    "ALWAYS CURIOUS",
  ];

  return (
    <div className="w-full border-y border-white/10 bg-[#0A1411] py-6 overflow-hidden select-none relative z-10 my-12 flex flex-col gap-4">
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
          className="pt-10 sm:pt-14 pb-20 relative overflow-hidden bg-transparent scroll-mt-32"
        >
          <div
            className="scroll-watermark passion-scroll-watermark absolute top-2 left-4 lg:top-4 lg:left-12 font-serif font-light text-[100px] sm:text-[140px] md:text-[180px] leading-none text-white/[0.04] pointer-events-none select-none z-0"
            data-speed="-0.15"
          >
            01
          </div>

          <div className="max-w-6xl mx-auto px-6 relative z-10 space-y-14">
            <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
              <div className="flex-1 text-left">
                <span className="inline-flex items-center gap-2 text-[11px] font-mono font-bold text-amber-400 uppercase tracking-[0.25em] mb-4 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/25">
                  <FaCompass className="animate-spin" style={{ animationDuration: "16s" }} />
                  Expedition &amp; Creative Sandbox
                </span>
                <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight mb-6 leading-[1.03]">
                  Chasing Horizons,{" "}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-amber-400 to-emerald-400 italic">
                    Frames &amp; Side Quests
                  </span>
                </h1>
                <p className="text-stone-300 text-sm sm:text-base leading-relaxed mb-6 font-sans">
                  Beyond client engineering and software systems, I recharge out
                  on mountain roads, behind cinema lenses, and inside rich
                  gaming worlds. Traveling across 45+ cities, filming YouTube
                  vlogs, and serving in live church media production give me a
                  grounded, curious lens on everything I build.
                </p>
                <div className="h-px w-20 bg-gradient-to-r from-amber-400 to-transparent" />
              </div>

              {/* 4 3D Expedition Telemetry Tiles */}
              <div className="flex-1 w-full grid grid-cols-2 gap-4">
                <Card3D
                  intensity={8}
                  glareColor="rgba(245, 158, 11, 0.16)"
                  className="rounded-3xl"
                >
                  <div className="bg-[#0E1A16]/90 border border-white/10 rounded-3xl p-6 hover:border-amber-400/50 transition-colors group text-center shadow-xl backdrop-blur-md">
                    <h3 className="font-serif text-3xl font-black text-amber-400 mb-1 group-hover:scale-105 transition-transform duration-300">
                      45+
                    </h3>
                    <p className="text-[10px] uppercase font-bold text-stone-400 tracking-wider">
                      Cities Explored
                    </p>
                  </div>
                </Card3D>
                <Card3D
                  intensity={8}
                  glareColor="rgba(16, 185, 129, 0.16)"
                  className="rounded-3xl"
                >
                  <div className="bg-[#0E1A16]/90 border border-white/10 rounded-3xl p-6 hover:border-emerald-400/50 transition-colors group text-center shadow-xl backdrop-blur-md">
                    <h3 className="font-serif text-3xl font-black text-emerald-400 mb-1 group-hover:scale-105 transition-transform duration-300">
                      18.6K+
                    </h3>
                    <p className="text-[10px] uppercase font-bold text-stone-400 tracking-wider">
                      Total Video Audience
                    </p>
                  </div>
                </Card3D>
                <Card3D
                  intensity={8}
                  glareColor="rgba(56, 189, 248, 0.16)"
                  className="rounded-3xl"
                >
                  <div className="bg-[#0E1A16]/90 border border-white/10 rounded-3xl p-6 hover:border-sky-400/50 transition-colors group text-center shadow-xl backdrop-blur-md">
                    <h3 className="font-serif text-3xl font-black text-sky-400 mb-1 group-hover:scale-105 transition-transform duration-300">
                      120+
                    </h3>
                    <p className="text-[10px] uppercase font-bold text-stone-400 tracking-wider">
                      Digital Games Played
                    </p>
                  </div>
                </Card3D>
                <Card3D
                  intensity={8}
                  glareColor="rgba(251, 113, 133, 0.16)"
                  className="rounded-3xl"
                >
                  <div className="bg-[#0E1A16]/90 border border-white/10 rounded-3xl p-6 hover:border-rose-400/50 transition-colors group text-center shadow-xl backdrop-blur-md">
                    <h3 className="font-serif text-3xl font-black text-rose-400 mb-1 group-hover:scale-105 transition-transform duration-300">
                      40+
                    </h3>
                    <p className="text-[10px] uppercase font-bold text-stone-400 tracking-wider">
                      Physical &amp; Tabletop
                    </p>
                  </div>
                </Card3D>
              </div>
            </div>

            {/* Interactive 3D Globe & Travel Atlas */}
            <TravelAtlas3D />
          </div>
        </section>

        {/* Symmetric Ticker Banner */}
        <CreativeTicker />

        {/* SECTION 02: Video Production */}
        <section
          id="creative-videos"
          className="py-24 relative overflow-hidden bg-transparent scroll-mt-32"
        >
          <div
            className="scroll-watermark passion-scroll-watermark absolute top-2 left-4 lg:top-4 lg:left-12 font-serif font-light text-[100px] sm:text-[140px] md:text-[180px] leading-none text-white/[0.04] pointer-events-none select-none z-0"
            data-speed="-0.15"
          >
            02
          </div>

          <div className="max-w-6xl mx-auto px-6 relative z-10">
            <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16 mb-16">
              <div className="flex-1 text-left">
                <span
                  className="cross-marker mb-4 block text-amber-400"
                  aria-hidden="true"
                />
                <h2 className="font-serif text-4xl sm:text-5xl font-bold text-white tracking-tight mb-4">
                  Video Channels &amp; Travelling
                </h2>
                <p className="text-stone-300 text-sm sm:text-base leading-relaxed mb-6 font-sans">
                  I capture my journeys, global explorations, and cultural
                  encounters across my video channels. Through cinematic travel
                  vlogs and life diaries, I share the beauty of different
                  destinations, local cuisines, and travel stories to inspire
                  others to step out and explore the world.
                </p>
                <div className="h-px w-20 bg-gradient-to-r from-amber-400 to-transparent" />
              </div>

              <div className="flex-1 w-full">
                <YoutubeShowcase isPersonal={false} />
              </div>
            </div>

            {/* Personal YouTube Vlog Showcase */}
            <div className="border-t border-white/10 pt-12">
              <PersonalYouTube />
            </div>
          </div>
        </section>

        <div className="h-px bg-white/10 max-w-6xl mx-auto" />

        {/* SECTION 03: Gaming (Digital & Physical) */}
        <section
          id="creative-gaming"
          className="py-24 relative overflow-hidden bg-transparent scroll-mt-32"
        >
          <div
            className="scroll-watermark passion-scroll-watermark absolute top-2 left-4 lg:top-4 lg:left-12 font-serif font-light text-[100px] sm:text-[140px] md:text-[180px] leading-none text-white/[0.04] pointer-events-none select-none z-0"
            data-speed="-0.15"
          >
            03
          </div>

          <div className="max-w-6xl mx-auto px-6 relative z-10">
            <div className="flex flex-col lg:flex-row-reverse items-center gap-12 lg:gap-16">
              <div className="flex-1 text-left">
                <span
                  className="cross-marker mb-4 block text-emerald-400"
                  aria-hidden="true"
                />
                <h2 className="font-serif text-4xl sm:text-5xl font-bold text-white tracking-tight mb-4">
                  Digital &amp; Physical Gaming
                </h2>
                <p className="text-stone-300 text-sm sm:text-base leading-relaxed mb-6 font-sans">
                  Gaming is my ultimate creative sandbox and escape. I play and
                  analyze both digital video games and physical tabletop board
                  games. Whether strategizing routes in physical tabletop games
                  or exploring lore-rich open-world RPGs on PC, gaming provides
                  both entertainment and deep system design inspiration.
                </p>
                <div className="h-px w-20 bg-gradient-to-r from-emerald-400 to-transparent" />
              </div>

              <div className="flex-1 w-full">
                <GamingShowcase />
              </div>
            </div>
          </div>
        </section>

        <div className="h-px bg-white/10 max-w-6xl mx-auto" />

        {/* SECTION 04: Cinematic Landscapes */}
        <section
          id="creative-hobbies"
          className="py-24 relative overflow-hidden bg-transparent scroll-mt-32"
        >
          <div
            className="scroll-watermark passion-scroll-watermark absolute top-2 left-4 lg:top-4 lg:left-12 font-serif font-light text-[100px] sm:text-[140px] md:text-[180px] leading-none text-white/[0.04] pointer-events-none select-none z-0"
            data-speed="-0.15"
          >
            04
          </div>

          <div className="max-w-6xl mx-auto px-6 relative z-10">
            <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
              <div className="flex-1 text-left">
                <span
                  className="cross-marker mb-4 block text-amber-400"
                  aria-hidden="true"
                />
                <h2 className="font-serif text-4xl sm:text-5xl font-bold text-white tracking-tight mb-4">
                  Cinematic Landscapes &amp; Exploration
                </h2>
                <p className="text-stone-300 text-sm sm:text-base leading-relaxed mb-6 font-sans">
                  Hiking back-country trails and traveling to new environments
                  provides the essential life balance needed to stay creative. I
                  capture high-contrast travel photography along the way,
                  cataloging natural frameworks, lighting patterns, and
                  structural scales. Click any frame to open the full field
                  lightbox.
                </p>
                <div className="h-px w-20 bg-gradient-to-r from-amber-400 to-transparent" />
              </div>

              <div className="flex-1 w-full">
                <PhotographyShowcase />
              </div>
            </div>
          </div>
        </section>

        <div className="h-px bg-white/10 max-w-6xl mx-auto" />

        {/* SECTION 05: Church Media (Faith & Production Service) */}
        <section
          id="church-media"
          className="py-24 relative overflow-hidden bg-transparent scroll-mt-32"
        >
          <div
            className="scroll-watermark passion-scroll-watermark absolute top-2 left-4 lg:top-4 lg:left-12 font-serif font-light text-[100px] sm:text-[140px] md:text-[180px] leading-none text-white/[0.04] pointer-events-none select-none z-0"
            data-speed="-0.15"
          >
            05
          </div>

          <div className="max-w-6xl mx-auto px-6 relative z-10">
            <div className="flex flex-col lg:flex-row-reverse items-center gap-12 lg:gap-16">
              <div className="flex-1 text-left">
                <span
                  className="cross-marker mb-4 block text-rose-400"
                  aria-hidden="true"
                />
                <h2 className="font-serif text-4xl sm:text-5xl font-bold text-white tracking-tight mb-4">
                  Media Ministry &amp; Service
                </h2>
                <p className="text-stone-300 text-sm sm:text-base leading-relaxed mb-6 font-sans">
                  I am proud to serve as an active media team member for the
                  Full Gospel Pentecostal Church of God. Handling and operating
                  video cameras, setting up equipment rigs, running lyrics
                  presentations, and managing switcher consoles lets me combine
                  my technological experience with community service. Supporting
                  spiritual worship through live media is a passion that gives
                  deep purpose and balance to my life.
                </p>
                <div className="h-px w-20 bg-gradient-to-r from-rose-400 to-transparent" />
              </div>

              <div className="flex-1 w-full">
                <ChurchMediaShowcase />
              </div>
            </div>
          </div>
        </section>

        <div className="h-px bg-white/10 max-w-6xl mx-auto" />

        {/* SECTION 06: Let's Connect */}
        <ContactForm themeVariant="passion" sectionNumber="06" />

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
