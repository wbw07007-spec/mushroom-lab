import test from 'node:test'
import assert from 'node:assert/strict'
import { gradeExact, gradeExpression, gradeIntervals, gradeLine, gradeRange, gradeSet } from './answer-grading.ts'

test('equivalent P1 derivative answers use exact rational arithmetic', () => {
  assert.equal(gradeExpression('3x² − 5', '3*x^2-5'), true)
  assert.equal(gradeExpression('-(5-3x^2)', '3x^2-5'), true)
  assert.equal(gradeExpression('0.5 × (x+2)', '(x+2)/2'), true)
  assert.equal(gradeExpression('0.1x + 0.2x', '3x/10'), true)
  assert.equal(gradeExpression('0.333333333333x', 'x/3'), false)
  assert.equal(gradeExpression('-12/(3x+1)^4', '-12(3x+1)^(-4)'), true)
  assert.equal(gradeExpression('-3*(x+1/3)^(-2)', '-27/(3x+1)^2'), true)
  assert.equal(gradeExpression('6x⁻²÷3', '2/x^2'), true)
  assert.equal(gradeExpression('-x^2', '(-x)^2'), false)
  assert.equal(gradeExpression('4/(3x+1)^4', '-12(3x+1)^(-4)'), false)
})

test('invalid, unbounded or executable input is never sent to an evaluator', () => {
  for (const input of ['x^-', '1/0', '1/(x-x)', '(x+1', '2 3', 'x^10000', 'y', '2**', 'sqrt(x)', 'alert(1)', 'x'.repeat(200)]) {
    assert.equal(gradeExpression(input, '1'), null, input)
  }
})

test('equivalence retains real domains, including holes hidden by cancellations', () => {
  assert.equal(gradeExpression('x/x', '1'), false)
  assert.equal(gradeExpression('1/(1/(x-1))', 'x-1'), false)
  assert.equal(gradeExpression('0*(x-1)^(-1)+2', '2'), false)
  assert.equal(gradeExpression('((x-1)^-1)^0', '1'), false)
  assert.equal(gradeExpression('x^-0', '1'), true)
  assert.equal(gradeExpression('0^0', '1'), null)
  assert.equal(gradeExpression('(x^2-2)^2/(x^2-2)^2', '1'), false)
  assert.equal(gradeExpression('(x^2+1)/(x^2+1)', '1'), true)
  assert.equal(gradeExpression('(x^2+2x+2)/(x^2+2x+2)', '1'), true)
  assert.equal(gradeExpression('-18/(x*x)^2', '-18/x^4'), true)
  assert.equal(gradeExpression('(-18/x^4)*(x-1)/(x-1)', '-18/x^4'), false)
  assert.equal(gradeExpression('-8/(64x^3+48x^2+12x+1)', '-8(4x+1)^(-3)'), true)
  assert.equal(gradeExpression('1/(x^2-1)', '1/((x-1)(x+1))'), true)
  assert.equal(gradeExpression('(x-1)/(x-1)', '(x+1)/(x+1)'), false)
})

test('tangents and normals accept point-slope forms and equivalent equation arrangements', () => {
  const target = 'y=2x-3'
  for (const response of ['y+3=2x', '2x-y=3', '-2y+4x=6', 'y-5=2(x-4)', '6=4x-2y', 'y= (4x-6)/2', '(y+3)/2=x']) {
    assert.equal(gradeLine(response, target), true, response)
  }
  assert.equal(gradeLine('y+3=2x+1', target), false)
  assert.equal(gradeLine('x*(y-2x+3)=0', target), false)
  assert.equal(gradeLine('(y+3)/x=2', target), false)
  assert.equal(gradeLine('y=2x-3+0/(1/(x-1))', target), false)
  assert.equal(gradeLine('y=y', target), false)
  assert.equal(gradeLine('y=2x=', target), null)
  assert.equal(gradeLine('2y=8', 'y=4'), true)
  assert.equal(gradeLine('2x=8', 'x=4'), true)
})

test('strict slope signs accept reverse inequality or interval forms', () => {
  for (const input of ['x < 2', '2 > x', '(−∞, 2)', '(-infinity, 4/2)']) {
    assert.equal(gradeRange(input, 2, 'less'), true, input)
  }
  for (const input of ['x > -2', '−2 < x', '(-2,∞)', '(-2,+inf)']) {
    assert.equal(gradeRange(input, -2, 'greater'), true, input)
  }
  assert.equal(gradeRange('(1/3,+∞)', 1 / 3, 'greater'), true)
  assert.equal(gradeRange('x ≤ 2', 2, 'less'), false)
  assert.equal(gradeRange('2 ≥ x', 2, 'less'), false)
  assert.equal(gradeRange('(-∞, 2]', 2, 'less'), false)
  assert.equal(gradeRange('[-2,+∞)', -2, 'greater'), false)
  assert.equal(gradeRange('x>2', 2, 'less'), false)
  assert.equal(gradeRange('x<3', 2, 'less'), false)
  assert.equal(gradeRange('(0, 2)', 2, 'less'), false)
  assert.equal(gradeRange('x<1/0', 2, 'less'), null)
  assert.equal(gradeRange('x<2+0/(1/(x-1))', 2, 'less'), null)
  assert.equal(gradeRange('1 < x < 2', 2, 'less'), null)
})

test('exact answers recognise equivalent pi, square roots, and rational values', () => {
  for (const [response, target] of [
    ['(8π-16)/2', '4*pi-8'],
    ['1/√3', 'sqrt(3)/3'],
    ['-√(12)/4', '-sqrt(3)/2'],
    ['sqrt((6)^2+3^2)', '3*sqrt(5)'],
    ['√(2/9)', 'sqrt(2)/3'],
    ['6.25/2.5', '5/2'],
    ['(1+sqrt(2))^2', '3+2*sqrt(2)'],
    ['sqrt(2)/sqrt(2)', 'pi/pi'],
  ]) assert.equal(gradeExact(response, target), true, response)
  for (const [response, target] of [
    ['-sqrt(2)/2', '-sqrt(3)/2'],
    ['3.141592653589793', 'pi'],
    ['8-4pi', '4*pi-8'],
  ]) assert.equal(gradeExact(response, target), false, response)
  for (const response of ['1/(sqrt(3)^2-3)', '0/(sqrt(2)*sqrt(8)-4)', '1/(pi-pi)', 'sqrt(-2)', '2x']) {
    assert.equal(gradeExact(response, '1'), null, response)
  }
})

test('unordered sets require each distinct exact root once', () => {
  const target = ['(1-sqrt(2))/2', '(1+sqrt(2))/2']
  assert.equal(gradeSet(['1/2+sqrt(8)/4', '0.5-sqrt(2)/2'], target), true)
  assert.equal(gradeSet([target[1], target[1]], target), false)
  assert.equal(gradeSet(['sqrt(5)', target[1]], target), false)
  assert.equal(gradeSet(['3.5', ''], target), null)
})

test('intervals preserve open and closed boundaries, union, and the requested variable', () => {
  const outside = [
    { min: null, max: -2, includeMin: false, includeMax: true },
    { min: 5, max: null, includeMin: true, includeMax: false },
  ]
  assert.equal(gradeIntervals('5≤x or -2≥x', outside), true)
  assert.equal(gradeIntervals('(-∞,-2] U [10/2,+inf)', outside), true)
  assert.equal(gradeIntervals('x<-2 或 x>=5', outside), false)
  assert.equal(gradeIntervals('[-2, 5]', outside), false)
  assert.equal(gradeIntervals('[-∞,-2] ∪ [5,∞)', outside), false)
  const bounded = [{ min: -5, max: -1, includeMin: true, includeMax: true }]
  assert.equal(gradeIntervals('-1≥y≥-5', bounded, 'y'), true)
  assert.equal(gradeIntervals('[-5,-3)∪[-3,-1]', bounded, 'y'), true)
  assert.equal(gradeIntervals('[-5,-3)∪(-3,-1]', bounded, 'y'), false)
  assert.equal(gradeIntervals('-5≤x≤-1', bounded, 'y'), null)
  assert.equal(gradeIntervals('0≤u<360', [{ min: 0, max: 360, includeMin: true, includeMax: false }], 'u'), true)
})

test('antiderivative responses may differ by a constant without introducing a hole', () => {
  assert.equal(gradeExpression('2x^5-3x^3+4x+8', '2x^5-3x^3+4x', true), true)
  assert.equal(gradeExpression('(3x^2-4)/x^2', '-4/x^2', true), true)
  assert.equal(gradeExpression('((3x^2-4)/x^2)*(x-2)/(x-2)', '-4/x^2', true), false)
  assert.equal(gradeExpression('-4/x^2+2x', '-4/x^2', true), false)
  assert.equal(gradeExpression('-4/x^2+3', '-4/x^2'), false)
})
