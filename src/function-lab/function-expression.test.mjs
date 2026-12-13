import assert from 'node:assert/strict'
import { test } from 'node:test'
import { compileFunction, normalizeVisualFunction, parseFunction } from './function-expression.ts'

test('function input accepts conventional implicit multiplication and exact operator precedence', () => {
  assert.equal(compileFunction('y = −x² + 2(x - 1)')(3), -5)
  assert.equal(compileFunction('2x + 3')(4), 11)
  assert.equal(compileFunction('2^3^2')(0), 512)
  assert.equal(compileFunction('x^-2')(2), 0.25)
  assert.equal(compileFunction('-x^2')(2), -4)
  assert.equal(compileFunction('(-x)^2')(2), 4)
  assert.equal(compileFunction('1e-3x')(2), 0.002)
})

test('function input supports common functions and real-domain gaps', () => {
  assert.equal(compileFunction('sin(π/2)')(0), 1)
  assert.equal(compileFunction('abs(x) + log(100)')(-3), 5)
  assert.equal(compileFunction('sqrt(x)')(4), 2)
  assert(Number.isNaN(compileFunction('sqrt(x)')(-1)))
  assert(!Number.isFinite(compileFunction('1/(x-2)')(2)))
  assert.equal(compileFunction('ln(e)')(0), 1)
})

test('malformed, unknown and overly long input is rejected without evaluation', () => {
  for (const input of ['', '2..3', 'x +', 'sqrt(', 'Math.sin(x)', 'f(x)', 'x=2', 'x'.repeat(241)]) {
    assert.equal(compileFunction(input), null, input)
  }
})

test('visual input keeps root scope, grouped fractions and right-associated powers', () => {
  assert.equal(parseFunction('sqrt(x+2)').latex, '\\sqrt{x+2}')
  assert.equal(parseFunction('sqrt(x)+2').latex, '\\sqrt{x}+2')
  assert.equal(parseFunction('2^3^2').latex, '2^{3^{2}}')
  assert.equal(parseFunction('(x+1)/(x-2)').evaluate(3), 4)
  assert.equal(compileFunction('2|x-3|')(1), 4)
  assert.equal(compileFunction('root(3)(x)')(-8), -2)
})

test('formula-mode e is Euler’s constant while text mode keeps scientific notation', () => {
  assert.equal(normalizeVisualFunction('2e-3'), '2*e-3')
  assert.equal(compileFunction(normalizeVisualFunction('2e-3'))(0), 2 * Math.E - 3)
  assert.equal(compileFunction(normalizeVisualFunction('2e3'))(0), 6 * Math.E)
  assert.equal(compileFunction('2e-3')(0), 0.002)
  assert.equal(normalizeVisualFunction('2exp(x) + 4 * 10^(-2)'), '2exp(x) + 4 * 10^(-2)')
})
