/** Small helpers for turning scroll progress into movement. */
export const clamp = (value) => Math.min(1, Math.max(0, value))

/** How far progress is through a stretch of time, from 0 to 1. */
export const getShare = (progress, { start, end }) => clamp((progress - start) / (end - start))

export const easeInOut = (t) => t * t * (3 - 2 * t)

/** Fades something in while it rises into place. */
export function fadeIn(element, share) {
  element.style.opacity = share
  element.style.translate = `0 ${(1 - share) * 0.75}rem`
}
