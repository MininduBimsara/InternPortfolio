"use client";

import { useEffect, useState } from "react";
import { ArrowUp, Github, Linkedin, Mail } from "lucide-react";
import { bebasNeue } from "@/app/fonts";

const Footer = () => {
  const [time, setTime] = useState("");

  useEffect(() => {
    const updateTime = () => {
      const options: Intl.DateTimeFormatOptions = {
        timeZone: "Asia/Colombo",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      };
      setTime(new Date().toLocaleTimeString("en-US", options));
    };

    updateTime();
    const interval = setInterval(updateTime, 60000);
    return () => clearInterval(interval);
  }, []);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  const navLinks = [
    { label: "Home", href: "#hero" },
    { label: "Skills", href: "#skills" },
    { label: "Research", href: "#research" },
    { label: "Experience", href: "#experience" },
    { label: "Projects", href: "#work" },
    { label: "Education", href: "#education" },
    { label: "Certifications", href: "#certifications" },
    { label: "Blog", href: "#blog" },
    { label: "Contact", href: "#contact" }
  ];

  return (
    <footer className="py-16 sm:py-24 px-4 sm:px-6 border-t border-black/10 bg-[#f8f7f4] relative overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8 pb-14 border-b border-black/10">
          
          {/* Brand & Local Time Status */}
          <div className="md:col-span-5 space-y-6">
            <div>
              <a
                href="#"
                className={`${bebasNeue.className} text-3xl sm:text-4xl tracking-widest text-black hover:text-amber-700 transition-colors duration-300`}
              >
                MININDU BIMSARA
              </a>
              <p className="text-xs sm:text-sm text-black/55 max-w-sm mt-3 leading-relaxed font-light">
                Full-Stack Software Engineer. Building production-grade web systems, GIS integrations, and applied AI.
              </p>
            </div>

            {/* Local Status Widget */}
            <div className="flex items-center gap-6 text-xs text-black/60 bg-black/[0.02] border border-black/5 p-3.5 max-w-sm">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span className="font-semibold tracking-wider uppercase text-[10px]">Available</span>
              </div>
              <div className="h-4 w-px bg-black/15" />
              <div>
                <span className="text-[10px] text-black/40 block tracking-widest uppercase">Colombo, LK</span>
                <span className="font-medium">{time || "12:00 PM"}</span>
              </div>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="text-[10px] sm:text-xs font-bold tracking-widest text-black/40 uppercase">
              Navigation
            </h4>
            <div className="grid grid-cols-2 gap-2">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-xs sm:text-sm text-black/60 hover:text-amber-700 transition-colors font-light"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* Connect & Back to Top */}
          <div className="md:col-span-3 flex flex-col justify-between items-start md:items-end gap-6 md:gap-0">
            <div className="space-y-4 w-full md:text-right">
              <h4 className="text-[10px] sm:text-xs font-bold tracking-widest text-black/40 uppercase">
                Connect
              </h4>
              <div className="flex items-center gap-2.5 md:justify-end">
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
                    className="w-10 h-10 border border-black/10 bg-white flex items-center justify-center text-black/50 hover:text-white hover:bg-black hover:border-black transition-all duration-300"
                    aria-label={label}
                  >
                    <Icon className="w-4 h-4 transition-transform duration-350" />
                  </a>
                ))}
              </div>
            </div>

            <button
              onClick={scrollToTop}
              className="w-12 h-12 rounded-full border border-black/15 bg-white text-black hover:bg-black hover:text-white flex items-center justify-center transition-all duration-300 group shadow-sm"
              aria-label="Back to Top"
            >
              <ArrowUp className="w-4 h-4 group-hover:-translate-y-0.5 transition-transform duration-300" />
            </button>
          </div>

        </div>

        {/* Large Typographic Watermark Signature */}
        <div className="py-8 select-none overflow-hidden flex justify-center border-b border-black/10">
          <span
            className={`${bebasNeue.className} text-4xl sm:text-6xl md:text-7xl lg:text-[7vw] leading-none tracking-[0.15em] text-transparent uppercase whitespace-nowrap`}
            style={{ WebkitTextStroke: "1px rgba(0,0,0,0.06)" }}
          >
            MININDU BIMSARA
          </span>
        </div>

        {/* Bottom Strip */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[11px] text-black/40 tracking-wider">
            © {new Date().getFullYear()} Minindu Bimsara. All rights reserved.
          </p>
          <div className="flex items-center gap-2 text-black/25">
            <span className="text-[9px] tracking-widest uppercase font-semibold">Built with Next.js & Tailwind</span>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
