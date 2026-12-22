
import TwoHund from "@/components/landing-page/200vh/twohund";
import WaveDivider from "@/components/ui/WaveDivider";


export default function LandingPage() {
  return (
    <div className="w-full ">
      <div className="w-full md:block hidden">
        <TwoHund />
        {/*orange section */}
        <div className="h-[100vh] bg-[#EA4E1C] ">
          

        </div>

        {/*white section */}
        <div className="h-screen relative bg-[#2B2625] ">
          <div className="absolute top-0  rotate-180 w-full">
            <WaveDivider color="#EA4E1C"/>
          </div>
        </div>
      </div>

      <div className="bg-[#141414] h-[200vh] md:hidden block">

      </div>
      
    </div>
  );
}
