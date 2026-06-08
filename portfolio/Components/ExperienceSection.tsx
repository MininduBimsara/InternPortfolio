"use client";

import React from "react";
import { Calendar, Building2, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { Bebas_Neue } from "next/font/google";

const bebasNeue = Bebas_Neue({ weight: "400", subsets: ["latin"] });

interface Experience {
  title: string;
  company: string;
  companyFull?: string;
  period: string;
  periodStatus?: string;
  description: string[];
  tags: string[];
}

const experiences: Experience[] = [
  {
    title: "Software Engineer Intern",
    company: "GIS Solutions (Pvt) Ltd",
    companyFull: "Member of Agility Innovation Group",
    period: "Sep 2025 – Present",
    periodStatus: "Active",
    tags: ["Vue.js 3", "Laravel 12", "PHP", "MySQL", "GIS", "RBAC"],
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
      className="py-20 sm:py-32 px-4 sm:px-6 bg-[#f8f7f4] relative overflow-hidden border-t border-black/10"
    >

      <div className="max-w-5xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="mb-12 sm:mb-16">
          <div className="flex items-center gap-4 mb-4">
            <span className="w-8 h-[1.5px] bg-amber-600" />
            <span className="text-[10px] sm:text-xs tracking-[0.25em] font-semibold uppercase text-black/50">
              Work History
            </span>
          </div>
          <h2 className={`${bebasNeue.className} text-5xl sm:text-6xl md:text-7xl lg:text-8xl tracking-tight text-black`}>
            EXPERIENCE
          </h2>
        </div>

        {/* Experience Cards */}
        <div className="space-y-6 sm:space-y-8">
          {experiences.map((exp, index) => (
            <div key={index} className="group bg-white border border-black/8 hover:border-black/20 hover:shadow-[0_16px_60px_rgba(0,0,0,0.08)] transition-all duration-400 overflow-hidden">

              {/* Card Header */}
              <div className="flex items-stretch border-b border-black/8">
                {/* Amber left accent */}
                <div className="w-1 bg-gradient-to-b from-amber-600 to-amber-400 flex-shrink-0" />

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 px-5 sm:px-7 py-4 sm:py-5 flex-1">
                  {/* Company Info */}
                  <div className="flex items-center gap-4">
                    <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-[#f8f7f4] border border-black/8 flex items-center justify-center flex-shrink-0 p-1.5 shadow-sm group-hover:scale-105 transition-transform duration-300">
                      <Image
                        src="/GISSLOGO.png"
                        alt={exp.company}
                        width={40}
                        height={40}
                        className="object-contain w-full h-full"
                      />
                    </div>
                    <div>
                      <p className="text-sm sm:text-base font-semibold text-black leading-tight">{exp.company}</p>
                      {exp.companyFull && (
                        <p className="text-[10px] sm:text-xs text-black/40 mt-0.5 font-medium">{exp.companyFull}</p>
                      )}
                    </div>
                  </div>

                  {/* Period + Status */}
                  <div className="flex items-center gap-3 flex-wrap">
                    {exp.periodStatus && (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[10px] sm:text-xs font-bold tracking-wide uppercase">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                        {exp.periodStatus}
                      </span>
                    )}
                    <div className="flex items-center gap-1.5 text-[10px] sm:text-xs text-black/45 font-medium">
                      <Calendar className="w-3 h-3" />
                      {exp.period}
                    </div>
                  </div>
                </div>
              </div>

              {/* Card Body */}
              <div className="px-5 sm:px-7 py-5 sm:py-6">
                <h3 className="text-xl sm:text-2xl md:text-3xl font-light tracking-tight text-black mb-3">
                  {exp.title}
                </h3>

                {/* Tech tags */}
                <div className="flex flex-wrap gap-2 mb-5">
                  {exp.tags.map((tag) => (
                    <span key={tag} className="px-2.5 py-1 text-[10px] sm:text-xs font-medium text-black/60 bg-[#f0ede8] border border-black/8 tracking-wide rounded-full">
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Description list */}
                <ul className="space-y-3">
                  {exp.description.map((item, i) => (
                    <li key={i} className="flex items-start gap-3 text-xs sm:text-sm text-black/60 leading-relaxed group/item">
                      <span className="mt-[5px] w-1 h-1 sm:w-1.5 sm:h-1.5 flex-shrink-0 rounded-full bg-amber-600 group-hover/item:scale-125 transition-transform" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Card Footer */}
              <div className="px-5 sm:px-7 pb-4 sm:pb-5 flex items-center justify-between border-t border-black/5 pt-4">
                <div className="flex items-center gap-1.5 text-[10px] sm:text-xs text-black/35">
                  <Building2 className="w-3 h-3" />
                  <span>Full-time · On-site</span>
                </div>
                <a
                  href="https://gissolutions.lk"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[10px] sm:text-xs font-semibold tracking-widest uppercase text-black/40 hover:text-amber-700 transition-colors"
                >
                  Company Website <ArrowUpRight className="w-3 h-3" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
