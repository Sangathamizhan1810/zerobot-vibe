"use client";

import { useRef } from "react";
import { Compass, ShieldCheck } from "lucide-react";
import { gsap } from "@/lib/gsap";
import { useScrollScene } from "@/lib/useScrollScene";
import { FadeInSection } from "@/components/layout/FadeInSection";
import { RobotPart } from "@/components/graphic/RobotParts";

const PILLARS = [
  { n: "01 / SOVEREIGNTY", t: "Indigenous Innovation", d: "Built domestically from custom physical prototypes to dedicated embedded firmware." },
  { n: "02 / ACCESSIBILITY", t: "Democratized Access", d: "Making advanced perception and autonomy affordable for institutions, labs, and creators." },
  { n: "03 / PRECISION", t: "Zero Compromise", d: "Deterministic sub-millisecond execution and failsafe industrial standards." },
];

/**
 * About — a circuit trace is drawn through the three pillars as you scroll;
 * each card powers on the moment the signal reaches its pad. The doctrine
 * cards then swing in like panels on a hinge.
 */
export function AboutSection() {
  const root = useRef<HTMLElement>(null);

  useScrollScene(root, ({ q, mobile }) => {
    const trace = q<SVGPathElement>(".about-trace-path")[0];
    const len = trace.getTotalLength();
    const pads = q(".about-pad");
    const cards = q(".about-pillar");
    gsap.set(trace, { strokeDasharray: len, strokeDashoffset: len });
    gsap.set(q(".about-vtrace"), { scaleY: 0, transformOrigin: "50% 0%" });

    const tl = gsap.timeline({
      defaults: { ease: "none" },
      scrollTrigger: { trigger: q(".about-pillars")[0], start: "top 80%", end: "bottom 45%", scrub: 1 },
    });
    if (mobile) tl.to(q(".about-vtrace"), { scaleY: 1, duration: 3 }, 0);
    else tl.to(trace, { strokeDashoffset: 0, duration: 3 }, 0);

    cards.forEach((card, i) => {
      const at = 0.35 + i * 1.1;
      tl.fromTo(card, { opacity: 0.2, y: 40 }, { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" }, at)
        .fromTo(pads[i], { scale: 0.4, opacity: 0.2 }, { scale: 1, opacity: 1, duration: 0.3, ease: "back.out(3)" }, at)
        .fromTo(card.querySelector(".about-led"), { opacity: 0.15 }, { opacity: 1, duration: 0.2 }, at + 0.1);
    });

    gsap.fromTo(
      q(".about-doctrine"),
      { rotationY: (i: number) => (i - 1) * 50, z: -220, opacity: 0, transformOrigin: (i: number) => (i === 0 ? "100% 50%" : i === 2 ? "0% 50%" : "50% 50%") },
      {
        rotationY: 0,
        z: 0,
        opacity: 1,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: { trigger: q(".about-doctrine-grid")[0], start: "top 90%", end: "top 45%", scrub: 1 },
      }
    );

    // Spare parts drifting past at a different speed than the page
    q<HTMLElement>("[data-depth]").forEach((p) => {
      const depth = Number(p.dataset.depth);
      gsap.fromTo(p, { y: 220 * depth, rotation: -30 * depth }, { y: -220 * depth, rotation: 30 * depth, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true } });
    });
  });

  return (
    <FadeInSection id="about" className="relative" still ref={root}>
      <div className="pointer-events-none absolute inset-0 overflow-hidden hidden md:block" aria-hidden="true">
        <div data-depth="1.2" className="absolute left-[4%] top-[18%] w-28 opacity-50"><RobotPart kind="bearing" className="w-full h-auto" /></div>
        <div data-depth="0.6" className="absolute right-[5%] top-[46%] w-24 opacity-40 blur-[1px]"><RobotPart kind="screw" className="w-full h-auto" /></div>
        <div data-depth="1.6" className="absolute left-[8%] bottom-[10%] w-32 opacity-40"><RobotPart kind="spring" className="w-full h-auto" /></div>
      </div>
      <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* HEADER */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-mono uppercase tracking-[0.25em] text-white mb-6">
            <Compass className="w-4 h-4 text-cyan-400" />
            <span>Origin & Mission</span>
          </div>
          <h2 className="text-4xl sm:text-6xl font-black text-white tracking-tight mb-6">
            Democratizing Intelligence.
          </h2>
          <p className="text-slate-300 text-base sm:text-lg max-w-3xl mx-auto leading-relaxed font-light">
            Founded with an uncompromising ambition: to establish India as a global powerhouse of intelligent robotics. At ZeroBots, we believe the next era of automation shouldn't belong exclusively to multi-billion-dollar conglomerates.
          </p>
        </div>

        {/* THREE PILLARS — joined by a circuit trace */}
        <div className="about-pillars relative mb-24 md:pt-10">
          <svg className="hidden md:block absolute left-0 right-0 top-0 w-full h-10 overflow-visible" viewBox="0 0 1000 40" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0,30 L60,30 L80,8 L166,8 L186,30 L480,30 L500,8 L833,8 L853,30 L1000,30" className="zb-line" strokeWidth={2} vectorEffect="non-scaling-stroke" />
            <path d="M0,30 L60,30 L80,8 L166,8 L186,30 L480,30 L500,8 L833,8 L853,30 L1000,30" className="about-trace-path zb-accent-s" strokeWidth={2} vectorEffect="non-scaling-stroke" />
          </svg>
          <div className="md:hidden absolute left-3 top-0 bottom-0 w-px bg-white/10">
            <div className="about-vtrace absolute inset-0 bg-cyan-400" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pl-8 md:pl-0">
            {PILLARS.map((p) => (
              <div key={p.n} className="about-pillar relative cyber-glass cyber-glass-inner rounded-[2rem] p-8 border border-white/10">
                <span className={`about-pad absolute w-3 h-3 rounded-full bg-cyan-400 shadow-[0_0_14px_#00f0ff] -left-[26px] top-9 md:left-1/2 md:-translate-x-1/2 md:-top-[34px]`} />
                <span className="flex items-center gap-2 text-xs font-mono text-cyan-400">
                  <span className="about-led w-1.5 h-1.5 rounded-full bg-cyan-400" />
                  {p.n}
                </span>
                <h3 className="text-xl font-bold text-white mt-2 mb-3">{p.t}</h3>
                <p className="text-sm text-slate-400 font-light leading-relaxed">{p.d}</p>
              </div>
            ))}
          </div>
        </div>

        {/* PHILOSOPHY */}
        <div className="mb-24">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono uppercase tracking-widest text-white mb-4">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>THE ZERO DOCTRINE</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-white">The Engineering Philosophy</h2>
          </div>

          <div className="about-doctrine-grid grid grid-cols-1 md:grid-cols-3 gap-6" style={{ perspective: "1200px" }}>
            <div className="about-doctrine cyber-glass rounded-[2rem] p-8 border border-white/10">
              <h3 className="text-lg font-bold text-white mb-2">Zero Latency Bloat</h3>
              <p className="text-slate-400 text-sm leading-relaxed font-light">We reject bloat: our lightweight control logic executes with clean, reliable predictability.</p>
            </div>
            <div className="about-doctrine cyber-glass rounded-[2rem] p-8 border border-white/20 shadow-lg shadow-black/50">
              <h3 className="text-lg font-bold text-white mb-2">Zero Black Boxes</h3>
              <p className="text-slate-400 text-sm leading-relaxed font-light">Every sensor reading and actuator pulse is measurable. We provide open integration hooks.</p>
            </div>
            <div className="about-doctrine cyber-glass rounded-[2rem] p-8 border border-white/10">
              <h3 className="text-lg font-bold text-white mb-2">Zero Fragility</h3>
              <p className="text-slate-400 text-sm leading-relaxed font-light">Our physical nodes withstand harsh thermal shifts and anomalies with autonomous recovery.</p>
            </div>
          </div>
        </div>

      </div>
    </FadeInSection>
  );
}
