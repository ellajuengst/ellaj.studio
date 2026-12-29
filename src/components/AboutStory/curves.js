/** Stands for the place where the line comes in from the drawing above. */
export const ENTRY = 'entry'

/**
 * The line around the intro, smoothed from the design: toIntro leads up to the text and
 * fromIntro away from it. Each is a start and then curves, one per row: two points that
 * bend the curve and the point where it ends. x is in units of the layout's width, and
 * y goes from 0 to 1, so that the curves can stretch to fit around the text. The part of
 * fromIntro up to besideText is next to the text, and the rest is below it.
 */
export const INTRO_CURVES = {
  wide: {
    width: 1644,
    besideText: 0.41,
    toIntro: [
      [ENTRY, 0],
      [ENTRY, 0.36], [1240, 0.53], [1130, 0.53],
      [980, 0.53], [889, 0.196], [750, 0.196],
      [430, 0.196], [130, 0.52], [130, 0.8],
      [130, 0.94], [170, 1], [229, 1],
    ],
    fromIntro: [
      [1136, 0],
      [1218, 0], [1292, 0.02], [1292, 0.269],
      [1292, 0.435], [1218, 0.512], [1166, 0.535],
      [1036, 0.591], [932, 0.658], [846, 0.684],
      [777, 0.708], [741, 0.784], [741, 1],
    ],
  },
  narrow: {
    width: 620,
    besideText: 0,
    toIntro: [
      [ENTRY, 0],
      [ENTRY, 0.429], [560, 0.679], [470, 0.679],
      [330, 0.679], [300, 0.286], [190, 0.286],
      [90, 0.286], [45, 0.5], [45, 1],
    ],
    fromIntro: [
      [45, 0],
      [45, 0.367], [100, 0.5], [200, 0.5],
      [280, 0.5], [310, 0.633], [310, 1],
    ],
  },
}

/** The circle around the quote, with x and y from 0 to 1. */
export const CIRCLE = [
  [0.587, 0],
  [0.721, 0.016], [1, 0.252], [1, 0.45],
  [1, 0.755], [0.713, 1], [0.3, 1],
  [0.151, 1], [0, 0.708], [0, 0.525],
  [0, 0.22], [0.217, 0.047], [0.449, 0.047],
  [0.647, 0.047], [0.796, 0.195], [0.926, 0.292],
]

/** An SVG path through a curve's points; toPixels gives a point's place. */
export function getCurvePath(points, toPixels) {
  const [start, ...rest] = points.map((point) => toPixels(point).map((value) => value.toFixed(1)).join(' '))
  return `M${start}C${rest.join(' ')}`
}
