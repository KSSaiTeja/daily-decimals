/** Premium feel: lower = more inertia / float (default Lenis is 0.1). */
export const LENIS_LERP = 0.048;

export const LENIS_WHEEL_MULTIPLIER = 0.82;

export const LENIS_TOUCH_MULTIPLIER = 1.15;

export const LENIS_RESIZE_EVENT = "lenis:resize";

export function dispatchLenisResize() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event(LENIS_RESIZE_EVENT));
  }
}
