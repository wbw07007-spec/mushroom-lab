import type { FoundationInterval } from './types'
import { normalizeMathInput as normalize, rewriteSquareRoots } from './answer-notation.ts'

/** Exact arithmetic for the short P1 responses. Coefficients and powers stay bounded. */
type Polynomial = ReadonlyMap<number, bigint>
type Quotient = { numerator: Polynomial; denominator: Polynomial }
type ParsedExpression = Quotient & { forbiddenZeros: readonly Polynomial[] }

const maxDegree = 24
// A term's key is (power of x) + stride × (power of y). The stride also fits
// the sum of two permitted powers of x, so products cannot alias another term.
const stride = 2 * maxDegree + 1
const maxCoefficient = 1n << 4096n
const one = new Map([[0, 1n]])
const decimal = /^(?:\d+(?:\.\d*)?|\.\d+)$/

function putTerm(terms: Map<number, bigint>, key: number, coefficient: bigint) {
  if (coefficient > maxCoefficient || coefficient < -maxCoefficient) throw new RangeError('Coefficient too large')
  if (coefficient === 0n) terms.delete(key)
  else terms.set(key, coefficient)
}

function add(left: Polynomial, right: Polynomial, sign = 1n): Polynomial {
  const terms = new Map(left)
  for (const [key, value] of right) putTerm(terms, key, (terms.get(key) ?? 0n) + sign * value)
  return terms
}

function multiply(left: Polynomial, right: Polynomial): Polynomial {
  const terms = new Map<number, bigint>()
  for (const [leftKey, leftValue] of left) {
    for (const [rightKey, rightValue] of right) {
      const key = leftKey + rightKey
      if (key % stride + Math.floor(key / stride) > maxDegree) throw new RangeError('Degree too large')
      putTerm(terms, key, (terms.get(key) ?? 0n) + leftValue * rightValue)
    }
  }
  return terms
}

function quotient(numerator: Polynomial, denominator: Polynomial = one): Quotient {
  if (!denominator.size) throw new RangeError('Division by zero')
  return { numerator, denominator }
}

function rationalSum(left: Quotient, right: Quotient, sign: bigint): Quotient {
  return quotient(
    add(multiply(left.numerator, right.denominator), multiply(right.numerator, left.denominator), sign),
    multiply(left.denominator, right.denominator),
  )
}

function rationalProduct(left: Quotient, right: Quotient): Quotient {
  return quotient(multiply(left.numerator, right.numerator), multiply(left.denominator, right.denominator))
}

function parseExpression(input: string, allowY = false): ParsedExpression {
  if (input.length > 192) throw new RangeError('Expression too long')
  const tokens = normalize(input).match(/\d+(?:\.\d*)?|\.\d+|[^\s]/g) ?? []
  if (tokens.length > 80) throw new RangeError('Too many tokens')
  let index = 0
  const forbiddenZeros: Polynomial[] = []

  function reciprocal(value: Quotient): Quotient {
    if ([...value.numerator.keys()].some(key => key !== 0)) forbiddenZeros.push(value.numerator)
    return quotient(value.denominator, value.numerator)
  }

  function take(token: string): boolean {
    if (tokens[index] !== token) return false
    index++
    return true
  }

  function requireToken(token: string) {
    if (!take(token)) throw new SyntaxError('Expected ' + token)
  }

  function sum(): Quotient {
    let result = product()
    while (tokens[index] === '+' || tokens[index] === '-') {
      const sign = tokens[index++] === '+' ? 1n : -1n
      result = rationalSum(result, product(), sign)
    }
    return result
  }

  function product(): Quotient {
    let result = signedPower()
    while (true) {
      if (take('/')) {
        result = rationalProduct(result, reciprocal(signedPower()))
      } else if (take('*') || ['(', 'x', 'y'].includes(tokens[index])) {
        result = rationalProduct(result, signedPower())
      } else return result
    }
  }

  function signedPower(): Quotient {
    if (take('+')) return signedPower()
    if (take('-')) return rationalProduct(quotient(new Map([[0, -1n]])), signedPower())
    const base = atom()
    if (!take('^')) return base
    const parenthesized = take('(')
    const negative = take('-')
    if (!negative) take('+')
    const token = tokens[index++] ?? ''
    const exponent = Number(token)
    if (!/^\d+$/.test(token) || exponent > 12) throw new SyntaxError('Expected a small integer power')
    if (parenthesized) requireToken(')')
    if (exponent === 0) {
      if (!base.numerator.size) throw new RangeError('Zero to the zero power')
      return quotient(one)
    }
    const factor = negative ? reciprocal(base) : base
    let result = quotient(one)
    for (let power = 0; power < exponent; power++) result = rationalProduct(result, factor)
    return result
  }

  function atom(): Quotient {
    if (take('(')) {
      const inner = sum()
      requireToken(')')
      return inner
    }
    if (take('x')) return quotient(new Map([[1, 1n]]))
    if (allowY && take('y')) return quotient(new Map([[stride, 1n]]))
    const token = tokens[index++] ?? ''
    if (!decimal.test(token) || token.length > 25) throw new SyntaxError('Expected a number, variable or parenthesized expression')
    const [integer, fraction = ''] = token.split('.')
    const coefficient = BigInt((integer || '0') + fraction)
    const numerator = coefficient === 0n ? new Map<number, bigint>() : new Map([[0, coefficient]])
    return quotient(numerator, new Map([[0, 10n ** BigInt(fraction.length)]]))
  }

  const result = sum()
  if (index !== tokens.length) throw new SyntaxError('Unexpected token')
  return { ...result, forbiddenZeros }
}

function integerGcd(a: bigint, b: bigint): bigint {
  while (b !== 0n) [a, b] = [b, a % b]
  return a < 0n ? -a : a
}

function primitive(coefficients: bigint[]): bigint[] {
  while (coefficients.at(-1) === 0n) coefficients.pop()
  const content = coefficients.reduce(integerGcd, 0n)
  return content > 1n ? coefficients.map(value => value / content) : coefficients
}

// Euclidean remainder, scaled by a positive integer to avoid fraction arithmetic.
// The positive scale matters because the Sturm calculation uses its sign.
function polynomialRemainder(dividend: bigint[], divisor: bigint[]): bigint[] {
  let remainder = dividend
  const leading = divisor.at(-1)!
  const scale = leading < 0n ? -leading : leading
  while (remainder.length >= divisor.length) {
    const shift = remainder.length - divisor.length
    const factor = remainder.at(-1)! * (leading < 0n ? -1n : 1n)
    const reduced = remainder.map(value => value * scale)
    divisor.forEach((value, power) => { reduced[power + shift] -= factor * value })
    remainder = primitive(reduced)
  }
  return remainder
}

/** Sturm's theorem counts distinct real roots, including roots of even multiplicity. */
function realRootCount(polynomial: bigint[]): number {
  if (polynomial.length < 2) return 0
  const chain = [polynomial, primitive(polynomial.slice(1).map((value, i) => BigInt(i + 1) * value))]
  for (;;) {
    const remainder = polynomialRemainder(chain.at(-2)!, chain.at(-1)!)
    if (!remainder.length) break
    chain.push(remainder.map(value => -value))
  }
  function variations(atNegativeInfinity: boolean): number {
    const signs = chain.map(coefficients =>
      (coefficients.at(-1)! < 0n) !== (atNegativeInfinity && coefficients.length % 2 === 0))
    return signs.filter((sign, index) => index !== 0 && sign !== signs[index - 1]).length
  }
  return variations(true) - variations(false)
}

function domainPolynomial(factors: readonly Polynomial[]): bigint[] {
  const product = factors.reduce(multiply, one)
  return primitive(Array.from({ length: Math.max(...product.keys()) + 1 }, (_, power) => product.get(power) ?? 0n))
}

function sameDomain(leftFactors: readonly Polynomial[], rightFactors: readonly Polynomial[]): boolean {
  if (!leftFactors.length && !rightFactors.length) return true
  let left = domainPolynomial(leftFactors)
  let right = domainPolynomial(rightFactors)
  const leftCount = realRootCount(left)
  if (leftCount !== realRootCount(right)) return false
  if (leftCount === 0) return true
  // The common divisor has exactly the roots shared by both sets of restrictions.
  while (right.length) [left, right] = [right, polynomialRemainder(left, right)]
  return realRootCount(left) === leftCount
}

function constantRatio(numerator: Polynomial, denominator: Polynomial): [bigint, bigint] | undefined {
  if (!numerator.size) return [0n, 1n]
  if (numerator.size !== denominator.size) return undefined
  const [power, d] = denominator.entries().next().value!
  const n = numerator.get(power)
  if (n === undefined) return undefined
  for (const [key, coefficient] of denominator) {
    if ((numerator.get(key) ?? 0n) * d !== coefficient * n) return undefined
  }
  return [n, d]
}

/** Compare rational expressions by exact cross multiplication and check their real domains. */
export function gradeExpression(response: string, expected: string, allowConstantDifference = false): boolean | null {
  try {
    const left = parseExpression(response)
    const right = parseExpression(expected)
    const difference = add(multiply(left.numerator, right.denominator), multiply(right.numerator, left.denominator), -1n)
    return (difference.size === 0 ||
      allowConstantDifference && Boolean(constantRatio(difference, multiply(left.denominator, right.denominator))))
      && sameDomain(left.forbiddenZeros, right.forbiddenZeros)
  } catch {
    return null
  }
}

function lineCoefficients(input: string): bigint[] | undefined {
  const sides = normalize(input).split('=')
  if (sides.length !== 2) throw new SyntaxError('Expected one equals sign')
  const left = parseExpression(sides[0], true)
  const right = parseExpression(sides[1], true)
  if (left.forbiddenZeros.length || right.forbiddenZeros.length) return undefined
  const { numerator, denominator } = rationalSum(left, right, -1n)
  if (denominator.size !== 1 || !denominator.has(0) ||
      [...numerator.keys()].some(key => key !== 0 && key !== 1 && key !== stride) ||
      (!numerator.has(1) && !numerator.has(stride))) return undefined
  return [numerator.get(1) ?? 0n, numerator.get(stride) ?? 0n, numerator.get(0) ?? 0n]
}

/** Compare the coefficients of two affine equations, up to a common scale. */
export function gradeLine(response: string, expected: string): boolean | null {
  try {
    if (response.length > 192 || expected.length > 192) return null
    const actual = lineCoefficients(response)
    const target = lineCoefficients(expected)
    if (!target) return null
    if (!actual) return false
    const pivot = target.findIndex(coefficient => coefficient !== 0n)
    return actual[pivot] !== 0n && actual.every((coefficient, index) => coefficient * target[pivot] === target[index] * actual[pivot])
  } catch {
    return null
  }
}

type Direction = 'less' | 'greater'

function boundValue(input: string): number {
  const { numerator, denominator, forbiddenZeros } = parseExpression(input)
  if (forbiddenZeros.length || [...numerator.keys(), ...denominator.keys()].some(key => key !== 0)) {
    throw new SyntaxError('Expected a constant bound')
  }
  const value = Number(numerator.get(0) ?? 0n) / Number(denominator.get(0))
  if (!Number.isFinite(value)) throw new RangeError('Bound is not finite')
  return value
}

/** A derivative's positive or negative set excludes the stationary boundary. */
export function gradeRange(response: string, boundary: number, direction: Direction): boolean | null {
  try {
    if (!Number.isFinite(boundary) || response.length > 192) return null
    const normalized = normalize(response).replaceAll('≤', '<=').replaceAll('≥', '>=')
    const relation = /^(.+?)\s*([<>]=?)\s*(.+)$/.exec(normalized)
    if (relation) {
      const [, left, operator, right] = relation
      const variableLeft = left === 'x'
      if (!variableLeft && right !== 'x') return null
      const value = boundValue(variableLeft ? right : left)
      const less = variableLeft ? operator[0] === '<' : operator[0] === '>'
      return operator.length === 1 && value === boundary && less === (direction === 'less')
    }
    const interval = /^([\[(])\s*([^,]+?)\s*,\s*([^,]+?)\s*([\])])$/.exec(normalized)
    if (!interval) return null
    const [, start, left, right, end] = interval
    const negativeInfinity = /^-\s*(?:∞|inf(?:inity)?)$/.test(left)
    const positiveInfinity = /^\+?\s*(?:∞|inf(?:inity)?)$/.test(right)
    if (negativeInfinity && positiveInfinity) return false
    if (negativeInfinity || positiveInfinity) {
      const value = boundValue(negativeInfinity ? right : left)
      return start === '(' && end === ')' && value === boundary && negativeInfinity === (direction === 'less')
    }
    boundValue(left)
    boundValue(right)
    return false
  } catch {
    return null
  }
}

/** Exact numerical answers in this bank use rationals, π or one square-root basis. */
export function gradeExact(response: string, expected: string): boolean | null {
  try {
    if (response.length > 160 || expected.length > 160) return null

    function parseConstant(source: string) {
      let radicand = 0
      let usesPi = false
      const input = normalize(source)
      if (input.includes('x')) throw new SyntaxError('Expected a number')
      const withRoots = rewriteSquareRoots(input, argument => {
          const value = parseExpression(argument)
          const [n, d] = constantRatio(value.numerator, value.denominator)!
          if (n === 0n) return '(0)'
          if ((n < 0n) !== (d < 0n)) throw new RangeError('Negative radicand')
          const gcd = integerGcd(n, d)
          // sqrt(a/b) = sqrt(a*b)/b for positive reduced a and b.
          const integer = (n / gcd) * (d / gcd)
          if (integer > 10000n) throw new RangeError('Radicand too large')
          const denominator = d < 0n ? -d / gcd : d / gcd
          let reduced = Number(integer)
          let outside = 1
          for (let factor = 2; factor * factor <= reduced; factor++) {
            while (reduced % (factor * factor) === 0) {
              outside *= factor
              reduced /= factor * factor
            }
          }
          if (reduced === 1) return '(' + outside + '/' + denominator + ')'
          if (radicand && radicand !== reduced) throw new SyntaxError('Expected a single square-root basis')
          radicand = reduced
          return '(' + outside + 'x/' + denominator + ')'
      })
      const parsed = parseExpression(withRoots.replaceAll(/pi|π/g, () => { usesPi = true; return '(x)' }))
      if (usesPi && radicand) throw new SyntaxError('Mixed constants')
      const d = BigInt(radicand)
      function simplify(polynomial: Polynomial): Polynomial {
        if (!radicand) return polynomial
        const reduced = new Map<number, bigint>()
        for (const [power, coefficient] of polynomial) {
          const parity = power % 2
          putTerm(reduced, parity, (reduced.get(parity) ?? 0n) + coefficient * d ** BigInt(Math.floor(power / 2)))
        }
        return reduced
      }
      const denominator = simplify(parsed.denominator)
      if (!denominator.size || parsed.forbiddenZeros.some(factor => simplify(factor).size === 0)) {
        throw new RangeError('Division by zero at the specified constant')
      }
      return { numerator: simplify(parsed.numerator), denominator, basis: usesPi ? -1 : radicand, simplify }
    }

    const left = parseConstant(response)
    const right = parseConstant(expected)
    if (left.basis !== right.basis && left.basis && right.basis) {
      // Different square-free bases (or a square root and pi) have only the rationals in common.
      const a = constantRatio(left.numerator, left.denominator)
      const b = constantRatio(right.numerator, right.denominator)
      return Boolean(a && b && a[0] * b[1] === b[0] * a[1])
    }

    const difference = add(
      multiply(left.numerator, right.denominator),
      multiply(right.numerator, left.denominator), -1n,
    )
    return (left.basis ? left.simplify(difference) : right.simplify(difference)).size === 0
  } catch {
    return null
  }
}

export function gradeSet(response: readonly string[], expected: readonly string[]): boolean | null {
  if (!response.length) return null
  const comparisons = response.map(value => expected.map(target => gradeExact(value, target)))
  if (comparisons.some(row => row.every(result => result === null))) return null
  const matches = comparisons.map(row => row.indexOf(true))
  return matches.length === expected.length && matches.every(index => index >= 0) && new Set(matches).size === expected.length
}

function readInterval(part: string, variable: string): FoundationInterval {
  const isVariable = (text: string) => text === variable || (variable === 'y' && /^f\s*\(\s*x\s*\)$/.test(text))
  const membership = /^(.+?)\s*(?:∈|\bin\b)\s*([\[(].*)$/.exec(part)
  if (membership) {
    if (!isVariable(membership[1])) throw new SyntaxError('Expected a set for ' + variable)
    part = membership[2]
  }
  const notation = /^([\[(])\s*([^,]+?)\s*,\s*([^,]+?)\s*([\])])$/.exec(part)
  if (notation) {
    const [, left, start, end, right] = notation
    return {
      min: /^-\s*(?:∞|inf(?:inity)?)$/.test(start) ? null : boundValue(start),
      max: /^\+?\s*(?:∞|inf(?:inity)?)$/.test(end) ? null : boundValue(end),
      includeMin: left === '[',
      includeMax: right === ']',
    }
  }
  const [first, op1, second, op2, third, extra] = part.split(/\s*([<>]=?)\s*/)
  if (extra || !op1 || !second || (op2 && !third)) throw new SyntaxError('Expected an interval or inequality')
  const interval: FoundationInterval = { min: null, max: null, includeMin: false, includeMax: false }

  function bound(left: string, operator: string, right: string) {
    const leftIsVariable = isVariable(left)
    if (leftIsVariable === isVariable(right)) throw new SyntaxError('Expected a bound on ' + variable)
    const value = boundValue(leftIsVariable ? right : left)
    const lower = (operator[0] === '>') === leftIsVariable
    if (lower) {
      if (interval.min !== null) throw new SyntaxError('Expected one lower bound')
      interval.min = value
      interval.includeMin = operator.length === 2
    } else {
      if (interval.max !== null) throw new SyntaxError('Expected one upper bound')
      interval.max = value
      interval.includeMax = operator.length === 2
    }
  }
  bound(first, op1, second)
  if (op2) bound(second, op2, third)
  return interval
}

/** Compare unions of intervals by their covered real values, including the endpoints. */
export function gradeIntervals(response: string, expected: readonly FoundationInterval[], variable = 'x'): boolean | null {
  try {
    if (response.length > 192) return null
    const parts = normalize(response).replaceAll('≤', '<=').replaceAll('≥', '>=')
      .split(variable === 'u' ? /\s*(?:∪|\bor\b|或)\s*/ : /\s*(?:∪|\bu\b|\bor\b|或)\s*/)
      .map(part => readInterval(part, variable))
    const lower = (interval: FoundationInterval) => interval.min ?? -Infinity
    const upper = (interval: FoundationInterval) => interval.max ?? Infinity
    const merged: FoundationInterval[] = []
    for (const interval of parts.sort((a, b) => lower(a) - lower(b) || Number(b.includeMin) - Number(a.includeMin))) {
      if ((interval.min === null && interval.includeMin) || (interval.max === null && interval.includeMax)) return false
      if (lower(interval) > upper(interval) ||
          (lower(interval) === upper(interval) && !(interval.includeMin && interval.includeMax))) return false
      const last = merged.at(-1)
      if (!last || lower(interval) > upper(last) ||
          (lower(interval) === upper(last) && !interval.includeMin && !last.includeMax)) {
        merged.push(interval)
      } else if (upper(interval) > upper(last)) {
        last.max = interval.max
        last.includeMax = interval.includeMax
      } else if (upper(interval) === upper(last)) {
        last.includeMax ||= interval.includeMax
      }
    }
    return merged.length === expected.length && merged.every((interval, index) => {
      const target = expected[index]
      return interval.min === target.min && interval.max === target.max &&
        interval.includeMin === target.includeMin && interval.includeMax === target.includeMax
    })
  } catch {
    return null
  }
}
