"use client";

import { useEffect, useState } from "react";

export default function Footer() {
  const [year, setYear] = useState(2026);
  useEffect(() => {
    requestAnimationFrame(() => setYear(new Date().getFullYear()));
  }, []);

  return (
    <div className="h-full w-full  flex flex-col relative overflow-hidden">
        <div className="  px-[3.7vw] mt-[6vw]">
            <p className=" text-[1vw] text-[#2B2625] font-medium select-none">© {year} Aryan Ku.</p>
        </div>
        <div className="flex justify-center absolute bottom-[6vw] w-full select-none ">

            <h1 className="leading-0 inline-block font-bold text-[30vw] tracking-tight text-[#2B2625]">aryan</h1>
        </div>
    </div>
  );
}
