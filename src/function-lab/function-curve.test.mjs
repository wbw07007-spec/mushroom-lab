import assert from 'node:assert/strict'
import { test } from 'node:test'
import { traceFunctionCurve } from './function-curve.ts'

const width = 922
const height = 574
const scale = 48
const centerX = width / 2

function plottedSegments(evaluate) {
  const segments = []
  traceFunctionCurve(width, height, x => height / 2 - evaluate((x - centerX) / scale) * scale,
    (left, leftY, right, rightY) => segments.push({ left, leftY, right, rightY }))
  return segments
}

test('a reciprocal pole inside a pixel interval does not create a false zero', () => {
  const pole = centerX + 0.5
  const segments = plottedSegments(x => 0.015 / (x - 1 / 96))
  assert(segments.some(segment => segment.right < pole && segment.leftY > height / 2))
  assert(segments.some(segment => segment.left > pole && segment.rightY < height / 2))
  assert(!segments.some(segment => segment.left < pole && segment.right > pole))
})

test('steep continuous graphs and square-root endpoints retain their real intersections', () => {
  const steep = plottedSegments(x => 3000 * x)
  assert(steep.some(segment => segment.left === centerX && segment.leftY === height / 2))
  const root = plottedSegments(Math.sqrt)
  assert(root.length > 0)
  assert.equal(root[0].left, centerX)
  assert.equal(root[0].leftY, height / 2)
})
