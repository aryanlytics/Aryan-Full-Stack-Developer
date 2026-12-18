"use client";

import Link from "next/link";
import { Sacramento } from "next/font/google";

const sacramento = Sacramento({
  subsets: ["latin"],
  weight: ["400"],
});

export default function Navbar() {
  return (
    <div className="fixed top-0 left-0 h-full w-20 bg-[#F3EEE3] flex flex-col z-50 pointer-events-auto mix-blend-difference">
      {/* Top: Logo */}
      <div className="pt-8 pb-8 px-2 flex items-center justify-center">
        <h1 className={`${sacramento.className} text-2xl md:text-3xl text-black tracking-tight font-light`}>
          Aryan
        </h1>
      </div>

      {/* Middle: Dock with icons/pages */}
      <div className="flex-1 flex flex-col items-center justify-center pt-4 px-2 space-y-4">
        <Link href="/" className="w-10 h-10 rounded-full bg-white/50 flex items-center justify-center text-black hover:bg-white transition-all duration-200">
          <span className="text-sm">🏠</span>
        </Link>
        <Link href="/work" className="w-10 h-10 rounded-full bg-white/50 flex items-center justify-center text-black hover:bg-white transition-all duration-200">
          <span className="text-sm">💼</span>
        </Link>
        <Link href="/about" className="w-10 h-10 rounded-full bg-white/50 flex items-center justify-center text-black hover:bg-white transition-all duration-200">
          <span className="text-sm">👤</span>
        </Link>
        <Link href="/contact" className="w-10 h-10 rounded-full bg-white/50 flex items-center justify-center text-black hover:bg-white transition-all duration-200">
          <span className="text-sm">📧</span>
        </Link>
      </div>

      {/* Bottom spacer */}
      <div className="h-20" />
    </div>
  );
}