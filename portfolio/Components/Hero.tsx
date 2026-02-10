import { Github, Download } from "lucide-react";
import Image from "next/image";

interface HeroSectionProps {
  scrollY: number;
}

const HeroSection: React.FC<HeroSectionProps> = ({ scrollY }) => {
  return (
    <>
      {/* Animated Geometric Background */}

      <div className="fixed inset-0 overflow-hidden pointer-events-none opacity-10 bg-black">
        <svg className="absolute inset-0 w-full h-full ">
          <defs>
            <pattern
              id="grid"
              width="50"
              height="50"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 50 0 L 0 0 0 50"
                fill="none"
                stroke="white"
                strokeWidth="0.5"
                opacity="0.3"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>

        <div
          className="absolute top-1/4 left-1/4 w-96 h-96"
          style={{ transform: `rotate(${scrollY * 0.1}deg)` }}
        >
          <svg viewBox="0 0 200 200" className="w-full h-full">
            <polygon
              points="100,20 180,180 20,180"
              fill="none"
              stroke="white"
              strokeWidth="1"
              opacity="0.3"
            />
          </svg>
        </div>
      </div>

      {/* Mobile Hero Section */}
      <section
        id="hero"
        className="relative min-h-screen flex items-center justify-center px-4 pt-20 pb-10 bg-black md:hidden"
      >
        <div className="max-w-lg w-full relative z-10">
          <div className="flex flex-col items-center text-center space-y-6 animate-fade-in">
            {/* Mobile Image First */}
            <div className="relative w-full max-w-[280px] mb-4">
              <Image
                src="/newblack.png"
                alt="Portfolio"
                width={280}
                height={373}
                className="w-full rounded-sm aspect-[3/4] object-cover"
                priority
                quality={90}
              />
            </div>

            {/* Mobile Content */}
            <div className="space-y-4">
              <div className="w-12 h-px bg-white mx-auto" />
              <h1 className="text-4xl font-light tracking-tighter leading-tight">
                DESIGN
                <br />
                <span className="font-bold">DEVELOP</span>
                <br />
                DELIVER
              </h1>
              <div className="w-12 h-px bg-white mx-auto" />
            </div>

            <p className="text-sm text-white/70 leading-relaxed max-w-sm">
              Transforming ideas into production-ready applications
            </p>

            {/* Mobile Buttons */}
            <div className="flex flex-col w-full gap-3 pt-4 max-w-sm">
              <a
                href="#contact"
                className="w-full h-11 border border-white/30 flex items-center justify-center hover:bg-white hover:text-black transition-all text-sm tracking-wider"
              >
                GET IN TOUCH
              </a>
              <div className="flex gap-3">
                <a
                  href="https://github.com/MininduBimsara"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 h-11 border border-white/30 flex items-center justify-center gap-2 hover:bg-white hover:text-black transition-all text-sm"
                >
                  <Github className="w-4 h-4" />
                  <span>GitHub</span>
                </a>
                <a
                  href="https://drive.google.com/uc?export=download&id=1hSAtCexT93fsyc9tWZLb55lGh_dYK9IR"
                  download
                  className="flex-1 h-11 border border-white/30 flex items-center justify-center gap-2 hover:bg-white hover:text-black transition-all text-sm"
                >
                  <Download className="w-4 h-4" />
                  <span>CV</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Desktop/Tablet Hero Section */}
      <section
        id="hero-desktop"
        className="relative min-h-screen items-center justify-center px-4 sm:px-6 pt-20 sm:pt-16 md:pt-10 lg:pt-5 bg-black hidden md:flex"
      >
        <div className="max-w-7xl w-full relative z-10">
          <div className="grid md:grid-cols-2 gap-8 md:gap-10 lg:gap-16 items-center">
            <div className="space-y-6 sm:space-y-8 animate-fade-in">
              <div className="space-y-3 sm:space-y-4">
                <div className="w-12 h-px bg-white" />
                <h1 className="text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-light tracking-tighter leading-tight">
                  DESIGN
                  <br />
                  <span className="font-bold">DEVELOP</span>
                  <br />
                  DELIVER
                </h1>
                <div className="w-12 h-px bg-white" />
              </div>
              <p className="text-sm md:text-base lg:text-lg text-white/70 max-w-md leading-relaxed">
                Transforming ideas into production-ready applications
              </p>
              <div className="flex flex-wrap items-center gap-3 md:gap-4 pt-4">
                <a
                  href="https://github.com/MininduBimsara"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-11 h-11 md:w-12 md:h-12 border border-white/30 flex items-center justify-center hover:bg-white hover:text-black transition-all"
                >
                  <Github className="w-5 h-5" />
                </a>
                <a
                  href="#contact"
                  className="px-4 md:px-6 h-11 md:h-12 border border-white/30 flex items-center justify-center hover:bg-white hover:text-black transition-all text-sm md:text-base tracking-wider whitespace-nowrap"
                >
                  GET IN TOUCH
                </a>
                <a
                  href="https://drive.google.com/uc?export=download&id=1hSAtCexT93fsyc9tWZLb55lGh_dYK9IR"
                  download
                  className="px-4 md:px-6 h-11 md:h-12 border border-white/30 flex items-center justify-center gap-2 hover:bg-white hover:text-black transition-all text-sm md:text-base tracking-wider whitespace-nowrap"
                >
                  <Download className="w-4 h-4" />
                  <span>CV</span>
                </a>
              </div>
            </div>
            <div
              className="relative animate-fade-in"
              style={{ animationDelay: "200ms" }}
            >
              <Image
                src="/newblack.png"
                alt="Portfolio"
                width={800}
                height={800}
                className="w-full rounded-sm max-w-sm md:max-w-md lg:max-w-full aspect-[3/4] object-cover mx-auto"
                priority
                quality={90}
                sizes="(max-width: 1024px) 50vw, 50vw"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default HeroSection;
