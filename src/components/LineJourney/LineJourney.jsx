import { useEffect, useLayoutEffect, useRef } from 'react'
import { useLocation, useNavigate } from 'react-router'
import { PROJECTS } from '../../content/projects'
import { clamp } from '../HomeScene/motion'
import styles from './LineJourney.module.css'
import { getJourneyPath } from './path'

const TIP_MS = 2300 // for the tip to get all the way across
const TAIL_STARTS_MS = 1500 // the line's other end follows, so that nothing is left behind
const TAIL_MS = 1250
const LONGEST_FRAME_MS = 40 // a slow frame pauses everything, rather than skipping ahead
const FOLLOW_AT = 0.55 // the camera keeps the tip this far across the window
const FOLLOW_SPEED = 9 // higher follows more tightly
const WORK_PAGE_AT = 2 // windows to the right of the home page

/** Slow while it comes back into view, then faster and faster. */
const speedUp = (share) => share ** 1.7

/**
 * Leads from the home page to the work page. The home page's line comes back on
 * screen and runs off to the right, and we move along with it until we get to the
 * work page. `start` has the line's width, and where it left the window.
 */
export function LineJourney({ start, onEnd }) {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const svgRef = useRef(null)
  const pathRef = useRef(null)
  const cameraRef = useRef(0) // how many windows we've moved to the right
  const hasArrivedRef = useRef(false)

  // LineJourney.module.css moves the page. It's a layout effect so that the work page
  // is already in its place the first time it's painted.
  useLayoutEffect(() => {
    hasArrivedRef.current = pathname === '/work'
    movePage()
  }, [pathname])

  function movePage() {
    const page = hasArrivedRef.current ? WORK_PAGE_AT : 0
    document.documentElement.style.setProperty('--page-offset', `${(page - cameraRef.current) * 100}vw`)
  }

  useEffect(() => {
    const root = document.documentElement
    const [svg, path] = [svgRef.current, pathRef.current]
    const [width, height] = [window.innerWidth, window.innerHeight]
    path.setAttribute('d', getJourneyPath(start, width, height))
    const total = path.getTotalLength()
    for (const { preview } of PROJECTS) new Image().src = preview // ready for when we arrive

    let frame = null
    let previousTime = performance.now()
    let time = 0
    let furthest = 0
    let hasLeft = false

    function tick(now) {
      const elapsed = Math.min(Math.max(now - previousTime, 0), LONGEST_FRAME_MS)
      previousTime = now
      time += elapsed

      const tip = total * speedUp(clamp(time / TIP_MS))
      const tail = total * clamp((time - TAIL_STARTS_MS) / TAIL_MS) ** 1.3
      path.style.strokeDasharray = `${Math.max(tip - tail, 0)} ${2 * total}`
      path.style.strokeDashoffset = -tail

      // Never backwards, even while the line loops.
      furthest = Math.max(furthest, path.getPointAtLength(tip).x / width - FOLLOW_AT)
      const target = clamp(furthest / WORK_PAGE_AT) * WORK_PAGE_AT
      cameraRef.current += (target - cameraRef.current) * (1 - Math.exp((-FOLLOW_SPEED * elapsed) / 1000))
      svg.style.translate = `${-cameraRef.current * width}px`
      movePage()

      // Change pages while neither of them is in view.
      if (!hasLeft && cameraRef.current >= 1) {
        hasLeft = true
        navigate('/work')
      }

      const isThere = WORK_PAGE_AT - cameraRef.current < 0.0005
      if (isThere && time > TAIL_STARTS_MS + TAIL_MS) return onEnd(null)
      frame = requestAnimationFrame(tick)
    }

    root.toggleAttribute('data-traveling', true)
    frame = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(frame)
      root.removeAttribute('data-traveling')
      root.style.removeProperty('--page-offset')
    }
  }, [start, navigate, onEnd])

  return (
    <div className={styles.window} aria-hidden="true">
      <svg ref={svgRef} className={styles.line}>
        <path ref={pathRef} strokeWidth={start.lineWidth} />
      </svg>
    </div>
  )
}
