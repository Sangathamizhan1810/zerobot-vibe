"use client";

import { useRef } from "react";
import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { gsap, SplitText } from "@/lib/gsap";
import { useScrollScene } from "@/lib/useScrollScene";
import { zeroBotsFont } from "@/app/fonts";
import { handleSectionLink, scrollToSection } from "@/lib/scroll";
import { ZeroBotsLogo } from "@/components/graphic/ZeroBotsLogo";

import { SOCIAL_LINKS } from "@/data/socials";
export { SOCIAL_LINKS };

// Instagram Icon SVG
function InstagramIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

// LinkedIn Icon SVG
function LinkedinIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}

// Modern X (formerly Twitter) Icon SVG
function XIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

export const Footer = () => {
  const footerRef = useRef<HTMLElement>(null);

  // Sign-off: the name drops in letter by letter, each piece settling like a part placed on a bench
  useScrollScene(footerRef, ({ q }) => {
    const chars = SplitText.create(q(".footer-sign"), { type: "chars" }).chars;
    gsap.fromTo(
      chars,
      { yPercent: -140, rotation: () => gsap.utils.random(-50, 50), opacity: 0 },
      {
        yPercent: 0,
        rotation: 0,
        opacity: 1,
        ease: "bounce.out",
        stagger: { each: 0.08, from: "random" },
        scrollTrigger: { trigger: q(".footer-sign-wrap")[0], start: "top bottom", end: "bottom bottom", scrub: 1 },
      }
    );
  });

  return (
    <footer ref={footerRef} className="w-full bg-canvas/95 backdrop-blur-xl border-t border-white/10 text-slate-300 relative z-20 overflow-hidden font-sans">
      {/* Main Footer Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 sm:pt-16 pb-8 sm:pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-10 sm:pb-12 border-b border-white/10">

          {/* COLUMN 1: Brand & Elevator Pitch (Cols 1-4) */}
          <div className="lg:col-span-4 flex flex-col items-start gap-4">
            <Link href="/" onClick={(e) => handleSectionLink(e, "home")} className="flex items-center gap-2 group transition-transform hover:scale-105 inline-block" aria-label="ZeroBots Home">
              <ZeroBotsLogo size="sm" useBrandFont={true} />
            </Link>

            <p className="text-sm text-slate-400 leading-relaxed max-w-sm mt-1 font-normal">
              ZeroBots is an emerging robotics and digital engineering startup developing Blob, our intelligent desktop companion robot, alongside modern digital software solutions.
            </p>

            {/* Systems Status Indicator */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-medium tracking-wide text-slate-300 mt-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>SYSTEMS ONLINE</span>
            </div>

            {/* Social Media Links */}
            <div className="mt-6">
              <div className="flex items-center gap-3">
                {/* Instagram */}
                <a
                  href={SOCIAL_LINKS.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Follow ZeroBots on Instagram"
                  className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-slate-300 hover:text-white hover:border-white/30 hover:bg-white/10 transition-all group cursor-pointer"
                >
                  <InstagramIcon className="w-4 h-4 group-hover:scale-110 transition-transform" />
                </a>

                {/* LinkedIn */}
                <a
                  href={SOCIAL_LINKS.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Connect with ZeroBots on LinkedIn"
                  className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-slate-300 hover:text-white hover:border-white/30 hover:bg-white/10 transition-all group cursor-pointer"
                >
                  <LinkedinIcon className="w-4 h-4 group-hover:scale-110 transition-transform" />
                </a>

                {/* X (formerly Twitter) */}
                <a
                  href={SOCIAL_LINKS.x}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Follow ZeroBots on X"
                  className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-slate-300 hover:text-white hover:border-white/30 hover:bg-white/10 transition-all group cursor-pointer"
                >
                  <XIcon className="w-4 h-4 group-hover:scale-110 transition-transform" />
                </a>
              </div>
            </div>
          </div>

          {/* COLUMN 2: Hardware Products (Cols 5-7) */}
          <div className="lg:col-span-3 flex flex-col gap-3">
            <span className="text-xs uppercase tracking-widest text-white font-medium border-b border-white/10 pb-2 inline-block">
              Products
            </span>
            <ul className="space-y-3 text-sm mt-2">
              <li>
                <Link
                  href="/#hardware"
                  onClick={(e) => handleSectionLink(e, "hardware")}
                  className="text-sm font-medium tracking-wide text-slate-400 hover:text-white transition-all"
                >
                  Our Products
                </Link>
              </li>
              <li>
                <Link
                  href="/#hardware"
                  onClick={(e) => handleSectionLink(e, "hardware")}
                  className="text-sm font-medium tracking-wide text-slate-400 hover:text-white inline-flex items-center gap-2 transition-all"
                >
                  <span>Blob Companion</span>
                  <span className="text-[10px] font-medium tracking-wide px-2 py-0.5 rounded-full bg-white/10 text-slate-300 border border-white/10">Soon</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* COLUMN 3: Company & Contact (Cols 10-12) */}
          <div className="lg:col-span-3 flex flex-col gap-3">
            <span className="text-xs uppercase tracking-widest text-white font-medium border-b border-white/10 pb-2 inline-block">
              Company &amp; Contact
            </span>
            <ul className="space-y-3 text-sm mt-2">
              <li>
                <Link
                  href="/#about"
                  onClick={(e) => handleSectionLink(e, "about")}
                  className="text-sm font-medium tracking-wide text-slate-400 hover:text-white transition-all"
                >
                  About ZeroBots
                </Link>
              </li>
              <li>
                <Link
                  href="/#enquiries"
                  onClick={(e) => handleSectionLink(e, "enquiries")}
                  className="text-sm font-medium tracking-wide text-slate-400 hover:text-white transition-all"
                >
                  Contact &amp; Inquiries
                </Link>
              </li>
              <li>
                <Link
                  href="/#enquiries"
                  onClick={(e) => handleSectionLink(e, "enquiries")}
                  className="text-sm font-medium tracking-wide text-slate-400 hover:text-white transition-all"
                >
                  Inquire About Blob
                </Link>
              </li>
              <li>
                <Link
                  href="/#careers"
                  onClick={(e) => handleSectionLink(e, "careers")}
                  className="text-sm font-medium tracking-wide text-slate-400 hover:text-white transition-all"
                >
                  Careers
                </Link>
              </li>
            </ul>
          </div>

        </div>

        {/* BOTTOM BAR: Copyright, Legal & Back to Top */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-6 text-xs text-slate-500 tracking-wide text-center sm:text-left">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-6 gap-y-2">
            <span>&copy; {new Date().getFullYear()} ZeroBots. All rights reserved.</span>
            <span className="text-slate-700 hidden sm:inline">|</span>
            <Link href="/" className="hover:text-white transition-colors">
              Privacy Architecture
            </Link>
            <Link href="/" className="hover:text-white transition-colors">
              Terms of Service
            </Link>
          </div>

          <button
            type="button"
            onClick={() => scrollToSection("home")}
            className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors px-4 py-2 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 cursor-pointer font-medium tracking-wide"
            aria-label="Scroll back to top"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* SIGN-OFF */}
      <div className="footer-sign-wrap overflow-hidden select-none pointer-events-none" aria-hidden="true">
        <div className={`${zeroBotsFont.className} footer-sign text-center whitespace-nowrap leading-[0.8] text-[14.5vw] tracking-[0.02em] text-white/[0.06] translate-y-[8%]`}>
          ZER<span className="text-cyan-400/20">O</span>BOTS
        </div>
      </div>
    </footer>
  );
};
