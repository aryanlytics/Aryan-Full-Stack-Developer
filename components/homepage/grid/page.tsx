import Image from "next/image";

export default function GridPage() {
  return (
    <div className="min-h-full w-full 
    grid grid-cols-2 grid-rows-14 
    md:grid-cols-3  md:grid-rows-10 
    lg:grid-cols-3 lg:grid-rows-5    
    py-2 md:py-5 lg:py-10 
    md:px-5 lg:px-10     
    gap-2 md:gap-4 lg:gap-5 
    bg-blue-500"
    >
        {/* Desktop first strategy: Mobile Hidden, Desktop Visible */}
        <div className="hidden lg:block col-span-1 row-span-2 bg-amber-300 rounded-4xl relative overflow-hidden">
            <div className="bg-amber-600 h-full w-full">jjj</div>
        </div>
        <div className="hidden lg:block col-span-1 row-span-5 bg-amber-300 rounded-4xl relative overflow-hidden">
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
        <div className="hidden lg:block col-span-1 row-span-3 bg-amber-300 rounded-4xl relative overflow-hidden p-3">Mindset</div>
        <div className="hidden lg:block col-span-1 row-span-2 bg-amber-300 rounded-4xl relative overflow-hidden"> intro video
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
        <div className="hidden lg:block col-span-1 row-span-2 bg-amber-300 rounded-4xl relative overflow-hidden p-3">Product video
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
        <div className="hidden lg:block col-span-1 row-span-1 bg-amber-300 rounded-4xl relative overflow-hidden p-3">Text</div>
        
        
    </div>
  );
}