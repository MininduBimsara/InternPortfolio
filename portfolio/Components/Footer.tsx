"use client";

import { ArrowUp, Github, Linkedin, Mail } from "lucide-react";
import { Bebas_Neue } from "next/font/google";

const bebasNeue = Bebas_Neue({ weight: "400", subsets: ["latin"] });

const Footer = () => {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="py-12 sm:py-16 px-4 sm:px-6 border-t border-black/10 bg-[#f8f7f4]">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 sm:gap-8">
          {/* Logo & Copyright */}
          <div className="text-center sm:text-left">
            <a
              href="#"
              className={`${bebasNeue.className} text-2xl sm:text-3xl tracking-widest text-black hover:text-black/60 transition-colors duration-300`}
            >
              MININDU BIMSARA
            </a>
            <p className="text-[10px] sm:text-xs text-black/40 mt-1.5 tracking-wide">
              © {new Date().getFullYear()} All rights reserved.
            </p>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-3">
            {[
              { href: "mailto:minindubim@gmail.com", Icon: Mail, label: "Email" },
              { href: "https://github.com/MininduBimsara", Icon: Github, label: "GitHub" },
              { href: "https://www.linkedin.com/in/minindu-abeywardena", Icon: Linkedin, label: "LinkedIn" },
            ].map(({ href, Icon, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 sm:w-11 sm:h-11 border border-black/15 flex items-center justify-center text-black/50 hover:text-black hover:border-black hover:bg-black hover:text-white transition-all duration-300 group"
                aria-label={label}
              >
                <Icon className="w-4 h-4 sm:w-5 sm:h-5 group-hover:scale-110 transition-transform duration-300" />
              </a>
            ))}
          </div>

          {/* Back to top */}
          <button
            onClick={scrollToTop}
            className="group flex items-center gap-2 px-5 py-2.5 border border-black/15 text-black/60 hover:text-black hover:border-black hover:bg-black hover:text-white transition-all duration-300"
          >
            <span className="text-[10px] sm:text-xs tracking-widest uppercase font-semibold">Back to Top</span>
            <ArrowUp className="w-3 h-3 sm:w-4 sm:h-4 group-hover:-translate-y-1 transition-transform duration-300" />
          </button>
        </div>

        {/* Bottom line */}
        <div className="mt-10 sm:mt-12 pt-6 border-t border-black/10 flex items-center justify-center gap-3 text-black/25">
          <div className="w-8 sm:w-16 h-px bg-gradient-to-r from-transparent to-black/20" />
          <span className="text-[10px] tracking-widest uppercase text-center">Designed & Developed with Passion</span>
          <div className="w-8 sm:w-16 h-px bg-gradient-to-l from-transparent to-black/20" />
        </div>
      </div>
    </footer>
  );
};

export default Footer;
