"use client";
import { useEffect, useState, useRef } from "react";

const CustomCursor = () => {
  const cursorRef = useRef(null);
  const ringRef = useRef(null);
  const requestRef = useRef(null);
  const posRef = useRef({ x: -100, y: -100 });
  const ringPosRef = useRef({ x: -100, y: -100 });
  const hasMovedRef = useRef(false);

  const [isHovering, setIsHovering] = useState(false);
  const [cursorText, setCursorText] = useState("");
  const [isVisible, setIsVisible] = useState(false);
  const [isSuppressed, setIsSuppressed] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(pointer: fine)");
    if (!mediaQuery.matches) return;

    document.body.classList.add("custom-cursor-enabled");

    const onMouseMove = (e) => {
      posRef.current = { x: e.clientX, y: e.clientY };
      if (!hasMovedRef.current) {
        hasMovedRef.current = true;
        ringPosRef.current = { x: e.clientX, y: e.clientY };
        setIsVisible(true);
      }
    };

    const updatePositions = () => {
      const target = posRef.current;
      const prev = ringPosRef.current;

      const nextRingX = prev.x + (target.x - prev.x) * 0.16;
      const nextRingY = prev.y + (target.y - prev.y) * 0.16;
      ringPosRef.current = { x: nextRingX, y: nextRingY };

      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${target.x}px, ${target.y}px, 0) translate(-50%, -50%)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${nextRingX}px, ${nextRingY}px, 0) translate(-50%, -50%)`;
      }

      requestRef.current = requestAnimationFrame(updatePositions);
    };

    const onMouseOver = (e) => {
      const target = e.target;
      if (!(target instanceof Element)) {
        setIsHovering(false);
        setCursorText("");
        setIsSuppressed(false);
        return;
      }

      const tagName = target.tagName.toLowerCase();
      if (
        tagName === "input" ||
        tagName === "textarea" ||
        tagName === "select" ||
        tagName === "iframe"
      ) {
        setIsSuppressed(true);
        setIsHovering(false);
        setCursorText("");
        return;
      }
      setIsSuppressed(false);

      const cursorElement = target.closest("[data-cursor-text]");
      const cursorTextAttr = cursorElement
        ? cursorElement.getAttribute("data-cursor-text")
        : null;

      const isClickable =
        tagName === "a" ||
        tagName === "button" ||
        Boolean(target.closest("a")) ||
        Boolean(target.closest("button")) ||
        target.getAttribute("role") === "button";

      if (cursorTextAttr) {
        setIsHovering(true);
        setCursorText(cursorTextAttr);
      } else if (isClickable) {
        setIsHovering(true);
        setCursorText("");
      } else {
        setIsHovering(false);
        setCursorText("");
      }
    };

    const onMouseLeave = () => {
      hasMovedRef.current = false;
      setIsVisible(false);
      setIsHovering(false);
      setCursorText("");
    };

    const onMouseEnter = () => {
      if (hasMovedRef.current) {
        setIsVisible(true);
      }
    };

    document.addEventListener("mousemove", onMouseMove, { passive: true });
    document.addEventListener("mouseover", onMouseOver);
    document.documentElement.addEventListener("mouseleave", onMouseLeave);
    document.documentElement.addEventListener("mouseenter", onMouseEnter);

    requestRef.current = requestAnimationFrame(updatePositions);

    return () => {
      document.body.classList.remove("custom-cursor-enabled");
      document.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseover", onMouseOver);
      document.documentElement.removeEventListener("mouseleave", onMouseLeave);
      document.documentElement.removeEventListener("mouseenter", onMouseEnter);
      if (requestRef.current) {
        cancelAnimationFrame(requestRef.current);
      }
    };
  }, []);

  if (!isVisible || isSuppressed) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[10000] overflow-hidden mix-blend-difference hidden md:block">
      {/* Inner Dot */}
      <div
        ref={cursorRef}
        className="fixed left-0 top-0"
        style={{
          transform: `translate3d(${posRef.current.x}px, ${posRef.current.y}px, 0) translate(-50%, -50%)`,
        }}
      >
        <div
          className={`w-2 h-2 bg-white rounded-full transition-transform duration-150 ease-out ${
            isHovering ? "scale-0" : "scale-100"
          }`}
        />
      </div>

      {/* Outer Ring / Text Container */}
      <div
        ref={ringRef}
        className="fixed left-0 top-0"
        style={{
          transform: `translate3d(${ringPosRef.current.x}px, ${ringPosRef.current.y}px, 0) translate(-50%, -50%)`,
        }}
      >
        <div
          className={`rounded-full border border-white flex items-center justify-center transition-all duration-300 ease-out ${
            isHovering
              ? cursorText
                ? "w-24 h-24 bg-white border-transparent"
                : "w-12 h-12 bg-white/20"
              : "w-8 h-8"
          }`}
        >
          <span
            className={`text-black text-[10px] font-bold tracking-[0.2em] uppercase transition-opacity duration-300 whitespace-nowrap ${
              cursorText ? "opacity-100" : "opacity-0"
            }`}
          >
            {cursorText}
          </span>
        </div>
      </div>
    </div>
  );
};

export default CustomCursor;
