import { ExternalLink, ArrowUpRight, ArrowDownRight, MailIcon } from "lucide-react";
import { IconBrandLinkedin, IconBrandGithub, IconBrandWhatsapp, IconBrandGithubFilled  } from '@tabler/icons-react';


export default function Contact() {
  return (
    <div className=" h-full w-full px-[3.7vw]  py-[1.9vw] flex flex-col justify-between">
        
        <div className=" flex-col w-fit  select-none  ">
            <div className=" flex gap-[1vw]  ">
                <h6 className="text-black/70 tracking-tighter text-[0.9vw] font-bold font-manrope">05</h6>
                <h6 className="text-[#EA4E1D] tracking-tighter  text-[8vw] font-bold font-manrope leading-[6.5vw] ">Contact</h6>
                <ArrowDownRight color="#EA4E1D" className="size-[5vw]"/>
            </div>   
            <p className="pl-[3vw] leading-[1.2vw] select-none text-[#2B2625] text-[1vw]  font-manrope font-semibold  pointer-events-none">Every great solution starts with a conversation. <br /> Let&apos;s start one.</p>
                
        </div>
        
        <div className=" grid grid-cols-3 relative  gap-[1vw] ">

            <a href="https://github.com/aryanlytics" target="_blank" rel="noopener noreferrer" 
            className=" bg-[#FAF5F1]   flex flex-col justify-start -rotate-5 hover:rotate-0 transition-all duration-300 ease-in-out  rounded-3xl p-[2.5vw] border border-[#2B2625]/50 cursor-pointer">
                <div className="flex justify-between">
                    <div className=" bg-[#2B2625] p-[0.6vw] rounded-full">
                        <IconBrandGithubFilled color="#FAF5F1"  className="size-[2.3vw]"/>
                    </div>
                    <ArrowUpRight color="#2B2625"  className="size-[1.5vw]" />
                </div>
                <div className=" mt-[3.5vw] text-[#2B2625]">
                    <h1 className="text-[2.2vw] font-manrope font-black select-none">See the code</h1>
                    <h4 className=" text-[1vw] font-manrope font-semibold select-none">Public repositories and project code.</h4>
                    <p className="font-jet text-[1vw] mt-[2vw] select-none">github.com/aryanlytics</p>
                </div>
            </a>

            <a href="https://linkedin.com/in/muhammadaryan008" target="_blank" rel="noopener noreferrer" 
            className=" bg-[#2B2625]   flex flex-col justify-start -rotate-5 hover:rotate-0 transition-all duration-300 ease-in-out rounded-3xl p-[2.5vw] border border-[#FAF5F1]/50 cursor-pointer">
                <div className="flex justify-between ">
                    
                        <IconBrandLinkedin color="#FAF5F1"  className="size-[3.7vw]"/>
                    
                    <ArrowUpRight color="#FAF5F1" className="size-[1.5vw]" />
                </div>
                <div className=" mt-[3.5vw] text-[#FAF5F1]">
                    <h1 className="text-[2.2vw] select-none font-manrope font-black">Let&apos;s connect</h1>
                    <h4 className="text-[1vw] font-manrope font-semibold select-none">Work history, education and certifications.</h4>
                    <p className=" font-jet text-[1vw] mt-[2vw] select-none">linkedin.com/in/muhammadaryan008</p>
                </div>
            </a>
            

            <a href="mailto:aryanlytics@gmail.com" 
            className=" bg-[#EA4E1D] flex flex-col justify-start  rounded-3xl p-[2.5vw] border border-[#FAF5F1]/50 cursor-pointer">
                <div className="flex justify-between ">
                    <div className="bg-[#FAF5F1] p-[0.6vw] rounded-2xl">
                        <MailIcon className="size-[2.1vw] text-[#EA4E1D]"/>
                    </div>
                    <ArrowUpRight color="#FAF5F1" className="size-[1.5vw]" />
                </div>
                <div className=" mt-[3.5vw] text-[#FAF5F1]">
                    <h1 className="text-[2.2vw] select-none font-manrope font-black">Email me</h1>
                    <h4 className="text-[1vw] font-manrope font-semibold select-none">Open to remote, freelance and contract work.</h4>
                    <p className="font-jet text-[1vw] mt-[2vw] select-none">aryanlytics@gmail.com</p>
                </div>
            </a>
            

            




        </div>
    </div>
  );
}
