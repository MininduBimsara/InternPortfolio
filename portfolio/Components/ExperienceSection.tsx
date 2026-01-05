"use client";

import React from "react";

interface Experience {
  title: string;
  company: string;
  period: string;
  description: string[];
}

const experiences: Experience[] = [
  {
    title: "Software Engineer Intern",
    company: "GIS Solutions (Pvt) Ltd (Member of Just In Time Group)",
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
    <section id="experience" className="py-24 px-6 bg-black">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-center text-xl font-light tracking-widest text-white/50 uppercase mb-16">
          Professional Experience
        </h2>

        <div className="space-y-12">
          {experiences.map((exp, index) => (
            <div
              key={index}
              className="relative border border-white/10 rounded-lg p-8 bg-white/5 backdrop-blur-sm hover:border-white/20 transition-all duration-300"
            >
              <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4">
                <div className="flex-1">
                  <h3 className="text-2xl font-semibold text-white mb-2">
                    {exp.title}
                  </h3>
                  <p className="text-lg text-white/70 mb-2">{exp.company}</p>
                </div>
                <span className="text-sm text-white/50 uppercase tracking-wider md:ml-4">
                  {exp.period}
                </span>
              </div>

              <ul className="space-y-3 mt-6">
                {exp.description.map((item, idx) => (
                  <li
                    key={idx}
                    className="text-white/60 leading-relaxed flex items-start"
                  >
                    <span className="text-white/40 mr-3 mt-1.5">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
