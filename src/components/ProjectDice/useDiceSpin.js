import { useCallback, useEffect, useRef } from 'react'
import { blend, combine, toCssTransform, turnAround } from './rotation'
import { getFacing, getRestingTurn, SIDES } from './sides'

const DRAG_STARTS_AFTER = 6 // pixels, so that a click is still a click
const FRICTION = 0.004 // how quickly a thrown dice slows down
const SETTLES_BELOW = 0.004 // radians per millisecond
const MAX_SPEED = 0.03
const SETTLE_MS = 700
const SPIN_MS = 1500
const SPIN_AROUND = [0.45, 1, 0.2]

// Light comes from the upper left, in front. Sides that face away from it get darker.
const LIGHT = [-0.35, -0.5, 0.79]
const DARKEST = 0.3

const easeOut = (share) => 1 - (1 - share) ** 3

/** How a drag of this many pixels turns a dice, as if it were pushed by its front. */
const getDragTurn = (x, y, radius) => turnAround([-y, x, 0], Math.hypot(x, y) / radius)

function getShade(side, turn) {
  const brightness = getFacing(side, turn).reduce((sum, value, i) => sum + value * LIGHT[i], 0)
  return DARKEST * (1 - Math.max(brightness, 0))
}

/**
 * Lets the dice in the ref be dragged and thrown. It lands on its nearest side, and
 * `onLand` hears which. Returns `spinTo`, which spins it to a side.
 */
export function useDiceSpin(diceRef, onLand) {
  const turnRef = useRef(getRestingTurn(0))
  const animationRef = useRef(null)

  const show = useCallback(
    (turn) => {
      turnRef.current = turn
      const dice = diceRef.current
      dice.style.transform = toCssTransform(turn)
      SIDES.forEach((side, i) => dice.children[i].style.setProperty('--shade', getShade(side, turn).toFixed(3)))
    },
    [diceRef],
  )

  /** Calls `step` with the time since the start, and since the last frame, until it returns true. */
  const animate = useCallback((step) => {
    cancelAnimationFrame(animationRef.current)
    const startedAt = performance.now()
    let lastTime = 0
    function showNextFrame(now) {
      const time = Math.max(now - startedAt, 0)
      const isDone = step(time, time - lastTime)
      lastTime = time
      if (!isDone) animationRef.current = requestAnimationFrame(showNextFrame)
    }
    animationRef.current = requestAnimationFrame(showNextFrame)
  }, [])

  const spinTo = useCallback(
    (index) => {
      onLand(index)
      const [from, to] = [turnRef.current, getRestingTurn(index)]
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return show(to)
      animate((time) => {
        const share = easeOut(Math.min(time / SPIN_MS, 1))
        show(combine(blend(from, to, share), turnAround(SPIN_AROUND, 4 * Math.PI * share)))
        return time >= SPIN_MS
      })
    },
    [animate, onLand, show],
  )

  useEffect(() => {
    const dice = diceRef.current
    const handle = dice.parentElement
    const isStill = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let drag = null
    let hasDragged = false

    /** Turns to whichever side is closest to the front. */
    function settle() {
      const nearness = SIDES.map((side) => getFacing(side, turnRef.current)[2])
      const index = nearness.indexOf(Math.max(...nearness))
      onLand(index)
      const [from, to] = [turnRef.current, getRestingTurn(index)]
      if (isStill) return show(to)
      animate((time) => {
        show(blend(from, to, easeOut(Math.min(time / SETTLE_MS, 1))))
        return time >= SETTLE_MS
      })
    }

    /** Keeps turning the way it was thrown, slower and slower. */
    function glide([x, y]) {
      const radius = dice.offsetWidth / 2
      let speed = Math.min(Math.hypot(x, y) / radius, MAX_SPEED)
      animate((_, elapsed) => {
        if (speed < SETTLES_BELOW || isStill) {
          settle()
          return true
        }
        show(combine(turnRef.current, turnAround([-y, x, 0], speed * elapsed)))
        speed *= Math.exp(-FRICTION * elapsed)
        return false
      })
    }

    function startDrag(event) {
      hasDragged = false
      if (event.button !== 0) return
      drag = { id: event.pointerId, x: event.clientX, y: event.clientY, time: event.timeStamp, speed: [0, 0] }
    }

    function moveDrag(event) {
      if (!drag || event.pointerId !== drag.id) return
      const [x, y] = [event.clientX - drag.x, event.clientY - drag.y]
      if (!hasDragged) {
        if (Math.hypot(x, y) < DRAG_STARTS_AFTER) return
        hasDragged = true
        cancelAnimationFrame(animationRef.current)
        handle.setPointerCapture(event.pointerId)
      }
      show(combine(turnRef.current, getDragTurn(x, y, dice.offsetWidth / 2)))
      const elapsed = Math.max(event.timeStamp - drag.time, 1)
      const speed = [x / elapsed, y / elapsed].map((value, i) => 0.6 * value + 0.4 * drag.speed[i])
      drag = { ...drag, x: event.clientX, y: event.clientY, time: event.timeStamp, speed }
    }

    function endDrag(event) {
      if (!drag || event.pointerId !== drag.id) return
      const wasHeldStill = event.timeStamp - drag.time > 80
      const speed = wasHeldStill ? [0, 0] : drag.speed
      drag = null
      if (hasDragged) glide(speed)
    }

    // Letting go over a link shouldn't follow it.
    function stopClick(event) {
      if (hasDragged) event.preventDefault()
      hasDragged = false
    }
    const stopNativeDrag = (event) => event.preventDefault()

    show(turnRef.current)
    handle.addEventListener('pointerdown', startDrag)
    handle.addEventListener('pointermove', moveDrag)
    handle.addEventListener('pointerup', endDrag)
    handle.addEventListener('pointercancel', endDrag)
    handle.addEventListener('click', stopClick, true)
    handle.addEventListener('dragstart', stopNativeDrag)
    return () => {
      cancelAnimationFrame(animationRef.current)
      handle.removeEventListener('pointerdown', startDrag)
      handle.removeEventListener('pointermove', moveDrag)
      handle.removeEventListener('pointerup', endDrag)
      handle.removeEventListener('pointercancel', endDrag)
      handle.removeEventListener('click', stopClick, true)
      handle.removeEventListener('dragstart', stopNativeDrag)
    }
  }, [animate, diceRef, onLand, show])

  return spinTo
}
