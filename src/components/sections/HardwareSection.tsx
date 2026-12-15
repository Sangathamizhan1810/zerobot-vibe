"use client";

import { useRef } from "react";
import { CheckCircle2, Sparkles, Clock } from "lucide-react";
import { gsap } from "@/lib/gsap";
import { useScrollScene } from "@/lib/useScrollScene";
import { FadeInSection } from "@/components/layout/FadeInSection";
import { BlobUnit, BLOB_EXPLODE } from "@/components/graphic/BlobUnit";
import { hardwareProducts } from "@/data/products";

/**
 * Products — Blob starts as an exploded technical view. Scrolling collapses
 * every layer into the finished unit, then it powers on, opens its eyes and
 * looks around while the product details build up alongside.
 */
export function HardwareSection() {
  const blobProduct = hardwareProducts[0];
  const root = useRef<HTMLElement>(null);

  useScrollScene(root, ({ q, roomy }) => {
    const stage = q(".blob-stage")[0];
    const layer = (n: string) => q(`[data-layer="${n}"]`);
    const order = ["pcb", "battery", "base", "screen", "antenna"];

    const labelLines = q<SVGPathElement>(".blob-label-line");
    labelLines.forEach((l) => {
      const len = l.getTotalLength();
      gsap.set(l, { strokeDasharray: len, strokeDashoffset: len });
    });
    Object.entries(BLOB_EXPLODE).forEach(([n, v]) => gsap.set(layer(n), v));
    gsap.set(q(".blob-stack"), { scale: 0.74, transformOrigin: "200px 260px" });
    gsap.set(q(".blob-label text"), { opacity: 0 });
    gsap.set(q(".blob-eye-open, .blob-eye-blink"), { transformOrigin: "50% 50%" });
    gsap.set(q(".blob-eye-open"), { scaleY: 0.08 });
    gsap.set(q(".blob-smile"), { opacity: 0 });
    gsap.set(q(".blob-screen-glow"), { opacity: 0 });
    gsap.set(q(".blob-led, .blob-antenna"), { opacity: 0.2 });
    gsap.set(q(".blob-reveal"), { opacity: 0, y: 30 });

    const tl = gsap.timeline({
      defaults: { ease: "none" },
      scrollTrigger: roomy
        ? { trigger: stage, start: "center center", end: "+=220%", scrub: 1, pin: true, pinSpacing: true, anticipatePin: 1 }
        : { trigger: stage, start: "top 75%", end: "bottom 30%", scrub: 1 },
    });

    // Exploded view draws its callouts
    tl.to(labelLines, { strokeDashoffset: 0, duration: 0.5, stagger: 0.06, ease: "power2.out" }, 0)
      .to(q(".blob-label text"), { opacity: 1, duration: 0.3, stagger: 0.06 }, 0.2)
;
    gsap.to(q(".blob-reveal"), { opacity: 1, y: 0, duration: 0.9, stagger: 0.1, ease: "power3.out", scrollTrigger: { trigger: stage, start: "top 75%" } });

    // Collapse: every layer slides home into the shell
    order.forEach((n, i) => {
      const at = 0.9 + i * 0.18;
      tl.to(layer(n), { x: 0, y: 0, duration: 0.7, ease: "expo.inOut" }, at).to(
        layer(n).flatMap((g) => Array.from(g.querySelectorAll(".blob-label"))),
        { opacity: 0, duration: 0.25 },
        at
      );
    });
    tl.to(q('[data-layer="shell"] .blob-label'), { opacity: 0, duration: 0.25 }, 1.3)
      .to(q(".blob-stack"), { scale: 1, duration: 1.4, ease: "power2.inOut" }, 0.9)
      // labels gone: slide the unit to the optical centre of its column
      .to(q(".blob-unit"), { xPercent: 16, duration: 1.2, ease: "power2.inOut" }, 1.1);

    // Power on and wake up
    tl.to(q(".blob-led, .blob-antenna"), { opacity: 1, duration: 0.2, stagger: 0.08 }, 2.2)
      .to(q(".blob-screen-glow"), { opacity: 0.12, duration: 0.3 }, 2.3)
      .to(q(".blob-eye-open"), { scaleY: 1, duration: 0.3, ease: "back.out(3)" }, 2.45)
      .to(q(".blob-smile"), { opacity: 1, duration: 0.2 }, 2.6)
      .to(q(".blob-eye-look"), { x: -16, duration: 0.35, ease: "power2.inOut" }, 2.8)
      .to(q(".blob-eye-look"), { x: 16, duration: 0.45, ease: "power2.inOut" }, 3.2)
      .to(q(".blob-eye-look"), { x: 0, y: -4, duration: 0.3, ease: "power2.inOut" }, 3.7)
      .to(q(".blob-unit"), { rotation: -4, duration: 0.3, ease: "sine.inOut", yoyo: true, repeat: 1 }, 3.7);

    // Feature list lights up item by item across the whole film
    tl.fromTo(q(".blob-feature"), { opacity: 0.15, x: 24 }, { opacity: 1, x: 0, duration: 0.4, stagger: 0.55, ease: "power2.out" }, 1.4).to({}, { duration: 0.3 });

    // Once awake, Blob keeps blinking on its own
    gsap.to(q(".blob-eye-blink"), {
      keyframes: [{ scaleY: 0.1, duration: 0.08 }, { scaleY: 1, duration: 0.12 }],
      repeat: -1,
      repeatDelay: 3.2,
      delay: 2,
      ease: "power1.inOut",
    });
    gsap.to(q(".blob-float"), { y: -10, duration: 2.6, ease: "sine.inOut", repeat: -1, yoyo: true });
  });

  return (
    <FadeInSection id="hardware" className="relative" still ref={root}>
      <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* HEADER */}
        <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-mono uppercase tracking-[0.25em] text-white mb-6">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            <span>Robotics Hardware</span>
          </div>
          <h2 className="text-4xl sm:text-6xl font-black text-white tracking-tight mb-6">Our Products</h2>
          <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed font-light">
            We are actively developing our first flagship hardware product — an autonomous desktop companion robot designed for modern desks and curious minds.
          </p>
        </div>

        {/* BLOB STAGE */}
        {blobProduct && (
          <div className="blob-stage relative grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 items-center md:min-h-[80vh]">
            <div className="md:col-span-6 relative flex items-center justify-center">
              <div className="absolute inset-[10%] rounded-full bg-cyan-500/10 blur-3xl pointer-events-none" />
              <div className="blob-float w-full max-w-[560px]">
                <div className="blob-unit">
                  <BlobUnit className="w-full h-auto" />
                </div>
              </div>
              <span className="absolute left-0 top-0 font-mono text-[10px] uppercase tracking-[0.3em] text-slate-500">
                Fig. 01 — Concept view
              </span>
            </div>

            <div className="md:col-span-6">
              <div className="blob-reveal flex flex-wrap items-center gap-3 mb-4">
                <span className="px-4 py-1.5 rounded-full text-xs font-mono font-bold tracking-wider text-black bg-white">
                  {blobProduct.badge}
                </span>
                <span className="px-4 py-1.5 rounded-full text-xs font-mono tracking-wider text-white bg-white/5 border border-white/10 flex items-center gap-2">
                  <Clock className="w-3.5 h-3.5" />
                  <span>{blobProduct.status}</span>
                </span>
              </div>

              <h3 className="blob-reveal text-4xl sm:text-6xl font-black text-white mb-2">{blobProduct.name}</h3>
              <p className="blob-reveal text-cyan-400 text-sm font-mono mb-6">{blobProduct.tagline}</p>
              <p className="blob-reveal text-slate-300 text-sm sm:text-base leading-relaxed font-light">{blobProduct.description}</p>

              <div className="mt-8 pt-6 border-t border-white/10">
                <span className="blob-reveal text-xs font-mono uppercase tracking-wider text-white font-semibold block mb-4">
                  What Blob Brings to Your Desk
                </span>
                <ul className="space-y-3 text-sm text-slate-300">
                  {blobProduct.aboutHighlights.map((highlight) => (
                    <li key={highlight} className="blob-feature flex items-start gap-3">
                      <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                      <span className="font-light">{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}
      </div>
    </FadeInSection>
  );
}
