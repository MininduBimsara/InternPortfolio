"use client";

import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

interface HeaderProps {
  scrollY?: number;
}

const Header: React.FC<HeaderProps> = ({ scrollY: externalScrollY }) => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isScrolled =
    typeof externalScrollY === "number" ? externalScrollY > 50 : scrolled;

  if (!isMounted) {
    return (
      <header className="fixed top-0 left-0 right-0 z-50 bg-transparent">
        <nav className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <a href="#" className="text-xl font-light tracking-tight"></a>
          <ul className="hidden md:flex items-center gap-8"></ul>
          <div className="flex items-center gap-4">
            <a
              className="hidden sm:inline text-sm tracking-wider text-white/80"
              href="#hero"
            >
              Minindu Bimsara
            </a>
            <button
              className="md:hidden w-10 h-10 border border-white/30 flex items-center justify-center"
              aria-label="Toggle menu"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </nav>
      </header>
    );
  }

  const navItems = [
    { label: "Skills", href: "#skills" },
    { label: "Experience", href: "#experience" },
    { label: "Projects", href: "#work" },
    { label: "Education", href: "#education" },
    { label: "Blog", href: "#blog" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? "bg-black/90 backdrop-blur-md border-b border-white/10 text-white"
          : "bg-transparent text-black"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 h-16 sm:h-20 flex items-center justify-between">
        {/* Logo */}
        <a
          href="#"
          className="text-xl font-black tracking-tighter hover:opacity-75 transition-opacity"
        >
          MB
        </a>

        {/* Desktop Navigation */}
        <ul className="hidden md:flex items-center gap-6 lg:gap-8">
          {navItems.map((item) => (
            <li key={item.label}>
              <a
                href={item.href}
                className={`text-xs tracking-widest font-medium uppercase transition-colors relative group ${
                  isScrolled
                    ? "text-white/70 hover:text-white"
                    : "text-black/70 hover:text-black"
                }`}
              >
                {item.label}
                <span
                  className={`absolute -bottom-1 left-0 w-0 h-px transition-all duration-300 group-hover:w-full ${
                    isScrolled ? "bg-white" : "bg-black"
                  }`}
                />
              </a>
            </li>
          ))}
          {/* Amber Dot Status Indicator */}
          <li className="w-2.5 h-2.5 rounded-full bg-amber-600 animate-pulse ml-2" />
        </ul>

        <div className="flex items-center gap-2 sm:gap-4">
          <div className="flex items-center gap-3">
            <a
              className={`hidden sm:inline text-xs tracking-widest uppercase font-medium whitespace-nowrap ${
                isScrolled ? "text-white/80" : "text-black/80"
              }`}
              href="#hero"
            >
              Minindu Bimsara
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            className={`md:hidden w-9 h-9 sm:w-10 sm:h-10 border flex items-center justify-center transition-all ${
              isScrolled
                ? "border-white/30 text-white hover:bg-white hover:text-black"
                : "border-black/30 text-black hover:bg-black hover:text-white"
            }`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? (
              <X className="w-4 h-4 sm:w-5 sm:h-5" />
            ) : (
              <Menu className="w-4 h-4 sm:w-5 sm:h-5" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 bg-[#f8f7f4] border-b border-black/10 ${
          menuOpen ? "max-h-96" : "max-h-0"
        }`}
      >
        <ul className="px-4 sm:px-6 py-4 space-y-2 sm:space-y-4">
          {navItems.map((item) => (
            <li key={item.label}>
              <a
                href={item.href}
                className="block text-[10px] sm:text-xs tracking-widest uppercase font-semibold text-black/60 hover:text-black transition-colors py-2"
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
};

export default Header;
