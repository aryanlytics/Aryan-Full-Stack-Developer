// app/(home)/page.tsx

"use client"
import GridPage from "@/components/homepage/grid/page"


export default function HomePage() {
  return (
    <div className="min-h-screen ">
      
      
      {/* Section A - Hero: min 1 screen height */}
      <section className="md:h-screen h-[400dvh] ">
        
          <GridPage/>
        
        
       
      </section>

      {/* Section B - About: min 1 screen height */}
      <section className="min-h-screen flex items-center justify-center px-6 md:px-20">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-6xl font-light mb-6">About</h2>
          <p className="text-lg  leading-relaxed">
            Content here...
          </p>
        </div>
      </section>

      {/* Section C - Work: min 1 screen height */}
      <section className="min-h-screen px-6 md:px-20 py-20">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-6xl font-light mb-12">Work</h2>
          
        </div>
      </section>

      {/* Section D - Contact: min 1 screen height */}
      <section className="min-h-screen flex items-center justify-center px-6">
        <form className="w-full max-w-md space-y-6">...</form>
      </section>
    </div>
  );
}