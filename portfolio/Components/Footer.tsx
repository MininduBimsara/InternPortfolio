"use client";

import { ArrowUp, Github, Linkedin, Mail } from "lucide-react";

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="py-12 sm:py-16 px-4 sm:px-6 border-t border-white/10 bg-black">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col gap-8 sm:gap-4">
          {/* Left: Logo & Copyright */}
          <div className="text-center sm:text-left">
            <a
              href="#"
              className="text-xl sm:text-2xl font-light tracking-widest text-white hover:text-white/80 transition-colors duration-300"
            >
              PORTFOLIO
            </a>
            <p className="text-xs sm:text-sm text-white/50 mt-2">
              © {new Date().getFullYear()} All rights reserved.
            </p>
          </div>

          {/* Center: Social Links */}
          <div className="flex flex-col sm:flex-row items-center justify-center sm:justify-start gap-4">
            <a
              href="mailto:minindubim@gmail.com"
              className="w-12 h-12 border border-white/10 rounded-lg flex items-center justify-center transition-all duration-300 hover:border-white/30 hover:bg-white/5 text-white/60 hover:text-white group"
              aria-label="Email"
            >
              <Mail className="w-5 h-5 group-hover:scale-110 transition-transform duration-300" />
            </a>
            <a
              href="https://github.com/MininduBimsara"
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 border border-white/10 rounded-lg flex items-center justify-center transition-all duration-300 hover:border-white/30 hover:bg-white/5 text-white/60 hover:text-white group"
              aria-label="GitHub"
            >
              <Github className="w-5 h-5 group-hover:scale-110 transition-transform duration-300" />
            </a>
            <a
              href="https://www.linkedin.com/in/minindu-abeywardena"
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 border border-white/10 rounded-lg flex items-center justify-center transition-all duration-300 hover:border-white/30 hover:bg-white/5 text-white/60 hover:text-white group"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-5 h-5 group-hover:scale-110 transition-transform duration-300" />
            </a>
          </div>

          {/* Right: Back to top */}
          <button
            onClick={scrollToTop}
            className="group w-full sm:w-auto flex items-center justify-center gap-2 px-4 sm:px-6 py-2 sm:py-3 border border-white/10 rounded-lg transition-all duration-300 hover:border-white/30 hover:bg-white/5 text-white/70 hover:text-white"
          >
            <span className="text-xs sm:text-sm tracking-wider uppercase">
              Back to Top
            </span>
            <ArrowUp className="w-3 h-3 sm:w-4 sm:h-4 group-hover:-translate-y-1 transition-transform duration-300" />
          </button>
        </div>

        {/* Bottom decorative line */}
        <div className="mt-8 sm:mt-16 flex items-center justify-center gap-2 sm:gap-4 text-white/20">
          <div className="w-8 sm:w-16 h-px bg-gradient-to-r from-transparent to-white/30" />
          <span className="text-xs tracking-widest uppercase text-center">
            Designed & Developed with Passion
          </span>
          <div className="w-8 sm:w-16 h-px bg-gradient-to-l from-transparent to-white/30" />
        </div>
      </div>
    </footer>
  );
};

export default Footer;
