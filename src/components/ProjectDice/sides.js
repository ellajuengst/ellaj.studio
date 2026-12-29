import { combine, NO_TURN, reverse, turnAround, turnDirection } from './rotation'

const X = [1, 0, 0]
const Y = [0, 1, 0]
const QUARTER = Math.PI / 2

/**
 * How each of the dice's six sides is turned from the front. Projects fill them in this
 * order and then start again, so three projects each get two opposite sides.
 */
export const SIDES = [
  { name: 'front', turn: NO_TURN },
  { name: 'right', turn: turnAround(Y, QUARTER) },
  { name: 'top', turn: turnAround(X, QUARTER) },
  { name: 'back', turn: turnAround(Y, 2 * QUARTER) },
  { name: 'left', turn: turnAround(Y, -QUARTER) },
  { name: 'bottom', turn: turnAround(X, -QUARTER) },
]

// The dice rests at an angle, so that it shows its top and right side too.
const RESTING_ANGLE = combine(turnAround(Y, -0.5), turnAround(X, -0.36))

/** How the dice is turned when it rests with a side, the right way up, in front. */
export const getRestingTurn = (index) => combine(reverse(SIDES[index].turn), RESTING_ANGLE)

/** The direction a side faces when the dice is turned. */
export const getFacing = (side, turn) => turnDirection(turn, turnDirection(side.turn, [0, 0, 1]))
