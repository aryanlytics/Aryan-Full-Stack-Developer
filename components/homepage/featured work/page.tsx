import Image from "next/image";




export default function GridPage() {


  return (
    <div className="min-h-full w-full grid grid-cols-2 md:grid-cols-3 grid-rows-14 md:grid-rows-5 py-5 md:py-10 gap-5 bg-blue-500 md:px-5 lg:px-10">
      <div className=" bg-amber-500 row-span-1 col-span-2 md:col-span-1 md:row-span-2 rounded-4xl relative overflow-hidden">
        <div className="bg-teal-400 h-full w-full p-5 flex-col content-end">
            <div className="mb-10 flex-col">
                <h1 className="text-[#FF2F01]">MUHAMMAD</h1>
                <h1>ARYAN</h1>
            </div>
            <div>
                <h1>Full Stack Developer</h1>
            </div>
        </div>
      </div>


      <div className=" bg-[#D9541E] row-span-3  md:row-span-5 rounded-4xl relative overflow-hidden">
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
      <div className=" bg-amber-500 row-span-3 relative overflow-hidden  md:row-span-5 rounded-4xl  block md:hidden">
        <video
            
            autoPlay
            controls
            
            muted
            playsInline
            className="h-full w-full object-contain object-center"
            poster="/images/muhammad-aryan.png"
          >
            <source src="/videos/demo.mp4" type="video/mp4" />
          </video>
      </div>
      <div className=" bg-amber-500 row-span-2 col-span-2 md:col-span-1 md:row-span-2 rounded-4xl block md:hidden">4</div>
      <div className=" bg-amber-500 relative overflow-hidden md:row-span-3 col-span-2 md:col-span-1 rounded-4xl hidden md:block">
        <video
            autoPlay
            controls
            
            muted
            playsInline
            className="w-full h-full object-cover object-center"
            poster="/images/muhammad-aryan.png"
          >
            <source src="/videos/demo.mp4" type="video/mp4" />
          </video>
      </div>

      <div className=" bg-amber-500 row-span-2 md:row-span-3 col-span-1 md:col-span-1 rounded-4xl">6</div>
      <div className=" bg-amber-500 row-span-2 md:row-span-1 col-span-1 md:col-span-1 rounded-4xl">7</div>
      <div className=" bg-amber-500 row-span-2 md:row-span-1 col-span-1 md:col-span-1 rounded-4xl hidden md:block">8</div>
      <div className=" bg-amber-500 md:row-span-3 col-span-2 md:col-span-1 rounded-4xl md:hidden block">9</div>
      <div className=" bg-amber-500 row-span-2 md:row-span-3 col-span-1 md:col-span-1 rounded-4xl md:hidden block">10</div>
      <div className=" bg-amber-500 row-span-2 md:row-span-2 col-span-1 md:col-span-1 rounded-4xl md:hidden block">11</div>
      <div className=" bg-amber-500 row-span-2 md:row-span-3 col-span-1 md:col-span-1 rounded-4xl md:hidden block">12</div>
      <div className=" bg-amber-500 row-span-2 md:row-span-2 col-span-1 md:col-span-1 rounded-4xl md:hidden block">13</div>
      <div className=" bg-amber-500 row-span-1 md:row-span-3 col-span-2 md:col-span-1 rounded-4xl md:hidden block">14</div>
    </div>
  );
}
