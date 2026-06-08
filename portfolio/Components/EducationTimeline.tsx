import React from "react";
import Image from "next/image";
import { Bebas_Neue } from "next/font/google";
import { MapPin, GraduationCap, Star } from "lucide-react";

const bebasNeue = Bebas_Neue({ weight: "400", subsets: ["latin"] });

type EducationItem = {
  dates: string;
  dateShort: string;
  degree: string;
  institution: string;
  location: string;
  gpa?: string;
  details: string[];
  image: string;
  highlight?: string;
};

const educationHistory: EducationItem[] = [
  {
    dates: "2023 — Present",
    dateShort: "2023",
    degree: "BSc (Hons) in Software Engineering",
    institution: "University of Kelaniya",
    location: "Kelaniya, Sri Lanka",
    gpa: "3.88 / 4.0",
    highlight: "2× Dean's List",
    details: [
      "Awarded Dean's List recognition by the Faculty of Science for academic excellence in Year 2 (GPA: 3.98)",
      "Awarded Dean's List recognition by the Faculty of Science for academic excellence in Year 1 (GPA: 3.75)",
      "Key Domains: Data Science & Machine Learning, Net-Centric Web Applications, Health Informatics",
    ],
    image: "/Kelaniya.png",
  },
  {
    dates: "2022 — 2023",
    dateShort: "2022",
    degree: "Pearson Diploma in Information Technology",
    institution: "ESOFT Metro Campus",
    location: "Kegalle, Sri Lanka",
    details: [
      "Completed a foundational diploma focused on core IT principles and practices.",
    ],
    image: "/esoft.png",
  },
  {
    dates: "2021",
    dateShort: "2021",
    degree: "G.C.E. Advanced Level — Physical Science",
    institution: "Trinity College Kandy",
    location: "Kandy, Sri Lanka",
    details: ["Results: 3 B passes", "Z-score: 1.5781"],
    image: "/images.png",
  },
];

const EducationTimeline = () => {
  return (
    <section
      id="education"
      className="py-20 sm:py-32 px-4 sm:px-6 bg-[#f8f7f4] border-t border-black/10 relative overflow-hidden"
    >

      <div className="max-w-5xl mx-auto relative z-10">
        {/* Header */}
        <div className="mb-16 sm:mb-20">
          <div className="flex items-center gap-4 mb-4">
            <span className="w-8 h-[1.5px] bg-amber-600" />
            <span className="text-[10px] sm:text-xs tracking-[0.25em] font-semibold uppercase text-black/50">
              Academic Background
            </span>
          </div>
          <h2 className={`${bebasNeue.className} text-5xl sm:text-6xl md:text-7xl lg:text-8xl tracking-tight text-black`}>
            EDUCATION
          </h2>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical connecting line */}
          <div className="absolute left-[19px] sm:left-[23px] top-0 bottom-0 w-[1.5px] bg-black/10 hidden sm:block" />

          <div className="space-y-6 sm:space-y-8">
            {educationHistory.map((item, index) => (
              <div key={index} className="flex gap-5 sm:gap-8 group">

                {/* Timeline Dot Column */}
                <div className="flex-shrink-0 flex flex-col items-center pt-5 hidden sm:flex">
                  <div className="w-[38px] h-[38px] rounded-full border-[1.5px] border-black/20 bg-[#f8f7f4] group-hover:border-amber-600 group-hover:bg-amber-600 transition-all duration-300 flex items-center justify-center z-10">
                    <GraduationCap className="w-4 h-4 text-black/40 group-hover:text-white transition-colors duration-300" />
                  </div>
                </div>

                {/* Card */}
                <div className="flex-1 bg-white border border-black/10 group-hover:border-black/25 group-hover:shadow-[0_8px_40px_rgba(0,0,0,0.07)] transition-all duration-400 overflow-hidden">

                  {/* Card Header Strip */}
                  <div className="flex items-stretch border-b border-black/8">
                    {/* Amber left accent */}
                    <div className="w-1 bg-amber-600 flex-shrink-0" />

                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-5 sm:px-7 py-4 flex-1">
                      <div className="flex items-center gap-4">
                        {/* Institution logo */}
                        <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white border border-black/10 flex items-center justify-center flex-shrink-0 overflow-hidden p-1 shadow-sm">
                          <Image
                            src={item.image}
                            alt={item.institution}
                            width={48}
                            height={48}
                            className="object-contain w-full h-full"
                          />
                        </div>
                        <div>
                          <p className="text-[10px] sm:text-xs font-semibold tracking-widest uppercase text-black/40">{item.dates}</p>
                          <p className="text-xs sm:text-sm text-black/70 font-medium mt-0.5">{item.institution}</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 sm:gap-3 flex-wrap">
                        {item.gpa && (
                          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-black text-white text-[10px] sm:text-xs font-semibold tracking-wide rounded-full">
                            <span>GPA {item.gpa}</span>
                          </div>
                        )}
                        {item.highlight && (
                          <div className="inline-flex items-center gap-1.5 px-3 py-1 border border-amber-600 text-amber-700 text-[10px] sm:text-xs font-semibold tracking-wide rounded-full">
                            <Star className="w-2.5 h-2.5 fill-amber-600" />
                            {item.highlight}
                          </div>
                        )}
                        <div className="inline-flex items-center gap-1 text-[10px] sm:text-xs text-black/35">
                          <MapPin className="w-3 h-3" />
                          {item.location}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="px-5 sm:px-7 py-5">
                    <h3 className="text-lg sm:text-xl md:text-2xl font-light tracking-tight text-black mb-4">
                      {item.degree}
                    </h3>
                    <ul className="space-y-2">
                      {item.details.map((detail, i) => (
                        <li key={i} className="flex items-start gap-3 text-xs sm:text-sm text-black/55 leading-relaxed">
                          <span className="mt-[5px] w-1 h-1 sm:w-1.5 sm:h-1.5 flex-shrink-0 rounded-full bg-amber-600" />
                          {detail}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default EducationTimeline;
