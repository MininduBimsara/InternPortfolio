// src/components/InteractiveProjectShowcase.tsx
"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, ExternalLink, Github } from "lucide-react";
import { Bebas_Neue } from "next/font/google";

const bebasNeue = Bebas_Neue({ weight: "400", subsets: ["latin"] });

export type Project = {
  id: number;
  title: string;
  category: string;
  year: string;
  image: string;
  description: string;
  techStack: string[];
  liveLink?: string;
  repoLink?: string;
};

interface InteractiveProjectShowcaseProps {
  projects: Project[];
}

const InteractiveProjectShowcase = ({ projects }: InteractiveProjectShowcaseProps) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const handlePrev = () =>
    setCurrentIndex((prev) => (prev === 0 ? projects.length - 1 : prev - 1));

  const handleNext = () =>
    setCurrentIndex((prev) => (prev === projects.length - 1 ? 0 : prev + 1));

  useEffect(() => {
    if (isPaused || projects.length <= 1) return;
    const id = setInterval(() => {
      setCurrentIndex((prev) => (prev === projects.length - 1 ? 0 : prev + 1));
    }, 6000);
    return () => clearInterval(id);
  }, [isPaused, projects.length]);

  if (!projects || projects.length === 0) {
    return (
      <section id="work" className="py-16 sm:py-24 px-4 sm:px-6 bg-[#f8f7f4]">
        <p>No projects to display.</p>
      </section>
    );
  }

  const currentProject = projects[currentIndex];

  return (
    <section
      id="work"
      className="py-16 sm:py-24 md:py-32 px-4 sm:px-6 border-t border-black/10 bg-[#f0ede8] relative overflow-hidden"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
    >

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="mb-10 sm:mb-14 md:mb-16">
          <div className="flex items-center gap-4 mb-4">
            <span className="w-8 h-[1.5px] bg-amber-600" />
            <span className="text-[10px] sm:text-xs tracking-[0.25em] font-semibold uppercase text-black/50">
              Featured Work
            </span>
          </div>
          <h2 className={`${bebasNeue.className} text-5xl sm:text-6xl md:text-7xl lg:text-8xl tracking-tight text-black`}>
            SELECTED PROJECTS
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 sm:gap-10 lg:gap-16 items-start lg:items-center pb-16 sm:pb-20 lg:pb-0">
          {/* Project Image */}
          <div className="relative w-full aspect-[16/9] animate-fade-in order-2 lg:order-1 overflow-hidden">
            <Image
              key={currentProject.id}
              src={currentProject.image}
              alt={currentProject.title}
              fill
              className="object-cover"
              priority={currentIndex === 0}
              loading={currentIndex === 0 ? "eager" : "lazy"}
              quality={85}
              sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 50vw"
            />
            {/* Subtle overlay */}
            <div className="absolute inset-0 bg-black/10" />
            {/* Project counter badge */}
            <div className="absolute top-3 left-3 px-3 py-1 bg-white/90 border border-black/10 text-xs font-semibold tracking-widest uppercase text-black">
              {String(currentIndex + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
            </div>
          </div>

          {/* Project Details */}
          <div className="relative order-1 lg:order-2">
            <div key={currentProject.id} className="animate-fade-in space-y-5 sm:space-y-6 lg:space-y-7">
              <div>
                <p className="text-xs sm:text-sm text-black/45 mb-2 tracking-widest uppercase">
                  {currentProject.category} · {currentProject.year}
                </p>
                <h3 className="text-3xl sm:text-4xl md:text-5xl font-light tracking-tight leading-tight text-black">
                  {currentProject.title}
                </h3>
              </div>

              <div className="w-12 h-[1.5px] bg-black/30" />

              <p className="text-sm sm:text-base text-black/65 leading-relaxed">
                {currentProject.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {currentProject.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="border border-black/20 bg-white/60 text-black/70 px-3 py-1 text-xs sm:text-[11px] tracking-wide rounded-full hover:border-black hover:text-black transition-colors"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 pt-2">
                {currentProject.liveLink && (
                  <a
                    href={currentProject.liveLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-6 h-12 border border-black/30 bg-black text-white hover:bg-transparent hover:text-black transition-all duration-300 text-xs sm:text-sm tracking-widest uppercase"
                  >
                    <ExternalLink className="w-4 h-4" /> Live Demo
                  </a>
                )}
                {currentProject.repoLink && (
                  <a
                    href={currentProject.repoLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-12 h-12 border border-black/20 flex items-center justify-center hover:border-black hover:bg-black hover:text-white transition-all duration-300 text-black"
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
                className="w-12 h-12 border border-black/20 flex items-center justify-center hover:border-black hover:bg-black hover:text-white transition-all duration-300 text-black active:scale-95"
                aria-label="Previous Project"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
              <button
                onClick={handleNext}
                className="w-12 h-12 border border-black/20 flex items-center justify-center hover:border-black hover:bg-black hover:text-white transition-all duration-300 text-black active:scale-95"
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
