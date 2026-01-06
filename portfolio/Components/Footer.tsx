"use client";

import { ArrowUp, Github, Linkedin, Mail } from "lucide-react";

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="py-16 px-6 border-t border-white/10 bg-black">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Left: Logo & Copyright */}
          <div className="text-center md:text-left">
            <a
              href="#"
              className="text-2xl font-light tracking-widest text-white hover:text-white/80 transition-colors duration-300"
            >
              PORTFOLIO
            </a>
            <p className="text-sm text-white/50 mt-2">
              © {new Date().getFullYear()} All rights reserved.
            </p>
          </div>

          {/* Center: Social Links */}
          <div className="flex items-center gap-4">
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
              href="https://linkedin.com/in/minindu-bimsara"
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
            className="group flex items-center gap-2 px-6 py-3 border border-white/10 rounded-lg transition-all duration-300 hover:border-white/30 hover:bg-white/5 text-white/70 hover:text-white"
          >
            <span className="text-sm tracking-wider uppercase">
              Back to Top
            </span>
            <ArrowUp className="w-4 h-4 group-hover:-translate-y-1 transition-transform duration-300" />
          </button>
        </div>

        {/* Bottom decorative line */}
        <div className="mt-16 flex items-center justify-center gap-4 text-white/20">
          <div className="w-16 h-px bg-gradient-to-r from-transparent to-white/30" />
          <span className="text-xs tracking-widest uppercase">
            Designed & Developed with Passion
          </span>
          <div className="w-16 h-px bg-gradient-to-l from-transparent to-white/30" />
        </div>
      </div>
    </footer>
  );
};

export default Footer;
