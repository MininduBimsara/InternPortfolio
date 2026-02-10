"use client";

import React from "react";
import { ExternalLink, Award, CheckCircle } from "lucide-react";
import {
  SiUdemy,
  SiAmazon,
  SiGithub,
  SiSololearn,
  SiMiro, // used as tech replacement for Microsoft
  SiImdb, // used as fallback for IBM
} from "react-icons/si";

// Define the TypeScript type for a single certification
// This data structure remains unchanged.
type Certification = {
  id: number;
  title: string;
  provider: string;
  issueDate: string;
  verifyUrl: string;
  logo: React.ElementType; // icon component
  category: string;
};

// Certification data remains unchanged.
const certificationsData: Certification[] = [
  {
    id: 1,
    title: "Java for Beginners",
    provider: "Udemy",
    issueDate: "Jun 2024",
    verifyUrl:
      "https://www.udemy.com/certificate/UC-36788f9ab-66c7-4be0-a58c-c251441d1239/",
    logo: SiUdemy,
    category: "Programming",
  },
  {
    id: 2,
    title: "AWS Educate: Introduction to Cloud 101",
    provider: "Amazon Web Services",
    issueDate: "May 2025",
    verifyUrl:
      "https://www.credly.com/badges/61212020-d6d2-4ea0-98f4-80ff390e1d45/public_url",
    logo: SiAmazon,
    category: "Cloud",
  },
  {
    id: 3,
    title: "Microsoft Azure Fundamentals",
    provider: "Microsoft",
    issueDate: "Apr 2025",
    verifyUrl:
      "https://learn.microsoft.com/en-us/users/abeywardenamb-3331/achievements/pldz6534?ref=https%3A%2F%2Fwww.linkedin.com%2F",
    logo: SiMiro, // visually close tech replacement for Microsoft
    category: "Cloud",
  },
  {
    id: 4,
    title: "JavaScript for Beginners",
    provider: "Alison",
    issueDate: "May 2024",
    verifyUrl: "https://alison.com/certification/check/331a01eb09",
    logo: Award, // fallback icon for Alison
    category: "Programming",
  },
  {
    id: 5,
    title: "Introduction to GitHub",
    provider: "Microsoft",
    issueDate: "May 2025",
    verifyUrl:
      "https://learn.microsoft.com/api/achievements/share/en-us/ABEYWARDENAMB-3331/BC6AJEUD?sharingId=699F40254D109152",
    logo: SiGithub,
    category: "Development Tools",
  },
  {
    id: 6,
    title: "Getting Started with Cybersecurity",
    provider: "IBM",
    issueDate: "Apr 2025",
    verifyUrl:
      "https://www.credly.com/badges/19971531-e85a-4eca-8a06-6ff35a311226e/public_url",
    logo: SiImdb, // fallback icon used for IBM
    category: "Security",
  },
  {
    id: 7,
    title: "Foundations of Artificial Intelligence",
    provider: "SoloLearn",
    issueDate: "Jun 2024",
    verifyUrl:
      "https://www.sololearn.com/certificates/course/en/ABEYWARDENAMB/1234567",
    logo: SiSololearn,
    category: "AI & Data",
  },
  {
    id: 8,
    title: "Ultimate SEO Course 2025: Beginner to Advanced SEO with Al",
    provider: "Udemy",
    issueDate: "Dec 2025",
    verifyUrl:
      "https://www.udemy.com/certificate/UC-0a740668-97e4-4d74-abd7-5619686bcba8/",
    logo: SiUdemy,
    category: "SEO",
  },
  {
    id: 9,
    title: "GeoAI Essentials Workshop",
    provider: "GIS Solutions (Pvt) Ltd",
    issueDate: "Sep 2025",
    verifyUrl: "#",
    logo: Award,
    category: "AI & Data",
  },
  {
    id: 10,
    title: "React Basics",
    provider: "Meta",
    issueDate: "Jun 2025",
    verifyUrl:
      "https://www.coursera.org/account/accomplishments/records/7CNQEUAJOEWZ",
    logo: Award,
    category: "Programming",
  },
  {
    id: 11,
    title: "Angular",
    provider: "SoloLearn",
    issueDate: "May 2025",
    verifyUrl: "https://www.sololearn.com/certificates/CC-KT3LWRMW",
    logo: SiSololearn,
    category: "Programming",
  },
];

const CertificationsGallery = () => {
  return (
    <section
      id="certifications"
      className="py-20 sm:py-32 px-4 sm:px-6 border-t border-white/10 bg-black"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col gap-4 sm:gap-6 sm:flex-row sm:items-end sm:justify-between mb-12 sm:mb-16">
          <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl tracking-tight text-white">
            CERTIFICATIONS
          </h2>

          <div className="flex items-center gap-2 px-3 sm:px-4 py-2 border border-white/30 w-fit">
            <Award className="w-4 h-4 sm:w-5 sm:h-5" />
            <span className="text-xs sm:text-sm">
              {certificationsData.length} Verified
            </span>
          </div>
        </div>

        {/* Certifications Grid */}
        <div className="grid gap-3 sm:gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {certificationsData.map((cert, index) => (
            <a
              key={cert.id}
              href={cert.verifyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative p-4 sm:p-6 border border-white/10 transition-all duration-300 bg-black hover:border-white hover:scale-105 hover:shadow-[0_0_20px_rgba(255,255,255,0.2)] flex flex-col h-full"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              {/* Category badge */}
              <div className="inline-flex items-center gap-2 px-2 py-1 mb-3 sm:mb-4 text-xs border border-white/50 opacity-60 group-hover:opacity-100 group-hover:border-white w-fit">
                <CheckCircle className="w-3 h-3" />
                {cert.category}
              </div>

              <h3 className="text-sm sm:text-lg md:text-xl mb-2 line-clamp-2 flex-1">
                {cert.title}
              </h3>

              <div className="flex items-start justify-between gap-2 mt-3 sm:mt-4 pt-3 sm:pt-4 border-t border-white/20 group-hover:border-t-white/40">
                <div className="flex-1">
                  <p className="text-xs sm:text-sm opacity-60 group-hover:opacity-100">
                    {cert.provider}
                  </p>
                  <p className="text-xs opacity-40 group-hover:opacity-70">
                    {cert.issueDate}
                  </p>
                </div>

                <ExternalLink className="w-4 h-4 sm:w-5 sm:h-5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1 opacity-30 group-hover:opacity-100 flex-shrink-0" />
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CertificationsGallery;
