import { useEffect } from 'react'

// Distances are in the SVG's own units. The logo is 1196 wide.
const REACH = 90 // how close the mouse has to be to push a shape
const PUSH = 24 // how far a still mouse holds a shape away
const NUDGE = 1.6 // how much a moving mouse carries shapes along with it
const MAX_MOUSE_SPEED = 2500 // per second, so a quick flick isn't a violent one
const MAX_DRIFT = 45
const TURN = 0.3 // how much a push near a shape's edge rotates it

// Each shape is on a spring. Less damping makes it float for longer.
const STIFFNESS = 55
const DAMPING = 4.5

const MAX_FRAME_S = 1 / 30 // a slow frame moves shapes less, not further

const clamp = (value, min, max) => Math.min(max, Math.max(min, value))

function measureShape(path) {
  const { x, y, width, height } = path.getBBox()
  return {
    path,
    center: { x: x + width / 2, y: y + height / 2 },
    half: { x: width / 2, y: height / 2 },
    drift: { x: 0, y: 0, angle: 0 },
    speed: { x: 0, y: 0, angle: 0 },
  }
}

/** The mouse's push on a shape: away from the mouse, and along with its movement. */
function getPush({ center, half, drift }, mouse) {
  const none = { x: 0, y: 0, angle: 0 }
  if (!mouse) return none

  const toMouse = { x: mouse.x - center.x - drift.x, y: mouse.y - center.y - drift.y }
  // Measured from the shape's edge, so large letters react as soon as small ones.
  const contact = { x: clamp(toMouse.x, -half.x, half.x), y: clamp(toMouse.y, -half.y, half.y) }
  const gap = Math.hypot(toMouse.x - contact.x, toMouse.y - contact.y)
  if (gap >= REACH) return none

  const closeness = 1 - gap / REACH
  const distance = Math.hypot(toMouse.x, toMouse.y) || 1
  const x = closeness * ((-toMouse.x / distance) * PUSH * STIFFNESS + mouse.speedX * NUDGE)
  const y = closeness * ((-toMouse.y / distance) * PUSH * STIFFNESS + mouse.speedY * NUDGE)
  const angle = ((contact.x * y - contact.y * x) / Math.hypot(half.x, half.y)) * TURN
  return { x, y, angle }
}

/** Moves a shape on by one frame. Returns whether it's still moving. */
function moveShape(shape, mouse, seconds) {
  const { path, drift, speed } = shape
  const push = getPush(shape, mouse)
  let isMoving = false

  for (const axis of ['x', 'y', 'angle']) {
    const acceleration = push[axis] - STIFFNESS * drift[axis] - DAMPING * speed[axis]
    speed[axis] += acceleration * seconds
    drift[axis] = clamp(drift[axis] + speed[axis] * seconds, -MAX_DRIFT, MAX_DRIFT)
    if (Math.abs(speed[axis]) > 0.5 || Math.abs(acceleration) > 5) isMoving = true
  }

  path.style.transform = `translate(${drift.x}px, ${drift.y}px) rotate(${drift.angle}deg)`
  return isMoving
}

/**
 * Makes each path of the SVG inside an element float away from the mouse and
 * drift back. onDotMove(name, drift) is called for paths with a data-dot name,
 * so that other things can follow them. Does nothing for visitors who prefer reduced motion.
 */
export function useFloatingShapes(wrapperRef, onDotMove) {
  useEffect(() => {
    const svg = wrapperRef.current.querySelector('svg')
    let shapes = null // measured the first time the mouse moves
    let pointer = null // the mouse's place in the window
    let previousMouse = null // its place in the SVG, one frame ago
    let previousTime = 0
    let frame = null

    function getMouse(seconds) {
      if (!pointer) return null
      const { left, top, width } = svg.getBoundingClientRect()
      const scale = svg.viewBox.baseVal.width / width
      const x = (pointer.x - left) * scale
      const y = (pointer.y - top) * scale
      const { x: oldX, y: oldY } = previousMouse ?? { x, y }
      const limit = (speed) => clamp(speed, -MAX_MOUSE_SPEED, MAX_MOUSE_SPEED)
      return { x, y, speedX: limit((x - oldX) / seconds), speedY: limit((y - oldY) / seconds) }
    }

    function tick(time) {
      const seconds = clamp((time - previousTime) / 1000, 0.001, MAX_FRAME_S)
      previousTime = time
      const mouse = getMouse(seconds)
      previousMouse = mouse

      let isMoving = false
      for (const shape of shapes) {
        if (moveShape(shape, mouse, seconds)) isMoving = true
        const { dot } = shape.path.dataset
        if (dot) onDotMove(dot, shape.drift)
      }
      // Stop once everything has settled. The next mouse move starts it again.
      frame = isMoving ? requestAnimationFrame(tick) : null
    }

    function start() {
      if (frame !== null) return
      shapes ??= [...svg.querySelectorAll('path')].map(measureShape)
      previousTime = performance.now()
      previousMouse = null
      frame = requestAnimationFrame(tick)
    }

    function handleMove(event) {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
      pointer = { x: event.clientX, y: event.clientY }
      start()
    }

    function release() {
      pointer = null
      if (shapes) start()
    }

    function handleUp(event) {
      if (event.pointerType !== 'mouse') release() // a lifted finger stops pushing
    }

    const root = document.documentElement
    window.addEventListener('pointermove', handleMove)
    window.addEventListener('pointerup', handleUp)
    window.addEventListener('pointercancel', release)
    root.addEventListener('pointerleave', release)
    return () => {
      window.removeEventListener('pointermove', handleMove)
      window.removeEventListener('pointerup', handleUp)
      window.removeEventListener('pointercancel', release)
      root.removeEventListener('pointerleave', release)
      cancelAnimationFrame(frame)
    }
  }, [wrapperRef, onDotMove])
}
