"use client";

import Image from "next/image";
import { useState, useEffect } from "react";
import { Sacramento, Montserrat } from "next/font/google";


const MontserratFont = Montserrat({
  subsets: ["latin"],
  weight: ["700"],
});

const MontserratFonts = Montserrat({
  subsets: ["latin"],
  weight: ["300"],
});

const SacramentoFont = Sacramento({
  subsets: ["latin"],
  weight: ["400"], // Extra bold for a striking logo effect
});
const images = [
  "/images/img2.jpg",
  "/images/img3.jpg",
  "/images/img4.jpg",
];

export default function GridPage() {
  //const [currentIndex, setCurrentIndex] = useState(0);

  {/*useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 5000); // Change image every 3 seconds

    return () => clearInterval(interval);
  }, );
  */}


  return (
    <div className="min-h-full w-full 
    grid grid-cols-2 grid-rows-14 
    md:grid-cols-3  md:grid-rows-10 
    lg:grid-cols-3 lg:grid-rows-5    
    py-2 md:py-5 lg:py-10 
    md:px-5 lg:px-10     
    gap-2 md:gap-4 lg:gap-5 
    "
    >
        {/* Desktop first strategy: Mobile Hidden, Desktop Visible */}
        <div className="hidden lg:block col-span-1 row-span-2 rounded-4xl relative overflow-hidden drop-shadow-[0_0_15px_rgba(0,0,0,0.5)] border border-[#E4E4E4]">
            <div className=" h-full w-full ">
              <Image
                fill
                src= "/images/img2.jpg" //{images[currentIndex]}
                alt= "Muhammad Aryan" //{`Slide ${currentIndex + 1}`}
                className="object-cover object-center transition-opacity duration-1000"
                priority
                sizes="100vw"
              />
            </div>
            
            {/* Name And Role on top */}
            <div className="absolute flex flex-col bottom-4 left-4">
              <h1 className={`font-semibold text-xl text-[#F3EEE3] tracking-tight leading-none `}>
                I design for the <span className="text-[#EA4E1C]">failure,</span><br />
                then build <span className="text-[#EA4E1C]">apps</span> &<br />
                systems.
              </h1>           
            </div>
        </div>

        <div className="hidden lg:block col-span-1 row-span-5 rounded-4xl relative overflow-hidden drop-shadow-[0_0_50px_rgba(0,0,0,0.5)] ">
          
            <Image
                fill
                src="/images/muhammad-aryan.png"
                alt="Muhammad Aryan"
                className="object-contain object-center"
                priority
                sizes="(max-width: 768px) 90vw, 33vw"
                quality={90}
            />
        </div>
        <div className="hidden lg:block col-span-1 row-span-3 bg-[#FDFDFD] rounded-4xl relative overflow-hidden p-3  drop-shadow-[0_0_15px_rgba(0,0,0,0.5)] border border-[#E4E4E4]">Mindset</div>
        <div className="hidden lg:block col-span-1 row-span-2 bg-[#FDFDFD] rounded-4xl relative overflow-hidden  border border-[#E4E4E4]"> intro video
             {/*<video
            
            autoPlay
            controls
            
            muted
            playsInline
            className="object-contain object-center"
            poster="/images/muhammad-aryan.png"
          >
            <source src="/videos/demo.mp4" type="video/mp4" />
          </video>*/}
        </div>
        <div className="hidden lg:block col-span-1 row-span-2 bg-[#FDFDFD] rounded-4xl relative overflow-hidden p-3 border border-[#E4E4E4]">Product video
            {/*<video
            
            autoPlay
            controls
            
            muted
            playsInline
            className="object-contain object-center"
            poster="/images/muhammad-aryan.png"
          >
            <source src="/videos/demo.mp4" type="video/mp4" />
          </video>*/}
        </div>
        <div className="hidden lg:block col-span-1 row-span-1 bg-[#FDFDFD] rounded-4xl relative overflow-hidden p-3  border border-[#E4E4E4]">Text</div>
        
        
    </div>
  );
}