import { readFileSync } from 'node:fs'
import { expect, test } from 'vitest'
import { createDice, getDicePaths, getRollPose } from './dice'

const svg = readFileSync('src/assets/logo/mark-dice.svg', 'utf8')
const drawnPaths = [...svg.matchAll(/ d="([^"]+)"/g)].map(([, path]) => path)
const dice = createDice(drawnPaths)

const getNumbers = (path) => path.match(/-?[\d.]+/g).map(Number)
const countDots = (path) => path.match(/M/g).length - 1

/** The area inside a face's outline, which is largest when it looks straight at us. */
function getArea(path) {
  const numbers = getNumbers(path.match(/M[^M]+/)[0])
  let area = 0
  for (let i = 0; i < numbers.length; i += 2) {
    const [x, y, nextX, nextY] = [0, 1, 2, 3].map((step) => numbers[(i + step) % numbers.length])
    area += (x * nextY - nextX * y) / 2
  }
  return Math.abs(area)
}

test('a whole roll gives back the drawing', () => {
  const paths = getDicePaths(dice, getRollPose(1))
  paths.forEach((path, i) => {
    const drawn = getNumbers(drawnPaths[i])
    getNumbers(path).forEach((number, j) => expect(Math.abs(number - drawn[j])).toBeLessThan(0.11))
  })
})

test('a roll shows all six sides clearly', () => {
  const largest = {}
  for (let turned = 0; turned < 1; turned += 0.02) {
    const faces = getDicePaths(dice, getRollPose(turned)).slice(0, 3)
    for (const face of faces) largest[countDots(face)] = Math.max(largest[countDots(face)] ?? 0, getArea(face))
  }
  expect(Object.keys(largest)).toEqual(['1', '2', '3', '4', '5', '6'])
  const clearly = 0.8 * Math.max(...Object.values(largest))
  for (const area of Object.values(largest)) expect(area).toBeGreaterThan(clearly)
})

/** The corners of a face's outline, leaving out the curves' handles. */
function getCorners(path) {
  const numbers = getNumbers(path.match(/M[^M]+/)[0])
  return Array.from({ length: Math.floor(numbers.length / 6) }, (_, i) => [numbers[6 * i], numbers[6 * i + 1]])
}

function getDistance([x, y], [x1, y1], [x2, y2]) {
  const [dx, dy] = [x2 - x1, y2 - y1]
  const share = Math.max(0, Math.min(1, ((x - x1) * dx + (y - y1) * dy) / (dx * dx + dy * dy || 1)))
  return Math.hypot(x - x1 - share * dx, y - y1 - share * dy)
}

test('there is always a gap between the faces', () => {
  for (let turned = 0; turned <= 1; turned += 0.005) {
    const faces = getDicePaths(dice, getRollPose(turned)).slice(0, 3).map(getCorners)
    for (const [face, next] of [[0, 1], [1, 2], [2, 0]]) {
      const distances = faces[face].flatMap((corner) =>
        faces[next].map((start, i) => getDistance(corner, start, faces[next][(i + 1) % faces[next].length])),
      )
      expect(Math.min(...distances), `${turned.toFixed(3)} through the roll`).toBeGreaterThan(8)
    }
  }
})
