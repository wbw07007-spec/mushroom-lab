import assert from 'node:assert/strict'
import test from 'node:test'
import { cubeRoots, realCubic, realQuadratic, squareRoots } from './equations.ts'

function near(actual, expected) {
  assert.ok(Math.abs(actual - expected) <= 1e-11 * Math.max(1, Math.abs(expected)), actual + ' ≠ ' + expected)
}

// Evaluate with complex multiplication to check each plotted point against its equation.
function evaluate({ x, y }, coefficients) {
  return coefficients.reduce(([a, b], c) => [a * x - b * y + c, a * y + b * x], [1, 0])
}

function verify(roots, coefficients, expected = [0, 0]) {
  for (const root of roots) {
    const [real, imaginary] = evaluate(root, coefficients)
    near(real, expected[0])
    near(imaginary, expected[1])
    assert.ok(!Object.is(root.x, -0) && !Object.is(root.y, -0))
  }
}

test('square roots are opposite points, including the principal value on the negative real axis', () => {
  assert.deepEqual(squareRoots({ x: -7, y: 24 }), [{ x: 3, y: 4 }, { x: -3, y: -4 }])
  assert.deepEqual(squareRoots({ x: -9, y: -0 }), [{ x: 0, y: 3 }, { x: 0, y: -3 }])
  assert.deepEqual(squareRoots({ x: -0, y: 0 }), [{ x: 0, y: 0 }])
  for (let x = -8; x <= 8; x++) for (let y = -8; y <= 8; y++) {
    const roots = squareRoots({ x, y })
    assert.equal(roots.length, x || y ? 2 : 1)
    assert.ok(roots[0].x >= 0)
    verify(roots, [0, 0], [x, y])
  }
  for (const x of [-1, 1]) {
    const { x: a, y: b } = squareRoots({ x, y: -1e-15 })[0]
    assert.equal(2 * a * b, -1e-15)
  }
})

test('quadratic roots cross from conjugates through a repeated root into two real points', () => {
  assert.deepEqual(realQuadratic(-4, 5), [{ x: 2, y: 1 }, { x: 2, y: -1 }])
  assert.deepEqual(realQuadratic(-4, 4), [{ x: 2, y: 0 }])
  assert.deepEqual(realQuadratic(-4, 3), [{ x: 3, y: 0 }, { x: 1, y: 0 }])
  assert.equal(realQuadratic(1e12, 1)[0].x, -1e-12)
  for (let b = -6; b <= 6; b++) for (let c = -6; c <= 6; c++) {
    const roots = realQuadratic(b, c)
    assert.equal(roots.length, b * b === 4 * c ? 1 : 2)
    verify(roots, [b, c])
  }
})

test('the monic cubic retains multiplicity in the polynomial and merges coincident markers', () => {
  assert.deepEqual(realCubic({ x: 2, y: 1 }, -1), {
    coefficients: [-3, 1, 5],
    roots: [{ x: 2, y: 1 }, { x: 2, y: -1 }, { x: -1, y: 0 }],
  })
  for (const x of [-3, 0, 1.5]) for (const y of [-2, 0, 1]) for (const r of [0, x, 4]) {
    const { coefficients, roots } = realCubic({ x, y }, r)
    assert.equal(roots.length, y ? 3 : r === x ? 1 : 2)
    verify(roots, coefficients)
  }
})

test('cube roots of a nonzero real number form an equilateral triangle centred at the origin', () => {
  assert.deepEqual(cubeRoots(0), [{ x: 0, y: 0 }])
  for (const k of [-27, -2, -1, 1, 8, 10]) {
    const roots = cubeRoots(k)
    assert.equal(roots.length, 3)
    assert.equal(roots[0].y, 0)
    verify(roots, [0, 0, -k])
    roots.forEach(({ x, y }, index) => {
      const next = roots[(index + 1) % 3]
      near(Math.hypot(x, y), Math.cbrt(Math.abs(k)))
      near(Math.hypot(x - next.x, y - next.y), Math.sqrt(3) * Math.cbrt(Math.abs(k)))
    })
  }
})
