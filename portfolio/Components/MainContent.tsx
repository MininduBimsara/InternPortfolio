"use client";

import { useState, useEffect } from "react";
import dynamic from "next/dynamic";
import Header from "./Header";
import HeroSection from "./Hero";
import { projectData } from "@/data/projects";

// Dynamic imports for below-the-fold components to reduce initial bundle size
const ResearchSection = dynamic(() => import("./ResearchSection"), {
  loading: () => <div className="py-32 animate-pulse bg-white/5" />,
});

const TechSkillsCarousel = dynamic(() => import("./TechSkillsCarousel"), {
  loading: () => <div className="py-24 animate-pulse bg-white/5" />,
});

const InteractiveProjectShowcase = dynamic(
  () => import("./InteractiveProjectShowcase"),
  {
    loading: () => <div className="py-32 animate-pulse bg-white/5" />,
  },
);

const ExperienceSection = dynamic(() => import("./ExperienceSection"), {
  loading: () => <div className="py-32 animate-pulse bg-white/5" />,
});

const EducationTimeline = dynamic(() => import("./EducationTimeline"), {
  loading: () => <div className="py-32 animate-pulse bg-white/5" />,
});

const CertificationsGallery = dynamic(() => import("./CertificationsGallery"), {
  loading: () => <div className="py-32 animate-pulse bg-white/5" />,
});

const BlogShowcase = dynamic(() => import("./BlogShowcase"), {
  loading: () => <div className="py-32 animate-pulse bg-white/5" />,
});

const ContactSection = dynamic(() => import("./ContactSection"), {
  loading: () => <div className="py-32 animate-pulse bg-white/5" />,
});

const Footer = dynamic(() => import("./Footer"));

const MainContent = () => {
  const [scrollY, setScrollY] = useState(0);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);

    // Throttle scroll events for better performance
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setScrollY(window.scrollY);
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <Header scrollY={scrollY} />
      <HeroSection scrollY={scrollY} />

      <div id="skills">
        <TechSkillsCarousel />
      </div>
      <ResearchSection />
      <ExperienceSection />
      <InteractiveProjectShowcase projects={projectData} />
      <div id="education">
        <EducationTimeline />
      </div>
      <CertificationsGallery />
      <BlogShowcase />
      <ContactSection />
      <Footer />
    </>
  );
};

export default MainContent;
