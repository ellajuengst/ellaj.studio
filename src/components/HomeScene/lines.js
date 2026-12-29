/**
 * The home page's lines, traced from the designs.
 *
 * There's a wide and a narrow (phone) version of each drawing. Each has its own
 * coordinates, which the CSS uses too, to place everything the lines go past.
 *
 * - dot: the logo's dot that the line comes out of, if it does
 * - start: where the line begins
 * - bend: the first curve's first handle, which follows the dot when it floats
 * - rest: the rest of the path, in SVG's curve format
 * - end: the last curve, leading to a skill list
 * - gatheredEnd: the last curve once the skills have gathered into one list
 */

/** From the logo's dots to the skills, then on to the sentence about how they overlap. */
export const SCENE_DRAWINGS = {
  wide: {
    viewBox: '0 0 1636 2057',
    logoScale: 660.5 / 1196,
    lineWidth: 6,
    lines: {
      graphic: {
        dot: 'j',
        start: [821, 355.8],
        bend: [713.7, 284.6],
        rest: '540 206 432 206C230 206 139 400 139 630',
        end: '139 810 200 975 291 1066',
        gatheredEnd: '139 820 330 1120 603 1222',
      },
      digital: {
        dot: 'period',
        start: [881.8, 453.5],
        bend: [1012.9, 346.2],
        rest: '1190 257 1308 257C1375 257 1425 270 1460 315C1500 370 1530 490 1530 610C1530 835 1425 969 1250 969C1060 969 850 839 720 839C675 839 643 880 643 922',
        end: '643 980 690 1045 730 1067',
        gatheredEnd: '643 1000 700 1110 733 1134',
      },
      branding: {
        dot: 'i',
        start: [1005, 496.6],
        bend: [1065.7, 453.5],
        rest: '1155 423 1198 423C1290 423 1350 525 1350 617C1350 690 1310 769 1217 769C1180 769 1145 763 1110 763C1050 763 1016 795 1016 827C1016 870 1065 910 1113 950',
        end: '1155 990 1186 1030 1182 1075',
        gatheredEnd: '1180 1040 1130 1130 916 1222',
      },
      sentence: {
        start: [777, 1360],
        bend: [777, 1490],
        rest: '814 1570 814 1715',
      },
    },
  },
  narrow: {
    viewBox: '0 0 390 1469',
    logoScale: 287 / 1196,
    lineWidth: 4,
    lines: {
      graphic: {
        dot: 'j',
        start: [197.9, 222.1],
        bend: [168.6, 183.4],
        rest: '120 140 85 142C35 146 12 240 12 340',
        end: '12 520 25 640 55 740',
        gatheredEnd: '12 640 22 850 100 902',
      },
      digital: {
        dot: 'period',
        start: [224, 264.5],
        bend: [247.8, 205.4],
        rest: '290 140 325 145C365 151 379 240 379 340C379 460 345 560 270 552C205 545 150 490 130 545',
        end: '115 590 150 690 180 740',
        gatheredEnd: '115 610 155 735 185 782',
      },
      branding: {
        dot: 'i',
        start: [277.7, 283.2],
        bend: [296.2, 245],
        rest: '342 220 354 245C371 280 370 380 360 430C348 490 262 465 250 515',
        end: '238 560 325 660 312 740',
        gatheredEnd: '238 590 440 790 330 902',
      },
      sentence: {
        start: [195, 1018],
        bend: [195, 1060],
        rest: '195 1120 195 1176',
      },
    },
  },
}

/**
 * From a little below the balls, straight down (as far as --lead in the CSS) and then
 * beside the list of featured work. The end is straight, as the window's height decides
 * where CONTACT_DRAWINGS takes over.
 */
export const WORK_DRAWINGS = {
  wide: {
    viewBox: '0 0 1636 1464',
    lineWidth: 6,
    lines: {
      work: {
        start: [814, 7], // low enough for its round end to fit in the section
        bend: [814, 28],
        rest: '814 50 814 71C814 86 800 93 757 93C590 95 350 82 250 100C150 122 94 156 94 200C94 279 247 326 247 406C247 504 122 514 122 644C122 864 122 1264 122 1464',
      },
    },
  },
  narrow: {
    viewBox: '0 0 390 1040',
    lineWidth: 4,
    lines: {
      work: {
        start: [195, 4],
        bend: [195, 18],
        rest: '195 30 195 44C195 54 190 60 178 60C130 61 70 54 42 64C22 72 12 90 12 112C12 170 30 210 30 270C30 340 11 370 11 440C11 520 18 580 18 660C18 780 18 920 18 1040',
      },
    },
  },
}

/** From the featured work to the contact details. */
export const CONTACT_DRAWINGS = {
  wide: {
    viewBox: '0 0 1636 410',
    lineWidth: 6,
    lines: {
      contact: {
        start: [122, -4],
        bend: [122, 38],
        rest: '124 82 196 82C320 82 440 81 560 81',
      },
    },
  },
  narrow: {
    viewBox: '0 0 390 300',
    lineWidth: 4,
    lines: {
      contact: {
        start: [18, -4],
        bend: [18, 26],
        rest: '18 61 46 61C60 61 74 61 88 61',
      },
    },
  },
}

/** Blends two lists of numbers, such as '0 10' and '20 30'. */
function mixNumbers(from, to, amount) {
  const targets = to.split(' ').map(Number)
  return from
    .split(' ')
    .map((number, index) => Number(number) + (targets[index] - number) * amount)
    .join(' ')
}

/**
 * A line's path, with its start moved to wherever its dot has floated, and its
 * end moved by how far the skills have gathered (0 to 1).
 */
export function getLinePath({ start, bend, rest, end, gatheredEnd }, { drift = { x: 0, y: 0 }, gathered = 0 } = {}) {
  const [startX, startY] = [start[0] + drift.x, start[1] + drift.y]
  const [bendX, bendY] = [bend[0] + drift.x, bend[1] + drift.y]
  const lastCurve = end ? `C${mixNumbers(end, gatheredEnd, gathered)}` : ''
  return `M${startX} ${startY}C${bendX} ${bendY} ${rest}${lastCurve}`
}

/** Shows the first part of a line. share is how much of it, from 0 to 1. */
export function drawLine(path, share, { viewBox, lineWidth }, drawingWidth) {
  const pixelsPerUnit = drawingWidth / Number(viewBox.split(' ')[2])
  path.style.strokeWidth = lineWidth / pixelsPerUnit
  path.style.strokeDashoffset = 1 - share
  path.style.visibility = share > 0 ? 'visible' : 'hidden'
}
