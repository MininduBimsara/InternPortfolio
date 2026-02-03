"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import Image from "next/image";

interface ScrollingHeroImageProps {
  src: string;
  alt: string;
}

const ScrollingHeroImage: React.FC<ScrollingHeroImageProps> = ({
  src,
  alt,
}) => {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [smoothProgress, setSmoothProgress] = useState(0);
  const [dimensions, setDimensions] = useState({
    windowWidth: 0,
    windowHeight: 0,
    initialSize: 0,
  });
  const [isMounted, setIsMounted] = useState(false);
  const animationRef = useRef<number | null>(null);
  const targetProgressRef = useRef(0);

  const calculateDimensions = useCallback(() => {
    if (typeof window === "undefined") return;

    const windowWidth = window.innerWidth;
    const windowHeight = window.innerHeight;
    const initialSize = Math.min(500, windowWidth * 0.4);

    setDimensions({ windowWidth, windowHeight, initialSize });
  }, []);

  // Smooth interpolation animation loop
  useEffect(() => {
    const animate = () => {
      setSmoothProgress((prev) => {
        const target = targetProgressRef.current;
        const diff = target - prev;
        // Smooth lerp with easing - smaller value = smoother but slower
        const smoothingFactor = 0.12;

        if (Math.abs(diff) < 0.001) {
          return target;
        }
        return prev + diff * smoothingFactor;
      });
      animationRef.current = requestAnimationFrame(animate);
    };

    animationRef.current = requestAnimationFrame(animate);

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, []);

  useEffect(() => {
    setIsMounted(true);
    calculateDimensions();

    const handleScroll = () => {
      const scrollY = window.scrollY;
      const heroHeight = window.innerHeight;

      // Start animating after scrolling 10% of hero section
      // Complete animation when reaching 60% of hero section
      const startScroll = heroHeight * 0.1;
      const endScroll = heroHeight * 0.6;

      let progress: number;
      if (scrollY < startScroll) {
        progress = 0;
      } else if (scrollY >= endScroll) {
        progress = 1;
      } else {
        progress = (scrollY - startScroll) / (endScroll - startScroll);
      }

      targetProgressRef.current = progress;
      setScrollProgress(progress);
    };

    const handleResize = () => {
      calculateDimensions();
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleResize);
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
    };
  }, [calculateDimensions]);

  // Don't render until mounted
  if (!isMounted || dimensions.windowWidth === 0) {
    return null;
  }

  // Don't render at all when at the top
  if (scrollProgress === 0 && smoothProgress < 0.01) {
    return null;
  }

  const { windowWidth, windowHeight, initialSize } = dimensions;

  // Use smooth progress for all calculations
  const progress = smoothProgress;

  // Animation values
  const finalSize = 44;

  // Position calculations - initial overlay on hero image
  const initialTop = windowHeight * 0.28;
  const initialRight = windowWidth * 0.06;

  // Final position in header
  const finalTop = 18;
  const finalLeft = 130;

  // Custom easing function - ease out quart for extra smoothness
  const easeOutQuart = (x: number): number => 1 - Math.pow(1 - x, 4);
  const easedProgress = easeOutQuart(progress);

  // Calculate current values
  const currentSize = initialSize - (initialSize - finalSize) * easedProgress;
  const currentTop = initialTop - (initialTop - finalTop) * easedProgress;

  // Calculate X position using transform for smoother animation
  const initialX = 0;
  const finalX = -(
    windowWidth -
    initialRight -
    finalLeft -
    initialSize +
    (initialSize - finalSize) * easedProgress
  );
  const currentX = initialX + (finalX - initialX) * easedProgress;

  // Border radius transition
  const borderRadius = 4 + (50 - 4) * easedProgress;

  // Opacity for smooth fade in
  const opacity = Math.min(1, progress * 5);

  // Shadow with smooth transition
  const shadowOpacity = 0.05 + 0.25 * easedProgress;
  const shadowBlur = 10 + 20 * easedProgress;

  return (
    <div
      className="fixed z-[100] overflow-hidden hidden lg:block"
      style={{
        width: `${currentSize}px`,
        height: `${currentSize}px`,
        top: `${currentTop}px`,
        right: `${initialRight}px`,
        transform: `translateX(${currentX}px)`,
        borderRadius: `${borderRadius}%`,
        boxShadow: `0 ${
          4 + 8 * easedProgress
        }px ${shadowBlur}px rgba(255, 255, 255, ${shadowOpacity})`,
        border:
          progress > 0.3
            ? `${1 + easedProgress}px solid rgba(255, 255, 255, ${
                0.1 + 0.15 * easedProgress
              })`
            : "none",
        opacity,
        willChange: "transform, width, height, top, border-radius",
        backfaceVisibility: "hidden",
        pointerEvents: "none",
      }}
    >
      <Image
        src={src}
        alt={alt}
        fill
        className="object-cover"
        priority
        sizes="(max-width: 768px) 40vw, 500px"
      />
    </div>
  );
};

export default ScrollingHeroImage;
