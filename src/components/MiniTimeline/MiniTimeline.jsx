import { useEffect, useRef } from 'react'
import styles from './MiniTimeline.module.css'
import { createRibbon, getColor, LAST_MEASURED, YEARS } from './ribbon'

const DURATION_MS = 4000
const TURNING_TILES = 12 // how many tiles are turning into place at once

const SHAPE = { rowCount: 6, radius: 74 } // fills a square

const easeOut = (share) => 1 - (1 - share) ** 2

/**
 * A small, live version of One sudden turn. It lays down a tile for every year
 * from 1850 to 2099 when it scrolls into view, and again when it's hovered.
 */
export function MiniTimeline({ className }) {
  const frameRef = useRef(null)
  const canvasRef = useRef(null)
  const labelRef = useRef(null)

  useEffect(() => {
    const frame = frameRef.current
    const canvas = canvasRef.current
    const label = labelRef.current
    const context = canvas.getContext('2d')
    if (!context) return undefined // tests have no canvas

    const isStill = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let ribbon
    let scale
    let offset
    let progress = isStill ? 1 : 0
    let animation = null

    function fitToFrame() {
      const { clientWidth: width, clientHeight: height } = frame
      const density = window.devicePixelRatio
      canvas.width = width * density
      canvas.height = height * density
      context.setTransform(density, 0, 0, density, 0, 0)

      ribbon = createRibbon(SHAPE)
      const { left, top, right, bottom } = ribbon.box
      scale = Math.min(width / (right - left), height / (bottom - top))
      offset = [(width - (left + right) * scale) / 2, (height - (top + bottom) * scale) / 2]
      draw()
    }

    const toFrame = ([x, y]) => [offset[0] + x * scale, offset[1] + y * scale]

    function draw() {
      context.clearRect(0, 0, frame.clientWidth, frame.clientHeight)
      const reached = easeOut(progress) * (YEARS.length + TURNING_TILES)
      for (let index = 0; index < Math.min(reached, YEARS.length); index++) {
        const width = easeOut(Math.min((reached - index) / TURNING_TILES, 1))
        context.fillStyle = getColor(YEARS[index].temperature)
        context.beginPath()
        for (const corner of ribbon.getCorners(index, width)) context.lineTo(...toFrame(corner))
        context.fill()
      }
      moveLabel(Math.max(0, Math.min(Math.floor(reached - TURNING_TILES / 2), YEARS.length - 1)))
    }

    /** Puts the label above a year's tile, without going past the frame's sides. */
    function moveLabel(index) {
      const { year, temperature } = YEARS[index]
      const sign = temperature < 0 ? '−' : '+'
      const note = year > LAST_MEASURED ? '  projected' : ''
      label.textContent = `${year}  ${sign}${Math.abs(temperature).toFixed(2)} °C${note}`
      label.style.setProperty('--year-color', getColor(temperature))
      label.style.opacity = progress > 0 ? 1 : 0

      const [x, y] = toFrame(ribbon.getPoint(index, 0, 0))
      const reach = label.offsetWidth / 2
      const left = Math.max(reach, Math.min(x, frame.clientWidth - reach))
      const top = y - ribbon.getHalfHeight(index) * scale - 5
      label.style.translate = `calc(${left}px - 50%) calc(${top}px - 100%)`
    }

    function play() {
      if (isStill || animation) return
      const startedAt = performance.now()
      function showNextFrame(now) {
        progress = Math.max(0, Math.min((now - startedAt) / DURATION_MS, 1))
        draw()
        animation = progress < 1 ? requestAnimationFrame(showNextFrame) : null
      }
      animation = requestAnimationFrame(showNextFrame)
    }

    const sizeObserver = new ResizeObserver(fitToFrame)
    sizeObserver.observe(frame)

    // Plays the first time that most of it is on screen.
    const viewObserver = new IntersectionObserver(
      ([{ isIntersecting }]) => {
        if (!isIntersecting) return
        viewObserver.disconnect()
        play()
      },
      { threshold: 0.6 },
    )
    viewObserver.observe(frame)
    frame.addEventListener('mouseenter', replay)

    function replay() {
      if (progress === 1) play()
    }

    return () => {
      sizeObserver.disconnect()
      viewObserver.disconnect()
      frame.removeEventListener('mouseenter', replay)
      cancelAnimationFrame(animation)
    }
  }, [])

  return (
    <div ref={frameRef} className={`${styles.frame} ${className}`} aria-hidden="true">
      <canvas ref={canvasRef} className={styles.canvas} />
      <span ref={labelRef} className={styles.label} />
    </div>
  )
}
