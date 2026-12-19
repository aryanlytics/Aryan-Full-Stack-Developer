// app/(home)/page.tsx

"use client"
import DynamicSystems from "@/components/dynamic/DynamicSystems";
import GridPage from "@/components/homepage/grid/page"
import Mainimg from "@/components/homepage/mainimage/mainimg";


export default function HomePage() {
  return (
    <div className="lg:h-[500vh] w-full ">
      
      
      
      {/* Section A - Hero: min 1 screen height */}
      <section className="relative h-screen  bg-amber-600 ">
        <div className="bg-red-500 h-[200vh] relative">
          <h1 className="sticky top-0 ">Hhhhhh</h1>
          <Mainimg/>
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