/**
 * The end of the ribbon of tiles from One sudden turn., one tile per year, laid
 * out in a few rows. Sizes and colors match the project's own (its tokens.js).
 */
import csv from './years.csv?raw'

/** The last measured year. The ones after it are the project's "current policies" projection. */
export const LAST_MEASURED = 2026

/** Every year from 1850 to 2099: { year, temperature (°C), co2 (ppm) }, compared to 1850–1900. */
export const YEARS = csv
  .trim()
  .split('\n')
  .slice(1)
  .map((line) => {
    const [year, temperature, co2] = line.split(',').map(Number)
    return { year, temperature, co2 }
  })

const TILE = 20 // a tile's width...
const PITCH = 24 // ...and the distance from one tile to the next
const TILE_EDGE = TILE / PITCH / 2

const getHeight = ({ co2 }) => 44 + 0.52 * co2

const COLORS = [
  [-1.5, [10, 67, 190]],
  [-0.9, [60, 147, 247]],
  [-0.3, [111, 221, 255]],
  [0.3, [254, 238, 66]],
  [0.9, [250, 130, 55]],
  [1.5, [218, 25, 25]],
  [5, [18, 10, 10]],
]

/** The color for a temperature, blended from the two nearest in the list. */
export function getColor(temperature) {
  const next = COLORS.findIndex(([limit]) => temperature <= limit)
  const [[coldest, from], [warmest, to]] = [COLORS[next - 1], COLORS[next]]
  const share = (temperature - coldest) / (warmest - coldest)
  return `rgb(${from.map((channel, i) => Math.round(channel + (to[i] - channel) * share)).join(' ')})`
}

/** Rows of `straight` tiles, each followed by a bend into the next row. */
function layRows(straight, radius, rowCount) {
  const rows = []
  let first = 0
  let y = 0
  while (first < YEARS.length) {
    // A bend is wider where the tiles in it, or in the row after it, are tall.
    const tallest = Math.max(...YEARS.slice(first, first + 2 * straight).map(getHeight))
    const bendRadius = Math.max(radius, tallest / 2 + 16)
    const bend = Math.round((Math.PI * bendRadius) / PITCH)
    const isRightward = (rowCount - rows.length) % 2 === 1 // so that the last row runs to the right
    rows.push({ first, y, bend, radius: bendRadius, isRightward })
    first += straight + bend
    y += 2 * bendRadius
  }
  return rows
}

/** Lays the ribbon out in `rowCount` rows, with bends of at least `radius`. */
export function createRibbon({ rowCount, radius }) {
  // The shortest rows that fit every year, with the last ones on a straight run.
  let straight = Math.floor(YEARS.length / rowCount / 2)
  let rows
  do {
    straight += 1
    rows = layRows(straight, radius, rowCount)
  } while (rows.length > rowCount || rows.at(-1).first + straight < YEARS.length)

  /** The point `along` tiles from the middle of a year's tile, and `out` from the ribbon's middle. */
  function getPoint(index, along, out) {
    const row = rows.findLast(({ first }) => first <= index)
    const step = index - row.first + along + 0.5
    const [start, direction] = row.isRightward ? [0, 1] : [straight * PITCH, -1]
    if (index - row.first < straight) return [start + direction * step * PITCH, row.y - out]

    const angle = ((step - straight) / row.bend) * Math.PI
    return [
      start + direction * (straight * PITCH + (row.radius + out) * Math.sin(angle)),
      row.y + row.radius - (row.radius + out) * Math.cos(angle),
    ]
  }

  /** A year's four corners. `width`, from 0 to 1, is how far its tile has turned to face us. */
  function getCorners(index, width = 1) {
    const before = YEARS[Math.max(index - 1, 0)]
    const after = YEARS[Math.min(index + 1, YEARS.length - 1)]
    const own = getHeight(YEARS[index])
    const startHeight = (getHeight(before) + own) / 4
    const endHeight = (getHeight(after) + own) / 4
    const end = -TILE_EDGE + 2 * TILE_EDGE * width
    return [
      getPoint(index, -TILE_EDGE, startHeight),
      getPoint(index, end, endHeight),
      getPoint(index, end, -endHeight),
      getPoint(index, -TILE_EDGE, -startHeight),
    ]
  }

  const corners = YEARS.flatMap((_, index) => getCorners(index))
  const [xs, ys] = [corners.map(([x]) => x), corners.map(([, y]) => y)]
  const box = { left: Math.min(...xs), top: Math.min(...ys), right: Math.max(...xs), bottom: Math.max(...ys) }

  return { getCorners, getPoint, getHalfHeight: (index) => getHeight(YEARS[index]) / 2, box }
}
