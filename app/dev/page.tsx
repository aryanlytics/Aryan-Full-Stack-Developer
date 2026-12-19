import GridPage from "@/components/homepage/grid/page";
import Mainimg from "@/components/homepage/mainimage/mainimg";

export default function DevPage() {
  return (
     <div className=" bg-[#FFFFFF] ">
        {/* Only for desktop and Tablet */}
        <div className="md:h-[200vh] w-full relative hidden md:block">
            <div className="h-screen w-full pt-3 top-0 z-10 sticky pointer-events-none overflow-hidden">
                <Mainimg/>
            </div>
            
                {/* Premium Overline Label */}
                <div className="flex items-center gap-3 mb-3 absolute top-65 left-8.5">
                    <span className="w-5 h-[1.5px] bg-[#EA4E1C]"></span>
                    <span className=" md:text-[0.75vw] font-bold font-dm-sans tracking-[0.25em] uppercase text-[#EA4E1C]">
                    FUll STACK
                    </span>
                
            </div>
            <div className="absolute top-57 w-full">
                <div className="relative flex items-center justify-center">
                    <h1 className="md:text-[21vw] lg:text-[21vw] font-black tracking-tighter text-[#EA4E1C] leading-none select-none text-center ">
                        ENGINEER
                    </h1>
                    <h1 className="z-20 absolute inset-0 md:text-[21vw] lg:text-[21vw] font-black tracking-tighter text-transparent leading-none select-none text-center" 
                        style={{ WebkitTextStroke: "2px #EA4E1C" }}>
                        ENGINEER
                    </h1>
                </div>
            </div>
            {/* Grid*/}
            <div className="h-screen w-full bg-amber-300">
                <GridPage/>
            </div>
            
        </div>
    </div>
  );
}
