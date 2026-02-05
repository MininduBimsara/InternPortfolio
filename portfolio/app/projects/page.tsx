import type { Metadata } from "next";

import Header from "@/Components/Header";
import InteractiveProjectShowcase from "@/Components/InteractiveProjectShowcase";
import Footer from "@/Components/Footer";
import { projectData } from "@/data/projects";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Selected projects by Minindu Abeywardena — full-stack, React, Next.js, and TypeScript work.",
  alternates: {
    canonical: "https://mininduabeywardena.xyz/projects",
  },
};

export default function ProjectsPage() {
  return (
    <>
      <Header />
      <main className="pt-20">
        <section className="px-4 sm:px-6 bg-black">
          <div className="max-w-7xl mx-auto py-10 sm:py-14 md:py-16">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-light tracking-tight">
              Projects
            </h1>
            <p className="mt-4 max-w-2xl text-sm sm:text-base text-white/70 leading-relaxed">
              A curated set of projects highlighting product-focused UI,
              performance, and clean engineering.
            </p>
          </div>
        </section>

        <InteractiveProjectShowcase projects={projectData} />
      </main>
      <Footer />
    </>
  );
}
