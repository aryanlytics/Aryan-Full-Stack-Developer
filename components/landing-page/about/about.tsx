import Image from "next/image";

export default function About() {


  return (
    <div className="md:px-13  h-full  flex relative ">
      <div className="w-[25vw] h-[95vh] bg-amber-60">
        {/* <div className=" aspect-square relative">
        <Image 
          src="/images/muhammad-aryan-profile.png" 
          alt="Muhammad Aryan" 
          fill
          className="object-contain object-center rounded-full bg-[#C3B9B1]/60 border border-[#2B2625] p-1 grayscale-75"
          /> 
        </div>
          */}
          

      </div>




      <div className="absolute right-[3.7vw] bottom-25 grid-cols-2 grid-rows-2 grid w-[22vw] h-[30vh]  gap-[0.5vw] ">
        <div className="bg-[#FAF5F1] border-[#E74D1E] border rounded-xl flex flex-col  items-start p-2">
          <h3 className="uppercase text-[0.6vw] tracking-tighter font-semibold">Client</h3>
          <div className="pt-[1vw]">
            <h1 className="text-[#E74D1E] text-[2.5vw] font-bold">14+ <span className="font-serif font-light text-[1.2vw]"></span></h1>
            <h3 className=" text-[0.6vw]">in freelance</h3>
          </div>

        </div>
        <div className="bg-[#FAF5F1] border-[#E74D1E] border rounded-xl flex flex-col  items-start p-2">
          <h3 className="uppercase text-[0.6vw] tracking-tighter font-semibold">product</h3>
          <div className="pt-2">
            <h1 className="text-[#E74D1E] text-[2.5vw] font-bold">5<span className="font-serif font-light text-[1.2vw]">products</span></h1>
            <h3 className=" text-[0.6vw]">own products</h3>
          </div>
        </div>

        <div className="bg-[#FAF5F1] border-[#E74D1E] border rounded-xl flex flex-col  items-start p-2">
          <h3 className="uppercase text-[0.6vw] tracking-tighter font-semibold">Experience</h3>
          <div className="pt-2">
            <h1 className="text-[#E74D1E] text-[2.5vw] font-bold">2<span className="font-serif font-light text-[1.2vw]">year</span></h1>
            <h3 className=" text-[0.6vw]">in freelance</h3>
          </div>
        </div>

        <div className="bg-[#FAF5F1] border-[#E74D1E] border rounded-xl flex flex-col  items-start p-2">
          <h3 className="uppercase text-[0.6vw] tracking-tighter font-semibold">location</h3>
          <div className="pt-2">
            <h1 className="text-[#E74D1E] text-[2.5vw] font-bold"><span className="font-serif font-light text-[1.2vw]">Pakistan</span></h1>
            <h3 className=" text-[0.6vw]">in freelance</h3>
          </div>
        </div>
        
        
      </div>
      
    </div>
  );
}
