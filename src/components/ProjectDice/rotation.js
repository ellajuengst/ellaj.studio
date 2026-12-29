/** Turns in 3D, kept as quaternions: [x, y, z, w]. Directions are CSS's: right, down, towards us. */

export const NO_TURN = [0, 0, 0, 1]

/** A turn by an angle around a direction. */
export function turnAround([x, y, z], angle) {
  const length = Math.hypot(x, y, z)
  if (length === 0) return NO_TURN
  const sin = Math.sin(angle / 2) / length
  return [x * sin, y * sin, z * sin, Math.cos(angle / 2)]
}

/** The first turn followed by the second. */
export function combine([ax, ay, az, aw], [bx, by, bz, bw]) {
  return [
    bw * ax + bx * aw + by * az - bz * ay,
    bw * ay - bx * az + by * aw + bz * ax,
    bw * az + bx * ay - by * ax + bz * aw,
    bw * aw - bx * ax - by * ay - bz * az,
  ]
}

export const reverse = ([x, y, z, w]) => [-x, -y, -z, w]

/** Part of the way from one turn to another, the short way round. */
export function blend(from, to, share) {
  const dot = from.reduce((sum, value, i) => sum + value * to[i], 0)
  const angle = Math.acos(Math.min(Math.abs(dot), 1))
  if (angle < 0.0001) return to
  const fromShare = Math.sin((1 - share) * angle) / Math.sin(angle)
  const toShare = (Math.sin(share * angle) / Math.sin(angle)) * (dot < 0 ? -1 : 1)
  return from.map((value, i) => value * fromShare + to[i] * toShare)
}

/** Where a turn sends a direction. */
export function turnDirection(turn, [x, y, z]) {
  return combine(combine(reverse(turn), [x, y, z, 0]), turn).slice(0, 3)
}

export function toCssTransform(turn) {
  const [right, down, near] = [[1, 0, 0], [0, 1, 0], [0, 0, 1]].map((axis) => turnDirection(turn, axis))
  return `matrix3d(${[...right, 0, ...down, 0, ...near, 0, 0, 0, 0, 1].map((value) => value.toFixed(5)).join(',')})`
}
