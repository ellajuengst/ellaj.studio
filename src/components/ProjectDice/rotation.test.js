import { expect, test } from 'vitest'
import { blend, turnDirection } from './rotation'
import { getFacing, getRestingTurn, SIDES } from './sides'

test('each side can rest in front, the right way up', () => {
  SIDES.forEach((side, index) => {
    const resting = getRestingTurn(index)
    const down = turnDirection(resting, turnDirection(side.turn, [0, 1, 0]))
    expect(getFacing(side, resting)[2]).toBeGreaterThan(0.8)
    expect(down[1]).toBeGreaterThan(0.9)
  })
})

test('a blend starts and ends at its two turns', () => {
  const [from, to] = [getRestingTurn(0), getRestingTurn(3)]
  const isSameTurn = (a, b) => Math.abs(a.reduce((sum, value, i) => sum + value * b[i], 0)) > 0.9999
  expect(isSameTurn(blend(from, to, 0), from)).toBe(true)
  expect(isSameTurn(blend(from, to, 1), to)).toBe(true)
})
