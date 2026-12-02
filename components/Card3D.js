"use client";
import React, { useRef, useState, useEffect } from "react";

const Card3D = ({
  children,
  className = "",
  intensity = 8,
  glare = true,
  glareColor = "rgba(255, 255, 255, 0.18)",
  scale = 1.015,
}) => {
  const cardRef = useRef(null);
  const [canTilt, setCanTilt] = useState(false);
  const [style, setStyle] = useState({
    transform: "perspective(1100px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)",
  });
  const [glareStyle, setGlareStyle] = useState({
    opacity: 0,
    background: `radial-gradient(circle at 50% 50%, ${glareColor}, transparent 65%)`,
  });

  useEffect(() => {
    const mq = window.matchMedia("(pointer: fine)");
    const motionMq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setCanTilt(mq.matches && !motionMq.matches);
  }, []);

  const handleMouseMove = (e) => {
    if (!canTilt || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const px = x / rect.width;
    const py = y / rect.height;

    const rotateY = (px - 0.5) * (intensity * 2);
    const rotateX = (0.5 - py) * (intensity * 2);

    setStyle({
      transform: `perspective(1100px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(${scale}, ${scale}, ${scale})`,
    });

    if (glare) {
      setGlareStyle({
        opacity: 1,
        background: `radial-gradient(circle at ${(px * 100).toFixed(1)}% ${(py * 100).toFixed(1)}%, ${glareColor}, transparent 65%)`,
      });
    }
  };

  const handleMouseLeave = () => {
    if (!canTilt) return;
    setStyle({
      transform:
        "perspective(1100px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)",
    });
    if (glare) {
      setGlareStyle((prev) => ({ ...prev, opacity: 0 }));
    }
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`relative transition-transform duration-300 ease-out will-change-transform ${className}`}
      style={canTilt ? style : undefined}
    >
      {children}
      {glare && canTilt && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300 z-20"
          style={glareStyle}
        />
      )}
    </div>
  );
};

export default Card3D;
