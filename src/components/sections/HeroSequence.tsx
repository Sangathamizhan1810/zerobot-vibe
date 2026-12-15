"use client";

import { useEffect, useRef } from "react";
import { gsap, SplitText } from "@/lib/gsap";
import { queueScene } from "@/lib/sceneQueue";
import { blurIn } from "@/lib/device";
import { zeroBotsFont } from "@/app/fonts";
import { handleSectionLink } from "@/lib/scroll";
import { JOINTS, RobotArm } from "@/components/graphic/RobotArm";
import { RobotPart, type PartKind } from "@/components/graphic/RobotParts";

/* Loose parts floating in depth. z < 0 is far away, z > 0 drifts past the camera. */
const DEBRIS: { kind: PartKind; x: number; y: number; z: number; s: number; r: number; desktopOnly?: boolean }[] = [
  { kind: "servo", x: 13, y: 24, z: -320, s: 150, r: -18 },
  { kind: "chip", x: 82, y: 16, z: -560, s: 120, r: 24 },
  { kind: "bearing", x: 20, y: 80, z: -160, s: 110, r: 0 },
  { kind: "spring", x: 92, y: 64, z: -60, s: 96, r: 62 },
  { kind: "nut", x: 6, y: 56, z: 140, s: 70, r: 15 },
  { kind: "cable", x: 56, y: 90, z: -430, s: 210, r: -8, desktopOnly: true },
  { kind: "screw", x: 44, y: 12, z: -700, s: 84, r: 110 },
  { kind: "sensor", x: 70, y: 38, z: -950, s: 130, r: 0, desktopOnly: true },
  { kind: "nut", x: 95, y: 30, z: 220, s: 60, r: -30 },
  { kind: "chip", x: 34, y: 46, z: -1150, s: 160, r: -12, desktopOnly: true },
  { kind: "servo", x: 64, y: 74, z: 280, s: 110, r: 140 },
  { kind: "screw", x: 28, y: 94, z: 320, s: 70, r: -60, desktopOnly: true },
  { kind: "bearing", x: 86, y: 92, z: -780, s: 90, r: 0, desktopOnly: true },
];

/* Where each arm part waits before it is assembled (SVG user units). */
const SCATTER: Record<string, gsap.TweenVars> = {
  base: { x: 40, y: 320, rotation: 8, scale: 0.85 },
  "shoulder-cap": { x: -440, y: -170, rotation: -160, scale: 0.6 },
  upper: { x: 400, y: -320, rotation: 75, scale: 0.8 },
  "elbow-cap": { x: 360, y: 200, rotation: 220, scale: 0.5 },
  fore: { x: -380, y: -300, rotation: -95, scale: 0.85 },
  "wrist-cap": { x: -140, y: 340, rotation: 180, scale: 0.5 },
  head: { x: -320, y: 220, rotation: 150, scale: 0.7 },
  "finger-top": { x: 200, y: -280, rotation: -120, scale: 0.8 },
  "finger-bot": { x: 280, y: 140, rotation: 140, scale: 0.8 },
};
const ASSEMBLED = { x: 0, y: 0, rotation: 0, scale: 1, opacity: 1 };
const svgOrigin = (p: readonly [number, number]) => `${p[0]} ${p[1]}`;

export function HeroSequence() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    let mm: gsap.MatchMedia | undefined;
    let cancelled = false;

    // Split text only once the brand font is in, so letters measure correctly.
    queueScene(() => {
      if (cancelled) return;
      mm = gsap.matchMedia(el);
      mm.add(
        {
          motion: "(prefers-reduced-motion: no-preference)",
          reduce: "(prefers-reduced-motion: reduce)",
          mobile: "(max-width: 767px)",
        },
        (ctx) => {
          const { reduce, mobile } = ctx.conditions as { reduce: boolean; mobile: boolean };
          const q = gsap.utils.selector(el);
          const asm = (name: string) => q(`[data-asm="${name}"]`);
          const pose = (name: string) => q(`[data-pose="${name}"]`);

          const brand = SplitText.create(q(".hero-brand-word"), { type: "chars" });
          const lineSplits = q(".hero-line").map((line) =>
            SplitText.create(line, { type: "words,chars", mask: "words" })
          );
          const finalSplit = SplitText.create(q(".hero-final-title"), { type: "words", mask: "words" });

          const debris = q(".hero-debris");
          const debrisInner = q(".hero-debris-inner");
          const counter = q(".hero-counter")[0];

          gsap.set(debris, {
            xPercent: -50,
            yPercent: -50,
            z: (i: number) => Number((debris[i] as HTMLElement).dataset.z),
            rotation: (i: number) => Number((debris[i] as HTMLElement).dataset.r),
          });
          gsap.set(q(".hero-arm-layer"), { xPercent: -50, yPercent: -50, z: mobile ? -60 : -150 });

          if (reduce) {
            gsap.set(debris, { opacity: 0.6 });
            gsap.set(q("[data-asm], .asm-bolt"), ASSEMBLED);
            gsap.set(q(".arm-led, .arm-lens-core"), { opacity: 1 });
            gsap.set(q(".hero-line-wrap, .hero-brand, .hero-scroll-hint, .snap-ring, .arm-callouts"), { autoAlpha: 0 });
            gsap.set(q(".hero-final"), { autoAlpha: 1 });
            return;
          }

          /* ── Initial state ─────────────────────────────── */
          Object.entries(SCATTER).forEach(([name, vars]) =>
            gsap.set(asm(name), { ...vars, opacity: 0, transformOrigin: "50% 50%" })
          );
          gsap.set(q(".asm-bolt"), { scale: 0, rotation: -270, transformOrigin: "50% 50%" });
          gsap.set(q(".snap-ring"), { scale: 0.3, opacity: 0, transformOrigin: "50% 50%" });
          gsap.set(q(".arm-led"), { opacity: 0.12 });
          gsap.set(q(".arm-lens-core"), { opacity: 0.2 });
          gsap.set(q(".arm-lens-glow"), { opacity: 0, scale: 0.4, transformOrigin: "50% 50%" });
          gsap.set(q(".hero-final"), { autoAlpha: 1 });
          gsap.set(q(".hero-line-wrap"), { autoAlpha: 1 });
          gsap.set(finalSplit.words, { yPercent: 110 });
          gsap.set(q(".hero-final-fade"), { autoAlpha: 0, y: 24 });
          lineSplits.forEach((s) => gsap.set(s.chars, { yPercent: 115, rotationX: -70 }));
          const kickers = q(".hero-line-kicker");
          gsap.set(kickers, { autoAlpha: 0, x: -16 });

          const cables = q<SVGPathElement>(".arm-cable");
          cables.forEach((c) => {
            const len = c.getTotalLength();
            gsap.set(c, { strokeDasharray: len, strokeDashoffset: len });
          });
          const callouts = q<SVGPathElement>(".arm-callout path");
          callouts.forEach((c) => {
            const len = c.getTotalLength();
            gsap.set(c, { strokeDasharray: len, strokeDashoffset: len });
          });
          gsap.set(q(".arm-callout text"), { opacity: 0 });

          /* ── Ambient life (independent of scroll) ─────── */
          debrisInner.forEach((d) => {
            gsap.to(d, {
              x: "random(-46, 46)",
              y: "random(-38, 38)",
              rotation: "random(-28, 28)",
              duration: "random(5, 10)",
              ease: "sine.inOut",
              repeat: -1,
              yoyo: true,
              repeatRefresh: true,
            });
          });
          gsap.to(q(".hero-arm-drift"), { y: -14, rotation: 0.6, duration: 3.6, ease: "sine.inOut", repeat: -1, yoyo: true });
          gsap.to(q(".hero-scroll-line"), { scaleY: 1, transformOrigin: "50% 0%", duration: 1.2, ease: "expo.inOut", repeat: -1, yoyo: true });

          // Subtle mouse parallax on the whole rig (desktop only)
          if (!mobile) {
            const rig = q(".hero-rig")[0];
            const rx = gsap.quickTo(rig, "rotationX", { duration: 1.2, ease: "power3.out" });
            const ry = gsap.quickTo(rig, "rotationY", { duration: 1.2, ease: "power3.out" });
            const onMove = (e: PointerEvent) => {
              ry((e.clientX / window.innerWidth - 0.5) * 6);
              rx((e.clientY / window.innerHeight - 0.5) * -4);
            };
            window.addEventListener("pointermove", onMove);
            ctx.add(() => () => window.removeEventListener("pointermove", onMove));
          }

          /* ── Intro: the name assembles itself ─────────── */
          const depthOpacity = gsap.utils.mapRange(-1150, 320, 0.28, 0.95);
          const intro = gsap.timeline({ delay: 0.15 });
          intro
            .from(brand.chars, {
              opacity: 0,
              z: () => gsap.utils.random(-900, -300),
              xPercent: () => gsap.utils.random(-260, 260),
              yPercent: () => gsap.utils.random(-220, 220),
              rotationY: () => gsap.utils.random(-120, 120),
              rotationX: () => gsap.utils.random(-90, 90),
              ...blurIn(18),
              duration: 1.8,
              ease: "expo.out",
              stagger: { each: 0.07, from: "random" },
            })
            .from(q(".hero-brand-sub"), { opacity: 0, letterSpacing: "1.4em", duration: 1.4, ease: "expo.out" }, 0.9)
            .to(
              debris,
              {
                opacity: (i: number) => depthOpacity(Number((debris[i] as HTMLElement).dataset.z)),
                duration: 2,
                ease: "power2.out",
                stagger: { each: 0.08, from: "random" },
              },
              0.2
            )
            .to(q("[data-asm]"), { opacity: 0.32, duration: 1.6, stagger: { each: 0.06, from: "random" } }, 0.6)
            .from(q(".hero-hud-fade"), { opacity: 0, y: 12, duration: 1, stagger: 0.1 }, 1.2);
          // Arriving mid-page (e.g. a #section link): skip straight to the end of the intro
          if (window.scrollY > 5) intro.progress(1);

          /* ── Scroll film ──────────────────────────────── */
          const tl = gsap.timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger: el,
              start: "top top",
              end: mobile ? "+=420%" : "+=520%",
              scrub: 1.1,
              pin: true,
              pinSpacing: true,
              anticipatePin: 1,
              onUpdate: (self) => {
                // Scrolling during the intro: finish it at once so the two never fight
                if (intro.isActive()) intro.progress(1);
                if (counter) counter.textContent = (self.progress * 100).toFixed(1).padStart(5, "0");
              },
            },
          });

          const camera = q(".hero-camera");
          const nearDebris = debris.filter((d) => Number((d as HTMLElement).dataset.z) > 80);

          // 1 · Camera dives in; the name breaks apart past the lens
          // The name's break-apart is added only once the intro has finished. GSAP
          // remembers a tween's starting look when it is first set up; set up during
          // the intro, scrolling back to the top would restore half-built letters.
          const addBrandExplode = () => {
            tl.to(q(".hero-scroll-hint"), { autoAlpha: 0, duration: 0.3 }, 0)
            .fromTo(
              brand.chars,
              { x: 0, y: 0, z: 0, rotationX: 0, rotationY: 0, opacity: 1, ...blurIn(0) },
              {
                x: () => gsap.utils.random(-500, 500),
                y: () => gsap.utils.random(-320, 320),
                z: () => gsap.utils.random(400, 900),
                rotationX: () => gsap.utils.random(-120, 120),
                rotationY: () => gsap.utils.random(-120, 120),
                opacity: 0,
                ...blurIn(14),
                duration: 1.3,
                ease: "power2.in",
                stagger: { each: 0.03, from: "center" },
                immediateRender: false,
              },
              0
            )
            .to(q(".hero-brand-sub"), { opacity: 0, y: -30, duration: 0.6 }, 0);
          };
          if (intro.progress() === 1) addBrandExplode();
          else intro.eventCallback("onComplete", addBrandExplode);

          tl.fromTo(camera, { z: 0, rotationY: 0, rotationX: 0 }, { z: 230, rotationY: -9, rotationX: 4, duration: 3.2, ease: "power1.inOut" }, 0)
            .to(nearDebris, { opacity: 0, duration: 1.4 }, 1.1);

          // 2 · Parts gather and lock into place, base first
          const lockIn = (name: string, at: number) =>
            tl.fromTo(asm(name), { ...SCATTER[name], opacity: 0.32 }, { ...ASSEMBLED, duration: 1, ease: "expo.out", immediateRender: false }, at);
          const snap = (joint: string, at: number) =>
            tl.fromTo(
              q(`.snap-ring[data-joint="${joint}"]`),
              { scale: 0.3, opacity: 1 },
              { scale: 1.6, opacity: 0, duration: 0.5, ease: "power2.out", immediateRender: false },
              at
            );
          const boltsIn = (name: string, at: number) =>
            tl.to(asm(name).flatMap((g) => Array.from(g.querySelectorAll(".asm-bolt"))), { scale: 1, rotation: 0, duration: 0.5, stagger: 0.05, ease: "back.out(2)" }, at);

          lockIn("base", 0.6);
          lockIn("upper", 1.25);
          lockIn("shoulder-cap", 1.0);
          boltsIn("shoulder-cap", 1.6);
          snap("shoulder", 1.7);
          lockIn("fore", 1.95);
          lockIn("elbow-cap", 1.8);
          boltsIn("elbow-cap", 2.3);
          snap("elbow", 2.4);
          lockIn("head", 2.55);
          lockIn("wrist-cap", 2.45);
          boltsIn("wrist-cap", 2.9);
          lockIn("finger-top", 2.8);
          lockIn("finger-bot", 2.9);
          snap("wrist", 3.1);

          // Each step = one kicker + its headline lines (two h2s for two-line steps)
          const stepSplits = [lineSplits.slice(0, 2), lineSplits.slice(2, 3), lineSplits.slice(3, 5)].map((g) => g.flatMap((s) => s.chars));
          const showLine = (i: number, at: number) =>
            tl.to(kickers[i], { autoAlpha: 1, x: 0, duration: 0.4, ease: "power3.out" }, at)
              .to(stepSplits[i], { yPercent: 0, rotationX: 0, duration: 0.7, stagger: 0.018, ease: "expo.out" }, at);
          const hideLine = (i: number, at: number) =>
            tl.to(kickers[i], { autoAlpha: 0, x: 16, duration: 0.3 }, at)
              .to(stepSplits[i], { yPercent: -115, rotationX: 70, duration: 0.5, stagger: 0.012, ease: "power2.in" }, at);

          showLine(0, 1.0);
          hideLine(0, 3.3);

          // 3 · Power on: cables energise, sensor wakes, blueprint draws
          tl.to(cables, { strokeDashoffset: 0, duration: 0.9, stagger: 0.25, ease: "power1.inOut" }, 3.4)
            .to(q(".arm-led"), { opacity: 1, duration: 0.3, stagger: 0.12 }, 3.7)
            .to(q(".arm-lens-core"), { opacity: 1, duration: 0.3 }, 4.0)
            .to(q(".arm-lens-glow"), { opacity: 0.85, scale: 1, duration: 0.5, ease: "expo.out" }, 4.0)
            .to(callouts, { strokeDashoffset: 0, duration: 0.7, stagger: 0.12, ease: "power2.inOut" }, 3.6)
            .to(q(".arm-callout text"), { opacity: 1, duration: 0.3, stagger: 0.12 }, 4.0);
          showLine(1, 3.5);
          hideLine(1, 4.8);
          tl.to(callouts, { strokeDashoffset: (i: number) => -callouts[i].getTotalLength(), duration: 0.6, stagger: 0.06 }, 4.85)
            .to(q(".arm-callout text"), { opacity: 0, duration: 0.3 }, 4.85);

          // 4 · It comes alive: camera orbits, the arm rises and waves
          tl.to(camera, { z: 180, rotationY: 11, rotationX: -2, duration: 3.4, ease: "sine.inOut" }, 4.8)
            .to(pose("j2"), { rotation: -10, svgOrigin: svgOrigin(JOINTS.shoulder), duration: 1.1, ease: "power2.inOut" }, 5.0)
            .to(pose("j3"), { rotation: 30, svgOrigin: svgOrigin(JOINTS.elbow), duration: 1.1, ease: "power2.inOut" }, 5.0)
            .to(pose("j4"), { rotation: -22, svgOrigin: svgOrigin(JOINTS.wrist), duration: 0.4, ease: "sine.inOut" }, 5.5)
            .fromTo(
              pose("j4"),
              { rotation: -22 },
              { rotation: 24, svgOrigin: svgOrigin(JOINTS.wrist), duration: 0.45, repeat: 5, yoyo: true, ease: "sine.inOut", immediateRender: false },
              5.9
            )
            .to(pose("finger-top"), { rotation: -16, svgOrigin: svgOrigin(JOINTS.fingerTop), duration: 0.5, repeat: 3, yoyo: true, ease: "sine.inOut" }, 5.9)
            .to(pose("finger-bot"), { rotation: 16, svgOrigin: svgOrigin(JOINTS.fingerBot), duration: 0.5, repeat: 3, yoyo: true, ease: "sine.inOut" }, 5.9);
          showLine(2, 5.2);
          hideLine(2, 8.4);

          // 5 · Settle into a friendly pose and hand over to the page
          tl.to(pose("j2"), { rotation: -4, svgOrigin: svgOrigin(JOINTS.shoulder), duration: 1, ease: "power2.inOut" }, 8.6)
            .to(pose("j3"), { rotation: 14, svgOrigin: svgOrigin(JOINTS.elbow), duration: 1, ease: "power2.inOut" }, 8.6)
            .to(pose("j4"), { rotation: 8, svgOrigin: svgOrigin(JOINTS.wrist), duration: 1, ease: "power2.inOut" }, 8.6)
            .to(camera, { z: 90, rotationY: -4, rotationX: 0, duration: 1.6, ease: "power2.inOut" }, 8.4)
            .to(finalSplit.words, { yPercent: 0, duration: 0.8, stagger: 0.04, ease: "expo.out" }, 8.9)
            .to(q(".hero-final-fade"), { autoAlpha: 1, y: 0, duration: 0.6, stagger: 0.1, ease: "power3.out" }, 9.3)
            .to({}, { duration: 0.6 });

          // On phones the closing words share the screen with the arm: lift and
          // shrink the arm, and dim the floating parts, so the text has room.
          if (mobile) {
            tl.to(q(".hero-arm-layer"), { y: -44, scale: 0.8, duration: 1.4, ease: "power2.inOut" }, 8.4)
              .to(debris, { opacity: 0.1, duration: 1.2, ease: "power2.out" }, 8.6);
          }
        }
      );
    });

    return () => {
      cancelled = true;
      mm?.revert();
    };
  }, []);

  return (
    <section id="home" ref={root} className="relative h-[100svh] w-full overflow-hidden">
      {/* ── 3D STAGE ─────────────────────────────────── */}
      <div className="absolute inset-0" style={{ perspective: "1100px" }}>
        <div className="hero-rig hero-3d absolute inset-0">
          <div className="hero-camera hero-3d absolute inset-0">
            {DEBRIS.map((d, i) => (
              <div
                key={i}
                data-z={d.z}
                data-r={d.r}
                className={`hero-debris absolute opacity-0 ${d.desktopOnly ? "hidden md:block" : ""}`}
                style={{ left: `${d.x}%`, top: `${d.y}%`, width: d.s }}
              >
                <div
                  className="hero-debris-inner"
                  style={{ filter: d.z > 100 ? "blur(3px)" : d.z < -800 ? "blur(1.5px)" : undefined }}
                >
                  <RobotPart kind={d.kind} className="w-full h-auto" />
                </div>
              </div>
            ))}

            <div className="hero-arm-layer absolute left-[56%] top-[40%] w-[80vw] md:left-[65%] md:top-[53%] md:w-[min(40vw,620px)]">
              <div className="hero-arm-drift">
                <RobotArm className="w-full h-auto" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── HUD / TYPOGRAPHY ─────────────────────────── */}
      <div className="pointer-events-none absolute inset-0 z-20">
        <div className="hero-hud-fade absolute left-5 sm:left-10 top-24 sm:top-28 flex items-center gap-4 font-mono text-[10px] uppercase tracking-[0.3em] text-slate-500">
          <span>ZB-01 / Assembly sequence</span>
          <span className="hero-counter text-cyan-400">000.0</span>
        </div>

        <div className="hero-brand absolute inset-x-0 top-1/2 -translate-y-1/2 text-center px-4" style={{ perspective: "800px" }}>
          <div
            className={`${zeroBotsFont.className} hero-brand-word hero-3d whitespace-nowrap text-[13vw] md:text-[11vw] leading-none tracking-[0.05em] text-white`}
          >
            ZER<span className="text-[#00f0ff] drop-shadow-[0_0_18px_#00f0ff]">O</span>BOTS
          </div>
          <p className="hero-brand-sub mt-4 sm:mt-6 font-mono text-[10px] sm:text-sm uppercase tracking-[0.5em] text-slate-400">
            Robotics · Reimagined
          </p>
        </div>

        <div className="absolute left-5 right-5 bottom-16 h-[34vh] sm:left-10 md:right-auto md:bottom-auto md:top-1/2 md:-translate-y-1/2 md:h-[40vh] md:w-[48vw]">
          {[
            ["Every part", "finds its place."],
            ["Power on."],
            ["Built to move", "with you."],
          ].map((lines, i) => (
            <div key={i} className="hero-line-wrap invisible absolute inset-x-0 bottom-0 md:bottom-auto md:top-1/2 md:-translate-y-1/2" style={{ perspective: "600px" }}>
              <span className="hero-line-kicker block font-mono text-[10px] uppercase tracking-[0.35em] text-cyan-400/80 mb-4">
                {["01 — Assemble", "02 — Initialise", "03 — Animate"][i]}
              </span>
              {lines.map((l) => (
                <h2
                  key={l}
                  className="hero-line block text-[9.5vw] md:text-[3.9vw] font-semibold tracking-[-0.02em] leading-[1.02] text-white"
                >
                  {l}
                </h2>
              ))}
            </div>
          ))}

          <div className="hero-final invisible absolute inset-x-0 bottom-0 md:bottom-auto md:top-1/2 md:-translate-y-1/2">
            <span className="hero-final-fade block font-mono text-[10px] uppercase tracking-[0.35em] text-cyan-400/80 mb-5">
              ZeroBots — Robotics Reimagined
            </span>
            <h1 className="hero-final-title text-2xl sm:text-3xl lg:text-[2.6vw] font-light leading-[1.2] tracking-[-0.01em] text-slate-300">
              Designing intelligent, indigenous autonomous systems and{" "}
              <span className="text-white font-medium">premium digital architectures.</span>
            </h1>
            <div className="hero-final-fade mt-8 flex flex-wrap gap-3 pointer-events-auto">
              <a
                href="#hardware"
                onClick={(e) => handleSectionLink(e, "hardware")}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs font-semibold uppercase tracking-widest text-black bg-white hover:bg-slate-200 transition-colors"
              >
                Meet Blob
              </a>
              <a
                href="#enquiries"
                onClick={(e) => handleSectionLink(e, "enquiries")}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs font-semibold uppercase tracking-widest text-white border border-white/20 hover:bg-white/10 transition-colors"
              >
                Enquiries
              </a>
            </div>
          </div>
        </div>

        <div className="hero-scroll-hint hero-hud-fade absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 font-mono text-[10px] uppercase tracking-[0.35em] text-slate-500">
          <span>Scroll to assemble</span>
          <span className="relative block h-10 w-px bg-white/10 overflow-hidden">
            <span className="hero-scroll-line absolute inset-0 bg-cyan-400 scale-y-0" />
          </span>
        </div>
      </div>
    </section>
  );
}
