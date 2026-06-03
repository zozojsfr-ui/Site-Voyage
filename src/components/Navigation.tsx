/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { Menu, X, Globe, Compass, PlaneTakeoff } from "lucide-react";

interface NavigationProps {
  onPlanTripClick: () => void;
  activeSection: string;
}

export default function Navigation({ onPlanTripClick, activeSection }: NavigationProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setIsMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // height of navbar
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <header
      id="main-nav"
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-background-warm/95 backdrop-blur-md border-b border-surface-container/40 shadow-sm py-4"
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
        {/* Logo */}
        <div 
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="cursor-pointer flex items-center gap-2 group"
        >
          <img
            src="https://lh3.googleusercontent.com/aida/ADBb0uiPCrsZPnqhiEuI_P_rDBF6BBxx5x6j1ugWShhiYSBp9YHxz7IvCyxdAsmU5bjC8qq5QZ4mhbSW221dCH24Y4GiBafP49c5Tv-Q09dLjGcVqwPw6gpJ645ELBDBNvhnIRhPT25vWPRQAkYXddkY6x1qj47bKl3VCMpAGsXvxG4bPqSyKOZpvyRUjkzrC6MvuWHaWeU-3MmIkBqjkEMMF90QQlmjiDqYT74jjGdR68DDWMdSaNe21MZgxpDnKMoeXQO_ygppOs4AWD8"
            alt="Evasia Logo"
            className="h-10 w-auto opacity-90 group-hover:opacity-100 transition-opacity"
          />
        </div>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center gap-10">
          {[
            { label: "Accueil", target: "hero" },
            { label: "Destinations", target: "destinations" },
            { label: "Services", target: "services" },
            { label: "Philosophie", target: "philosophy" },
            { label: "Témoignages", target: "testimonials" }
          ].map((item) => (
            <button
              key={item.target}
              onClick={() => scrollToSection(item.target)}
              className={`font-sans text-sm tracking-wide transition-all duration-300 relative py-1 hover:text-primary ${
                activeSection === item.target
                  ? "text-primary font-medium"
                  : "text-muted-grey"
              }`}
            >
              {item.label}
              {activeSection === item.target && (
                <span className="absolute bottom-0 left-0 w-full h-[1.5px] bg-primary animate-fade-in" />
              )}
            </button>
          ))}
        </nav>

        {/* Action Button */}
        <div className="hidden md:flex items-center gap-4">
          <button
            onClick={onPlanTripClick}
            className="flex items-center gap-2 bg-primary text-white hover:bg-neutral-charcoal px-6 py-2.5 rounded-full font-serif text-sm transition-all duration-300 shadow-md hover:shadow-lg active:scale-95 cursor-pointer"
          >
            <PlaneTakeoff className="w-4 h-4" />
            <span>Plan My Trip</span>
          </button>
        </div>

        {/* Mobile menu trigger */}
        <div className="md:hidden flex items-center gap-4">
          <button
            onClick={onPlanTripClick}
            className="bg-primary text-white p-2 rounded-full shadow-md hover:opacity-90 active:scale-95"
            aria-label="Plan My Trip"
          >
            <PlaneTakeoff className="w-4 h-4" />
          </button>
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-1.5 text-neutral-charcoal hover:text-primary transition-colors focus:outline-none"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-background-warm/98 backdrop-blur-lg border-b border-surface-container shadow-xl py-6 px-8 animate-slide-down">
          <div className="flex flex-col gap-5">
            {[
              { label: "Accueil", target: "hero" },
              { label: "Destinations", target: "destinations" },
              { label: "Services", target: "services" },
              { label: "Philosophie", target: "philosophy" },
              { label: "Témoignages", target: "testimonials" }
            ].map((item) => (
              <button
                key={item.target}
                onClick={() => scrollToSection(item.target)}
                className={`text-left font-serif text-lg py-1 border-b border-surface-container/50 ${
                  activeSection === item.target ? "text-primary font-medium" : "text-muted-grey"
                }`}
              >
                {item.label}
              </button>
            ))}
            <button
              onClick={() => {
                setIsMobileMenuOpen(false);
                onPlanTripClick();
              }}
              className="mt-4 flex items-center justify-center gap-2 bg-primary text-white py-3 rounded-full font-serif text-base tracking-wide shadow-md active:scale-95"
            >
              <PlaneTakeoff className="w-4 h-4" />
              <span>Concevoir mon voyage</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
