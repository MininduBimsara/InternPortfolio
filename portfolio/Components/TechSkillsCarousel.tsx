"use client";

import React from "react";
import TechIcon from "./TechIcon";
import "../app/animations.css";

const techSkills: string[] = [
  "JavaScript",
  "TypeScript",
  "Java",
  "React",
  "Node.js",
  "Express.js",
  "Spring Boot",
  "Tailwind CSS",
  "MongoDB",
  "MySQL",
  "Docker",
  "Git",
  "AWS",
  "Azure",
  "Figma",
  "PHP",
  "HTML5",
  "CSS3",
  "Redux",
  "Nextjs",
  "Framer",
  "RabbitMQ",
  "PayPal",
  "Laravel",
  "Nestjs",
  "Vuejs",
  "Postman",
  "Supabase",
  "Vercel",
  "GitHub",
];

const TechSkillsCarousel = () => {
  const extendedSkills = [...techSkills, ...techSkills];

  return (
    <section className="py-12 sm:py-16 md:py-24 px-4 sm:px-6 border-t border-b border-white/10 bg-black overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-center text-base sm:text-lg md:text-xl font-light tracking-widest text-white/50 uppercase mb-6 sm:mb-8 md:mb-12">
          Technologies I Work With
        </h2>

        <div
          className="relative w-full overflow-hidden"
          style={{
            maskImage:
              "linear-gradient(to right, transparent, white 10%, white 90%, transparent)",
          }}
        >
          {/* Seamless loop: list is doubled, animation shifts by half */}
          <div className="flex w-max animate-scroll-loop">
            {extendedSkills.map((skillName, index) => (
              <div
                key={index}
                className="flex-shrink-0 w-28 sm:w-36 md:w-44 lg:w-48 flex flex-col items-center justify-center p-3 sm:p-4 md:p-6 group"
              >
                <TechIcon
                  name={skillName}
                  className="w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 transition-transform duration-300 group-hover:scale-110"
                />
                <span className="mt-2 sm:mt-3 text-xs sm:text-sm text-white/60 transition-colors duration-300 group-hover:text-white text-center">
                  {skillName}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TechSkillsCarousel;
