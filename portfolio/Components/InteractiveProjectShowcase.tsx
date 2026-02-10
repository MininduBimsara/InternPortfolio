// src/components/InteractiveProjectShowcase.tsx
"use client";

import { useState } from "react";
import { useEffect } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, ExternalLink, Github } from "lucide-react";

// 1. Define the TypeScript type for a single project
export type Project = {
  id: number;
  title: string;
  category: string;
  year: string;
  image: string; // URL or path to the project image
  description: string;
  techStack: string[];
  liveLink?: string; // Optional live project link
  repoLink?: string; // Optional repository link
};

// 2. Define the props for our component
interface InteractiveProjectShowcaseProps {
  projects: Project[];
}

const InteractiveProjectShowcase = ({
  projects,
}: InteractiveProjectShowcaseProps) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const handlePrev = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? projects.length - 1 : prevIndex - 1,
    );
  };

  const handleNext = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === projects.length - 1 ? 0 : prevIndex + 1,
    );
  };

  // Auto-advance like a carousel, pauses on hover/focus
  useEffect(() => {
    if (isPaused || projects.length <= 1) return;
    const id = setInterval(() => {
      setCurrentIndex((prevIndex) =>
        prevIndex === projects.length - 1 ? 0 : prevIndex + 1,
      );
    }, 6000); // advance every 6s (increased from 5s for better UX)
    return () => clearInterval(id);
  }, [isPaused, projects.length]);

  if (!projects || projects.length === 0) {
    return (
      <section id="work" className="py-16 sm:py-24 md:py-32 px-4 sm:px-6">
        <p>No projects to display.</p>
      </section>
    );
  }

  const currentProject = projects[currentIndex];

  return (
    <section
      id="work"
      className="py-16 sm:py-24 md:py-32 px-4 sm:px-6 border-t border-white/10"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
    >
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-light mb-10 sm:mb-14 md:mb-16 tracking-tight">
          SELECTED PROJECTS
        </h2>

        <div className="grid lg:grid-cols-2 gap-8 sm:gap-10 lg:gap-16 items-start lg:items-center pb-16 sm:pb-20 lg:pb-0">
          {/* Left Side: Project Image */}
          <div className="relative w-full aspect-[16/9] animate-fade-in order-2 lg:order-1">
            <Image
              key={currentProject.id}
              src={currentProject.image}
              alt={currentProject.title}
              fill
              className="object-cover rounded-sm"
              priority={currentIndex === 0}
              loading={currentIndex === 0 ? "eager" : "lazy"}
              quality={85}
              sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 50vw"
            />
            <div className="absolute inset-0 bg-black/30"></div>
          </div>

          {/* Right Side: Project Details */}
          <div className="relative order-1 lg:order-2">
            <div
              key={currentProject.id}
              className="animate-fade-in space-y-5 sm:space-y-6 lg:space-y-8"
            >
              <div>
                <p className="text-sm sm:text-base text-white/50 mb-2">
                  {currentProject.category} • {currentProject.year}
                </p>
                <h3 className="text-3xl sm:text-4xl md:text-5xl font-light tracking-tight leading-tight">
                  {currentProject.title}
                </h3>
              </div>

              <p className="text-sm sm:text-base md:text-lg text-white/70 leading-relaxed">
                {currentProject.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {currentProject.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="bg-white/10 text-white/80 px-3 py-1.5 text-xs sm:text-sm rounded-full"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 pt-2 sm:pt-4">
                {currentProject.liveLink && (
                  <a
                    href={currentProject.liveLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-6 h-12 border border-white/30 hover:border-white hover:scale-105 hover:shadow-[0_0_15px_rgba(255,255,255,0.3)] transition-all duration-200 text-sm tracking-wider whitespace-nowrap touch-manipulation"
                  >
                    <ExternalLink className="w-4 h-4" /> LIVE DEMO
                  </a>
                )}
                {currentProject.repoLink && (
                  <a
                    href={currentProject.repoLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-12 h-12 border border-white/30 flex items-center justify-center hover:border-white hover:scale-110 hover:shadow-[0_0_15px_rgba(255,255,255,0.3)] transition-all duration-200 touch-manipulation"
                  >
                    <Github className="w-5 h-5" />
                  </a>
                )}
              </div>
            </div>

            {/* Carousel Controls */}
            <div className="flex items-center justify-center sm:justify-start lg:justify-end gap-3 mt-8 sm:mt-10 lg:absolute lg:-bottom-16 lg:right-0">
              <button
                onClick={handlePrev}
                className="w-12 h-12 border border-white/30 flex items-center justify-center hover:border-white hover:scale-110 hover:shadow-[0_0_15px_rgba(255,255,255,0.3)] transition-all duration-200 touch-manipulation active:scale-95"
                aria-label="Previous Project"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
              <button
                onClick={handleNext}
                className="w-12 h-12 border border-white/30 flex items-center justify-center hover:border-white hover:scale-110 hover:shadow-[0_0_15px_rgba(255,255,255,0.3)] transition-all duration-200 touch-manipulation active:scale-95"
                aria-label="Next Project"
              >
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default InteractiveProjectShowcase;
