"use client";

import { useEffect } from "react";
import { gsap, SplitText } from "@/lib/gsap";
import { queueScene } from "@/lib/sceneQueue";
import { blurIn } from "@/lib/device";

/**
 * Page-wide scroll motion that doesn't belong to one section:
 *  - every section heading below the hero: letters rise out of a mask with a 3D tilt
 *  - [data-reveal="scan"]: the panel is "printed" top-down behind a cyan scan line
 *  - [data-depth="n"]: decorative parts drift at their own speed (parallax)
 */
export function KineticHeadings() {
  useEffect(() => {
    let mm: gsap.MatchMedia | undefined;
    let cancelled = false;

    queueScene(() => {
      if (cancelled) return;
      mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.utils.toArray<HTMLElement>("main section:not(#home) h2").forEach((heading) => {
          heading.style.perspective = "600px";
          SplitText.create(heading, {
            type: "words,chars",
            mask: "words",
            // Gradient text can't be split per letter (background-clip breaks), so it moves as one piece
            ignore: ".cyber-gradient-text",
            autoSplit: true,
            onSplit: (self) => {
              const st = { trigger: heading, start: "top 85%", once: true };
              const tl = gsap.timeline({ scrollTrigger: st });
              tl.from(self.chars, { yPercent: 115, rotationX: -75, opacity: 0, duration: 1, stagger: 0.018, ease: "expo.out" });
              const whole = heading.querySelectorAll(".cyber-gradient-text");
              if (whole.length) tl.from(whole, { y: 40, opacity: 0, ...blurIn(10), duration: 1, ease: "expo.out" }, 0.15);
              return tl;
            },
          });
        });

        gsap.utils.toArray<HTMLElement>('[data-reveal="scan"]').forEach((panel, i) => {
          const line = document.createElement("span");
          line.setAttribute("aria-hidden", "true");
          line.className = "scan-line";
          panel.appendChild(line);
          const tl = gsap.timeline({
            scrollTrigger: { trigger: panel, start: "top 85%", once: true },
            delay: (i % 2) * 0.15,
          });
          tl.fromTo(panel, { clipPath: "inset(0% 0% 100% 0% round 2rem)" }, { clipPath: "inset(0% 0% 0% 0% round 2rem)", duration: 1.3, ease: "power3.inOut" })
            .fromTo(line, { top: "0%", opacity: 1 }, { top: "100%", duration: 1.3, ease: "power3.inOut" }, 0)
            .to(line, { opacity: 0, duration: 0.3 })
            .set(panel, { clipPath: "none" });
        });

        gsap.utils.toArray<HTMLElement>("[data-depth]:not(#about [data-depth])").forEach((p) => {
          const depth = Number(p.dataset.depth);
          gsap.fromTo(
            p,
            { y: 200 * depth, rotation: -25 * depth },
            {
              y: -200 * depth,
              rotation: 25 * depth,
              ease: "none",
              scrollTrigger: { trigger: p.closest("section") ?? p, start: "top bottom", end: "bottom top", scrub: true },
            }
          );
        });
      });
    });

    return () => {
      cancelled = true;
      mm?.revert();
    };
  }, []);

  return null;
}
