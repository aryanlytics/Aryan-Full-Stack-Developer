import TwoHund from "@/components/landing-page/200vh/twohund";

export default function LandingPage() {
  return (
    <div className="w-full bg-red">
      <TwoHund />
      <div className="h-[200vh]">
        <div className="sticky top-0 h-screen flex items-center justify-center">
          Hero section
        </div>
      </div>
    </div>
  );
}
