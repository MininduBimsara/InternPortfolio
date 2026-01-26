"use client";

import { useState, useEffect } from "react";
import Header from "./Header";
import HeroSection from "./Hero";
import TechSkillsCarousel from "./TechSkillsCarousel";
import InteractiveProjectShowcase from "./InteractiveProjectShowcase";
import ExperienceSection from "./ExperienceSection";
import EducationTimeline from "./EducationTimeline";
import CertificationsGallery from "./CertificationsGallery";
import BlogShowcase from "./BlogShowcase";
import ContactSection from "./ContactSection";
import Footer from "./Footer";
import ScrollingHeroImage from "./ScrollingHeroImage";
import { projectData } from "@/data/projects";

const MainContent = () => {
  const [scrollY, setScrollY] = useState(0);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <Header scrollY={scrollY} />
      {isMounted && <ScrollingHeroImage src="/newblack.png" alt="Portfolio" />}
      <HeroSection scrollY={scrollY} />
      <div id="skills">
        <TechSkillsCarousel />
      </div>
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
