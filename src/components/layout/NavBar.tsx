"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { m, AnimatePresence } from "framer-motion";
import { Cpu, ChevronDown, Menu, X, ArrowRight } from "lucide-react";
import { ZeroBotsLogo } from "@/components/graphic/ZeroBotsLogo";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import { SECTION_IDS, handleSectionLink, scrollToSection, sectionBox, setHash } from "@/lib/scroll";

export const NavBar = () => {
  const pathname = usePathname();
  const [isProductsDropdownOpen, setIsProductsDropdownOpen] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isMobileProductsOpen, setIsMobileProductsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  // Products menu: open on hover, but wait a moment before closing so the
  // pointer can travel from the button down into the menu without losing it.
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const openProducts = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setIsProductsDropdownOpen(true);
  };
  const closeProductsSoon = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setIsProductsDropdownOpen(false), 220);
  };
  useEffect(() => () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
  }, []);

  useEffect(() => {
    setIsMobileOpen(false);
    setIsProductsDropdownOpen(false);
  }, [pathname]);

  useEffect(() => {
    // `e` is only set for real scroll events: the first check on mount must not
    // touch the URL, or it would wipe a #section the page is about to jump to.
    const handleScroll = (e?: Event) => {
      const currentScroll = window.scrollY;
      setScrolled(currentScroll > 20);

      // Section tracking: a line 40% down the screen decides which section is "current",
      // and the address bar follows it (#about, #careers…; home shows a clean URL).
      const probe = window.innerHeight * 0.4;

      for (const section of SECTION_IDS) {
        const element = document.getElementById(section);
        if (element) {
          const { top, bottom } = sectionBox(element).getBoundingClientRect();

          if (probe >= top && probe < bottom) {
            setActiveSection(section);
            if (e && window.location.pathname === "/") setHash(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll(); // Initial check
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    if (pathname !== "/") return; // Other pages: let the link navigate to /#id
    if (scrollToSection(id)) {
      e.preventDefault();
      setIsMobileOpen(false);
      setIsProductsDropdownOpen(false);
    }
  };

  const isProductsActive = activeSection === "hardware";

  return (
    <>
      <header className="fixed top-4 sm:top-6 inset-x-0 z-50 flex justify-center px-4 pointer-events-none">
        <nav
          className={`pointer-events-auto w-full max-w-6xl transition-all duration-500 rounded-full px-4 sm:px-6 py-3 flex items-center justify-between border ${scrolled
              ? "bg-canvas/80 backdrop-blur-2xl border-white/10 shadow-[0_10px_40px_rgba(0,0,0,0.8)]"
              : "bg-transparent border-transparent"
            }`}
        >
          {/* LOGO */}
          <div className="flex-1 flex items-center justify-start">
            <Link
              href="/"
              onClick={(e) => handleSectionLink(e, "home")}
              className="flex items-center gap-2 group transition-transform hover:scale-105"
              aria-label="ZeroBots Home"
            >
              <ZeroBotsLogo size="sm" useBrandFont={true} />
            </Link>
          </div>

          {/* DESKTOP NAVIGATION LINKS */}
          <div className={`hidden md:flex items-center justify-center gap-2 p-1.5 rounded-full ${scrolled ? '' : 'bg-canvas/40 backdrop-blur-md border border-white/5'}`}>
            <Link
              href="#home"
              onClick={(e) => handleNavClick(e, "home")}
              className={`px-4 sm:px-5 py-2 rounded-full text-sm font-medium tracking-wide transition-all ${activeSection === "home"
                  ? "text-white bg-white/10"
                  : "text-slate-400 hover:text-white hover:bg-white/5"
                }`}
            >
              Home
            </Link>

            <Link
              href="#about"
              onClick={(e) => handleNavClick(e, "about")}
              className={`px-4 sm:px-5 py-2 rounded-full text-sm font-medium tracking-wide transition-all ${activeSection === "about"
                  ? "text-white bg-white/10"
                  : "text-slate-400 hover:text-white hover:bg-white/5"
                }`}
            >
              About
            </Link>

            {/* PRODUCTS DROPDOWN */}
            <div
              className="relative"
              onMouseEnter={openProducts}
              onMouseLeave={closeProductsSoon}
            >
              <button
                type="button"
                onClick={() => setIsProductsDropdownOpen(!isProductsDropdownOpen)}
                className={`flex items-center gap-1 pl-4 pr-3 sm:pl-5 sm:pr-4 py-2 rounded-full text-sm font-medium tracking-wide transition-all cursor-pointer ${isProductsActive
                    ? "text-white bg-white/10"
                    : "text-slate-400 hover:text-white hover:bg-white/5"
                  }`}
                aria-expanded={isProductsDropdownOpen}
                aria-haspopup="true"
              >
                <span>Products</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${isProductsDropdownOpen ? "rotate-180 text-white" : "text-slate-500"
                    }`}
                />
              </button>

              {/* PRODUCTS DROPDOWN MENU */}
              <AnimatePresence>
                {isProductsDropdownOpen && (
                  <m.div
                    initial={{ opacity: 0, y: 12, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.96 }}
                    transition={{ duration: 0.2, ease: "easeOut" }}
                    className="absolute top-full left-1/2 -translate-x-1/2 mt-4 w-80 p-3 rounded-[1.5rem] before:absolute before:-top-5 before:inset-x-0 before:h-5 before:content-[''] bg-panel/95 backdrop-blur-3xl border border-white/10 shadow-[0_20px_60px_rgba(0,0,0,0.8)] z-50 pointer-events-auto"
                  >
                    <div className="text-[10px] uppercase font-mono tracking-widest text-slate-500 px-3 py-2 border-b border-white/5 flex items-center justify-between mb-2">
                      <span>Robotics Hardware</span>
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
                    </div>

                    <div className="grid gap-1">
                      <Link
                        href="#hardware"
                        onClick={(e) => handleNavClick(e, "hardware")}
                        className="group flex items-center gap-4 p-3 rounded-xl hover:bg-white/5 border border-transparent transition-all"
                      >
                        <div className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-slate-300 group-hover:scale-105 group-hover:text-white transition-all shrink-0">
                          <Cpu className="w-5 h-5" />
                        </div>
                        <div className="text-sm font-medium text-white group-hover:text-cyan-200 flex items-center gap-1 transition-colors">
                          Blob Desktop Companion
                          <ArrowRight className="w-3 h-3 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                        </div>
                      </Link>
                    </div>
                  </m.div>
                )}
              </AnimatePresence>
            </div>

            <Link
              href="#careers"
              onClick={(e) => handleNavClick(e, "careers")}
              className={`px-4 sm:px-5 py-2 rounded-full text-sm font-medium tracking-wide transition-all ${activeSection === "careers"
                  ? "text-white bg-white/10"
                  : "text-slate-400 hover:text-white hover:bg-white/5"
                }`}
            >
              Careers
            </Link>
          </div>

          <div className="flex-1 flex items-center justify-end gap-2 sm:gap-3">
            <ThemeToggle />
            <Link
              href="#enquiries"
              onClick={(e) => handleNavClick(e, "enquiries")}
              className="hidden sm:inline-flex relative items-center gap-2 px-6 py-2.5 rounded-full text-xs font-semibold uppercase tracking-widest text-black bg-white hover:bg-slate-200 transition-all shadow-[0_0_20px_rgba(255,255,255,0.1)] hover:shadow-[0_0_30px_rgba(255,255,255,0.2)] cursor-pointer cyber-btn"
            >
              <span>Enquiries</span>
            </Link>
            <button
              type="button"
              onClick={() => setIsMobileOpen(!isMobileOpen)}
              className="md:hidden p-2 rounded-full text-slate-300 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 focus:outline-none"
              aria-label="Toggle navigation menu"
            >
              {isMobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </nav>
      </header>

      {/* MOBILE DRAWER */}
      <AnimatePresence>
        {isMobileOpen && (
          <m.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-x-4 top-24 z-40 md:hidden bg-panel/95 backdrop-blur-3xl border border-white/10 rounded-[2rem] p-6 shadow-[0_30px_60px_rgba(0,0,0,0.9)] max-h-[80vh] overflow-y-auto"
          >
            <div className="flex flex-col gap-2">
              <Link
                href="#home"
                onClick={(e) => handleNavClick(e, "home")}
                className={`p-4 rounded-2xl text-base font-medium transition-colors ${activeSection === "home" ? "bg-white/10 text-white font-semibold" : "text-slate-300 hover:bg-white/5"
                  }`}
              >
                Home
              </Link>

              <Link
                href="#about"
                onClick={(e) => handleNavClick(e, "about")}
                className={`p-4 rounded-2xl text-base font-medium transition-colors ${activeSection === "about"
                    ? "bg-white/10 text-white font-semibold"
                    : "text-slate-300 hover:bg-white/5"
                  }`}
              >
                About
              </Link>

              {/* Mobile Products Accordion */}
              <div className="flex flex-col">
                <button
                  type="button"
                  onClick={() => setIsMobileProductsOpen(!isMobileProductsOpen)}
                  className={`flex items-center justify-between p-4 rounded-2xl text-base font-medium transition-colors ${isProductsActive ? "bg-white/10 text-white" : "text-slate-300 hover:bg-white/5"
                    }`}
                >
                  <span>Products</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform duration-200 ${isMobileProductsOpen ? "rotate-180 text-white" : "text-slate-500"
                      }`}
                  />
                </button>

                {isMobileProductsOpen && (
                  <div className="ml-4 pl-4 border-l border-white/10 flex flex-col gap-2 mt-2 mb-2">
                    <Link
                      href="#hardware"
                      onClick={(e) => handleNavClick(e, "hardware")}
                      className="flex items-center gap-3 p-3 rounded-xl text-sm text-slate-300 hover:text-white hover:bg-white/5"
                    >
                      <Cpu className="w-5 h-5 text-slate-400" />
                      <span className="font-medium">Blob Desktop Companion</span>
                    </Link>
                  </div>
                )}
              </div>

              <Link
                href="#careers"
                onClick={(e) => handleNavClick(e, "careers")}
                className={`p-4 rounded-2xl text-base font-medium transition-colors ${activeSection === "careers" ? "bg-white/10 text-white font-semibold" : "text-slate-300 hover:bg-white/5"
                  }`}
              >
                Careers
              </Link>

              <div className="pt-4 mt-2 border-t border-white/10">
                <Link
                  href="#enquiries"
                  onClick={(e) => handleNavClick(e, "enquiries")}
                  className="w-full py-4 rounded-2xl bg-white text-black font-semibold text-center text-sm uppercase tracking-widest shadow-[0_0_20px_rgba(255,255,255,0.1)] block"
                >
                  Enquiries
                </Link>
              </div>
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </>
  );
};
