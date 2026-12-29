import { useLayoutEffect } from 'react'

const CATCH_UP_SPEED = 9 // higher follows the scroll more tightly
const CLOSE_ENOUGH = 0.0005

/**
 * Calls onProgress with how far a section has been scrolled through, from 0
 * (its top is at startAt) to 1 (its bottom is at endAt). Those are places in
 * the window, from 0 (the top) to 1 (the bottom). With reduced motion it's
 * always 1: the finished scene.
 * The value glides after the scroll, so a mouse wheel's steps look smooth.
 */
export function useScrollProgress(sectionRef, onProgress, { startAt = 0, endAt = 1 } = {}) {
  // A layout effect starts before the first paint, and stops before the page is gone.
  useLayoutEffect(() => {
    const section = sectionRef.current
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let progress = null
    let previousTime = 0
    let frame = null

    function getTarget() {
      const { top, height } = section.getBoundingClientRect()
      const distance = height + (startAt - endAt) * window.innerHeight
      if (reducedMotion.matches || distance < 1) return 1
      return Math.min(1, Math.max(0, (startAt * window.innerHeight - top) / distance))
    }

    function tick(time) {
      const target = getTarget()
      const seconds = Math.min(0.05, (time - previousTime) / 1000)
      previousTime = time
      progress += (target - progress) * (1 - Math.exp(-CATCH_UP_SPEED * seconds))
      const isDone = Math.abs(target - progress) < CLOSE_ENOUGH
      if (isDone) progress = target
      onProgress(progress)
      frame = isDone ? null : requestAnimationFrame(tick)
    }

    function handleScroll() {
      if (frame !== null) return
      previousTime = performance.now()
      frame = requestAnimationFrame(tick)
    }

    function jump() {
      progress = getTarget()
      onProgress(progress)
    }

    jump()
    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('resize', jump)
    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', jump)
      cancelAnimationFrame(frame)
    }
  }, [sectionRef, onProgress, startAt, endAt])
}
