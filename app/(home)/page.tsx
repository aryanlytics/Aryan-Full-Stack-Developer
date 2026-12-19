// app/(home)/page.tsx

"use client"
import DynamicSystems from "@/components/dynamic/DynamicSystems";
import GridPage from "@/components/homepage/grid/page"
import Mainimg from "@/components/homepage/mainimage/mainimg";


export default function HomePage() {
  return (
    <div className="h-screen w-full ">
      
      
      
      {/* SECTION A - Sticky Image Hero */}
      <section className="relative min-h-screen w-full bg-amber-600 overflow-visible ">
        {/* Sticky container: sticks for 200vh of scroll */}
        <div className="sticky top-0 h-[200vh] w-full relative bg-purple-600 overflow-hidden">
          <h1 className="text-[180px] md:text-[280px] lg:text-[310px]  font-instrument-serif font-black tracking-tighter text-[#EA4E1C] leading-none select-none">ENGINEER</h1>
          <h1
              className="text-[180px] md:text-[280px] lg:text-[310px] font-black tracking-tighter text-transparent leading-none select-none"
              style={{ WebkitTextStroke: "2px #EA4E1C" }}
            >
              ENGINEER
            </h1>
          
          <div className="absolute inset-0 w-full h-full">
            <Mainimg />
          </div>

          {/* Scrolling content - grid scrolls over the sticky image */}
          <div className="h-screen">

          <GridPage />
          </div>
        </div>
        
        
       
      </section>

      {/* Section B - About: min 1 screen height */}
      <section className="h-screen flex items-center justify-center px-6 md:px-20">
        
      </section>

      {/* Section C - Work: min 1 screen height */}
      <section className="min-h-screen px-6 md:px-20 py-20">
        
      </section>

      {/* Section D - Contact: min 1 screen height */}
      <section className="min-h-screen flex items-center justify-center px-6">
        
      </section>
    </div>
  );
}