"use client";

import { useEffect, type RefObject } from "react";
import { gsap } from "@/lib/gsap";
import { queueScene } from "@/lib/sceneQueue";

export interface SceneContext {
  el: HTMLElement;
  q: ReturnType<typeof gsap.utils.selector>;
  mobile: boolean;
  /** Tall-enough desktop viewport for pinned scenes */
  roomy: boolean;
  ctx: gsap.Context;
}

/**
 * Builds a GSAP scroll scene once fonts are ready, scoped to `ref`.
 * Rebuilds on breakpoint changes, skips entirely for reduced-motion users,
 * and reverts everything (tweens, pins, splits) on unmount.
 */
export function useScrollScene(ref: RefObject<HTMLElement | null>, build: (s: SceneContext) => void) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let mm: gsap.MatchMedia | undefined;
    let cancelled = false;

    queueScene(() => {
      if (cancelled) return;
      mm = gsap.matchMedia(el);
      mm.add(
        {
          motion: "(prefers-reduced-motion: no-preference)",
          mobile: "(max-width: 767px)",
          roomy: "(min-width: 768px) and (min-height: 700px)",
        },
        (ctx) => {
          const c = ctx.conditions as { motion: boolean; mobile: boolean; roomy: boolean };
          if (!c.motion) return;
          build({ el, q: gsap.utils.selector(el), mobile: c.mobile, roomy: c.roomy, ctx });
        }
      );
    });

    return () => {
      cancelled = true;
      mm?.revert();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}
