"use client";
import React from "react";
import { motion } from "framer-motion";

function seededRandom(seed: number) {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
}

interface CurveData {
  d: string;
  strokeWidth: number;
  animateOpacity: number;
  transitionDuration: number;
}

const STATIC_CURVES: CurveData[] = (() => {
  let seed = 42;
  return [...Array(15)].map(() => {
    // 1. Pick a random localized area on the screen for this specific scribble
    // By constraining the scribble to a specific area, it is physically impossible
    // for it to generate a long sweeping horizontal line across the entire screen.
    const offsetX = seededRandom(seed++) * 250 - 25;
    const offsetY = seededRandom(seed++) * 250 - 25;
    
    // 2. Generate points strictly within a 250x250 bounding box around the offset
    const startX = offsetX + seededRandom(seed++) * 250;
    const startY = offsetY + seededRandom(seed++) * 250;
    
    const cp1X = offsetX + seededRandom(seed++) * 250;
    const cp1Y = offsetY + seededRandom(seed++) * 250;
    
    const cp2X = offsetX + seededRandom(seed++) * 250;
    const cp2Y = offsetY + seededRandom(seed++) * 250;
    
    let endX = offsetX + seededRandom(seed++) * 250;
    let endY = offsetY + seededRandom(seed++) * 250;
    
    // Prevent the line from perfectly looping back to origin (tiny closed circles)
    // Push the endpoint just a bit away if it randomly landed right on the start point.
    if (Math.abs(endX - startX) < 80) endX += (endX > startX ? 80 : -80);
    if (Math.abs(endY - startY) < 80) endY += (endY > startY ? 80 : -80);
    
    const d = `M ${startX} ${startY} C ${cp1X} ${cp1Y}, ${cp2X} ${cp2Y}, ${endX} ${endY}`;

    return {
      d,
      strokeWidth: seededRandom(seed++) * 2.5 + 1.5,
      animateOpacity: seededRandom(seed++) * 0.4 + 0.6, 
      transitionDuration: seededRandom(seed++) * 4 + 4,
    };
  });
})();

export const PremiumCurves = () => {
  return (
    <svg viewBox="0 0 400 400" className="w-full h-full opacity-100">
      <defs>
        {/* Glowing Orange Gradient */}
        <linearGradient id="premium-orange-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#EA4E1C" stopOpacity="1" />
          <stop offset="50%" stopColor="#ff7a45" stopOpacity="0.8" />
          <stop offset="100%" stopColor="#ffb38a" stopOpacity="0.3" />
        </linearGradient>
        {/* Removed the heavy <filter> tag that was causing CPU overload */}
      </defs>

      {STATIC_CURVES.map((curve, i) => {
        const isHighlight = i % 2 === 0;
        return (
          <motion.path
            key={i}
            d={curve.d}
            stroke={isHighlight ? "url(#premium-orange-gradient)" : "rgba(0,0,0,0.2)"}
            strokeWidth={isHighlight ? curve.strokeWidth * 1.5 : curve.strokeWidth}
            fill="none"
            // Hardware accelerated CSS drop-shadow instead of heavy SVG filter
            style={{ 
              filter: isHighlight ? "drop-shadow(0px 0px 6px rgba(234, 78, 28, 0.6))" : "none",
              willChange: "stroke-dashoffset, opacity" // Forces GPU rendering
            }}
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: curve.animateOpacity }}
            transition={{
              pathLength: { duration: curve.transitionDuration * 1.5, repeat: Infinity, repeatType: "reverse", ease: "easeInOut", delay: 0.5 },
              opacity: { duration: 1, delay: 0.5 }
            }}
          />
        );
      })}
    </svg>
  );
};
