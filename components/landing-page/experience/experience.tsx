export default function Experience() {
  return (
     <div className="bg-red-200 h-full w-full px-[3.7vw] py-[1.9vw]">
        <div className="bg-amber-400">
            <div className="bg-cyan-600 flex text-[1vw] gap-[1vw] ">
                <h6 className="text-white/70 tracking-tighter text-[0.8vw] font-semibold">04</h6>
                <h6 className="text-[#EA4E1D] tracking-tighter font-bold">EXPERIENCE</h6>

            </div>
            <h1 className="text-[3.5vw] font-bold text-white">Where I've worked on.</h1>
            {/* Editorial Paragraph */}
              <p className="text-xs md:text-[13px] lg:text-[15px] text-white font-medium leading-relaxed lg:leading-[1.3] tracking-tight">
                I build <span className="font-bold">Talk2Browser</span> that control a user&apos;s actual browser from clicking to autonomous loops,<br /> <span className="font-bold">AI receptionists</span> that pick up when no one&apos;s free, and <span className="font-bold">support chatbots</span> that stay with a customer until the issue is actually resolved.
              </p>
        </div>
      
    </div>
  );
}
