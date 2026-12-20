"use client";

import Link from "next/link";
import { Sacramento } from "next/font/google";
import { Dock, DockIcon } from "@/components/ui/dock";

const sacramento = Sacramento({
  subsets: ["latin"],
  weight: ["400"],
});

export default function Navbar() {
  return (
    <div className="hidden md:block h-screen w-full relative">
      {/* Logo - fixed position, shrink-wrap width */}
      <div
        className="fixed top-0 left-0 z-119 w-full h-[8vh] md:h-[11vh] bg-linear-to-b from-[#EDE8E5]/80 to-transparent backdrop-blur-md pointer-events-none"
        style={{
          maskImage: "linear-gradient(to bottom, black 40%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to bottom, black 40%, transparent 100%)",
        }}
      ></div>
      {/* THE LOGO */}
      <div className="fixed top-2 left-4 pointer-events-none z-150 mix-blend-difference">
        <h1
          className={`${sacramento.className} text-2xl md:text-3xl transition-all duration-200 text-white tracking-tight`}
        >
          Aryan
        </h1>
      </div>

      {/* Dock Navigation - bottom */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50">
        <Dock iconSize={32} iconMagnification={48} iconDistance={140} direction="bottom">
          <DockIcon href="/">
            <span className="text-2xl">🏠</span>
          </DockIcon>
          <DockIcon href="/work">
            <span className="text-2xl">💼</span>
          </DockIcon>
          <DockIcon href="/about">
            <span className="text-2xl">👤</span>
          </DockIcon>
          <DockIcon href="/contact">
            <span className="text-2xl">📧</span>
          </DockIcon>
        </Dock>
      </div>
    </div>
  );
}
