import { useEffect, useState } from 'react'

let hasPlayed = false

/**
 * Whether to play the intro: the letters dropping in and the tagline typing out.
 * It plays once per visit, not each time someone comes back to the home page,
 * and never for visitors who prefer reduced motion.
 */
export function useIntro() {
  const [isIntro] = useState(
    () => !hasPlayed && !window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )
  useEffect(() => {
    hasPlayed = true
  }, [])
  return isIntro
}

/** Calls hurry when someone starts scrolling, so the intro never holds them up. */
export function useHurryOnScroll(hurry) {
  useEffect(() => {
    function handleScroll() {
      if (window.scrollY === 0) return
      hurry()
      window.removeEventListener('scroll', handleScroll)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [hurry])
}
