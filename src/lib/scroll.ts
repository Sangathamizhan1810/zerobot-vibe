"use client";

import type Lenis from "lenis";

/**
 * One place for "scroll to a section", used by the navbar, footer and hero buttons.
 * It goes through Lenis (so smooth scrolling and the GSAP scenes stay in sync)
 * and measures pinned sections by their pin-spacer, which holds their real length.
 */
let lenis: Lenis | null = null;

export function registerLenis(instance: Lenis | null) {
  lenis = instance;
}

export const SECTION_IDS = ["home", "about", "hardware", "careers", "enquiries"] as const;

/** The element that represents a section's full scroll range. */
export function sectionBox(el: HTMLElement): HTMLElement {
  return el.parentElement?.classList.contains("pin-spacer") ? el.parentElement : el;
}

/** Update the address bar without adding history entries; home shows a clean URL. */
export function setHash(id: string) {
  const url = id === "home" ? window.location.pathname + window.location.search : `#${id}`;
  if (id === "home" ? window.location.hash === "" : window.location.hash === `#${id}`) return;
  window.history.replaceState(null, "", url);
}

/** Smooth-scroll to a section on the home page. Returns false if it isn't on this page. */
export function scrollToSection(id: string, { immediate = false } = {}): boolean {
  if (id === "home" || id === "top") {
    if (lenis) lenis.scrollTo(0, { immediate, force: true });
    else window.scrollTo({ top: 0, behavior: immediate ? "auto" : "smooth" });
    setHash("home");
    return true;
  }
  const el = document.getElementById(id);
  if (!el) return false;
  const box = sectionBox(el);
  lenis?.resize(); // make sure Lenis knows the current page length before a long jump
  if (lenis) lenis.scrollTo(box, { offset: -80, immediate, force: true });
  else window.scrollTo({ top: box.getBoundingClientRect().top + window.scrollY - 80, behavior: immediate ? "auto" : "smooth" });
  setHash(id);
  return true;
}

/**
 * Click handler for any link pointing at "/#section" or "#section".
 * On the home page it scrolls smoothly; elsewhere it lets the link navigate.
 */
export function handleSectionLink(e: React.MouseEvent<HTMLAnchorElement>, id: string) {
  if (window.location.pathname !== "/") return;
  if (scrollToSection(id)) e.preventDefault();
}
