"use client";

import React from "react";
import { ExternalLink, Award, ShieldCheck } from "lucide-react";
import { bebasNeue } from "@/app/fonts";
import {
  SiUdemy, SiAmazon, SiGithub, SiSololearn, SiMiro,
} from "react-icons/si";

type Certification = {
  id: number;
  title: string;
  provider: string;
  issueDate: string;
  verifyUrl: string;
  logo: React.ElementType;
  category: string;
};

const certificationsData: Certification[] = [
  { id: 13, title: "Generative AI for Software Development (Professional Certificate)", provider: "DeepLearning.AI", issueDate: "2026", verifyUrl: "https://www.deeplearning.ai/certificates/72046729-283a-453c-a3a9-efc5a774ffdb", logo: Award, category: "AI & Data" },
  { id: 12, title: "Agentic AI", provider: "DeepLearning.AI", issueDate: "May 2026", verifyUrl: "https://learn.deeplearning.ai/certificates/908bc9b3-f87e-434a-a611-6e94129f5f08", logo: Award, category: "AI & Data" },
  { id: 1, title: "Java for Beginners", provider: "Udemy", issueDate: "Jun 2024", verifyUrl: "https://www.udemy.com/certificate/UC-36788f9ab-66c7-4be0-a58c-c251441d1239/", logo: SiUdemy, category: "Programming" },
  { id: 2, title: "AWS Educate: Introduction to Cloud 101", provider: "Amazon Web Services", issueDate: "May 2025", verifyUrl: "https://www.credly.com/badges/61212020-d6d2-4ea0-98f4-80ff390e1d45/public_url", logo: SiAmazon, category: "Cloud" },
  { id: 3, title: "Microsoft Azure Fundamentals", provider: "Microsoft", issueDate: "Apr 2025", verifyUrl: "https://learn.microsoft.com/en-us/users/abeywardenamb-3331/achievements/pldz6534?ref=https%3A%2F%2Fwww.linkedin.com%2F", logo: SiMiro, category: "Cloud" },
  { id: 4, title: "JavaScript for Beginners", provider: "Alison", issueDate: "May 2024", verifyUrl: "https://alison.com/certification/check/331a01eb09", logo: Award, category: "Programming" },
  { id: 5, title: "Introduction to GitHub", provider: "Microsoft", issueDate: "May 2025", verifyUrl: "https://learn.microsoft.com/api/achievements/share/en-us/ABEYWARDENAMB-3331/BC6AJEUD?sharingId=699F40254D109152", logo: SiGithub, category: "Dev Tools" },
  { id: 6, title: "Getting Started with Cybersecurity", provider: "IBM", issueDate: "Apr 2025", verifyUrl: "https://www.credly.com/badges/19971531-e85a-4eca-8a06-6ff35a311226e/public_url", logo: ShieldCheck, category: "Security" },
  { id: 7, title: "Foundations of Artificial Intelligence", provider: "SoloLearn", issueDate: "Jun 2024", verifyUrl: "https://www.sololearn.com/certificates/course/en/ABEYWARDENAMB/1234567", logo: SiSololearn, category: "AI & Data" },
  { id: 8, title: "Ultimate SEO Course 2025: Beginner to Advanced SEO with AI", provider: "Udemy", issueDate: "Dec 2025", verifyUrl: "https://www.udemy.com/certificate/UC-0a740668-97e4-4d74-abd7-5619686bcba8/", logo: SiUdemy, category: "SEO" },
  { id: 9, title: "GeoAI Essentials Workshop", provider: "GIS Solutions (Pvt) Ltd", issueDate: "Sep 2025", verifyUrl: "#", logo: Award, category: "AI & Data" },
  { id: 10, title: "React Basics", provider: "Meta", issueDate: "Jun 2025", verifyUrl: "https://www.coursera.org/account/accomplishments/records/7CNQEUAJOEWZ", logo: Award, category: "Programming" },
  { id: 11, title: "Angular", provider: "SoloLearn", issueDate: "May 2025", verifyUrl: "https://www.sololearn.com/certificates/CC-KT3LWRMW", logo: SiSololearn, category: "Programming" },
];

// Category color map
const categoryColors: Record<string, string> = {
  "Programming":   "bg-blue-50 text-blue-700 border-blue-200",
  "Cloud":         "bg-sky-50 text-sky-700 border-sky-200",
  "Dev Tools":     "bg-violet-50 text-violet-700 border-violet-200",
  "Security":      "bg-rose-50 text-rose-700 border-rose-200",
  "AI & Data":     "bg-amber-50 text-amber-700 border-amber-200",
  "SEO":           "bg-green-50 text-green-700 border-green-200",
};

const CertificationsGallery = () => {
  return (
    <section
      id="certifications"
      className="py-20 sm:py-32 px-4 sm:px-6 border-t border-black/10 bg-[#f0ede8] relative overflow-hidden"
    >

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="flex flex-col gap-4 sm:gap-0 sm:flex-row sm:items-end sm:justify-between mb-12 sm:mb-16">
          <div>
            <div className="flex items-center gap-4 mb-4">
              <span className="w-8 h-[1.5px] bg-amber-600" />
              <span className="text-[10px] sm:text-xs tracking-[0.25em] font-semibold uppercase text-black/50">Credentials</span>
            </div>
            <h2 className={`${bebasNeue.className} text-5xl sm:text-6xl md:text-7xl lg:text-8xl tracking-tight text-black`}>
              CERTIFICATIONS
            </h2>
          </div>
          <div className="inline-flex items-center gap-2.5 px-4 py-2.5 bg-white border border-black/10 text-black/70 shadow-sm">
            <ShieldCheck className="w-4 h-4 text-amber-600" />
            <span className="text-xs sm:text-sm font-medium tracking-wide">{certificationsData.length} Verified Credentials</span>
          </div>
        </div>

        {/* Grid — masonry-style alternating heights via min-h */}
        <div className="grid gap-4 sm:gap-5 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {certificationsData.map((cert, index) => {
            const Logo = cert.logo;
            const catColor = categoryColors[cert.category] ?? "bg-black/5 text-black/60 border-black/15";
            return (
              <a
                key={cert.id}
                href={cert.verifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative bg-white border border-black/8 hover:border-black/20 hover:shadow-[0_12px_40px_rgba(0,0,0,0.10)] transition-all duration-350 flex flex-col overflow-hidden"
                style={{ animationDelay: `${index * 40}ms` }}
              >
                {/* Top amber accent line */}
                <div className="h-[3px] w-full bg-gradient-to-r from-amber-600 via-amber-400 to-transparent" />

                <div className="p-5 sm:p-6 flex flex-col flex-1 relative">

                  {/* Top row: Logo + Category */}
                  <div className="flex items-start justify-between mb-4 relative z-10">
                    <div className="w-10 h-10 rounded-lg bg-[#f8f7f4] border border-black/8 flex items-center justify-center flex-shrink-0">
                      <Logo className="w-5 h-5 text-black/70" />
                    </div>
                    <span className={`inline-flex items-center px-2.5 py-1 text-[10px] font-semibold tracking-wide uppercase border rounded-full ${catColor}`}>
                      {cert.category}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-sm sm:text-[15px] font-medium text-black leading-snug line-clamp-2 flex-1 relative z-10 mb-4 pr-4">
                    {cert.title}
                  </h3>

                  {/* Footer row */}
                  <div className="flex items-center justify-between pt-3 border-t border-black/8 relative z-10">
                    <div>
                      <p className="text-[11px] sm:text-xs font-semibold text-black/70">{cert.provider}</p>
                      <p className="text-[10px] text-black/35 mt-0.5">{cert.issueDate}</p>
                    </div>
                    <div className="w-8 h-8 rounded-full border border-black/10 group-hover:border-amber-600 group-hover:bg-amber-600 flex items-center justify-center transition-all duration-300">
                      <ExternalLink className="w-3.5 h-3.5 text-black/30 group-hover:text-white transition-colors duration-300" />
                    </div>
                  </div>
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default CertificationsGallery;
