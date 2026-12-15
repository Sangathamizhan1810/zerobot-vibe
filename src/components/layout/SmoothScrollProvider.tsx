"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { registerLenis, sectionBox } from "@/lib/scroll";
import { whenScenesReady } from "@/lib/sceneQueue";

export function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    // The page is built from pinned scroll scenes whose length only exists once
    // GSAP has measured them. If the browser restores an old scroll position on
    // reload, it lands before that and every scene starts in the wrong state.
    // So: always load at the top, then jump to a #section once scenes are built.
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    ScrollTrigger.clearScrollMemory("manual");
    const hash = window.location.hash;
    window.scrollTo(0, 0);

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
    });

    registerLenis(lenis);

    // Drive Lenis from GSAP's ticker so scroll-linked timelines stay frame-locked.
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    let cancelled = false;
    let stopFollowing = () => {};
    if (hash.length > 1) {
      // Scenes add their pinned scroll length as they build, which moves every
      // section below them. So wait until every scene is built and measured,
      // jump, then follow any late refresh briefly until the person scrolls.
      const jump = () => {
        if (cancelled) return;
        const target = document.getElementById(decodeURIComponent(hash.slice(1)));
        if (!target) return;
        lenis.resize(); // Lenis caches the page length; pins just made it longer
        lenis.scrollTo(sectionBox(target), { immediate: true, offset: -80, force: true });
      };
      const userScrolled = () => stopFollowing();
      const inputs = ["wheel", "touchstart", "keydown", "pointerdown"] as const;
      let timer: ReturnType<typeof setTimeout> | undefined;
      stopFollowing = () => {
        clearTimeout(timer);
        ScrollTrigger.removeEventListener("refresh", jump);
        inputs.forEach((t) => window.removeEventListener(t, userScrolled));
      };

      whenScenesReady(() => {
        if (cancelled) return;
        jump();
        ScrollTrigger.addEventListener("refresh", jump);
        inputs.forEach((t) => window.addEventListener(t, userScrolled, { passive: true }));
        timer = setTimeout(() => stopFollowing(), 1500);
      });
    }

    return () => {
      cancelled = true;
      stopFollowing();
      gsap.ticker.remove(tick);
      registerLenis(null);
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}
