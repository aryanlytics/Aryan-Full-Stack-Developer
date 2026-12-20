import GridPage from "@/components/landing-page/grid/page";
import Mainimg from "@/components/landing-page/mainimage/mainimg";

export default function TwoHund() {
  return (
    <div className="h-full  md:block hidden">
      <div className="h-[200vh] w-full  relative overflow-visible">
        {/* Layer 1: Sticky Background Image */}
        <div className="sticky top-0 h-screen w-full  relative overflow-hidden pointer-events-none z-10">
          <div className="absolute inset-0 w-fullh-full pt-5">
            <Mainimg />
          </div>
        </div>

        {/* Layer 2: ENGINEER + FULL STACK Text - Centered in first 100vh */}
        <div className="absolute top-0 left-0 w-full h-[100vh] flex flex-col justify-center pointer-events-none ">
          {/* ENGINEER Text - Centered */}
          <div className="relative text-center">
            <div className="absolute top-[2.5vw] flex items-center gap-2 z-20 pl-[4.4vh]">
              <span className="w-[3.6vw] h-[0.29vh] bg-[#EA4E1C]"></span>
              <span className="text-[0.7vw] font-bold font-dm-sans tracking-[0.25em] uppercase text-[#EA4E1C]">
                FULL STACK
              </span>
            </div>
            <h1 className="text-[21vw] font-black tracking-tighter text-[#EA4E1C] leading-none select-none">
              ENGINEER
            </h1>
            <h1
              className="z-20 absolute inset-0 text-[21vw] font-black tracking-tighter text-transparent leading-none select-none text-center"
              style={{ WebkitTextStroke: "2px #EA4E1C" }}
            >
              ENGINEER
            </h1>
          </div>
        </div>

        {/* Layer 3: Grid - Scrolls up from bottom */}
        <div className="relative z-30  h-screen w-full pt-20 md:pt-40 overflow-x-hidden">
          <GridPage />
        </div>
      </div>
    </div>
  );
}
