import GridPage from "@/components/landing-page/grid/grid";
import Mainimg from "@/components/landing-page/mainimage/mainimg";
import WaveDivider from "@/components/ui/WaveDivider";
import { ArrowUpRight } from "lucide-react";
import { VideoModal } from "@/components/ui/VideoModal";
import About from "../about/about";
import { Jost, Tangerine } from "next/font/google";

const TangerineFont = Tangerine({
  subsets: ["latin"],
  weight: ["700"],
});

const TangerineFont400 = Tangerine({
  subsets: ["latin"],
  weight: ["400"],
});

const Jost700Font = Jost({
  subsets: ["latin"],
  weight: ["500"],
});



export default function TwoHund() {
  return (
    <div className="h-full  md:block hidden bg-[#FAF5F1]  ">
      <div className="h-[200vh] w-full  relative overflow-visible">
        {/* Layer 1: Sticky Background Image */}
        <div className="sticky top-0 h-screen w-full  relative overflow-hidden pointer-events-none z-10">
          <div className="absolute inset-0 w-fullh-full pt-5">
            <Mainimg />
          </div>
        </div>

        {/* Layer 2: ENGINEER + FULL STACK Text - Centered in first 100vh */}
        <div className="absolute top-0 left-0 w-full h-[100vh]  flex flex-col justify-center pointer-events-none ">
          {/* ENGINEER Text - Centered */}
          <div className="relative text-center ">
            <div className="absolute top-[2.1vw] flex items-center gap-2 z-20 pl-[3.7vw]">
              <span className="w-[3.6vw] h-[0.29vh] bg-[#EA4E1C]"></span>
              <span className="text-[0.72vw] font-bold font-dm-sans tracking-[0.25em] uppercase text-[#EA4E1C]">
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

            <div className="z-20 pl-[3.7vw] text-[#2B2625] text-start text-[1.3vw] absolute top-[19vw] left-[] font-medium ">
              
              <p className={`${Jost700Font.className} whitespace-nowrap leading-[1.5vw]  `}>
                Speaking with your <span className={` text-[#EA4E1D] `}>customers,</span> 
                <br/>
                Understanding their <span className={` text-[#EA4E1D]`}>issues.</span>
              </p>
               
            </div>
             
          </div>
        </div>
        <div className=" absolute top-160 right-20 flex items-center justify-center   -rotate-3   md:w-[11vw] lg:w-[8.6vw] xl:w-[7.6vw] select-none  p-2 gap-2 ">
                <VideoModal 
                  videoUrl="https://www.youtube.com/watch?v=EiR0EZ56UIs"
                >
                  <span className="text-[1vw] font-semibold whitespace-nowrap">Watch Intro</span>
                </VideoModal>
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
