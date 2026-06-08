"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import Image from "next/image";

interface ScrollingHeroImageProps {
  src: string;
  alt: string;
}

const ScrollingHeroImage: React.FC<ScrollingHeroImageProps> = ({ src, alt }) => {
  const [visible, setVisible] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const [progressIn, setProgressIn] = useState(0);   // 0→1 fade/scale in
  const [progressOut, setProgressOut] = useState(0); // 0→1 fade out at footer
  const [scrollProgress, setScrollProgress] = useState(0); // 0→1 overall page scroll
  const [scrollSpeed, setScrollSpeed] = useState(0);
  const [textRotation, setTextRotation] = useState(0);

  // Smooth movement refs
  const smoothInRef = useRef(0);
  const smoothOutRef = useRef(0);
  const targetInRef = useRef(0);
  const targetOutRef = useRef(0);
  const lastScrollYRef = useRef(0);
  const lastScrollTimeRef = useRef(0);
  const rafRef = useRef<number | null>(null);

  // Mouse tilt / interactive refs
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  // Smooth animation loop for rotation and slide/fade transitions
  useEffect(() => {
    let rotationAngle = 0;
    lastScrollTimeRef.current = Date.now();
    
    const animate = () => {
      const lerpFactor = 0.08;

      // Update position lerp values
      smoothInRef.current += (targetInRef.current - smoothInRef.current) * lerpFactor;
      smoothOutRef.current += (targetOutRef.current - smoothOutRef.current) * lerpFactor;

      setProgressIn(Math.max(0, Math.min(1, smoothInRef.current)));
      setProgressOut(Math.max(0, Math.min(1, smoothOutRef.current)));

      // Dynamic text rotation based on base speed + current scroll velocity
      const baseSpeed = isHovered ? 0.8 : 0.25;
      const speedRotation = Math.max(-12, Math.min(12, scrollSpeed * 0.2));
      rotationAngle += baseSpeed + speedRotation;
      setTextRotation(rotationAngle);

      // Gradually decay scroll speed momentum
      setScrollSpeed((prev) => prev * 0.88);

      rafRef.current = requestAnimationFrame(animate);
    };

    rafRef.current = requestAnimationFrame(animate);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [scrollSpeed, isHovered]);

  const handleScroll = useCallback(() => {
    const scrollY = window.scrollY;
    const vh = window.innerHeight;
    const docHeight = document.documentElement.scrollHeight;
    const winHeight = window.innerHeight;
    const maxScroll = docHeight - winHeight;

    // Calculate total page scroll percentage (0 to 1)
    const prog = maxScroll > 0 ? scrollY / maxScroll : 0;
    setScrollProgress(prog);

    // Calculate instantaneous scroll speed
    const now = Date.now();
    const timeDiff = Math.max(1, now - lastScrollTimeRef.current);
    const scrollDiff = scrollY - lastScrollYRef.current;
    const speed = scrollDiff / timeDiff; // speed in pixels per ms
    
    setScrollSpeed((prev) => {
      // Accumulate velocity to make speed updates feel reactive yet smooth
      return prev * 0.3 + speed * 15;
    });

    lastScrollYRef.current = scrollY;
    lastScrollTimeRef.current = now;

    // Slide/Fade in starting at 20% of viewport scroll height, complete at 55%
    const inStart = vh * 0.2;
    const inEnd = vh * 0.55;
    const inProgress = Math.max(0, Math.min(1, (scrollY - inStart) / (inEnd - inStart)));
    targetInRef.current = inProgress;

    // Fade/Scale out when reaching the bottom to avoid overlapping footer/contact section
    const outStart = docHeight - vh * 1.5;
    const outEnd = docHeight - vh * 0.8;
    const outProgress = Math.max(0, Math.min(1, (scrollY - outStart) / (outEnd - outStart)));
    targetOutRef.current = outProgress;

    setVisible(scrollY > inStart * 0.4);
  }, []);

  useEffect(() => {
    setIsMounted(true);
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  // Handle 3D perspective tilt relative to mouse cursor
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const card = cardRef.current;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // Normalize cursor position coordinates to be between -0.5 and 0.5
    const normalizedX = x / rect.width - 0.5;
    const normalizedY = y / rect.height - 0.5;

    const maxTilt = 12; // tilt degrees limit
    setTilt({
      x: -normalizedY * maxTilt,
      y: normalizedX * maxTilt,
    });
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setTilt({ x: 0, y: 0 });
  };

  if (!isMounted || !visible) return null;

  // Easing function for entrance scale
  const easeOutBack = (x: number): number => {
    const c1 = 1.70158;
    const c3 = c1 + 1;
    return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2);
  };

  const easedIn = easeOutBack(progressIn);

  // Combine entrance scale with interactive hover scale and exit fade-out
  const scale = easedIn * (isHovered ? 1.05 : 1) * (1 - progressOut);
  const opacity = Math.min(1, progressIn * 2.5) * (1 - progressOut);

  // Subtle interior image parallax: moves vertically inside circle on scroll
  const imageTranslateY = (scrollProgress - 0.5) * -25;

  // SVG dimensions for circular layout
  const center = 90;
  const progressRadius = 72;
  const progressCircumference = 2 * Math.PI * progressRadius;
  const strokeDashoffset = progressCircumference - scrollProgress * progressCircumference;

  // Path for rotating text (radius = 81)
  const textRadius = 81;
  const textPathD = `M ${center},${center} m -${textRadius},0 a ${textRadius},${textRadius} 0 1,1 ${2 * textRadius},0 a ${textRadius},${textRadius} 0 1,1 -${2 * textRadius},0`;

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="fixed bottom-8 right-8 z-[90] hidden lg:flex items-center justify-center w-[180px] h-[180px] pointer-events-auto cursor-pointer select-none"
      style={{
        transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) scale(${scale})`,
        opacity: opacity,
        willChange: "transform, opacity",
        transition: isHovered
          ? "transform 0.05s ease-out, opacity 0.3s ease-out"
          : "transform 0.5s cubic-bezier(0.25, 1, 0.5, 1), opacity 0.5s ease-out",
      }}
    >
      {/* Background backing ring with blur */}
      <div className="absolute inset-2 rounded-full bg-white/70 backdrop-blur-md shadow-2xl border border-black/[0.03] z-0" />

      {/* SVG concentric circles + rotating text */}
      <svg
        className="absolute inset-0 w-full h-full z-10 pointer-events-none"
        viewBox="0 0 180 180"
      >
        {/* Invisible definitions */}
        <defs>
          <path id="textPath" d={textPathD} />
        </defs>

        {/* Scroll Progress Ring Background */}
        <circle
          cx={center}
          cy={center}
          r={progressRadius}
          className="stroke-black/[0.04] fill-none"
          strokeWidth="1.5"
        />

        {/* Active Scroll Progress Ring (Amber) */}
        <circle
          cx={center}
          cy={center}
          r={progressRadius}
          className="stroke-amber-600 fill-none transition-all duration-75 ease-out"
          strokeWidth="1.5"
          strokeDasharray={progressCircumference}
          strokeDashoffset={strokeDashoffset}
          transform={`rotate(-90 ${center} ${center})`}
          strokeLinecap="round"
        />

        {/* Rotating SVG Text Layer */}
        <g
          style={{
            transformOrigin: `${center}px ${center}px`,
            transform: `rotate(${textRotation}deg)`,
            willChange: "transform",
            transition: "none",
          }}
        >
          <text className="text-[7.2px] tracking-[0.2em] font-semibold uppercase fill-black/60 font-sans">
            <textPath href="#textPath" startOffset="0%">
              • Minindu Bimsara • Software Engineer • Portfolio 2026 • Minindu Bimsara • Software Engineer • Portfolio 2026 
            </textPath>
          </text>
        </g>
      </svg>

      {/* Center Image Container */}
      <div className="relative w-[130px] h-[130px] rounded-full overflow-hidden border border-black/10 z-20 shadow-inner">
        <div
          className="relative w-full h-full w-full h-full scale-[1.25] origin-center"
          style={{
            transform: `translateY(${imageTranslateY}px) scale(1.25)`,
            transition: "transform 0.1s ease-out",
            willChange: "transform",
          }}
        >
          <Image
            src={src}
            alt={alt}
            fill
            sizes="130px"
            className="object-cover object-top filter grayscale contrast-[1.05] brightness-[0.98]"
            priority
          />
        </div>
      </div>

      {/* Pulsing indicator dot indicating interactive element */}
      <div 
        className={`absolute bottom-2.5 right-2.5 w-2.5 h-2.5 rounded-full border border-white z-30 transition-all duration-300 ${
          isHovered ? "bg-amber-600 scale-125" : "bg-black/40"
        }`} 
      />
    </div>
  );
};

export default ScrollingHeroImage;
