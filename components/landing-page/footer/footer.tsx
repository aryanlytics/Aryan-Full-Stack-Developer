"use client";

export default function Footer() {
  return (
    <div className="h-full w-full  flex flex-col relative overflow-hidden">
        <div className="  px-[3.7vw] mt-[6vw]">
            <p className=" text-[1vw] text-[#271713] font-medium select-none">© {new Date().getFullYear()} Aryan Ku.</p>
        </div>
        <div className="flex justify-center absolute bottom-[6vw] w-full select-none ">

            <h1 className="leading-0 inline-block font-bold text-[30vw] tracking-tight text-[#271713]">aryan</h1>
        </div>
    </div>
  );
}
