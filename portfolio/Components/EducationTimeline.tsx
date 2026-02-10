import React from "react";
import Image from "next/image";

// Define the type for a single education entry for type safety
type EducationItem = {
  dates: string;
  degree: string;
  institution: string;
  details: string[];
  image: string;
};

// Extract and structure education data from the resume
const educationHistory: EducationItem[] = [
  {
    dates: "2023 - Present",
    degree: "BSc (Hons) in Software Engineering",
    institution: "University of Kelaniya",
    details: [
      "Current GPA: 3.88/4.0",
      "Key Domains: Data Science and Machine Learning, Net-Centric Web Applications, Health Informatics",
    ],
    image: "/Kelaniya.png",
  },
  {
    dates: "2022 - 2023",
    degree: "Pearson Diploma in Information Technology",
    institution: "ESOFT Metro Campus, Kegalle",
    details: [
      "Completed a foundational diploma focused on core IT principles and practices.",
    ],
    image: "/esoft.png",
  },
  {
    dates: "2021",
    degree: "G.C.E. Advanced Level - Physical Science",
    institution: "Trinity College Kandy",
    details: ["Results: 3 Bs", "Z-score: 1.5781"],
    image: "/images.png",
  },
];

const EducationTimeline = () => {
  return (
    // Section designed to match the 'Projects' or 'Skills' sections from the example
    <section
      id="education"
      className="py-20 sm:py-32 px-4 sm:px-6 border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-light mb-12 sm:mb-16 tracking-tight text-white">
          EDUCATION
        </h2>

        {/* Container for timeline items, matching the project list style */}
        <div className="space-y-px bg-white/10">
          {educationHistory.map((item, index) => (
            <div
              key={index}
              className="bg-black p-4 sm:p-6 md:p-8 lg:p-12 border border-white/10 hover:border-white hover:scale-[1.02] hover:shadow-[0_0_25px_rgba(255,255,255,0.2)] transition-all group cursor-pointer"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex flex-col sm:flex-row gap-6 sm:gap-8">
                {/* Left side: Image and Dates */}
                <div className="w-full sm:w-auto flex-shrink-0">
                  <div className="mb-4">
                    <Image
                      src={item.image}
                      alt={item.institution}
                      width={100}
                      height={100}
                      className="rounded-lg object-contain bg-white p-2 group-hover:scale-110 transition-transform w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24"
                    />
                  </div>
                  <p className="text-xs sm:text-sm tracking-wider text-white/50 group-hover:text-white/80 transition-colors">
                    {item.dates}
                  </p>
                </div>

                {/* Right side: Details */}
                <div className="w-full flex-1">
                  <h3 className="text-xl sm:text-2xl md:text-3xl font-light tracking-tight text-white transition-colors">
                    {item.degree}
                  </h3>
                  <p className="text-sm sm:text-base md:text-lg text-white/70 group-hover:text-white/90 mt-2 mb-3 sm:mb-4 transition-colors">
                    {item.institution}
                  </p>
                  <ul className="list-disc list-inside space-y-1 text-xs sm:text-sm text-white/60 group-hover:text-white/80 transition-colors">
                    {item.details.map((detail, detailIndex) => (
                      <li key={detailIndex}>{detail}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EducationTimeline;
