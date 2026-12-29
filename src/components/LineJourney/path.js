/** The shapes and places of the line that leads from the home page to the work page. */

const PAST_THE_EDGE = 40 // pixels

/**
 * Where a drawn line leaves the window, or where its tip is if that's on screen.
 * Gives the point in the window, and the direction the line is heading in.
 */
export function getLineExit(path) {
  const total = path.getTotalLength()
  const drawn = 1 - parseFloat(path.style.strokeDashoffset)
  const toWindow = path.getScreenCTM()
  const getPoint = (length) => path.getPointAtLength(length).matrixTransform(toWindow)
  const isTooFar = ({ x, y }) => y > window.innerHeight + PAST_THE_EDGE || x < -PAST_THE_EDGE

  let length = total * drawn
  while (length > 0 && isTooFar(getPoint(length))) length -= 5

  const [point, before] = [getPoint(length), getPoint(length - 5)]
  const distance = Math.hypot(point.x - before.x, point.y - before.y) || 1
  return {
    x: point.x,
    y: point.y,
    direction: [(point.x - before.x) / distance, (point.y - before.y) / distance],
  }
}

/**
 * The line's path across three windows side by side: the home page, an empty one with
 * a loop, and the work page. It carries on from the exit and swoops back in.
 */
export function getJourneyPath({ x, y, direction }, width, height) {
  const at = (across, down) => `${(across * width).toFixed(1)} ${(down * height).toFixed(1)}`
  const push = 0.22 * height
  const back = Math.max(x + 0.24 * width, 0.32 * width) / width // where it's back on screen

  const radius = 0.17 * Math.min(width, height)
  const [centerX, centerY] = [1.5 * width, 0.48 * height]
  const aroundLoop = (across, down) => `${(centerX + across * radius).toFixed(1)} ${(centerY + down * radius).toFixed(1)}`

  return [
    `M${x.toFixed(1)} ${y.toFixed(1)}`,
    `C${(x + direction[0] * push).toFixed(1)} ${(y + direction[1] * push).toFixed(1)} ${at(back - 0.16, 0.93)} ${at(back, 0.9)}`,
    `C${at(back + 0.2, 0.86)} ${at(0.84, 0.96)} ${at(1.04, 0.74)}`,
    `C${at(1.14, 0.63)} ${aroundLoop(-1.2, 1)} ${aroundLoop(0, 1)}`,
    `C${aroundLoop(0.55, 1)} ${aroundLoop(1, 0.55)} ${aroundLoop(1, 0)}`,
    `C${aroundLoop(1, -0.55)} ${aroundLoop(0.55, -1)} ${aroundLoop(0, -1)}`,
    `C${aroundLoop(-0.55, -1)} ${aroundLoop(-1, -0.55)} ${aroundLoop(-1, 0)}`,
    `C${aroundLoop(-1, 0.6)} ${aroundLoop(-0.3, 1.15)} ${aroundLoop(0.6, 1.15)}`,
    `C${aroundLoop(2.2, 1.15)} ${at(2.05, 0.78)} ${at(2.35, 0.62)}`,
    `C${at(2.6, 0.49)} ${at(2.8, 0.52)} ${at(3.15, 0.36)}`,
  ].join('')
}
