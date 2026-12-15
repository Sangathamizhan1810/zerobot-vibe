"use client";

import { LazyMotion } from "framer-motion";

const loadFeatures = () => import("./motionFeatures").then((m) => m.default);

/**
 * Framer-motion is only used for the navbar menus and the desktop cursor.
 * LazyMotion + `m` components ship a tiny shell up front and fetch the
 * animation features after the page has loaded.
 */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <LazyMotion features={loadFeatures} strict>
      {children}
    </LazyMotion>
  );
}
