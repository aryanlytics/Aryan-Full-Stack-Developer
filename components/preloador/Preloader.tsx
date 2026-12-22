"use client";
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sacramento, Montserrat } from "next/font/google";
import { TextAnimate } from "@/components/text-animation/text-animate";

const MontserratFont = Montserrat({
  subsets: ["latin"],
  weight: ["700"],
});

const SacramentoFont = Sacramento({
  subsets: ["latin"],
  weight: ["400"], // Extra bold for a striking logo effect
});

export default function Preloader() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check if it's the first time visiting in this session
    const hasVisited = sessionStorage.getItem("hasVisited");

    if (hasVisited) {
      // If already visited, hide instantly (the 1.2s exit animation acts as the perfect short preloader)
      setTimeout(() => setIsLoading(false), 0);
    } else {
      // If first visit, run the full 3.5s preloader
      const timer = setTimeout(() => {
        setIsLoading(false);
        // Only set this AFTER the preloader finishes to avoid React Strict Mode bugs
        sessionStorage.setItem("hasVisited", "true");
      }, 3500);
      return () => clearTimeout(timer);
    }
  }, []);

  // Disable scrolling while the preloader is active
  useEffect(() => {
    if (isLoading) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [isLoading]);

  // 200ms delay between columns
  const columns = [
    { id: 1, delay: 0.4 },
    { id: 2, delay: 0.2 },
    { id: 3, delay: 0.0 }, // Middle column slides up first
    { id: 4, delay: 0.2 },
    { id: 5, delay: 0.4 },
  ];

  return (
    <AnimatePresence>
      {isLoading && (
        <div
          id="preloader-container"
          className="fixed inset-0 z-9999 pointer-events-none flex"
        >
          {/* 5 Background Columns */}
          {columns.map((col) => (
            <motion.div
              key={col.id}
              className="h-full flex-1 bg-[#f64720] border-b border-r border-b-white/180 border-r-white/20 last:border-r-0"
              exit={{
                y: "-100%",
                transition: {
                  duration: 0.8,
                  delay: col.delay,
                  ease: [0.76, 0, 0.24, 1],
                },
              }}
            />
          ))}

          {/* Centered Text */}
          <motion.div
            className="absolute inset-0 flex items-center justify-center pointer-events-none"
            exit={{ opacity: 0, transition: { duration: 0.3 } }}
          >
            {/* Flex column container instantly perfectly centers both lines */}
            <div className="flex flex-col items-center justify-center text-white whitespace-nowrap">
              <TextAnimate
                animation="slideLeft"
                by="character"
                once
                delay={0.7}
                duration={1}
                className={`${SacramentoFont.className} text-4xl md:text-[120px] whitespace-nowrap  tracking-tight`}
              >
                Aryan
              </TextAnimate>

              {/* Subtitle - self-end aligns it to the right of the column */}
              <TextAnimate
                animation="slideLeft"
                by="character"
                delay={1.5}
                duration={1}
                className={`${MontserratFont.className} absolute text-[12px]  md:text-2xl md:ml-90 md:mt-28 mt-10 ml-39 tracking-tight whitespace-nowrap`}
              >
                Full Stack Developer
              </TextAnimate>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
