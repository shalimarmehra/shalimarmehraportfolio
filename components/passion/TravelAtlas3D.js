"use client";
import React, { useCallback, useEffect, useRef, useState } from "react";
import { FaCompass, FaMapMarkerAlt, FaMountain } from "react-icons/fa";

const DESTINATIONS = [
  {
    id: "delhi",
    name: "New Delhi",
    region: "Origin · North India",
    lat: 28.6139,
    lng: 77.209,
    elevation: "216 m",
    tag: "Active Basecamp",
    notes:
      "Starting point of the journey — capturing urban walks, late-night edits, and building my creative workflow from scratch.",
    color: "#F59E0B",
  },
  {
    id: "ladakh",
    name: "Ladakh & Nubra",
    region: "Wishlist · Trans-Himalaya",
    lat: 34.1526,
    lng: 77.5771,
    elevation: "3,524 m",
    tag: "Dream Route",
    notes:
      "High on the exploration wishlist — winding mountain passes, clear night skies, and wide-angle reels waiting to be filmed.",
    color: "#10B981",
  },
  {
    id: "rishikesh",
    name: "Rishikesh & Garhwal",
    region: "Wishlist · Himalayan Foothills",
    lat: 30.0869,
    lng: 78.2676,
    elevation: "372 m",
    tag: "Next Stop",
    notes:
      "An accessible first getaway target from Delhi — riverside mornings, ridge walks, and beginner field reel shoots.",
    color: "#38BDF8",
  },
  {
    id: "jaipur",
    name: "Jaipur",
    region: "Wishlist · Rajasthan Trail",
    lat: 26.9124,
    lng: 75.7873,
    elevation: "431 m",
    tag: "Planned Trip",
    notes:
      "Golden-hour sandstone geometry, heritage streets, and vibrant color palettes queued up for early visual storytelling.",
    color: "#FB7185",
  },
  {
    id: "goa",
    name: "Goa Coastline",
    region: "Wishlist · West Coast",
    lat: 15.2993,
    lng: 74.124,
    elevation: "12 m",
    tag: "Coastal Target",
    notes:
      "Coastal horizons, slow sunset edits, and relaxed travel vlog storytelling on the bucket list.",
    color: "#34D399",
  },
  {
    id: "spiti",
    name: "Spiti & Himachal",
    region: "Wishlist · Alpine Valley",
    lat: 32.2461,
    lng: 78.0349,
    elevation: "4,270 m",
    tag: "Future Expedition",
    notes:
      "Long-term overland milestone — high-altitude valleys and dramatic landscapes to document as the channel grows.",
    color: "#A78BFA",
  },
];

// Generate evenly distributed sphere points for a clean 3D globe silhouette
function buildGlobePoints(count = 420) {
  const points = [];
  const goldenRatio = (1 + Math.sqrt(5)) / 2;
  for (let i = 0; i < count; i++) {
    const theta = (2 * Math.PI * i) / goldenRatio;
    const phi = Math.acos(1 - (2 * (i + 0.5)) / count);
    points.push({
      x: Math.sin(phi) * Math.cos(theta),
      y: Math.cos(phi),
      z: Math.sin(phi) * Math.sin(theta),
    });
  }
  return points;
}

const GLOBE_POINTS = buildGlobePoints(420);

function latLngToVec(lat, lng) {
  const latRad = (lat * Math.PI) / 180;
  const lngRad = (lng * Math.PI) / 180;
  return {
    x: Math.cos(latRad) * Math.cos(lngRad),
    y: Math.sin(latRad),
    z: Math.cos(latRad) * Math.sin(lngRad),
  };
}

const TravelAtlas3D = () => {
  const canvasRef = useRef(null);
  const [selectedId, setSelectedId] = useState("delhi");
  const isDraggingRef = useRef(false);
  const lastMouseRef = useRef({ x: 0, y: 0 });
  // Start angled towards India/Asia
  const rotRef = useRef({ yaw: -1.35, pitch: 0.38 });
  const targetRotRef = useRef(null);

  const selected =
    DESTINATIONS.find((d) => d.id === selectedId) || DESTINATIONS[0];

  const focusDestination = useCallback((dest) => {
    setSelectedId(dest.id);
    const lngRad = (dest.lng * Math.PI) / 180;
    const latRad = (dest.lat * Math.PI) / 180;
    targetRotRef.current = {
      yaw: -lngRad,
      pitch: Math.max(-0.8, Math.min(0.8, latRad * 0.85)),
    };
  }, []);

  useEffect(() => {
    const handleFocusDestination = (e) => {
      const targetId = e.detail;
      if (!targetId) return;
      const found = DESTINATIONS.find(
        (d) =>
          d.id === targetId ||
          d.name.toLowerCase() === String(targetId).toLowerCase()
      );
      if (found) focusDestination(found);
    };
    window.addEventListener("focus-atlas-destination", handleFocusDestination);
    return () =>
      window.removeEventListener(
        "focus-atlas-destination",
        handleFocusDestination
      );
  }, [focusDestination]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId;
    let width = 0;
    let height = 0;

    const resize = () => {
      if (!canvas.parentElement) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.parentElement.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    const project = (vx, vy, vz, yaw, pitch, radius, cx, cy) => {
      // Rotate around Y (yaw)
      const cosY = Math.cos(yaw);
      const sinY = Math.sin(yaw);
      const x1 = vx * cosY - vz * sinY;
      const z1 = vx * sinY + vz * cosY;

      // Rotate around X (pitch)
      const cosP = Math.cos(pitch);
      const sinP = Math.sin(pitch);
      const y2 = vy * cosP - z1 * sinP;
      const z2 = vy * sinP + z1 * cosP;

      const depthScale = 1 / (1 - z2 * 0.22);
      return {
        x: cx + x1 * radius * depthScale,
        y: cy - y2 * radius * depthScale,
        z: z2,
      };
    };

    let pulsePhase = 0;

    const render = () => {
      pulsePhase += 0.04;

      if (!isDraggingRef.current) {
        if (targetRotRef.current) {
          const dyaw = targetRotRef.current.yaw - rotRef.current.yaw;
          const dpitch = targetRotRef.current.pitch - rotRef.current.pitch;
          rotRef.current.yaw += dyaw * 0.08;
          rotRef.current.pitch += dpitch * 0.08;
          if (Math.abs(dyaw) < 0.005 && Math.abs(dpitch) < 0.005) {
            targetRotRef.current = null;
          }
        } else {
          rotRef.current.yaw += 0.0032;
        }
      }

      ctx.clearRect(0, 0, width, height);

      const cx = width / 2;
      const cy = height / 2;
      const radius = Math.min(width, height) * 0.39;
      const { yaw, pitch } = rotRef.current;

      // Outer atmospheric glow
      const glow = ctx.createRadialGradient(
        cx,
        cy,
        radius * 0.7,
        cx,
        cy,
        radius * 1.35,
      );
      glow.addColorStop(0, "rgba(16, 185, 129, 0.12)");
      glow.addColorStop(0.6, "rgba(245, 158, 11, 0.05)");
      glow.addColorStop(1, "rgba(8, 15, 13, 0)");
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(cx, cy, radius * 1.35, 0, Math.PI * 2);
      ctx.fill();

      // Subtle 3D tilted orbital rings around globe
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(-0.28);
      ctx.strokeStyle = "rgba(245, 158, 11, 0.16)";
      ctx.lineWidth = 1;
      ctx.setLineDash([4, 6]);
      ctx.beginPath();
      ctx.ellipse(0, 0, radius * 1.24, radius * 0.38, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      // Latitude / Longitude wireframe parallels
      ctx.strokeStyle = "rgba(255, 255, 255, 0.06)";
      ctx.lineWidth = 0.8;
      for (const latDeg of [-45, 0, 45]) {
        const latR = (latDeg * Math.PI) / 180;
        const rRing = Math.cos(latR);
        const yRing = Math.sin(latR);
        ctx.beginPath();
        let started = false;
        for (let a = 0; a <= 64; a++) {
          const lngR = (a / 64) * Math.PI * 2;
          const pt = project(
            rRing * Math.cos(lngR),
            yRing,
            rRing * Math.sin(lngR),
            yaw,
            pitch,
            radius,
            cx,
            cy,
          );
          if (pt.z > -0.1) {
            if (!started) {
              ctx.moveTo(pt.x, pt.y);
              started = true;
            } else {
              ctx.lineTo(pt.x, pt.y);
            }
          } else {
            started = false;
          }
        }
        ctx.stroke();
      }

      // Draw globe Fibonacci dot mesh
      for (const p of GLOBE_POINTS) {
        const pt = project(p.x, p.y, p.z, yaw, pitch, radius, cx, cy);
        if (pt.z < -0.15) continue;
        const alpha = Math.max(0.08, (pt.z + 1) * 0.35);
        const dotR = pt.z > 0.3 ? 1.6 : 1.05;
        ctx.fillStyle =
          pt.z > 0.45
            ? `rgba(167, 243, 208, ${alpha})`
            : `rgba(255, 255, 255, ${alpha * 0.55})`;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, dotR, 0, Math.PI * 2);
        ctx.fill();
      }

      // Draw flight/route arcs from HQ (Delhi) to destinations
      const hq = DESTINATIONS[0];
      const hqVec = latLngToVec(hq.lat, hq.lng);
      for (let i = 1; i < DESTINATIONS.length; i++) {
        const dest = DESTINATIONS[i];
        const destVec = latLngToVec(dest.lat, dest.lng);
        const isSelected = dest.id === selectedId;
        ctx.strokeStyle = isSelected
          ? "rgba(245, 158, 11, 0.85)"
          : "rgba(52, 211, 153, 0.32)";
        ctx.lineWidth = isSelected ? 1.6 : 1;
        ctx.beginPath();
        let activeSeg = false;
        const steps = 24;
        for (let s = 0; s <= steps; s++) {
          const t = s / steps;
          const lift = 1 + Math.sin(t * Math.PI) * 0.14;
          const ix = (hqVec.x * (1 - t) + destVec.x * t) * lift;
          const iy = (hqVec.y * (1 - t) + destVec.y * t) * lift;
          const iz = (hqVec.z * (1 - t) + destVec.z * t) * lift;
          const pt = project(ix, iy, iz, yaw, pitch, radius, cx, cy);
          if (pt.z > -0.1) {
            if (!activeSeg) {
              ctx.moveTo(pt.x, pt.y);
              activeSeg = true;
            } else {
              ctx.lineTo(pt.x, pt.y);
            }
          } else {
            activeSeg = false;
          }
        }
        ctx.stroke();
      }

      // Draw destination pins
      for (const dest of DESTINATIONS) {
        const vec = latLngToVec(dest.lat, dest.lng);
        const pt = project(vec.x, vec.y, vec.z, yaw, pitch, radius, cx, cy);
        if (pt.z < -0.05) continue;

        const isActive = dest.id === selectedId;
        if (isActive) {
          const ringR = 7 + Math.sin(pulsePhase) * 3.5;
          ctx.strokeStyle = dest.color;
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, ringR, 0, Math.PI * 2);
          ctx.stroke();
        }

        ctx.fillStyle = dest.color;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, isActive ? 4.8 : 3.2, 0, Math.PI * 2);
        ctx.fill();

        if (pt.z > 0.15 || isActive) {
          ctx.font = isActive
            ? "bold 10px 'Plus Jakarta Sans', sans-serif"
            : "600 9px 'Plus Jakarta Sans', sans-serif";
          ctx.fillStyle = isActive
            ? "#FFFFFF"
            : "rgba(255, 255, 255, 0.72)";
          ctx.fillText(dest.name, pt.x + 8, pt.y + 3);
        }
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, [selectedId]);

  const handlePointerDown = (e) => {
    isDraggingRef.current = true;
    targetRotRef.current = null;
    lastMouseRef.current = { x: e.clientX, y: e.clientY };
  };

  const handlePointerMove = (e) => {
    if (!isDraggingRef.current) return;
    const dx = e.clientX - lastMouseRef.current.x;
    const dy = e.clientY - lastMouseRef.current.y;
    lastMouseRef.current = { x: e.clientX, y: e.clientY };
    rotRef.current.yaw += dx * 0.008;
    rotRef.current.pitch = Math.max(
      -1.1,
      Math.min(1.1, rotRef.current.pitch + dy * 0.008),
    );
  };

  const handlePointerUp = () => {
    isDraggingRef.current = false;
  };

  return (
    <div className="w-full rounded-3xl bg-[#0D1815]/90 border border-emerald-500/20 p-4 sm:p-7 shadow-[0_25px_70px_rgba(0,0,0,0.45)] backdrop-blur-xl relative overflow-hidden">
      {/* Subtle Compass Grid */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.06] pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, rgba(245, 158, 11, 0.7) 1px, transparent 0)",
          backgroundSize: "24px 24px",
        }}
      />

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Interactive 3D Globe Canvas */}
        <div className="lg:col-span-6 flex flex-col items-center">
          <div className="w-full flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.2em] text-emerald-300/70 mb-2">
            <span className="flex items-center gap-1.5">
              <FaCompass className="text-amber-400 animate-spin" style={{ animationDuration: "18s" }} />
              3D Expedition Globe
            </span>
            <span className="text-white/40">Drag to rotate</span>
          </div>

          <div
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerLeave={handlePointerUp}
            className="w-full h-[230px] xs:h-[260px] sm:h-[310px] cursor-grab active:cursor-grabbing touch-none select-none relative"
          >
            <canvas ref={canvasRef} className="w-full h-full block" />
          </div>
        </div>

        {/* Destination Pins & Field Telemetry */}
        <div className="lg:col-span-6 space-y-4 text-left">
          <div>
            <span className="inline-flex items-center gap-1.5 text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-amber-400 bg-amber-500/10 border border-amber-500/25 px-3 py-1 rounded-full mb-2.5">
              <FaMapMarkerAlt /> Trail Log · Wishlist
            </span>
            <h3 className="font-serif text-xl sm:text-2xl lg:text-3xl font-bold text-white tracking-tight">
              Basecamp &amp; Route Wishlist
            </h3>
            <p className="text-stone-400 text-xs sm:text-sm mt-1 font-sans">
              Starting from New Delhi with upcoming trails queued up—tap any waypoint to rotate the 3D globe.
            </p>
          </div>

          {/* Waypoint Pills */}
          <div className="flex flex-wrap gap-2">
            {DESTINATIONS.map((dest) => {
              const active = dest.id === selectedId;
              return (
                <button
                  key={dest.id}
                  onClick={() => focusDestination(dest)}
                  className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all flex items-center gap-1.5 border ${
                    active
                      ? "bg-amber-500 text-[#08100E] border-amber-400 shadow-[0_0_16px_rgba(245,158,11,0.35)]"
                      : "bg-white/[0.04] text-stone-300 border-white/10 hover:border-amber-400/50 hover:text-white"
                  }`}
                >
                  <span
                    className="w-2 h-2 rounded-full"
                    style={{
                      backgroundColor: active ? "#08100E" : dest.color,
                    }}
                  />
                  <span>{dest.name}</span>
                </button>
              );
            })}
          </div>

          {/* Selected Destination Card */}
          <div className="rounded-2xl bg-black/35 border border-white/10 p-5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="text-[10px] font-mono uppercase tracking-widest text-emerald-400 font-bold">
                  {selected.region}
                </p>
                <h4 className="font-serif text-xl font-bold text-white mt-0.5">
                  {selected.name}
                </h4>
              </div>
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-white/10 text-amber-300 border border-amber-500/20">
                {selected.tag}
              </span>
            </div>

            <p className="text-stone-300 text-xs sm:text-sm leading-relaxed font-sans">
              {selected.notes}
            </p>

            <div className="pt-3 border-t border-white/10 grid grid-cols-3 gap-3 text-[10px] font-mono">
              <div>
                <span className="text-stone-500 block uppercase">Lat</span>
                <span className="text-white font-semibold">
                  {selected.lat.toFixed(2)}° N
                </span>
              </div>
              <div>
                <span className="text-stone-500 block uppercase">Lng</span>
                <span className="text-white font-semibold">
                  {selected.lng.toFixed(2)}° E
                </span>
              </div>
              <div>
                <span className="text-stone-500 block uppercase flex items-center gap-1">
                  <FaMountain className="text-emerald-400" /> Elev
                </span>
                <span className="text-amber-300 font-semibold">
                  {selected.elevation}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TravelAtlas3D;
