
import TwoHund from "@/components/landing-page/200vh/twohund";
import Contact from "@/components/landing-page/contact/contact";
import Experience from "@/components/landing-page/experience/experience";
import Footer from "@/components/landing-page/footer/footer";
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

        {/*black section */}
        <div className="h-[120vh] relative bg-[#2B2625] ">
          <div className="absolute top-0  rotate-180 w-full">
            <WaveDivider color="#EA4E1C"/>
          </div>

          <Experience />

           <div className="absolute bottom-0   w-full">
            <WaveDivider color="#FAF5F1"/>
          </div>
        </div>
        
        <div className="h-[40vw] relative overflow-hidden bg-[#FAF5F1]">
          
          <Contact />

        </div>

        <div className="h-[25vw] bg-[#EA4E1C] relative overflow-hidden">
          <div className="absolute top-0  rotate-180 w-full">
            <WaveDivider color="#FAF5F1"/>
          </div>
          <Footer />
        </div>
      </div>



      {/*MobileEEeeeeeee*/}
      <div className="bg-[#141414] h-[200vh] md:hidden block">

      </div>
      
    </div>
  );
}
