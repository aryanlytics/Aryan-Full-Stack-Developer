import TwoHund from "@/components/landing-page/200vh/twohund";
import { WaveDivider } from "@/components/ui/WaveDivider";

export default function LandingPage() {
  return (
    <div className="w-full bg-red">
      <TwoHund />
      <div className="h-[200vh]">
        <WaveDivider color="#EA4E1C" />
        <div className="sticky top-0 h-screen flex items-center justify-center">
          Hero section
        </div>
      </div>
    </div>
  );
}
