// app/(home)/page.tsx

"use client"

import GridPage from "@/components/homepage/grid/page"
import Mainimg from "@/components/homepage/mainimage/mainimg";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-amber-600 text-[#000000] overflow-x-hidden">
      
      {/* SECTION A - exactly 200vh */}
      <section className="relative w-full h-[200vh] bg-amber-300 overflow-visible">
        
        {/* Layer 1: Background Image - FIXED at viewport top, NEVER moves */}
        {/* position: fixed = relative to browser window, not this section */}
        <div className="fixed top-0 left-0 w-full h-[100vh] relative overflow-hidden z-10 pointer-events-none">
          <div className="absolute inset-0 w-full h-full">
            <Mainimg />
          </div>
        </div>

        {/* Layer 2: ENGINEER Text - scrolls UP over fixed image */}
        <div className="absolute top-59 w-full pointer-events-none overflow-hidden">
          <div className="relative  flex items-center justify-center">
            <h1 className="text-[160px] md:text-[240px] lg:text-[300px] font-black tracking-tighter text-[#EA4E1C] leading-none select-none text-start ">
              ENGINEER
            </h1>
            <h1 className="z-20 absolute inset-0 text-[160px] md:text-[240px] lg:text-[300px] font-black tracking-tighter text-transparent leading-none select-none text-center" 
            style={{ WebkitTextStroke: "2px #EA4E1C" }}>
              ENGINEER
            </h1>
          </div>
        </div>

        {/* Layer 3: Grid - Scrolls up from bottom */}
        <div className="relative z-30  h-[100vh] w-full pt-20 md:pt-40 overflow-x-hidden">
          <GridPage />
        </div>
      </section>

      {/* Section B - About */}
      <section className="min-h-screen flex items-center justify-center px-6 md:px-20">
        
      </section>

      {/* Section C - Work */}
      <section className="min-h-screen px-6 md:px-20 py-20">
        
      </section>

      {/* Section D - Contact */}
      <section className="min-h-screen flex items-center justify-center px-6">
        
      </section>
    </div>
  );
}