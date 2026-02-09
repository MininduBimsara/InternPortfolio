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
    companyFull: "Member of Agility Innovation Group",
    period: "09/2025 – Present",
    description: [
      "Developing and maintaining the Sri Lanka Climate Action Platform (MRV System), a national-level system supporting Sri Lanka's Paris Agreement commitments (srilankamrvportal.gov.lk).",
      "Developed the Integrated Opportunity Management System (IOMS) using Vue.js 3 and Laravel 12 supporting real-time dashboards, RBAC, deployment workflows and automated email notifications.",
      "Leveraged Laravel scheduling and queues for efficient background processing and automated notifications.",
      "Participated in requirement analysis and development of the Disaster Complaint Management System for UNICEF Sri Lanka and the National Disaster Relief Services Centre (NDRSC), with multilingual support, GIS-based location mapping, and complaint tracking.",
    ],
  },
];

const ExperienceSection = () => {
  return (
    <section
      id="experience"
      className="py-20 sm:py-32 px-4 sm:px-6 bg-black relative overflow-hidden"
    >
      <div className="max-w-5xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="mb-12 sm:mb-20">
          <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl tracking-tight">
            EXPERIENCE
          </h2>
        </div>

        {/* Experience Cards */}
        <div className="space-y-6 sm:space-y-8">
          {experiences.map((exp, index) => (
            <div key={index} className="group relative">
              {/* Card */}
              <div className="relative p-4 sm:p-6 md:p-8 lg:p-10 transition-all duration-500 border-2 border-white/30 hover:border-white">
                {/* Header */}
                <div className="flex flex-col gap-4 sm:gap-6 mb-6">
                  <div>
                    <h3 className="text-2xl sm:text-3xl md:text-3xl lg:text-4xl tracking-tight mb-2">
                      {exp.title}
                    </h3>
                    <div className="flex flex-col sm:flex-row sm:flex-wrap items-start sm:items-center gap-2 sm:gap-4 text-white/70 text-sm">
                      <span className="flex items-center gap-2">
                        <Image
                          src="/GISSLOGO.png"
                          alt={`${exp.company} logo`}
                          width={32}
                          height={32}
                          className="object-contain w-6 h-6 sm:w-8 sm:h-8"
                        />

                        <span className="text-xs sm:text-sm">
                          {exp.company}
                        </span>
                      </span>
                      {exp.companyFull && (
                        <span className="text-xs opacity-60">
                          ({exp.companyFull})
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-2 px-3 sm:px-4 py-2 border border-white/30 w-fit">
                    <Calendar className="w-3 h-3 sm:w-4 sm:h-4" />
                    <span className="text-xs sm:text-sm">{exp.period}</span>
                  </div>
                </div>

                {/* Description */}
                <ul className="space-y-2 sm:space-y-3">
                  {exp.description.map((item, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2 sm:gap-3 text-white/70 text-xs sm:text-sm"
                    >
                      <span className="mt-2 w-1 h-1 sm:w-1.5 sm:h-1.5 flex-shrink-0 bg-white" />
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
