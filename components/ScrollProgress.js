"use client";
import React, { useState, useEffect } from "react";

const ScrollProgress = () => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (scrollHeight > 0) {
        const next = Math.min(100, Math.max(0, (window.scrollY / scrollHeight) * 100));
        setProgress(next);
      } else {
        setProgress(0);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      className="fixed top-0 left-0 h-[3px] bg-crimson z-[60] transition-all duration-75 ease-out pointer-events-none"
      style={{
        width: `${progress}%`,
        boxShadow: "0 0 10px rgba(var(--accent-primary-rgb), 0.6)",
      }}
    />
  );
};

export default ScrollProgress;
