import Mainimg from "@/components/landing-page/mainimage/mainimg";
import WaveDivider from "@/components/ui/WaveDivider";
import { VideoModal } from "@/components/ui/VideoModal";
import About from "../about/about";






export default function TwoHund() {
  return (
    <div className="h-full  md:block hidden bg-[#FAF5F1] ">
      <div className="h-[200vh] w-full  relative overflow-visible">
        {/* Layer 1: Sticky Background Image */}
        <div className="sticky top-0 h-screen w-full  relative overflow-hidden pointer-events-none z-10">
          <div className="absolute inset-0 w-fullh-full pt-[2vw]">
            <Mainimg />
          </div>
        </div>

        {/* Layer 2: ENGINEER + FULL STACK Text - Centered in first 100vh */}
        <div className="absolute top-0 left-0 w-full  h-[100vh] flex flex-col justify-center pointer-events-none ">
          {/* ENGINEER Text - Centered */}
          <div className="relative text-center ">
            <div className="absolute top-[2.2vw] flex items-center gap-2 z-20 pl-[3.7vw] ">
              <span className="w-[3.3vw] h-[0.29vh] bg-[#EA4E1C]"></span>
              <span className="text-[0.79vw] font-bold font-dm-sans tracking-[0.25em] uppercase text-[#EA4E1C]">
                FULL STACK
              </span>
            </div>
            <h1 className=" text-[21vw] font-sf font-black tracking-tighter text-[#EA4E1C] leading-none select-none">
              ENGINEER
            </h1>
            <h1
              className="z-20 absolute inset-0 text-[21vw] font-sf font-black tracking-tighter text-transparent leading-none select-none text-center"
              style={{ WebkitTextStroke: "2px #EA4E1C" }}
            >
              ENGINEER
            </h1>
            <div className=" absolute top-[19vw] font-caveat left-0 pl-[3.7vw]  flex   z-10">
              <h1 className="text-[2.5vw] font-bold tracking-tighter   text-left leading-none  text-[#EA4E1C]">
                Building software is one thing.<br/> Making it work in the real world<br /> is <span className="text-[#EA4E1C] font-caveat">another.</span>
              </h1>
            </div>
             
            <div className=" absolute top-[21vw] right-[5vw] flex items-center justify-center   -rotate-3   ">
              <VideoModal 
                videoUrl="https://www.youtube.com/watch?v=EiR0EZ56UIs"
              >
                  <span className="text-[1vw] font-bold font-manrope whitespace-nowrap">
                    Watch Intro
                  </span>
              </VideoModal>
            </div>
          </div>
        </div>

        {/* Layer 3: Grid - Scrolls up from bottom */}
        <div className="relative z-30 h-screen   w-full  ">
          <About/>
         <div className="absolute bottom-0 z-40 w-full  ">
          <WaveDivider color="#EA4E1C" />
          </div> 
        </div>
      </div>
    </div>
  );
}
