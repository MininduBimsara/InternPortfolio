import Header from "@/Components/Header";
import HeroSection from "../Components/Hero";
import TechSkillsCarousel from "@/Components/TechSkillsCarousel";
import InteractiveProjectShowcase from "@/Components/InteractiveProjectShowcase";
import ExperienceSection from "@/Components/ExperienceSection";
import { projectData } from "@/data/projects";
import EducationTimeline from "@/Components/EducationTimeline";
import CertificationsGallery from "@/Components/CertificationsGallery";
import BlogShowcase from "@/Components/BlogShowcase";
import ContactSection from "@/Components/ContactSection";

export default function Home() {
  return (
    <>
      <Header />
      <HeroSection scrollY={0} />
      <div id="skills">
        <TechSkillsCarousel />
      </div>
      <ExperienceSection/>
      <InteractiveProjectShowcase projects={projectData} />
      <div id="education">
        <EducationTimeline />
      </div>
      <CertificationsGallery />
      <BlogShowcase />
      <ContactSection />
    </>
  );
}
