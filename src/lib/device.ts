/**
 * "Lite" mode for weaker devices: few CPU cores, little memory, or data saver on.
 * The check runs in an inline script before first paint and adds `lite` to <html>,
 * so CSS can drop the costliest effects (frosted-glass blur) and scroll scenes can
 * skip animated blur filters. Layout and motion stay the same.
 */
export const liteInitScript = `(function(){try{var n=navigator,c=n.connection||{};if((n.hardwareConcurrency||8)<=4||(n.deviceMemory||8)<=4||c.saveData){document.documentElement.classList.add('lite')}}catch(e){}})();`;

export function isLite() {
  return typeof document !== "undefined" && document.documentElement.classList.contains("lite");
}

/** Animated blur, or nothing at all in lite mode. */
export function blurIn(px: number) {
  return isLite() ? {} : { filter: `blur(${px}px)` };
}
