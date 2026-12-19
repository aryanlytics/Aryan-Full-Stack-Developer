import Image from "next/image";

export default function Mainimg () {
  return (
    <div className="relative w-full h-screen">
      <Image
        fill
        src= "/images//muhammad-aryan.png"
        alt= "Muhammad Aryan"
        className="object-contain object-center bg-yellow-800"
        priority
        
       
      />
                  
    </div>
  );
}
