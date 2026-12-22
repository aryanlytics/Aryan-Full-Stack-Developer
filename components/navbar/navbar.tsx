"use client";

import { Sacramento } from "next/font/google";
import {
  HouseIcon,
  MailIcon,
  PencilIcon,
  GitBranchIcon,
  ExternalLinkIcon,
  FolderGit2,
  BriefcaseBusiness
} from "lucide-react";
import { IconBrandLinkedin, IconBrandGithub, IconBrandWhatsapp } from '@tabler/icons-react';
import { Dock, DockIcon } from "@/components/ui/floating-dock";

const sacramento = Sacramento({
  subsets: ["latin"],
  weight: ["400"],
});
<FolderGit2 />
export default function Navbar() {
  return (
    <div className=" w-full relative md:block hidden">
      {/* Logo - fixed position, shrink-wrap width */}
      <div
        className="fixed top-0 left-0 z-119 w-full h-[8vh] md:h-[11vh] bg-linear-to-b from-[#EDE8E5]/80 to-transparent backdrop-blur-md pointer-events-none"
        style={{
          maskImage: "linear-gradient(to bottom, black 40%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to bottom, black 40%, transparent 100%)",
        }}
      ></div>
      {/* THE LOGO */}
      <div className="fixed top-2 left-4 pointer-events-none z-150 mix-blend-difference">
        <h1
          className={`${sacramento.className} text-2xl md:text-3xl transition-all duration-200 text-white tracking-tight`}
        >
          Aryan
        </h1>
      </div>

      {/* Dock Navigation - bottom */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50">
        <Dock separatorAfter={5} direction="middle" iconSize={44} iconMagnification={60}>
          <DockIcon href="/" title="Home">
            <HouseIcon className="h-5 w-5 text-neutral-550 dark:text-neutral-550" />
          </DockIcon>
          <DockIcon href="/projects" title="Product">
            <FolderGit2 className="h-5 w-5 text-neutral-550 dark:text-neutral-550" />
          </DockIcon>
          <DockIcon href="/experience" title="Product">
            <BriefcaseBusiness className="h-5 w-5 text-neutral-550 dark:text-neutral-550" />
          </DockIcon>
          <DockIcon href="/contact" title="Contact">
            <MailIcon className="h-5 w-5 text-neutral-550 dark:text-neutral-550" />
          </DockIcon>
          <DockIcon
            href="https://github.com/aryanlytics"
            title="GitHub"
            target="_blank"
            rel="noopener noreferrer"
          >
            <IconBrandGithub className="h-5 w-5 text-neutral-550 dark:text-neutral-550" />
          </DockIcon>
          <DockIcon
            href="https://www.linkedin.com/in/muhammadaryan008/"
            title="LinkedIn"
            target="_blank"
            rel="noopener noreferrer"
          >
            <IconBrandLinkedin className="h-5 w-5 text-neutral-550 dark:text-neutral-550" />
          </DockIcon>
          <DockIcon href="https://wa.me/+923400407475" title="Whatsapp" target="_blank">
            <IconBrandWhatsapp className="h-5 w-5 text-neutral-550 dark:text-neutral-550" />
          </DockIcon>
        </Dock>
      </div>
    </div>
  );
}
