"use client";

import React from "react";
import { Calendar, Building2, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { bebasNeue } from "@/app/fonts";

interface TechCategory {
  name: string;
  items: string[];
}

interface Experience {
  title: string;
  company: string;
  companyFull?: string;
  period: string;
  periodStatus?: string;
  description: string[];
  tags: string[];
  categories?: TechCategory[];
  metrics?: { value: string; label: string }[];
  websiteUrl: string;
}

const experiences: Experience[] = [
  {
    title: "Software Engineer Intern",
    company: "GIS Solutions (Pvt) Ltd",
    companyFull: "Member of Agility Innovation Group · On-site, Colombo",
    period: "Sep 2025 – Present",
    periodStatus: "Active",
    tags: [
      "Vue.js 3",
      "Laravel 12",
      "PHP",
      "MySQL",
      "Next.js",
      "React Native",
      "Node.js",
      "MongoDB",
      "Inertia.js",
      "RBAC"
    ],
    categories: [
      {
        name: "Core Tech Stack",
        items: [
          "Vue.js 3",
          "Laravel 12",
          "PHP",
          "MySQL",
          "Next.js",
          "React Native",
          "Node.js",
          "MongoDB",
          "Inertia.js",
          "RBAC"
        ]
      },
      {
        name: "DevOps & Deployment",
        items: [
          "Vercel",
          "LankaCom cPanel",
          "Bitbucket",
          "CI/CD Pipelines (Bitbucket Pipelines — self-learning)",
          "cron jobs",
          "PHP server configuration"
        ]
      },
      {
        name: "GIS & Mapping",
        items: [
          "ArcGIS Online",
          "ArcGIS Developer SDK",
          "ArcGIS Survey123",
          "Survey123 Connect",
          "ArcGIS StoryMaps",
          "ArcGIS Survey123 Connect with TensorFlow Lite (object detection exploration)"
        ]
      }
    ],
    description: [
      "Large-scale refactor: Transformed a 40,000+ line monolithic Vue.js file into a clean modular architecture (30+ files, composables, reusable components) — zero regression.",
      "Performance engineering: Applied query optimization, eager loading, caching, database indexing, and image optimization across the MRV system, yielding measurable response time improvements.",
      "Government training delivery: Co-conducted on-site user training at the Ministry of Environment for officials from the Climate Change Secretariat, Dept. of Forests, Dept. of Census & Statistics, and more.",
      "45+ distinct tasks spanning full-stack development, GIS integration, QA, technical documentation, SRS writing, and client-facing presentations across government, NGO, and private sector projects.",
      "Geo AI training: Participated in a U.S. Government-partnered Geo AI for Disaster Resilience programme covering deep learning, image analysis, and ML in geospatial contexts."
    ],
    metrics: [
      { value: "45+", label: "Distinct Tasks" },
      { value: "6", label: "Key Projects" },
      { value: "200+", label: "Live Webinar Attendees" },
      { value: "13+", label: "Technologies" }
    ],
    websiteUrl: "https://gislk.com/"
  }
];

const ExperienceSection = () => {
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

        {/* Experience Cards */}
        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <div
              key={index}
              className="group bg-white border border-black/8 hover:border-black/20 hover:shadow-[0_16px_60px_rgba(0,0,0,0.08)] transition-all duration-400 overflow-hidden"
            >
              {/* Card Header Banner */}
              <div className="flex items-stretch border-b border-black/8">
                {/* Amber left accent */}
                <div className="w-1 bg-gradient-to-b from-amber-600 to-amber-400 flex-shrink-0" />

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 px-6 sm:px-8 py-4 sm:py-5 flex-1">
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
                      <p className="text-sm sm:text-base font-semibold text-black leading-tight">
                        {exp.company}
                      </p>
                      {exp.companyFull && (
                        <p className="text-[10px] sm:text-xs text-black/40 mt-0.5 font-medium">
                          {exp.companyFull}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Period + Status */}
                  <div className="flex items-center gap-3 flex-wrap">
                    {exp.periodStatus && (
                      <span
                        className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] sm:text-xs font-bold tracking-wide uppercase ${
                          exp.periodStatus === "Completed"
                            ? "bg-black/5 border border-black/10 text-black/60"
                            : "bg-emerald-50 border border-emerald-200 text-emerald-700"
                        }`}
                      >
                        {exp.periodStatus !== "Completed" && (
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                        )}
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

              {/* Card Body - Split Editorial Layout */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 px-6 sm:px-8 py-6 sm:py-8">
                {/* Left Sidebar Pane: Technology Competencies */}
                <div className="lg:col-span-4 space-y-6 lg:border-r lg:border-black/5 lg:pr-8">
                  <div className="space-y-4">
                    <h4 className="text-[10px] sm:text-xs font-bold tracking-widest text-black/40 uppercase">
                      Skill Categorization
                    </h4>
                    {exp.categories && exp.categories.map((cat, catIdx) => (
                      <div key={catIdx} className="space-y-2">
                        <span className="text-[10px] sm:text-[11px] font-bold tracking-wider text-amber-600 uppercase block">
                          {cat.name}
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {cat.items.map((item, itemIdx) => (
                            <span
                              key={itemIdx}
                              className="px-2 py-0.5 text-[9px] sm:text-[10px] font-medium text-black/60 bg-[#f0ede8] border border-black/6 tracking-wide rounded hover:border-black/30 hover:text-black transition-colors"
                            >
                              {item}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Right Content Pane: Role & Achievements */}
                <div className="lg:col-span-8 flex flex-col justify-between">
                  <div className="space-y-6">
                    <h3 className="text-xl sm:text-2xl md:text-3xl font-light tracking-tight text-black">
                      {exp.title}
                    </h3>

                    {/* Achievements List */}
                    <ul className="space-y-4">
                      {exp.description.map((item, i) => {
                        const parts = item.split(":");
                        const hasPrefix = parts.length > 1 && parts[0].length < 40;
                        return (
                          <li
                            key={i}
                            className="flex items-start gap-3 text-xs sm:text-sm text-black/65 leading-relaxed group/item"
                          >
                            <span className="mt-[6px] w-1.5 h-1.5 flex-shrink-0 rounded-full bg-amber-600 group-hover/item:scale-125 transition-transform" />
                            <span>
                              {hasPrefix ? (
                                <>
                                  <strong className="text-black/85 font-semibold">{parts[0]}:</strong>
                                  {parts.slice(1).join(":")}
                                </>
                              ) : (
                                item
                              )}
                            </span>
                          </li>
                        );
                      })}
                    </ul>
                  </div>

                  {/* KPI metrics block inside card body */}
                  {exp.metrics && (
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-8 border-t border-black/8 pt-6">
                      {exp.metrics.map((stat, i) => (
                        <div
                          key={i}
                          className="bg-[#f0ede8]/40 border border-black/5 p-3 text-center rounded hover:bg-[#f0ede8]/60 transition-colors"
                        >
                          <div
                            className={`${bebasNeue.className} text-2xl sm:text-3xl text-black leading-none`}
                          >
                            {stat.value}
                          </div>
                          <div className="text-[9px] sm:text-[10px] tracking-wider uppercase text-black/45 font-semibold mt-1">
                            {stat.label}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Card Footer */}
              <div className="px-6 sm:px-8 pb-4 sm:pb-5 flex items-center justify-between border-t border-black/5 pt-4">
                <div className="flex items-center gap-1.5 text-[10px] sm:text-xs text-black/35">
                  <Building2 className="w-3 h-3" />
                  <span>Full-time · On-site</span>
                </div>
                <a
                  href={exp.websiteUrl}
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
