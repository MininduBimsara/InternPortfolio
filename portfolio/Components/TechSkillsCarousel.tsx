"use client";

import React from "react";
import TechIcon from "./TechIcon";
import "../app/animations.css";

const techSkills: string[] = [
  "JavaScript", "TypeScript", "Java", "React", "Node.js", "Express.js",
  "Spring Boot", "Tailwind CSS", "MongoDB", "MySQL", "Docker", "Git",
  "AWS", "Azure", "Figma", "PHP", "HTML5", "CSS3", "Redux", "Nextjs",
  "Framer", "RabbitMQ", "PayPal", "Laravel", "Nestjs", "Vuejs",
  "Postman", "Supabase", "Vercel", "GitHub",
  "C", "Python", "Bootstrap", "PostgreSQL", "Bitbucket", "Jira", "ArcGIS",
  "FastAPI", "LangChain", "LangGraph", "TensorFlow", "Gemini", "Alibaba Cloud",
];

const TechSkillsCarousel = () => {
  const extendedSkills = [...techSkills, ...techSkills];

  return (
    <section className="py-14 sm:py-20 md:py-24 px-4 sm:px-6 border-t border-b border-black/10 bg-[#f0ede8] overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center gap-4 mb-8 sm:mb-12">
          <span className="w-8 h-[1.5px] bg-amber-600" />
          <h2 className="text-[10px] sm:text-xs tracking-[0.25em] font-semibold uppercase text-black/50">
            Technologies I Work With
          </h2>
        </div>

        <div
          className="relative w-full overflow-hidden"
          style={{
            maskImage: "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
          }}
        >
          <div className="flex w-max animate-scroll-loop">
            {extendedSkills.map((skillName, index) => (
              <div
                key={index}
                className="flex-shrink-0 w-28 sm:w-36 md:w-40 flex flex-col items-center justify-center p-3 sm:p-4 md:p-5 group"
              >
                <TechIcon
                  name={skillName}
                  className="w-9 h-9 sm:w-11 sm:h-11 md:w-12 md:h-12 transition-transform duration-300 group-hover:scale-110 text-black group-hover:text-amber-600"
                />
                <span className="mt-2 sm:mt-3 text-[10px] sm:text-xs text-black/50 transition-colors duration-300 group-hover:text-black text-center tracking-wide">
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
