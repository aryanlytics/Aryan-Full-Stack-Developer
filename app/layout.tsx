import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Preloader from "@/components/preloador/Preloader";
import Navbar from "@/components/navbar/navbar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Aryan | Full Stack Developer",
  description: "I build software and AI workflows for businesses.",
  keywords: [
    "Full Stack Developer",
    "Software Engineer",
    "AI Engineer",
    "Web Developer",
    "React",
    "Next.js",
    "TypeScript",
    "Node.js",
    "Muhammad Aryan",
  ],
  authors: [{ name: "Muhammad Aryan" }],
  creator: "Muhammad Aryan",
  publisher: "Muhammad Aryan",
  robots: "index, follow",
  openGraph: {
    title: "Muhammad Aryan | Full Stack Developer",
    description: "I build software and AI workflows for businesses.",
    type: "website",
    locale: "en_US",
    siteName: "Muhammad Aryan Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Muhammad Aryan | Full Stack Developer",
    description: "I build software and AI workflows for businesses.",
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export const viewport: Viewport = {
  themeColor: "#000000",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased box-border`}
    >
      <body
        className="h-full bg-[#FAFAFA] text-[#000000] md:px-5 lg:px-5 px-1 box-border"
        suppressHydrationWarning
      >
        <Preloader />
        <Navbar />
        {children}
      </body>
    </html>
  );
}
