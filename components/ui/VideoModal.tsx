"use client";
import { IconPlayerPlay } from '@tabler/icons-react';
import Image from 'next/image';

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { cn } from "@/lib/utils";

function useMediaQuery(query: string) {
  const [matches, setMatches] = useState(false);
  useEffect(() => {
    const media = window.matchMedia(query);
    const listener = () => setMatches(media.matches);
    media.addEventListener("change", listener);
    requestAnimationFrame(() => setMatches(media.matches));
    return () => media.removeEventListener("change", listener);
  }, [query]);
  return matches;
}

function VideoModalContent({ videoUrl, onClose }: { videoUrl: string; onClose: () => void }) {
  const videoId = videoUrl
    .replace("https://www.youtube.com/watch?v=", "")
    .replace("https://youtu.be/", "")
    .replace("https://www.youtube-nocookie.com/embed/", "")
    .split("?")[0]
    .split("&")[0];

  const embedUrl = `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&playsinline=1&rel=0&mute=0`;

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#2B2625]/80 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Video player"
    >
      <div
        className="relative w-full max-w-4xl aspect-video bg-[#FAF5F1] border-2 border-[#e46e24] rounded-2xl overflow-hidden pb-5 "
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-5 py-3 bg-[#FAF5F1]">
          <h2 className="text-[#2B2625] font-bold whitespace-nowrap">Watch my intro</h2>
          <button
            onClick={onClose}
            className="p-1 rounded-full bg-[#E3E0DA] text-[#2B2625] hover:bg-[#2B2625]/20 duration-200 transition-colors"
            aria-label="Close intro video"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M18 6 6 18" />
              <path d="m6 6 12 12" />
            </svg>
          </button>
        </div>
        <iframe
          src={embedUrl}
          title="Intro video"
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
          className="w-[95%] h-[90%] m-auto rounded-2xl bg-[#DDDDDD] border border-[#2B2625] "
          referrerPolicy="strict-origin-when-cross-origin"
        />
      </div>
    </div>
  );
}

export function VideoModal({ videoUrl, children }: { videoUrl: string; children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const isDesktop = useMediaQuery("(min-width: 768px)");

  return (
    <>
      <button
        onClick={() => isDesktop && setOpen(true)}
        className={cn(
          "flex flex-col items-center gap-[0.2vw] p-[0.3vw]  rounded-md bg-[#939190] text-white border border-[#FAF5F1]/70 font-medium z-60",
          " cursor-pointer",
        )}
      >
        <div className='bg-[#000000] border border-[#FAF5F1]/70 rounded-md w-[15vw] h-[17vh] relative'>
          <Image src="/images/muhammad-aryan-profile.png" 
            alt="muhammad-aryan"
            className='object-contain object-center grayscale' 
            fill 
            priority
            />
            <IconPlayerPlay fill='#FAF5F1' stroke={0} className='size-[1.8vw] hover:size-[2vw] bg-[#FAF5F1]/40 border-1 border-[#FAF5F1]/70 rounded-full absolute top-1/2 left-1/2 translate-x-[-50%] translate-y-[-50%]' />
        </div>

        

        
        {children}
        
      </button>

      {open && isDesktop && createPortal(
        <VideoModalContent videoUrl={videoUrl} onClose={() => setOpen(false)} />,
        document.body
      )}
    </>
  );
}
