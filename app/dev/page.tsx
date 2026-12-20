import GridPage from "@/components/homepage/grid/page";
import Mainimg from "@/components/homepage/mainimage/mainimg";

// app/dev/page.tsx

export default function DevPage() {
  return (
    <div className="h-full  md:block hidden">
      <div className="h-[200vh] w-full  relative overflow-visible">
        
        {/* Layer 1: Sticky Background Image */}
        <div className="sticky top-0 h-screen w-full relative overflow-hidden z-10">
          <div className="absolute inset-0 w-full h-full">
            <Mainimg />
          </div>
        </div>

        {/* Layer 2: ENGINEER + FULL STACK Text - Centered in first 100vh */}
        <div className="absolute top-0 left-0 w-full h-[100vh] flex flex-col justify-center pointer-events-none bg-blue-400">
          
          {/* FULL STACK Label - Above ENGINEER */}
          <div className="absolute top-[34vh] flex items-center gap-2 z-20 pl-[2vw] bg-amber-600">
            <span className="w-[3vw] h-[0.25vh] bg-[#EA4E1C]"></span>
            <span className="text-[1vw] font-bold font-dm-sans tracking-[0.25em] uppercase text-[#EA4E1C]">
              FULL STACK
            </span>
          </div>

          {/* ENGINEER Text - Centered */}
          <div className="relative text-center bg-cyan-500">
            <h1 className="text-[21vw] font-black tracking-tighter text-[#EA4E1C] leading-none select-none">
              ENGINEER
            </h1>
            <h1 className="z-20 absolute inset-0 text-[21vw] font-black tracking-tighter text-transparent leading-none select-none text-center" style={{ WebkitTextStroke: "2px #EA4E1C" }}>
              ENGINEER
            </h1>
          </div>
        </div>

        {/* Layer 3: Grid - Scrolls up from bottom */}
        <div className="relative z-30  h-[100vh] w-full pt-20 md:pt-40 overflow-x-hidden">
          <GridPage />
        </div>
      </div>
    </div>
  );
}
