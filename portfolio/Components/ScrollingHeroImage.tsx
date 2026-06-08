"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import Image from "next/image";
import { Bebas_Neue } from "next/font/google";

const bebasNeue = Bebas_Neue({ weight: "400", subsets: ["latin"] });

interface ScrollingHeroImageProps {
  src: string;
  alt: string;
}

const ScrollingHeroImage: React.FC<ScrollingHeroImageProps> = ({ src, alt }) => {
  const [visible, setVisible] = useState(false);
  const [fadeOut, setFadeOut] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const [progressIn, setProgressIn] = useState(0);   // 0→1 slide-in
  const [progressOut, setProgressOut] = useState(0); // 0→1 fade-out
  const smoothInRef = useRef(0);
  const smoothOutRef = useRef(0);
  const targetInRef = useRef(0);
  const targetOutRef = useRef(0);
  const rafRef = useRef<number | null>(null);

  // Smooth lerp loop for both progress values
  useEffect(() => {
    const animate = () => {
      const lerpFactor = 0.08;

      smoothInRef.current += (targetInRef.current - smoothInRef.current) * lerpFactor;
      smoothOutRef.current += (targetOutRef.current - smoothOutRef.current) * lerpFactor;

      setProgressIn(Math.max(0, Math.min(1, smoothInRef.current)));
      setProgressOut(Math.max(0, Math.min(1, smoothOutRef.current)));

      rafRef.current = requestAnimationFrame(animate);
    };
    rafRef.current = requestAnimationFrame(animate);
    return () => { if (rafRef.current) cancelAnimationFrame(rafRef.current); };
  }, []);

  const handleScroll = useCallback(() => {
    const scrollY = window.scrollY;
    const vh = window.innerHeight;

    // Slide in: starts at 30% hero, fully in at 70% hero
    const inStart = vh * 0.30;
    const inEnd   = vh * 0.70;
    const inProgress = Math.max(0, Math.min(1, (scrollY - inStart) / (inEnd - inStart)));
    targetInRef.current = inProgress;

    // Fade out: starts at 180% hero height, gone at 240%
    const outStart = vh * 1.8;
    const outEnd   = vh * 2.4;
    const outProgress = Math.max(0, Math.min(1, (scrollY - outStart) / (outEnd - outStart)));
    targetOutRef.current = outProgress;

    setVisible(scrollY > inStart * 0.5);
  }, []);

  useEffect(() => {
    setIsMounted(true);
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  if (!isMounted || !visible) return null;

  // Easing for slide-in
  const easeOutCubic = (x: number) => 1 - Math.pow(1 - x, 3);
  const easedIn = easeOutCubic(progressIn);

  // Strip slides in from the right: translateX goes from 100% → 0
  const translateX = (1 - easedIn) * 100; // percent
  const stripOpacity = easedIn * (1 - progressOut);

  // Clip reveals from bottom upward as it slides in
  const clipPercent = easedIn * 100;

  return (
    <div
      className="fixed top-0 right-0 h-screen z-[90] hidden lg:flex flex-col pointer-events-none"
      style={{
        transform: `translateX(${translateX}%)`,
        opacity: stripOpacity,
        willChange: "transform, opacity",
        transition: "none",
      }}
    >
      {/* Amber accent line */}
      <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-amber-600 z-10" />

      {/* Portrait strip — 88px wide */}
      <div
        className="relative w-[88px] h-full overflow-hidden bg-[#f8f7f4]"
        style={{
          clipPath: `inset(${100 - clipPercent}% 0 0 0)`,
        }}
      >
        <Image
          src={src}
          alt={alt}
          fill
          className="object-cover object-top filter grayscale"
          priority
          sizes="88px"
        />
        {/* Gradient overlay — top fade */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#f8f7f4] via-transparent to-[#f8f7f4]/60 pointer-events-none" />

        {/* Rotated name label at bottom */}
        <div
          className={`${bebasNeue.className} absolute bottom-10 left-0 right-0 flex items-center justify-center`}
          style={{ writingMode: "vertical-rl", textOrientation: "mixed" }}
        >
          <span className="text-xs tracking-[0.3em] text-black/30 uppercase font-normal select-none">
            Minindu Bimsara
          </span>
        </div>

        {/* Small amber dot at top */}
        <div className="absolute top-6 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-amber-600 z-10" />
      </div>
    </div>
  );
};

export default ScrollingHeroImage;
