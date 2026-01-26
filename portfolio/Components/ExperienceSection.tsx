"use client";

import React from "react";
import { Briefcase, Calendar } from "lucide-react";
import Image from "next/image";

interface Experience {
  title: string;
  company: string;
  companyFull?: string;
  period: string;
  description: string[];
}

const experiences: Experience[] = [
  {
    title: "Software Engineer Intern",
    company: "GIS Solutions (Pvt) Ltd",
    companyFull: "Member of Just In Time Group",
    period: "09/2025 – Present",
    description: [
      "Joining the team at Sri Lanka's official Esri distributor to develop solutions using Geographic Information Systems (GIS) technologies.",
      "Contributing to enterprise-level software projects involved in geospatial data processing and visualization.",
      "Collaborating with cross-functional teams to deliver scalable software solutions for organizational clients.",
    ],
  },
];

const ExperienceSection = () => {
  return (
    <section
      id="experience"
      className="py-32 px-6 bg-black relative overflow-hidden"
    >
      <div className="max-w-5xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="mb-20">
          <h2 className="text-6xl md:text-7xl tracking-tight">EXPERIENCE</h2>
        </div>

        {/* Experience Cards */}
        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <div key={index} className="group relative">
              {/* Card */}
              <div className="relative p-8 md:p-10 transition-all duration-500 border-2 border-white/30 hover:border-white">
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-6">
                  <div>
                    <h3 className="text-3xl md:text-4xl tracking-tight mb-2">
                      {exp.title}
                    </h3>
                    <div className="flex flex-wrap items-center gap-4 text-white/70">
                      <span className="flex items-center gap-2">
                        <Image
                          src="/GISSLOGO.png"
                          alt={`${exp.company} logo`}
                          width={40}
                          height={40}
                          className="object-contain"
                        />

                        <span>{exp.company}</span>
                      </span>
                      {exp.companyFull && (
                        <span className="text-sm opacity-60">
                          ({exp.companyFull})
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-2 px-4 py-2 border border-white/30">
                    <Calendar className="w-4 h-4" />
                    <span className="text-sm">{exp.period}</span>
                  </div>
                </div>

                {/* Description */}
                <ul className="space-y-3">
                  {exp.description.map((item, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-3 text-white/70"
                    >
                      <span className="mt-2 w-1.5 h-1.5 flex-shrink-0 bg-white" />
                      <span className="leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
