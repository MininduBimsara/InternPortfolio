// portfolio/Components/ResearchSection.tsx
"use client";

import React, { useState } from "react";
import { bebasNeue } from "@/app/fonts";
import { researchData, ResearchItem, Contribution } from "@/data/research";
import { 
  Calendar, 
  Building2, 
  Award, 
  Check, 
  ChevronDown, 
  ChevronUp, 
  Cpu, 
  Layers, 
  ShieldAlert, 
  BrainCircuit, 
  Eye, 
  Database, 
  GitBranch, 
  FileText 
} from "lucide-react";

// Helper to match icons to contribution labels/subtitles
const getContributionIcon = (label: string) => {
  const l = label.toLowerCase();
  if (l.includes("anomaly") || l.includes("detection")) return Cpu;
  if (l.includes("langgraph") || l.includes("agent") || l.includes("orchestration")) return BrainCircuit;
  if (l.includes("rag") || l.includes("vision") || l.includes("language")) return Eye;
  if (l.includes("intelligence") || l.includes("learning") || l.includes("memory")) return Database;
  if (l.includes("geospatial") || l.includes("analytics")) return Layers;
  if (l.includes("emergency") || l.includes("response") || l.includes("routing")) return ShieldAlert;
  return FileText;
};

const ResearchSection = () => {
  const [activeTab, setActiveTab] = useState<number>(0);
  const [expandedCard, setExpandedCard] = useState<number | null>(null); // All collapsed by default

  const activeResearch: ResearchItem = researchData[activeTab];

  const handleTabChange = (index: number) => {
    setActiveTab(index);
    setExpandedCard(null); // Collapse all cards for the new tab
  };

  const toggleCard = (index: number) => {
    setExpandedCard(expandedCard === index ? null : index);
  };

  // Short labels for tabs to prevent overflow on mobile
  const tabNames = [
    "Predictive Maintenance (IEEE)",
    "Flood Disaster Response (iPURSE)",
    "Inclusive Early Warning Systems (Kelaniya & Deakin)"
  ];

  return (
    <section
      id="research"
      className="py-20 sm:py-32 px-4 sm:px-6 bg-[#f8f7f4] border-b border-black/10 relative overflow-hidden"
    >
      {/* Background subtle mesh grid line */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.02]"
        style={{
          backgroundImage: `radial-gradient(circle, #000 1px, transparent 1px)`,
          backgroundSize: "24px 24px"
        }}
      />

      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="mb-12 sm:mb-16">
          <div className="flex items-center gap-4 mb-4">
            <span className="w-8 h-[1.5px] bg-amber-600" />
            <span className="text-[10px] sm:text-xs tracking-[0.25em] font-semibold uppercase text-black/50">
              Academic & Industrial Research
            </span>
          </div>
          <h2 className={`${bebasNeue.className} text-5xl sm:text-6xl md:text-7xl lg:text-8xl tracking-tight text-black`}>
            RESEARCH
          </h2>
        </div>

        {/* Tab Switcher */}
        <div className="flex border-b border-black/10 mb-10 sm:mb-12 overflow-x-auto scrollbar-none gap-2 sm:gap-6">
          {tabNames.map((name, index) => {
            const isActive = activeTab === index;
            return (
              <button
                key={index}
                onClick={() => handleTabChange(index)}
                className={`pb-4 px-1 text-sm sm:text-base font-medium tracking-wide border-b-2 transition-all duration-300 whitespace-nowrap cursor-pointer ${
                  isActive
                    ? "border-amber-600 text-black font-semibold"
                    : "border-transparent text-black/40 hover:text-black/70"
                }`}
              >
                {name}
              </button>
            );
          })}
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          
          {/* LEFT PANEL: Sticky Metadata & Tech Stack */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-6">
            
            {/* Header Eyebrow & Status Row */}
            <div className="flex items-center justify-between gap-3 border-b border-black/8 pb-3">
              <div className="flex items-center gap-2.5">
                <span className="w-5 h-[1.5px] bg-amber-600" />
                <span className="text-[10px] sm:text-xs font-semibold tracking-[0.2em] uppercase text-black/50">
                  Research 0{activeResearch.id}
                </span>
              </div>

              {/* Status Tag */}
              <span
                className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 text-[10px] font-bold tracking-widest uppercase border ${
                  activeResearch.status === "Completed"
                    ? "bg-white border-black/15 text-black/80"
                    : "bg-amber-500/10 border-amber-600/30 text-amber-800"
                }`}
              >
                <span
                  className={`w-1.5 h-1.5 rounded-full ${
                    activeResearch.status === "Completed" ? "bg-emerald-600" : "bg-amber-600 animate-pulse"
                  }`}
                />
                {activeResearch.status}
              </span>
            </div>

            {/* Paper Title */}
            <h3 className="text-xl sm:text-2xl lg:text-3xl font-normal leading-tight text-black tracking-tight font-sans">
              {activeResearch.title}
            </h3>

            {/* Dissemination / Presentation Accolade Box */}
            {activeResearch.badge && (
              <div className="bg-white border border-black/10 border-l-[3px] border-l-amber-600 p-3.5 sm:p-4 shadow-xs">
                <div className="flex items-start gap-2.5">
                  <div className="w-6 h-6 rounded bg-amber-50 border border-amber-200/60 flex items-center justify-center flex-shrink-0 text-amber-700 mt-0.5">
                    <Award className="w-3.5 h-3.5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <span className="text-[10px] font-bold tracking-widest uppercase text-amber-700 block">
                      Dissemination & Presentation
                    </span>
                    <p className="text-xs sm:text-[13px] text-black/80 font-normal leading-relaxed mt-0.5">
                      {activeResearch.badge}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Affiliation & Period Info */}
            <div className="space-y-2.5 border-t border-b border-black/8 py-4 text-xs sm:text-sm text-black/60 font-light">
              <div className="flex items-start gap-2.5">
                <Building2 className="w-4 h-4 text-black/40 flex-shrink-0 mt-0.5" />
                <span className="leading-snug">{activeResearch.affiliation}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Calendar className="w-4 h-4 text-black/40 flex-shrink-0" />
                <span>{activeResearch.period}</span>
              </div>
            </div>

            {/* Technical Stack Badges */}
            <div className="space-y-3">
              <h4 className="text-xs uppercase tracking-widest text-black/40 font-bold">
                Research Tech Stack
              </h4>
              <div className="flex flex-wrap gap-2">
                {activeResearch.tech.map((t, idx) => (
                  <span
                    key={idx}
                    className="px-2.5 py-1 text-[11px] sm:text-xs font-medium bg-white border border-black/10 hover:border-black/30 hover:bg-black/5 text-black/70 rounded transition-all duration-200"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

          </div>

          {/* RIGHT PANEL: Contributions Accordion */}
          <div className="lg:col-span-7 space-y-4">
            <h4 className="text-xs uppercase tracking-widest text-black/40 font-bold mb-2 lg:hidden">
              Key Contributions
            </h4>
            
            {activeResearch.contributions.map((contribution, idx) => {
              const IconComponent = getContributionIcon(contribution.label);
              const isExpanded = expandedCard === idx;

              return (
                <div
                  key={idx}
                  className={`bg-white border transition-all duration-300 overflow-hidden ${
                    isExpanded
                      ? "border-black/25 shadow-[0_8px_30px_rgba(0,0,0,0.06)]"
                      : "border-black/10 hover:border-black/20"
                  }`}
                >
                  {/* Card Header Trigger */}
                  <button
                    onClick={() => toggleCard(idx)}
                    className="w-full text-left p-5 sm:p-6 flex items-start justify-between gap-4 cursor-pointer focus:outline-none"
                  >
                    <div className="flex items-start gap-4">
                      {/* Interactive Colored Icon Circle */}
                      <div className={`w-10 h-10 rounded-full border flex items-center justify-center flex-shrink-0 transition-colors duration-300 ${
                        isExpanded
                          ? "bg-amber-600 border-amber-600 text-white"
                          : "bg-[#f8f7f4] border-black/10 text-black/50"
                      }`}>
                        <IconComponent className="w-5 h-5" />
                      </div>
                      
                      <div className="space-y-0.5">
                        <span className="text-[10px] uppercase tracking-widest text-amber-600 font-semibold block">
                          Contribution {idx + 1}
                        </span>
                        <h4 className="text-base sm:text-lg font-medium text-black leading-tight">
                          {contribution.label}
                        </h4>
                        <p className="text-xs text-black/40 font-light">
                          {contribution.subtitle}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      {/* Mini metric preview for collapsed cards */}
                      {!isExpanded && (
                        <span className="hidden sm:inline-block px-2.5 py-1 text-xs font-semibold bg-amber-500/10 text-amber-800 border border-amber-500/20 rounded">
                          {contribution.metric.value}
                        </span>
                      )}
                      {isExpanded ? (
                        <ChevronUp className="w-5 h-5 text-black/40" />
                      ) : (
                        <ChevronDown className="w-5 h-5 text-black/40" />
                      )}
                    </div>
                  </button>

                  {/* Card Body (Details & Findings) */}
                  <div
                    className={`transition-all duration-300 ease-in-out ${
                      isExpanded
                        ? "max-h-[800px] border-t border-black/5 opacity-100"
                        : "max-h-0 opacity-0 pointer-events-none"
                    }`}
                  >
                    <div className="p-5 sm:p-6 bg-white space-y-5">
                      
                      {/* Metric Callout Card */}
                      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 bg-[#f8f7f4] border border-black/5 gap-3">
                        <div>
                          <p className="text-[10px] uppercase tracking-widest text-black/40 font-bold">
                            Key Outcome / Metric
                          </p>
                          <p className="text-xs text-black/60 font-light">
                            {contribution.metric.label}
                          </p>
                        </div>
                        <div className="text-2xl sm:text-3xl font-normal text-amber-600 font-sans tracking-tight leading-none">
                          {contribution.metric.value}
                        </div>
                      </div>

                      {/* Detail Description */}
                      <p className="text-sm sm:text-base text-black/70 font-light leading-relaxed">
                        {contribution.description}
                      </p>

                      {/* Findings List */}
                      <div className="space-y-3 pt-2">
                        <h5 className="text-[10px] uppercase tracking-widest text-black/40 font-bold">
                          Key Research Findings
                        </h5>
                        <ul className="space-y-2.5">
                          {contribution.findings.map((finding, findIdx) => (
                            <li
                              key={findIdx}
                              className="flex items-start gap-3 text-sm text-black/60 leading-relaxed font-light"
                            >
                              <span className="w-5 h-5 rounded-full bg-amber-50 border border-amber-200/50 flex items-center justify-center flex-shrink-0 mt-0.5">
                                <Check className="w-3 h-3 text-amber-600" />
                              </span>
                              <span>{finding}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                    </div>
                  </div>

                </div>
              );
            })}

          </div>

        </div>

      </div>
    </section>
  );
};

export default ResearchSection;
