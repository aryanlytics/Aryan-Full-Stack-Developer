
import TwoHund from "@/components/landing-page/200vh/twohund";
import Experience from "@/components/landing-page/experience/experience";
import Selected from "@/components/landing-page/selected-work/selected";
import WaveDivider from "@/components/ui/WaveDivider";


export default function LandingPage() {
  return (
    <div className="w-full ">
      <div className="w-full md:block hidden">
        <TwoHund />
        {/*orange section */}
        <div className="h-[130vh] bg-[#EA4E1C] ">
          
          <Selected />

        </div>

        {/*white section */}
        <div className="h-[120vh] relative bg-[#2B2625] ">
          <div className="absolute top-0  rotate-180 w-full">
            <WaveDivider color="#EA4E1C"/>
          </div>
          <Experience />
        </div>
      </div>



      {/*Mobile*/}
      <div className="bg-[#141414] h-[200vh] md:hidden block">

      </div>
      
    </div>
  );
}
