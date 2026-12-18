import Link from "next/link";
import localFont from "next/font/local";

const royalWedding = localFont({
  src: "./RoyalWedding-Regular.ttf",
  variable: "--font-royal-wedding",
  weight: "400",
});

const nowharehouse = localFont({
  src: "./Nowharehouse.ttf",
  variable: "--font-nowharehouse",
  weight: "400",
});

const mathilde = localFont({
  src: "./mathilde.otf",
  variable: "--font-mathilde",
  weight: "400",
});

const heracles = localFont({
  src: "./Heracles.ttf",
  variable: "--font-heracles",
  weight: "400",
});

const betterlett = localFont({
  src: "./Betterlett.ttf",
  variable: "--font-betterlett",
  weight: "400",
});

const sidewalk = localFont({
  src: "./sidewalk.ttf",
  variable: "--font-sidewalk",
  weight: "400",
});

const fonts = [
  { name: "Royal Wedding", className: royalWedding.className },
  { name: "Nowharehouse", className: nowharehouse.className },
  { name: "Mathilde", className: mathilde.className },
  { name: "Heracles", className: heracles.className },
  { name: "Betterlett", className: betterlett.className },
  { name: "Sidewalk", className: sidewalk.className },
];

export default function FontPreviewPage() {
  return (
    <div className="min-h-screen bg-[#F3EEE3] text-[#000000] p-8 md:p-16">
      <nav className="mb-12">
        <Link
          href="/"
          className="text-sm text-[#000000]/60 hover:text-[#000000] transition-colors"
        >
          ← Back
        </Link>
      </nav>

      <h1 className="text-4xl md:text-6xl font-light tracking-tight mb-16">
        Aryan — Font Preview
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {fonts.map((font) => (
          <div
            key={font.name}
            className="bg-white rounded-2xl p-8 border border-[#000000]/10"
          >
            <div className={`${font.className} text-6xl md:text-8xl lg:text-9xl font-light leading-none mb-4`}>
              Aryan
            </div>

            <p className="text-sm text-[#000000]/60">
              {font.name}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}