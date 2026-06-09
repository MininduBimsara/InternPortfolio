"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { bebasNeue } from "@/app/fonts";

interface HeroSectionProps {
  scrollY: number;
}

const HeroSection: React.FC<HeroSectionProps> = ({ scrollY }) => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center bg-[#f8f7f4] text-black overflow-hidden"
    >
      {/* Subtle grain texture overlay */}
      <div
        className="pointer-events-none absolute inset-0 z-0 opacity-[0.04]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
          backgroundRepeat: "repeat",
          backgroundSize: "128px 128px",
        }}
      />


      {/* Content wrapper */}
      <div className="relative z-10 w-full max-w-[1400px] mx-auto px-6 sm:px-10 md:px-14 xl:px-20 pt-24 pb-12 grid grid-cols-1 md:grid-cols-12 gap-0 min-h-screen items-center">

        {/* ── LEFT COLUMN ── */}
        <div className="md:col-span-6 lg:col-span-7 flex flex-col justify-center gap-0 pr-0 md:pr-8 lg:pr-14">

          {/* Eyebrow label */}
          <div
            className={`flex items-center gap-3 mb-6 sm:mb-8 transition-all duration-700 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
            style={{ transitionDelay: "100ms" }}
          >
            <span className="w-8 h-[1.5px] bg-amber-600" />
            <span className="text-[10px] sm:text-xs tracking-[0.25em] font-semibold uppercase text-black/50">
              Portfolio — 2026
            </span>
          </div>

          {/* Top rule */}
          <div
            className={`w-full h-[1.5px] bg-black transition-all duration-700 ${mounted ? "opacity-90 scale-x-100" : "opacity-0 scale-x-0"}`}
            style={{ transformOrigin: "left", transitionDelay: "200ms" }}
          />

          {/* Name */}
          <h1
            className={`${bebasNeue.className} text-[4.5rem] sm:text-[6rem] md:text-[6rem] lg:text-[7.5rem] xl:text-[9rem] leading-[0.84] tracking-tighter text-black uppercase my-2 sm:my-3 select-none transition-all duration-700 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
            style={{ transitionDelay: "300ms" }}
          >
            MININDU
            <br />
            BIMSARA
          </h1>

          {/* Bottom rule */}
          <div
            className={`w-full h-[1.5px] bg-black transition-all duration-700 ${mounted ? "opacity-90 scale-x-100" : "opacity-0 scale-x-0"}`}
            style={{ transformOrigin: "left", transitionDelay: "400ms" }}
          />

          {/* Role + badges row */}
          <div
            className={`flex flex-wrap items-center gap-3 mt-5 sm:mt-6 transition-all duration-700 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
            style={{ transitionDelay: "500ms" }}
          >
            <p className="text-2xl sm:text-3xl md:text-3xl lg:text-4xl font-light text-black/80 tracking-wide">
              Software Engineer
            </p>
            {/* <span className="inline-flex items-center gap-1.5 border border-black/20 px-3 py-1 text-[10px] sm:text-xs tracking-widest uppercase font-semibold text-black/50 rounded-full">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
              Available
            </span> */}
          </div>

          {/* Short tagline */}
          <p
            className={`mt-4 sm:mt-5 text-sm sm:text-base text-black/50 leading-relaxed max-w-md font-light transition-all duration-700 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
            style={{ transitionDelay: "600ms" }}
          >
            Crafting pixel-perfect interfaces & scalable back-end systems.
            <br className="hidden sm:block" />
            BSc Software Engineering · University of Kelaniya
          </p>

          {/* Stats row */}
          <div
            className={`flex items-center gap-8 mt-8 sm:mt-10 transition-all duration-700 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
            style={{ transitionDelay: "700ms" }}
          >
            {[
              { value: "3.89", label: "GPA" },
              { value: "2×", label: "Dean's List" },
              { value: "10+", label: "Projects" },
            ].map(({ value, label }) => (
              <div key={label} className="flex flex-col">
                <span className={`${bebasNeue.className} text-3xl sm:text-4xl text-black leading-none`}>{value}</span>
                <span className="text-[10px] sm:text-xs tracking-widest uppercase text-black/40 font-semibold mt-1">{label}</span>
              </div>
            ))}
          </div>

          {/* Scroll indicator */}
          {/* <div
            className={`flex items-center gap-3 mt-12 sm:mt-16 transition-all duration-700 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
            style={{ transitionDelay: "800ms" }}
          >
            <span className="w-[2px] h-7 bg-amber-600" />
            <span className="text-[10px] sm:text-xs tracking-[0.25em] uppercase font-semibold text-black/45">
              Scroll to explore
            </span>
          </div> */}
        </div>

        {/* ── RIGHT COLUMN ── */}
        <div
          className={`md:col-span-6 lg:col-span-5 relative flex items-end justify-center h-[55vh] sm:h-[65vh] md:h-screen md:-my-24 md:-mr-14 lg:-mr-20 xl:-mr-24 transition-all duration-1000 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
          style={{ transitionDelay: "300ms" }}
        >
          {/* Ambient glow behind image */}
          <div className="absolute inset-0 pointer-events-none z-0">
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[80%] h-[60%] bg-gradient-radial from-black/10 via-black/5 to-transparent blur-3xl" />
          </div>

          {/* Image container */}
          <div className="relative w-full h-full overflow-hidden z-10 group cursor-pointer">
            <Image
              src="/newblack.png"
              alt="Minindu Bimsara"
              fill
              priority
              quality={90}
              className="object-cover object-top filter grayscale scale-[1.32] origin-top transition-all duration-700 ease-out group-hover:scale-[1.35] group-hover:grayscale-0 group-hover:contrast-[1.05] group-hover:brightness-[1.02]"
              style={{
                maskImage: "linear-gradient(to bottom, black 70%, transparent 100%)",
                WebkitMaskImage: "linear-gradient(to bottom, black 70%, transparent 100%)",
              }}
              sizes="(max-width: 768px) 100vw, 45vw"
            />
          </div>

          {/* Floating year tag */}
          <div className="absolute top-[18%] right-4 md:right-0 z-20 flex flex-col items-end gap-1 select-none">
            <span className={`${bebasNeue.className} text-5xl sm:text-6xl leading-none text-black/10`}>2026</span>
          </div>
        </div>
      </div>

      {/* Bottom border line */}
      <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-black/10 z-10" />
    </section>
  );
};

export default HeroSection;
