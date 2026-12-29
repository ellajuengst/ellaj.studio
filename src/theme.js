/**
 * Light and dark colors. The site follows the visitor's system setting until
 * they choose one, which is then remembered. The colors are in tokens.css, and
 * the shade that moves between them is in styles/theme-shade.css.
 */
const STORAGE_KEY = 'theme'

function getSavedTheme() {
  try {
    return localStorage.getItem(STORAGE_KEY)
  } catch {
    return null // storage can be blocked, for example in private windows
  }
}

export function getTheme() {
  const isSystemDark = window.matchMedia('(prefers-color-scheme: dark)').matches
  return document.documentElement.dataset.theme ?? (isSystemDark ? 'dark' : 'light')
}

/** Changes the colors, animated where the browser and visitor allow it. */
function applyTheme(theme) {
  const apply = () => {
    document.documentElement.dataset.theme = theme
  }
  const prefersStill = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (!document.startViewTransition || prefersStill) return apply()

  // The browser keeps a picture of the page as it was, so that the old and new
  // colors can be on screen together. Clicking again mid-way cancels the first
  // animation, which isn't an error.
  document.startViewTransition(apply).ready.catch(() => {})
}

export function setTheme(theme) {
  applyTheme(theme)
  try {
    localStorage.setItem(STORAGE_KEY, theme)
  } catch {
    // The choice still applies, it just isn't remembered.
  }
}

/** Applies the saved choice, if there is one. Call before the first render. */
export function restoreTheme() {
  const saved = getSavedTheme()
  if (saved === 'light' || saved === 'dark') document.documentElement.dataset.theme = saved
}
