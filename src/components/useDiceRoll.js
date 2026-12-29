import { useCallback, useEffect, useRef } from 'react'
import { createDice, getDicePaths, getRollPose } from './dice'

const DURATION_MS = 1400
const LANDS_AT = 0.8 // the share of the time spent turning; then it only bounces

// Each hop's start and end, as a share of the time, and its height in pixels.
const HOPS = [
  { start: 0, end: 0.55, height: 18 },
  { start: 0.55, end: 0.82, height: 6 },
  { start: 0.82, end: 1, height: 2 },
]

function getHopHeight(time) {
  const { start, end, height } = HOPS.find((hop) => time <= hop.end)
  const share = (time - start) / (end - start)
  return 4 * height * share * (1 - share)
}

/** Returns a function that rolls the die (mark-dice.svg) inside the ref's element. */
export function useDiceRoll(containerRef) {
  const animationRef = useRef(null)

  useEffect(
    () => () => {
      cancelAnimationFrame(animationRef.current)
      animationRef.current = null
    },
    [],
  )

  return useCallback(() => {
    const isStill = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (animationRef.current || isStill) return

    const svg = containerRef.current.querySelector('svg')
    const paths = [...svg.querySelectorAll('path')]
    const drawnPaths = paths.map((path) => path.getAttribute('d'))
    const dice = createDice(drawnPaths)
    const show = (shapes) => paths.forEach((path, i) => path.setAttribute('d', shapes[i]))
    const startedAt = performance.now()

    function showNextFrame(now) {
      const time = Math.max(0, (now - startedAt) / DURATION_MS)
      if (time >= 1) {
        show(drawnPaths)
        svg.style.translate = ''
        animationRef.current = null
        return
      }
      // It starts fast and slows down until it lands.
      const turned = 1 - (1 - Math.min(time / LANDS_AT, 1)) ** 1.8
      show(getDicePaths(dice, getRollPose(turned)))
      svg.style.translate = `0 ${-getHopHeight(time)}px`
      animationRef.current = requestAnimationFrame(showNextFrame)
    }
    animationRef.current = requestAnimationFrame(showNextFrame)
  }, [containerRef])
}
