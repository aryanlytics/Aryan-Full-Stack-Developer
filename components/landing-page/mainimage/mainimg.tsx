import Image from "next/image";
import DynamicSystems from "@/components/dynamic/DynamicSystems";
export default function Mainimg () {
  return (
    <div className="relative w-full h-screen select-none">
      <DynamicSystems />
      <Image
        fill
        src= "/images//muhammad-aryan.png"
        alt= "Muhammad Aryan"
        className="object-contain object-center drop-shadow-[0_0_20px_rgba(0,0,0,0.5)] "
        priority
        
       
      />
                  
    </div>
  );
}
