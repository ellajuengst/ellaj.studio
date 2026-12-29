/**
 * Turns the drawn die (mark-dice.svg) into a cube that can roll.
 *
 * Its three drawn faces are laid onto a cube that's held at the drawing's angle.
 * Turning the cube turns the drawing with it, and turning it all the way round
 * gives back exactly what was drawn. The hidden sides copy the face opposite
 * them, with their own dots, so that opposite sides add up to seven.
 */

// Where the cube is in the drawing, found by fitting one to the drawn faces.
// Each row is one direction on screen (right, down, towards us), and each
// column is one of the cube's own (towards its right face, left face and top).
const CENTER = [144.9, 143.1]
const HALF_SIZE = 90.15
const DRAWN_ANGLE = [
  [0.7779, -0.6276, -0.0314],
  [0.3712, 0.4992, -0.7829],
  [0.507, 0.5974, 0.6213],
]

// The drawn faces, in the drawing's order. `normal` is the cube direction the face
// looks in, and `across` the two along it. Positions on a face go from -1 to 1.
const FACES = [
  { normal: 2, across: [0, 1], oppositeDots: [[-0.5, -0.5], [0.5, -0.5], [-0.5, 0.5], [0.5, 0.5]] }, // 3, and 4
  { normal: 1, across: [0, 2], oppositeDots: [[-0.5, -0.5], [0.5, -0.5], [0, 0], [-0.5, 0.5], [0.5, 0.5]] }, // 2, and 5
  { normal: 0, across: [1, 2], oppositeDots: [[-0.45, -0.55], [-0.45, 0], [-0.45, 0.55], [0.45, -0.55], [0.45, 0], [0.45, 0.55]] }, // 1, and 6
]
const DOT_RADIUS = 0.2
const GAP = 11 // between two faces, in the drawing's pixels
const SQUARENESS = 0.4 // how far the faces' round corners fill out while it rolls, from 0 to 1

/** Splits a path into its shapes, each a list of points. */
function readShapes(path) {
  return path.match(/M[^M]+/g).map((shape) => {
    const numbers = shape.match(/-?[\d.]+/g).map(Number)
    return Array.from({ length: numbers.length / 2 }, (_, i) => [numbers[2 * i], numbers[2 * i + 1]])
  })
}

const writeShape = ([start, ...curves]) => `M${start.join(' ')}C${curves.map((point) => point.join(' ')).join(' ')}Z`

/** From a point in the drawing to the position on a face that it shows. */
function layOnFace([x, y], { normal, across: [u, v] }) {
  const [right, down] = DRAWN_ANGLE
  const dx = (x - CENTER[0]) / HALF_SIZE - right[normal]
  const dy = (y - CENTER[1]) / HALF_SIZE - down[normal]
  const size = right[u] * down[v] - right[v] * down[u]
  return [(dx * down[v] - dy * right[v]) / size, (dy * right[u] - dx * down[u]) / size]
}

/** A dot as it was drawn, and as a round one that looks right from any angle. */
function createDot(shape) {
  const middle = [0, 1].map((axis) => shape.reduce((sum, point) => sum + point[axis], 0) / shape.length)
  const directions = shape.map(([u, v]) => {
    const [du, dv] = [u - middle[0], v - middle[1]]
    const distance = Math.hypot(du, dv)
    return [(du / distance) * DOT_RADIUS, (dv / distance) * DOT_RADIUS]
  })
  return { drawn: shape, round: directions.map(([du, dv]) => [middle[0] + du, middle[1] + dv]), directions }
}

/**
 * Stretches a face's outline to reach -1 and 1 on every side, with tighter corners.
 * Round corners leave too much space where three faces meet.
 */
function squareUp(outline) {
  const ranges = [0, 1].map((axis) => {
    const positions = outline.map((point) => point[axis])
    return [Math.min(...positions), Math.max(...positions)]
  })
  return outline.map((point) => {
    const stretched = point.map((value, axis) => {
      const [low, high] = ranges[axis]
      return (2 * (value - low)) / (high - low) - 1
    })
    const reach = Math.max(...stretched.map(Math.abs))
    return stretched.map((value) => value * (1 - SQUARENESS + SQUARENESS / reach))
  })
}

/** Reads the die from its paths: the three faces, then the top's three colored dots. */
export function createDice(paths) {
  const faces = FACES.map((face, i) => {
    const [outline, ...dots] = readShapes(paths[i]).map((shape) => shape.map((point) => layOnFace(point, face)))
    return { ...face, outline, squareOutline: squareUp(outline), dots: dots.map(createDot) }
  })
  const coloredDots = paths.slice(3).map((path) => createDot(readShapes(path)[0].map((point) => layOnFace(point, FACES[0]))))
  return { faces, coloredDots }
}

/** The die partway through a roll. Two spins to each tumble turn all six sides towards us. */
export function getRollPose(turned) {
  return {
    tumble: -2 * Math.PI * turned,
    spin: 4 * Math.PI * turned,
    drawnShare: Math.max(0, 1 - 12 * turned, 12 * turned - 11),
  }
}

const multiply = (a, b) => a.map((row) => [0, 1, 2].map((column) => row.reduce((sum, value, i) => sum + value * b[i][column], 0)))

/**
 * The die's paths after tumbling forwards and spinning by these angles.
 * `drawnShare` goes from 1, for exactly the drawn shapes, to 0, for round dots
 * and faces with the same gap on every side.
 */
export function getDicePaths({ faces, coloredDots }, { tumble, spin, drawnShare }) {
  const [sinT, cosT, sinS, cosS] = [Math.sin(tumble), Math.cos(tumble), Math.sin(spin), Math.cos(spin)]
  const tumbled = multiply([[1, 0, 0], [0, cosT, -sinT], [0, sinT, cosT]], DRAWN_ANGLE)
  const angle = multiply(tumbled, [[cosS, -sinS, 0], [sinS, cosS, 0], [0, 0, 1]])

  /** Draws a shape on a face, on the side of the cube that faces us. */
  function draw(shape, { normal, across: [u, v] }, side) {
    const toScreen = ([a, b]) =>
      [0, 1].map((row) => {
        const { [normal]: n, [u]: alongU, [v]: alongV } = angle[row]
        return (CENTER[row] + HALF_SIZE * (n * side + alongU * a + alongV * b)).toFixed(1)
      })
    return writeShape(shape.map(toScreen))
  }

  const mixShapes = (rolling, drawn) =>
    rolling.map((point, i) => point.map((value, axis) => value + (drawn[i][axis] - value) * drawnShare))
  const mix = ({ drawn, round }) => mixShapes(round, drawn)

  /**
   * Fits a face's outline inside its side of the cube. The drawn outer edges go right
   * up to the cube's edges, so they'd touch the next face once that rolls into view.
   */
  function fitOutline({ outline, squareOutline, normal, across }) {
    const reaches = across.map((axis, i) => {
      // How wide the gap looks depends on how the edge and its two faces are turned.
      const edgeLength = Math.hypot(angle[0][across[1 - i]], angle[1][across[1 - i]])
      const facing = Math.abs(angle[2][normal]) + Math.abs(angle[2][axis])
      return 1 - (GAP * edgeLength) / (HALF_SIZE * facing)
    })
    const fitted = squareOutline.map((point) => point.map((value, i) => value * reaches[i]))
    return mixShapes(fitted, outline)
  }

  const facePaths = faces.map((face) => {
    const isDrawnSide = angle[2][face.normal] > 0
    const side = isDrawnSide ? 1 : -1
    const dots = isDrawnSide
      ? face.dots.map(mix)
      : face.oppositeDots.map(([u, v]) => face.dots[0].directions.map(([du, dv]) => [u + du, v + dv]))
    return [fitOutline(face), ...dots].map((shape) => draw(shape, face, side)).join('')
  })

  const isTopVisible = angle[2][FACES[0].normal] > 0
  return [...facePaths, ...coloredDots.map((dot) => (isTopVisible ? draw(mix(dot), FACES[0], 1) : ''))]
}
