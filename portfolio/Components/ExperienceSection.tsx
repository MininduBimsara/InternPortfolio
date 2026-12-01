// src/components/ExperienceSection.tsx
"use client";

import React, { useState } from "react";
import { Calendar, Building2, ArrowUpRight, Check } from "lucide-react";
import Image from "next/image";
import { bebasNeue } from "@/app/fonts";

interface InternshipPhase {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  achievements: string[];
  techUsed: string[];
  metrics: { value: string; label: string };
}

interface CurrentExperience {
  role: string;
  company: string;
  employmentType: string;
  period: string;
  location: string;
  logo: string;
  logoAlt: string;
  highlights: string[];
}

const currentExperiences: CurrentExperience[] = [
  {
    role: "Associate Software Engineer",
    company: "SENYX Software",
    employmentType: "Part-time",
    period: "Sep 2026 – Present",
    location: "Colombo, Western Province, Sri Lanka · Remote",
    logo: "/senyx-software-logo.png",
    logoAlt: "SENYX Software logo",
    highlights: [
      "Contribute to Flutter mobile applications across development, QA, automation testing with Playwright, and Play Store deployment.",
      "Develop websites alongside mobile applications.",
      "Built a stock management system and trained an intern as part of this work."
    ]
  },
  {
    role: "Co-Founder & AI Research Engineer",
    company: "Zynaptrix",
    employmentType: "Self-employed",
    period: "Mar 2026 – Present",
    location: "Kelaniya, Western Province, Sri Lanka · Remote",
    logo: "/zynaptrix-logo.png",
    logoAlt: "Zynaptrix logo",
    highlights: [
      "Co-founded a research company and helped establish its research work.",
      "Presented research in Melbourne and contributed to flood-response research.",
      "Continue contributing to research at the company."
    ]
  }
];

const internshipPhases: InternshipPhase[] = [
  {
    id: 1,
    title: "Architecture & Code Refactoring",
    subtitle: "Large-Scale Codebase Re-Engineering",
    description: "Successfully transformed a legacy codebase by modularizing bloated files into reusable structures, ensuring zero regression and boosting team development velocity.",
    achievements: [
      "Transformed a 40,000+ line monolithic Vue.js file into a clean modular architecture consisting of 30+ files, composables, and reusable components.",
      "Established strict code style guidelines and component folder structures for modern Vue.js development.",
      "Collaborated with senior engineers to conduct regression testing, verifying code integrity."
    ],
    techUsed: ["Vue.js 3", "Inertia.js", "JavaScript", "Vite", "ESLint"],
    metrics: { value: "40K+", label: "Lines Refactored" }
  },
  {
    id: 2,
    title: "Performance & Backend Engineering",
    subtitle: "System Speed & Query Optimization",
    description: "Identified database bottlenecks and applied modern backend optimization techniques to significantly improve server response times for the MRV system.",
    achievements: [
      "Applied database indexing, query eager loading, and query caching across complex Laravel controllers.",
      "Optimized static asset delivery and implemented image compression algorithms.",
      "Reduced average API response latencies for environmental data query sectors."
    ],
    techUsed: ["Laravel 12", "PHP", "MySQL", "Redis", "Database Indexing"],
    metrics: { value: "35%", label: "Latency Reduction" }
  },
  {
    id: 3,
    title: "Public Sector Delivery & Training",
    subtitle: "Government Agency Integrations",
    description: "Co-conducted on-site user training sessions and stakeholder presentations for various ministries and national departments in Sri Lanka.",
    achievements: [
      "Delivered functional walkthroughs to officials from the Climate Change Secretariat and Department of Forests.",
      "Contributed to writing Software Requirement Specifications (SRS) and technical user guides.",
      "Assisted in gathering client requirements and translating them into technical tickets."
    ],
    techUsed: ["Technical Writing", "SRS", "Stakeholder Demos", "Leaflet GIS"],
    metrics: { value: "200+", label: "Officials Trained" }
  },
  {
    id: 4,
    title: "Full-Stack Feature Integration",
    subtitle: "End-to-End Application Deliveries",
    description: "Completed more than 45 distinct tickets spanning frontend components, backend controllers, automated cron jobs, and database migrations.",
    achievements: [
      "Designed and deployed role-based access control (RBAC) features for administrators and organizations.",
      "Configured scheduled server tasks (cron jobs) to automate PDF generation and email reporting.",
      "Developed fully responsive GIS-based incident mapping web modules."
    ],
    techUsed: ["React Native", "Next.js", "Node.js", "MongoDB", "RBAC"],
    metrics: { value: "45+", label: "Tickets Completed" }
  },
  {
    id: 5,
    title: "Geo AI & Advanced Systems",
    subtitle: "US Government-Partnered Initiative",
    description: "Participated in an advanced training program focusing on machine learning in geospatial applications and disaster response models.",
    achievements: [
      "Completed hands-on modules in deep learning and image analysis for disaster resilience.",
      "Explored ArcGIS Survey123 Connect integration with TensorFlow Lite for mobile object detection.",
      "Researched satellite imagery segmentation models for automated forest cover mapping."
    ],
    techUsed: ["TensorFlow Lite", "ArcGIS Developer SDK", "Python", "Deep Learning"],
    metrics: { value: "Geo AI", label: "Certification" }
  }
];

const ExperienceSection = () => {
  const [activePhaseIndex, setActivePhaseIndex] = useState(0);
  const activePhase = internshipPhases[activePhaseIndex];

  return (
    <section
      id="experience"
      className="py-20 sm:py-32 px-4 sm:px-6 bg-[#f8f7f4] relative overflow-hidden border-t border-black/10"
    >
      <div className="max-w-6xl mx-auto relative z-10">
        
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

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          {currentExperiences.map((experience) => (
            <article
              key={experience.company}
              className="border border-black/8 bg-white p-5 sm:p-6 hover:border-black/15 transition-all duration-300"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-[#f8f7f4] border border-black/8 flex items-center justify-center flex-shrink-0">
                  <Image
                    src={experience.logo}
                    alt={experience.logoAlt}
                    width={48}
                    height={48}
                    className="object-contain"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-base sm:text-lg font-bold text-black leading-tight">
                      {experience.role}
                    </h3>
                    <span className="inline-flex px-2 py-0.5 text-[10px] font-semibold bg-emerald-50 border border-emerald-200 text-emerald-700 whitespace-nowrap">
                      Present
                    </span>
                  </div>
                  <p className="text-sm text-black/70 mt-0.5">
                    {experience.company} · {experience.employmentType}
                  </p>
                  <div className="mt-2 space-y-1 text-xs text-black/45">
                    <p className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 flex-shrink-0" />
                      {experience.period}
                    </p>
                    <p className="flex items-center gap-1.5">
                      <Building2 className="w-3.5 h-3.5 flex-shrink-0" />
                      {experience.location}
                    </p>
                  </div>
                </div>
              </div>
              <ul className="mt-5 space-y-2 border-t border-black/5 pt-4">
                {experience.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="flex items-start gap-2.5 text-xs sm:text-sm text-black/65 leading-relaxed"
                  >
                    <Check className="w-3.5 h-3.5 mt-0.5 text-amber-700 flex-shrink-0" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        {/* Company Overview Bar */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border border-black/8 bg-white p-5 sm:p-6 mb-8 hover:border-black/15 transition-all duration-300">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-[#f8f7f4] border border-black/8 flex items-center justify-center p-1.5 shadow-sm">
              <Image
                src="/GISSLOGO.png"
                alt="GIS Solutions"
                width={40}
                height={40}
                className="object-contain"
              />
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h3 className="text-base sm:text-lg font-bold text-black leading-tight">GIS Solutions (Pvt) Ltd</h3>
                {/* <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[9px] font-bold tracking-wider uppercase bg-emerald-50 border border-emerald-200 text-emerald-700">
                  <span className="w-1 h-1 rounded-full bg-emerald-500 animate-pulse" />
                  Active
                </span> */}
              </div>
              <p className="text-xs text-black/45 mt-0.5 font-light">Member of Agility Innovation Group · Software Engineer Intern (Completed, Extended Period)</p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-3 sm:gap-4 self-stretch sm:self-auto justify-between sm:justify-end border-t sm:border-t-0 border-black/5 pt-3 sm:pt-0">
            <div className="text-xs text-black/45 flex items-center gap-1.5 flex-wrap">
              <span className="flex items-center gap-1"><Building2 className="w-3.5 h-3.5" /> Colombo, LK (On-site)</span>
              <span className="hidden sm:inline text-black/20">•</span>
              <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5 text-amber-600" /> Sep 2025 – Jul 2026</span>
            </div>
            <a
              href="https://gislk.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-semibold uppercase text-black/50 hover:text-amber-700 transition-colors"
            >
              Website <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Interactive Split Timeline */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 items-stretch">
          
          {/* Left: Phase Navigation Index */}
          <div className="lg:col-span-5 flex flex-col justify-between h-full relative gap-3">
            {/* Vertical timeline connecting line */}
            <div className="absolute left-[17px] top-6 bottom-6 w-[1px] bg-black/10 hidden sm:block" />

            {internshipPhases.map((phase, idx) => {
              const isActive = idx === activePhaseIndex;
              return (
                <button
                  key={phase.id}
                  onClick={() => setActivePhaseIndex(idx)}
                  onMouseEnter={() => setActivePhaseIndex(idx)}
                  className="w-full text-left flex items-center gap-4 p-4 border border-black/5 bg-white/70 hover:bg-white hover:border-black/15 transition-all duration-200 focus:outline-none relative group flex-1"
                >
                  {/* Timeline bullet dot */}
                  <div className="flex-shrink-0 w-8 h-8 rounded-full border border-black/10 bg-[#f8f7f4] flex items-center justify-center z-10 transition-colors duration-300 group-hover:border-amber-600 group-hover:bg-amber-600/5">
                    {isActive ? (
                      <span className="w-2.5 h-2.5 rounded-full bg-amber-600 animate-scale-up" />
                    ) : (
                      <span className="text-[10px] text-black/40 font-semibold flex items-center justify-center leading-none">{idx + 1}</span>
                    )}
                  </div>
                  
                  {/* Text */}
                  <div className="min-w-0 flex-1 self-center">
                    <h4 className={`text-sm sm:text-base font-medium leading-snug transition-colors ${isActive ? "text-amber-700 font-semibold" : "text-black/70 group-hover:text-black"}`}>
                      {phase.title}
                    </h4>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right: Phase Details Box */}
          <div className="lg:col-span-7 bg-white border border-black/8 p-6 sm:p-8 hover:shadow-[0_12px_40px_rgba(0,0,0,0.05)] transition-all duration-400">
            <div className="flex items-start justify-between gap-4 border-b border-black/5 pb-5 mb-5">
              <div>
                <span className="text-[10px] font-bold tracking-widest text-amber-700 uppercase block">Milestone {activePhase.id} of {internshipPhases.length}</span>
                <h3 className="text-xl sm:text-2xl font-light tracking-tight text-black mt-1">{activePhase.title}</h3>
                <p className="text-xs text-black/40 font-medium mt-0.5">{activePhase.subtitle}</p>
              </div>

              {/* Phase KPI Metric */}
              <div className="bg-[#f0ede8]/40 border border-black/5 p-3 text-center min-w-[100px]">
                <span className={`${bebasNeue.className} text-2xl sm:text-3xl text-black block leading-none`}>
                  {activePhase.metrics.value}
                </span>
                <span className="text-[9px] tracking-widest uppercase text-black/45 font-bold mt-1 block">
                  {activePhase.metrics.label}
                </span>
              </div>
            </div>

            <div className="space-y-6">
              <p className="text-xs sm:text-sm text-black/60 leading-relaxed font-light">
                {activePhase.description}
              </p>

              {/* Achievements details checklist */}
              <div className="space-y-3">
                <span className="text-[10px] font-bold tracking-widest text-black/30 uppercase block">Key Focuses & Outputs</span>
                <ul className="space-y-3">
                  {activePhase.achievements.map((ach, i) => (
                    <li key={i} className="flex items-start gap-3 text-xs sm:text-sm text-black/75 leading-relaxed">
                      <span className="mt-[4px] w-4 h-4 rounded-full bg-amber-50 border border-amber-200 text-amber-700 flex items-center justify-center flex-shrink-0">
                        <Check className="w-2.5 h-2.5" />
                      </span>
                      <span>{ach}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Technologies Highlight */}
              <div className="space-y-2.5 pt-4 border-t border-black/5">
                <span className="text-[10px] font-bold tracking-widest text-black/30 uppercase block">Technologies & Tools Utilized</span>
                <div className="flex flex-wrap gap-1.5">
                  {activePhase.techUsed.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 text-[10px] sm:text-[11px] font-medium text-black/65 bg-[#f0ede8] border border-black/5 rounded cursor-default"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default ExperienceSection;
