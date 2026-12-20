import assert from 'node:assert/strict'
import test from 'node:test'
import { angleOf, circleRay, extrema, initial, operate, probe } from './model.ts'

const pt = (x, y = 0) => ({ x, y })
const close = (actual, expected) => {
  assert.ok(Number.isFinite(actual) && Math.abs(actual - expected) < 1e-10, actual + ' ≠ ' + expected)
}
const checkPoint = (actual, x, y) => {
  close(actual.x, x)
  close(actual.y, y)
}
const probeAt = (state, z) => probe({ ...state, z })

test('complex arithmetic agrees with rectangular products, quarter turns and zero exceptions', () => {
  const z = pt(2, 3), w = pt(-1, 2)
  checkPoint(operate(z, w, 'polar'), 2, 3)
  checkPoint(operate(z, w, 'conjugate'), 2, -3)
  checkPoint(operate(z, w, 'add'), 1, 5)
  checkPoint(operate(z, w, 'subtract'), 3, 1)
  checkPoint(operate(z, w, 'multiply'), -8, 1)
  checkPoint(operate(z, w, 'divide'), 4 / 5, -7 / 5)
  const i = pt(0, 1), u = pt(1, Math.sqrt(3))
  checkPoint(operate(u, i, 'multiply'), -Math.sqrt(3), 1)
  checkPoint(operate(u, i, 'divide'), Math.sqrt(3), -1)
  checkPoint(operate(z, pt(0), 'multiply'), 0, 0)
  checkPoint(operate(pt(0), w, 'divide'), 0, 0)
  assert.equal(operate(z, pt(0), 'divide'), null)
  assert.equal(operate(pt(0), pt(0), 'divide'), null)
})

test('the principal argument lies in (−π, π] and is undefined at zero', () => {
  assert.equal(angleOf(pt(0)), null)
  assert.equal(angleOf(pt(-2, -0)), Math.PI)
  assert.equal(angleOf(pt(-2, 0)), Math.PI)
  close(angleOf(pt(-1, Math.sqrt(3))), 2 * Math.PI / 3)
  close(angleOf(pt(-Math.sqrt(3), -1)), -5 * Math.PI / 6)
  close(angleOf(pt(0, -2)), -Math.PI / 2)
  assert.ok(angleOf(pt(-1, -0.001)) < 0)
})

test('distance loci include only the requested side and handle a radius of zero', () => {
  const circle = initial('circle')
  assert.equal(probeAt(circle, pt(1, 1)).inside, true)
  assert.equal(probeAt(circle, pt(3, 1)).inside, false)
  const relations = ['<', '≤', '=', '≥', '>']
  const matches = (z, radius) => relations.map(relation => probeAt({ ...circle, radius, relation }, z).inside)
  assert.deepEqual(matches(pt(0), 2), [true, true, false, false, false])
  assert.deepEqual(matches(pt(1, -1), 2), [false, true, true, true, false])
  assert.deepEqual(matches(pt(3, 3), 2), [false, false, false, true, true])
  assert.deepEqual(matches(pt(1, 1), 0), [false, true, true, true, false])
  assert.deepEqual(matches(pt(1, 2), 0), [false, false, false, true, true])
})

test('equal-distance boundaries work for vertical, horizontal, oblique and coincident foci', () => {
  const half = { ...initial('bisector'), a: pt(1), b: pt(5), relation: '≤' }
  for (const x of [-3, 0, 2, 3, 4, 6]) for (const y of [-5, 0, 2, 3, 5]) {
    const z = pt(x, y)
    assert.equal(probeAt(half, z).inside, x <= 3)
    assert.equal(probeAt({ ...half, a: pt(0, 3), b: pt(0, 1), relation: '<' }, z).inside, y > 2)
    const oblique = { ...half, a: pt(-2, 1), b: pt(2, -1) }
    assert.equal(probeAt(oblique, z).inside, 2 * x - y <= 0)
    assert.equal(probeAt({ ...oblique, relation: '=' }, z).inside, 2 * x === y)
    for (const relation of ['<', '≤', '=', '≥', '>']) {
      assert.equal(probeAt({ ...half, b: half.a, relation }, z).inside, ['≤', '=', '≥'].includes(relation))
    }
  }
})

test('arg(z−a) and arg(a−z) select opposite open rays, including the negative real direction', () => {
  const a = pt(1, -1)
  for (const reverse of [false, true]) {
    const ray = { ...initial('ray'), a, angle: 45, reverse }
    assert.equal(probeAt(ray, a).theta, null)
    assert.equal(probeAt(ray, a).inside, false)
    assert.equal(probeAt(ray, pt(3, 1)).inside, !reverse)
    assert.equal(probeAt(ray, pt(-1, -3)).inside, reverse)
    assert.equal(probeAt({ ...ray, angle: 180 }, pt(-1, -1)).inside, !reverse)
    assert.equal(probeAt({ ...ray, angle: 180 }, pt(3, -1)).inside, reverse)
    assert.equal(probeAt({ ...ray, angle: -90 }, pt(1, -3)).inside, !reverse)
  }
})

test('the notes sector is the intersection of an angular interval and a disc with independent boundaries', () => {
  const sector = initial('sector')
  const example = probeAt(sector, pt(2, 0.5))
  close(example.da, Math.sqrt(5) / 2)
  close(example.theta, Math.atan(0.5))
  assert.equal(example.inside, true)
  assert.equal(probeAt(sector, pt(3)).inside, false)
  assert.equal(probeAt(sector, pt(2, 1)).inside, true)
  for (const lower of [true, false]) for (const edge of [true, false]) for (const arc of [true, false]) {
    const s = { ...sector, lower, edge, arc }
    assert.equal(probeAt(s, pt(1)).inside, false)
    assert.equal(probeAt(s, pt(2)).inside, lower)
    assert.equal(probeAt(s, pt(2, 1)).inside, edge)
    assert.equal(probeAt(s, pt(2.6, 1.2)).inside, arc)
    assert.equal(probeAt(s, pt(3)).inside, arc && lower)
    assert.equal(probeAt(s, pt(1 + Math.SQRT2, Math.SQRT2)).inside, arc && edge)
    for (const z of [pt(0, 0.5), pt(2, -0.5), pt(2, 1.5), pt(3, 1)]) {
      assert.equal(probeAt(s, z).inside, false)
    }
  }
})

test('circle and ray intersections reject non-positive line parameters and count tangency once', () => {
  const base = { ...initial('intersection'), a: pt(0), radius: 2, angle: 0 }
  for (const [b, parameters, accepted] of [
    [pt(-4), [2, 6], [-2, 2]], [pt(0), [-2, 2], [2]],
    [pt(-2), [0, 4], [2]], [pt(2), [-4, 0], []], [pt(4), [-6, -2], []],
    [pt(-4, 2), [4], [0]], [pt(0, 2), [0], []], [pt(4, 2), [-4], []], [pt(-4, 3), [], []],
  ]) {
    const result = circleRay({ ...base, b })
    assert.deepEqual(result.parameters, parameters)
    assert.deepEqual(result.points, accepted.map(x => pt(x, b.y)))
  }
})

test('an oblique open ray keeps the correct intersection after reversing direction', () => {
  // The line y = x + 1 meets x² + y² = 25 at (3,4) and (−4,−3).
  const s = { ...initial('intersection'), a: pt(0), b: pt(0, 1), angle: 45, radius: 5 }
  for (const reverse of [false, true]) {
    const { parameters, points } = circleRay({ ...s, reverse })
    close(parameters[0], (reverse ? -3 : -4) * Math.SQRT2)
    close(parameters[1], (reverse ? 4 : 3) * Math.SQRT2)
    assert.equal(points.length, 1)
    if (reverse) checkPoint(points[0], -4, -3)
    else checkPoint(points[0], 3, 4)
  }
})

test('circle modulus extrema lie on the circumference and tangent radii meet sight lines at right angles', () => {
  for (const [a, r, minimum, maximum, tangentCount] of [
    [pt(3, 4), 2, 3, 7, 2], [pt(-4, -3), 3, 2, 8, 2],
    [pt(3, 4), 5, 0, 10, 0], [pt(3, 4), 6, 1, 11, 0],
    [pt(0), 2, 2, 2, 0], [pt(0, 2), 0, 2, 2, 0],
  ]) {
    const { min, max, tangents } = extrema(a, r)
    close(Math.hypot(min.x, min.y), minimum)
    close(Math.hypot(max.x, max.y), maximum)
    assert.equal(tangents.length, tangentCount)
    for (const { x, y } of [min, max, ...tangents]) close(Math.hypot(x - a.x, y - a.y), r)
    for (const { x, y } of tangents) close(x * (x - a.x) + y * (y - a.y), 0)
    if (tangentCount) assert.notDeepEqual(tangents[0], tangents[1])
  }
})
