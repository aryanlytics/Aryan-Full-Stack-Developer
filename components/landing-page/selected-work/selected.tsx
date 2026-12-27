"use client";

import { ExternalLink, ArrowUpRight } from "lucide-react";

const embedUrl = `https://www.youtube.com/embed/JfeV9a4ihb0?si=mRDU0EQ2JFjYTEmi`
const embedUrl2 = `https://www.youtube-nocookie.com/embed/qS9zVUjh0rs`
const embedUrl3 = `https://www.youtube-nocookie.com/embed/-7gxT6k2-g4`
const embedUrl4 = `https://www.youtube-nocookie.com/embed/8eO3oytgQBU`


export default function Selected() {
  return (
    <div className=" h-full w-full px-[3.7vw] py-[1vw] items-center">
        
            <div className="flex text-[1vw] gap-[1vw] bg-[#FAF5F1] rounded-2xl px-1 h-[1.4vw] w-[13vw] ">
                <h6 className="tracking-tighter text-[0.8vw] font-semibold  rounded-full px-[0.1vw] text-center">03</h6>
                <h6 className="text-[#EA4E1D] tracking-tighter font-bold">SELECTED WORK</h6>

            </div>
            <h1 className="text-[3.5vw] font-bold text-white">Apps I&apos;ve worked on.</h1>
            {/* Editorial Paragraph */}
              <p className="text-[1vw] text-white/70 font-medium leading-[1.2vw] tracking-tight">
                I build <span className="font-bold">Talk2Browser</span> that control a user&apos;s actual browser from clicking to autonomous loops,<br /> <span className="font-bold">AI receptionists</span> that pick up when no one&apos;s free, and <span className="font-bold">support chatbots</span> that stay with a customer until the issue is actually resolved.
              </p>
        
        <div className=" h-full grid grid-cols-3 grid-rows-2 gap-[1vw] pb-[9vw] pt-[1vw] ">

            {/**1st */}
            <div className="bg-[#2B2625] col-span-3 rounded-3xl border border-white/70 relative overflow-hidden">
                <div className="flex justify-center items-center h-full gap-[1vw]">


                    <div className="h-full w-1/2 px-[2vw] flex flex-col justify-center ">
                        <div className="flex items-center gap-2 mb-[3vw]">
                            <p className="text-[0.86vw] font-bold text-[#EA4E1C] tracking-tighter">FEATURED / 01</p>
                            <span className="w-[3.6vw] h-[0.19vh] bg-[#EA4E1C]"></span>
                        </div>
                        <h6 className="uppercase text-[0.7vw] font-bold text-white/80">browser automation</h6>
                        <h2 className="text-[3vw] font-bold text-white tracking-tighter">Talk2Browser</h2>
                        <h6 className="text-[1vw] leading-[1.25vw] text-white/90 tracking-tight ">Your browser, completely hands-free. Just speak to it: 
                            <span className="font-bold">&quot;Go to Amazon and add a wireless mouse under $30 to my cart,&quot; </span> 
                            and watch Talk2Browser enter an autonomous loop—clicking, typing, 
                            and navigating tabs until the job is done.
                        </h6>
                        <div className=" mt-[1.5vw] flex items-center text-white/90 gap-[0.3vw]">
                            <h6 className="border border-[#FAF5F1]/60 inline-block rounded-2xl p-[0.4vw] text-[0.8vw] font-semibold bg-white/10">Next.js</h6>
                            <h6 className="border border-[#FAF5F1]/60 inline-block rounded-2xl p-[0.4vw] text-[0.8vw] font-semibold bg-white/10">Langgraph</h6>
                            <h6 className="border border-[#FAF5F1]/60 inline-block rounded-2xl p-[0.4vw] text-[0.8vw] font-semibold bg-white/10">RAG</h6>
                            <h6 className="border border-[#FAF5F1]/60 inline-block rounded-2xl p-[0.4vw] text-[0.8vw] font-semibold bg-white/10">liveKit</h6>
                        </div> 
                        <div className=" mt-[1.5vw] flex gap-[0.4vw]">
                            <button 
                                onClick={() => window.open("https://github.com/aryanlytics", "_blank")} 
                                className="bg-white/10 cursor-pointer inline-block p-[0.5vw] rounded-full border border-[#EA4E1C]/60  text-[#EA4E1C]"
                                > 
                                <ExternalLink className="size-[1.8vw]"/> 
                            </button>
                            <button 
                                onClick={() => window.open("https://github.com/aryanlytics", "_blank")} 
                                className="bg-white/10 cursor-pointer inline-block p-[0.5vw] rounded-full border border-[#EA4E1C]/60  text-[#EA4E1C]"
                                > 
                                <ArrowUpRight className="size-[1.8vw]"/> 
                            </button>
                            
                        </div>

                    </div>



                    <div className=" h-full w-1/2 p-[2vw]" >
                        <div className="rounded-3xl border h-full border-white/70">
                            <iframe
                                style={{objectFit:"cover"}}
                                src={embedUrl}
                                title="Intro video"
                                allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                                allowFullScreen
                                referrerPolicy="strict-origin-when-cross-origin"
                                className="h-full w-full rounded-3xl bg-[#DDDDDD]"
                            >

                            </iframe>
                        </div>
                    </div>



                </div>
            </div>


            {/**2nd */}
            <div className="bg-[#2B2625] rounded-3xl border border-white/70 relative overflow-hidden " >
                <div className="flex flex-col justify-center h-full ">

                     <div className=" w-full h-1/2 p-[0.8vw]  " >
                        <div className="rounded-3xl border h-full border-white/70">
                            <iframe 
                                src={embedUrl2}
                                title="Intro video"
                                allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                                allowFullScreen
                                
                                referrerPolicy="strict-origin-when-cross-origin"
                                className="h-full w-full rounded-3xl bg-[#DDDDDD]"
                            >

                            </iframe>
                        </div>
                    </div>

                    <div className="w-full h-1/2 p-[0.9vw] flex flex-col justify-start  ">
                        {/*<div className="flex items-center gap-2 mb-[vw]">
                            <p className="text-[0.66vw] font-bold text-[#EA4E1C] tracking-tighter">FEATURED / 02</p>
                            <span className="w-[3.6vw] h-[0.19vh] bg-[#EA4E1C]"></span>
                        </div>*/}
                        
                        <h6 className="uppercase text-[0.75vw] font-bold text-[#EA4E1C] tracking-tight">Client requirements listener</h6>
                        <h2 className="text-[2vw] font-semibold text-white tracking-tighter">TalkSpot</h2>
                        <h6 className="text-[0.8vw] leading-[1.25vw] text-white/70 tracking-tight pr-[3vw]">Your browser, completely hands-free. Just speak to it: 
                            <span className="font-bold">&quot;Go to Amazon and add a wireless mouse under $30 to my cart&quot; </span> 
                        </h6>  
                        <div className=" mt-[1vw] flex items-center text-white/90 gap-[0.3vw]">
                            <h6 className="border border-[#FAF5F1]/60 inline-block rounded-2xl p-[0.2vw] text-[0.8vw] font-semibold bg-white/10">Next.js</h6>
                            <h6 className="border border-[#FAF5F1]/60 inline-block rounded-2xl p-[0.2vw] text-[0.8vw] font-semibold bg-white/10">RAG</h6>
                            <h6 className="border border-[#FAF5F1]/60 inline-block rounded-2xl p-[0.2vw] text-[0.8vw] font-semibold bg-white/10">Langgraph</h6>
                        </div>  
                        <div className=" mt-[1vw] flex items-center justify-start gap-[0.3vw] ">
                             <button 
                                onClick={() => window.open("https://github.com/aryanlytics", "_blank")} 
                                className="bg-white/10 cursor-pointer inline-block p-[0.3vw] rounded-full border border-[#EA4E1C]/60  text-[#EA4E1C] text-[1vw]"
                                > 
                                <ExternalLink className="size-[1.3vw]"/> 
                            </button>
                             <button 
                                onClick={() => window.open("https://github.com/aryanlytics", "_blank")} 
                                className="bg-white/10 cursor-pointer inline-block p-[0.3vw] rounded-full border border-[#EA4E1C]/60  text-[#EA4E1C] text-[1vw]"
                                > 
                                <ArrowUpRight className="size-[1.3vw]"/> 
                            </button>
                            
                        </div>
                    </div>

                </div>
            </div>

            {/**3rd */}
            <div className="bg-[#2B2625] rounded-3xl border border-white/70" >
                <div className="flex flex-col justify-center h-full ">

                     <div className=" w-full h-1/2 p-[0.8vw]  " >
                        <div className="rounded-3xl border h-full border-white/70">
                            <iframe 
                                src={embedUrl3}
                                title="Intro video"
                                allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                                allowFullScreen
                                
                                referrerPolicy="strict-origin-when-cross-origin"
                                className="h-full w-full rounded-3xl bg-[#DDDDDD]"
                            >

                            </iframe>
                        </div>
                    </div>

                    <div className="w-full h-1/2 p-[0.9vw] flex flex-col justify-start  ">
                        {/*<div className="flex items-center gap-2 mb-[vw]">
                            <p className="text-[0.66vw] font-bold text-[#EA4E1C] tracking-tighter">FEATURED / 02</p>
                            <span className="w-[3.6vw] h-[0.19vh] bg-[#EA4E1C]"></span>
                        </div>*/}
                        
                        <h6 className="uppercase text-[0.75vw] font-bold text-[#EA4E1C] tracking-tight">Intelligent Voice Agent</h6>
                        <h2 className="text-[2vw] font-semibold text-white tracking-tighter">AI Receptionist</h2>
                        <h6 className="text-[0.8vw] leading-[1.25vw] text-white/70 tracking-tight pr-[3vw] ">Your browser, completely hands-free. Just speak to it: 
                            <span className="font-bold">&quot;Go to Amazon and add a wireless mouse under $30 to my cart&quot; </span> 
                        </h6>  
                        <div className=" mt-[1vw] flex items-center text-white/90 gap-[0.3vw]">
                            <h6 className="border border-[#FAF5F1]/60 inline-block rounded-2xl p-[0.2vw] text-[0.8vw] font-semibold bg-white/10">LiveKit</h6>
                            <h6 className="border border-[#FAF5F1]/60 inline-block rounded-2xl p-[0.2vw] text-[0.8vw] font-semibold bg-white/10">Next.js</h6>
                            <h6 className="border border-[#FAF5F1]/60 inline-block rounded-2xl p-[0.2vw] text-[0.8vw] font-semibold bg-white/10">RAG</h6>
                            <h6 className="border border-[#FAF5F1]/60 inline-block rounded-2xl p-[0.2vw] text-[0.8vw] font-semibold bg-white/10">Langgraph</h6>
                        </div>  
                        <div className=" mt-[1vw] flex items-center justify-start gap-[0.3vw] ">
                             <button 
                                onClick={() => window.open("https://github.com/aryanlytics", "_blank")} 
                                className="bg-white/10 cursor-pointer inline-block p-[0.3vw] rounded-full border border-[#EA4E1C]/60  text-[#EA4E1C] text-[1vw]"
                                > 
                                <ExternalLink className="size-[1.3vw]"/> 
                            </button>
                             <button 
                                onClick={() => window.open("https://github.com/aryanlytics", "_blank")} 
                                className="bg-white/10 cursor-pointer inline-block p-[0.3vw] rounded-full border border-[#EA4E1C]/60  text-[#EA4E1C] text-[1vw]"
                                > 
                                <ArrowUpRight className="size-[1.3vw]"/> 
                            </button>
                            
                        </div>
                    </div>

                </div>
            </div>

            {/**4th */}
            <div className="bg-[#2B2625] rounded-3xl border border-white/70 " >
                <div className="flex flex-col justify-center h-full ">

                     <div className=" w-full h-1/2 p-[0.8vw]  " >
                        <div className="rounded-3xl border h-full border-white/70">
                            <iframe 
                                src={embedUrl4}
                                title="Intro video"
                                allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                                allowFullScreen
                                
                                referrerPolicy="strict-origin-when-cross-origin"
                                className="h-full w-full rounded-3xl bg-[#DDDDDD]"
                            >

                            </iframe>
                        </div>
                    </div>

                    <div className="w-full h-1/2 p-[0.9vw] flex flex-col justify-start  ">
                        {/*<div className="flex items-center gap-2 mb-[vw]">
                            <p className="text-[0.66vw] font-bold text-[#EA4E1C] tracking-tighter">FEATURED / 02</p>
                            <span className="w-[3.6vw] h-[0.19vh] bg-[#EA4E1C]"></span>
                        </div>*/}
                        
                        <h6 className="uppercase text-[0.75vw] font-bold text-[#EA4E1C] tracking-tight">Whatsapp Support Agent</h6>
                        <h2 className="text-[2vw] font-semibold text-white tracking-tighter">Whatsapp Support Agent</h2>
                        <h6 className="text-[0.8vw] leading-[1.25vw] text-white/70 tracking-tight pr-[3vw] ">Your browser, completely hands-free. Just speak to it: 
                            <span className="font-bold">&quot;Go to Amazon and add a wireless mouse under $30 to my cart&quot; </span> 
                        </h6>  
                        <div className=" mt-[1vw] flex items-center text-white/90 gap-[0.3vw]">
                            <h6 className="border border-[#FAF5F1]/60 inline-block rounded-2xl p-[0.2vw] text-[0.8vw] font-semibold bg-white/10">Next.js</h6>
                            <h6 className="border border-[#FAF5F1]/60 inline-block rounded-2xl p-[0.2vw] text-[0.8vw] font-semibold bg-white/10">RAG</h6>
                            <h6 className="border border-[#FAF5F1]/60 inline-block rounded-2xl p-[0.2vw] text-[0.8vw] font-semibold bg-white/10">Langgraph</h6>
                        </div>  
                        <div className=" mt-[1vw] flex items-center justify-start gap-[0.3vw] ">
                             <button 
                                onClick={() => window.open("https://github.com/aryanlytics", "_blank")} 
                                className="bg-white/10 cursor-pointer inline-block p-[0.3vw] rounded-full border border-[#EA4E1C]/60  text-[#EA4E1C] text-[1vw]"
                                > 
                                <ExternalLink className="size-[1.3vw]"/> 
                            </button>
                             <button 
                                onClick={() => window.open("https://github.com/aryanlytics", "_blank")} 
                                className="bg-white/10 cursor-pointer inline-block p-[0.3vw] rounded-full border border-[#EA4E1C]/60  text-[#EA4E1C] text-[1vw]"
                                > 
                                <ArrowUpRight className="size-[1.3vw]"/> 
                            </button>
                            
                        </div>
                    </div>

                </div>
            </div>
            
            
            
        </div>
      
    </div>
  );
}
