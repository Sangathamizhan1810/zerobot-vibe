"use client";

import { ScrollTrigger } from "@/lib/gsap";

/**
 * Every section builds its scroll animation once fonts are ready. Run together,
 * those builds made one long freeze (~300ms on a fast PC, seconds on a budget
 * phone). Here they run one per task, in page order (top of the page first),
 * so the browser can paint and respond to taps in between. When the queue is
 * empty, the page is measured once for all of them.
 */
type Job = () => void;

const queue: Job[] = [];
let running = false;
let drained = false;
const readyCallbacks: Array<() => void> = [];

export function queueScene(job: Job) {
  queue.push(job);
  drained = false;
  if (running) return;
  running = true;
  document.fonts.ready.then(pump);
}

/** Runs `cb` once every queued scene is built and the page has been measured. */
export function whenScenesReady(cb: () => void) {
  if (drained && !running) cb();
  else readyCallbacks.push(cb);
}

function pump() {
  const job = queue.shift();
  if (!job) {
    running = false;
    refreshNow();
    drained = true;
    readyCallbacks.splice(0).forEach((cb) => cb());
    return;
  }
  // One failing scene must never stop the others from being built.
  try {
    job();
  } catch (err) {
    console.error("[scene]", err);
  }
  setTimeout(pump, 0);
}

function refreshNow() {
  ScrollTrigger.sort();
  ScrollTrigger.refresh();
}

/**
 * A full ScrollTrigger refresh measures the whole page; requests made in the
 * same frame share a single refresh.
 */
let refreshQueued = false;
export function scheduleRefresh() {
  if (refreshQueued) return;
  refreshQueued = true;
  requestAnimationFrame(() => {
    refreshQueued = false;
    refreshNow();
  });
}
