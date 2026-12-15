"use client";

import { useRef } from "react";
import { Sparkles } from "lucide-react";
import { gsap, SplitText } from "@/lib/gsap";
import { useScrollScene } from "@/lib/useScrollScene";
import { FadeInSection } from "@/components/layout/FadeInSection";
import { RobotPart } from "@/components/graphic/RobotParts";

/**
 * "Engineering purpose" — the paragraph reads itself in word by word,
 * the cards rise out of depth, and a servo and a chip fly in and dock
 * into their slots on the cards.
 */
export function ParadigmSection() {
  const root = useRef<HTMLElement>(null);

  useScrollScene(root, ({ q, mobile }) => {
    const words = SplitText.create(q(".para-read"), { type: "words" }).words;
    gsap.fromTo(
      words,
      { opacity: 0.12 },
      {
        opacity: 1,
        stagger: 0.1,
        ease: "none",
        scrollTrigger: { trigger: q(".para-read")[0], start: "top 85%", end: "bottom 45%", scrub: true },
      }
    );

    const grid = q(".para-grid")[0];
    gsap.fromTo(
      q(".para-card"),
      { y: 180, z: -260, rotationX: 26, opacity: 0 },
      {
        y: 0,
        z: 0,
        rotationX: 0,
        opacity: 1,
        stagger: 0.18,
        ease: "power2.out",
        scrollTrigger: { trigger: grid, start: "top 95%", end: mobile ? "top 45%" : "top 40%", scrub: 1 },
      }
    );

    const dock = gsap.timeline({
      scrollTrigger: { trigger: grid, start: "top 75%", end: mobile ? "top 20%" : "top 15%", scrub: 1 },
    });
    dock
      .fromTo(
        q(".dock-servo"),
        { x: 520, y: -320, rotation: 170, scale: 0.5, opacity: 0 },
        { x: 0, y: 0, rotation: 0, scale: 1, opacity: 1, ease: "expo.out", duration: 1 },
        0
      )
      .fromTo(
        q(".dock-chip"),
        { x: -460, y: 260, rotation: -200, scale: 0.4, opacity: 0 },
        { x: 0, y: 0, rotation: 0, scale: 1, opacity: 1, ease: "expo.out", duration: 1 },
        0.15
      )
      .fromTo(q(".dock-flash"), { scale: 0.4, opacity: 0 }, { scale: 1.5, opacity: 0.9, duration: 0.15, stagger: 0.15 }, 0.85)
      .to(q(".dock-flash"), { opacity: 0, duration: 0.25, stagger: 0.15 }, 1.0);

    // Docked parts keep idling gently
    gsap.to(q(".dock-idle"), { rotation: "random(-6, 6)", y: "random(-6, 6)", duration: 3, ease: "sine.inOut", repeat: -1, yoyo: true, repeatRefresh: true });
  });

  return (
    <FadeInSection className="relative" still ref={root}>
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center md:text-left mb-16 md:mb-24 md:max-w-2xl">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-white mb-6">
            Engineering <span className="text-slate-500 italic">purpose</span>.
          </h2>
          <p className="para-read text-slate-300 text-base md:text-lg lg:text-xl font-light leading-relaxed">
            We reject the superficial. Our architecture is built on a foundation of robust, lean control logic mapped to highly tactile physical and digital interfaces. Welcome to the era of substantial, undeniable craftsmanship.
          </p>
        </div>

        <div className="para-grid grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-8" style={{ perspective: "1200px" }}>
          <div className="para-card md:col-span-8">
            <div className="cyber-glass cyber-glass-interactive rounded-[2rem] p-8 md:p-12 flex flex-col justify-between relative overflow-hidden group min-h-[400px] h-full">
              <div className="absolute top-6 right-6 md:top-10 md:right-10 w-28 h-28 md:w-44 md:h-44">
                <div className="dock-flash absolute inset-0 rounded-full border-2 border-cyan-400 opacity-0" />
                <div className="dock-servo w-full h-full">
                  <div className="dock-idle w-full h-full">
                    <RobotPart kind="servo" className="w-full h-full" />
                  </div>
                </div>
              </div>
              <div className="relative z-10 mt-24 md:mt-0">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[10px] font-mono uppercase tracking-widest text-slate-300 mb-6">
                  <Sparkles className="w-3 h-3" />
                  <span>Physical Presence</span>
                </div>
                <h3 className="text-2xl sm:text-3xl lg:text-4xl font-medium text-white mb-4 max-w-md leading-tight">
                  Responsive Companion Architecture
                </h3>
                <p className="text-slate-400 text-sm sm:text-base leading-relaxed max-w-md font-light">
                  Focusing on engaging physical personality, subtle ambient awareness, and delightful micro-interactions that make companion robotics feel natural.
                </p>
              </div>
            </div>
          </div>

          <div className="para-card md:col-span-4">
            <div className="cyber-glass cyber-glass-interactive rounded-[2rem] p-8 md:p-10 flex flex-col justify-between min-h-[400px] h-full">
              <div>
                <div className="relative w-20 h-20 mb-6">
                  <div className="dock-flash absolute inset-0 rounded-2xl border-2 border-cyan-400 opacity-0" />
                  <div className="dock-chip w-full h-full">
                    <div className="dock-idle w-full h-full">
                      <RobotPart kind="chip" className="w-full h-full" />
                    </div>
                  </div>
                </div>
                <h3 className="text-xl font-medium text-white mb-3">Tactile Hardware</h3>
                <p className="text-slate-400 text-sm leading-relaxed font-light">
                  Practical, streamlined electronics designed for durability and smooth responsiveness in an accessible form factor.
                </p>
              </div>
              <div className="mt-8 pt-6 border-t border-white/5 text-[10px] font-mono tracking-widest text-slate-500 uppercase">
                Lean Prototyping
              </div>
            </div>
          </div>
        </div>
      </div>
    </FadeInSection>
  );
}
