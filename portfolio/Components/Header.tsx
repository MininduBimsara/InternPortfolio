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
          ? "bg-black/80 backdrop-blur-md border-b border-white/10"
          : "bg-transparent"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 h-16 sm:h-20 flex items-center justify-between">
        {/* Logo */}
        <a
          href="#"
          className="text-lg sm:text-xl font-light tracking-tight hover:text-white/70 transition-colors"
        ></a>

        {/* Desktop Navigation */}
        <ul className="hidden md:flex items-center gap-6 lg:gap-8">
          {navItems.map((item) => (
            <li key={item.label}>
              <a
                href={item.href}
                className="text-xs sm:text-sm tracking-wider text-white/70 hover:text-white transition-colors relative group"
              >
                {item.label}
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-white transition-all duration-300 group-hover:w-full" />
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2 sm:gap-4">
          <div className="flex items-center gap-3">
            <a
              className="hidden sm:inline text-xs sm:text-sm tracking-wider text-white/80 whitespace-nowrap"
              href="#hero"
            >
              Minindu Bimsara
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden w-9 h-9 sm:w-10 sm:h-10 border border-white/30 flex items-center justify-center hover:bg-white hover:text-black transition-all"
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
        className={`md:hidden overflow-hidden transition-all duration-300 bg-black/95 backdrop-blur-md ${
          menuOpen ? "max-h-96 border-b border-white/10" : "max-h-0"
        }`}
      >
        <ul className="px-4 sm:px-6 py-3 sm:py-4 space-y-2 sm:space-y-4">
          {navItems.map((item) => (
            <li key={item.label}>
              <a
                href={item.href}
                className="block text-xs sm:text-sm tracking-wider text-white/70 hover:text-white transition-colors py-2"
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
