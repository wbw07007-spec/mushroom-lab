import { cubeRoots, realCubic, realQuadratic, squareRoots, type Point } from './equations.ts'
export type { Point }
export type T = (en: string, zh: string) => string
export type Relation = '<' | '≤' | '=' | '≥' | '>'
export type Key = 'a' | 'b' | 'z'
export type Operation = 'polar' | 'conjugate' | 'add' | 'subtract' | 'multiply' | 'divide'

export const sections = [
  { name: ['11.3', 'Complex plane', '复平面'], modes: ['number'] },
  { name: ['11.4', 'Solving equations', '解方程'], modes: ['quadratic', 'cubic', 'square', 'cube'] },
  { name: ['11.5', 'Loci', '轨迹'], modes: ['circle', 'bisector', 'ray', 'intersection', 'sector'] },
] as const
export type Mode = typeof sections[number]['modes'][number]
export const names: Record<Mode, readonly [string, string]> = {
  number: ['Complex plane', '复平面'], quadratic: ['Quadratic', '二次方程'], cubic: ['Conjugate pairs', '共轭根'],
  square: ['Square roots', '平方根'], cube: ['Cube roots', '立方根'],
  circle: ['Circle', '圆与圆域'], bisector: ['Bisector', '垂直平分线'], ray: ['Ray', '辐角射线'],
  intersection: ['Intersections', '轨迹交点'], sector: ['Combined region', '组合区域'],
}
export const operations: Record<Operation, readonly [string,string]> = {
  polar: ['Modulus & argument', '模与辐角'], conjugate: ['Conjugate', '共轭复数'],
  add: ['Add', '加法'], subtract: ['Subtract', '减法'], multiply: ['Multiply', '乘法'], divide: ['Divide', '除法'],
}

export type State = {
  mode: Mode
  a: Point
  b: Point
  z: Point
  radius: number
  angle: number // degrees, displayed as radians
  relation: Relation
  reverse: boolean
  operation: Operation
  linear: number
  constant: number
  real: number
  bounds: boolean
  edge: boolean
  arc: boolean
  lower: boolean
}
export const p = (x: number, y = 0): Point => ({ x, y })
export const O = p(0)
export const add = (a: Point, b: Point) => p(a.x + b.x, a.y + b.y)
export const sub = (a: Point, b: Point) => p(a.x - b.x, a.y - b.y)
export const scale = (a: Point, k: number) => p(a.x * k, a.y * k)
export const norm = (a: Point) => Math.hypot(a.x, a.y)
export const distance = (a: Point, b: Point) => norm(sub(a, b))
export const conjugate = (a: Point) => p(a.x, -a.y)
export const dot = (a: Point, b: Point) => a.x * b.x + a.y * b.y
export const normal = (a: Point) => p(-a.y, a.x)
export const unit = (a: Point) => scale(a, 1 / (norm(a) || 1))
export const near = (x: number, y: number) => Math.abs(x - y) < 1e-9
export const angleOf = (a: Point) => {
  if (a.x === 0 && a.y === 0) return null
  const theta = Math.atan2(a.y, a.x)
  return theta === -Math.PI ? Math.PI : theta
}
export const direction = (degrees: number) => {
  // On the negative real axis a tiny negative sine would change π into −π.
  const clean = (v: number) => Math.abs(v) < 1e-14 ? 0 : v
  return p(clean(Math.cos(degrees * Math.PI / 180)), clean(Math.sin(degrees * Math.PI / 180)))
}
export const rayDirection = (s: State) => scale(direction(s.angle), s.reverse ? -1 : 1)
export function compare(x: number, op: Relation, y: number) {
  if (near(x, y)) return op === '=' || op === '≤' || op === '≥'
  return op === '<' || op === '≤' ? x < y : op === '>' || op === '≥' ? x > y : false
}
export const inclusive = (op: Relation) => compare(0, op, 0)
export function initial(mode: Mode): State {
  const data: Partial<Record<Mode, Partial<State>>> = {
    number: { z: p(3, 2), b: p(0, 1) },
    square: { z: p(3, 4) }, cubic: { z: p(2, 1) }, cube: { constant: 1 },
    bisector: { a: p(-2, 1), b: p(2, -1), z: p(-1, 2), relation: '≤' },
    ray: { a: p(1, -1), z: p(3, 1) },
    intersection: { a: O, b: p(-2, -1), radius: 3, angle: 45 },
    sector: { a: p(1), z: p(2, 0.5) },
  }
  return {
    mode, a: p(1, 1), b: p(3, 0), z: p(2.5, 2), radius: 2, angle: 45, relation: '<', reverse: false,
    operation: 'polar', linear: -2, constant: 5, real: -1, bounds: false, edge: true, lower: false, arc: true, ...data[mode],
  }
}

export function operate(z: Point, b: Point, op: Operation) {
  switch (op) {
    case 'polar': return z
    case 'conjugate': return conjugate(z)
    case 'add': return add(z, b)
    case 'subtract': return sub(z, b)
    case 'multiply': return p(z.x * b.x - z.y * b.y, z.x * b.y + z.y * b.x)
    case 'divide': return norm(b) === 0 ? null : scale(p(dot(z, b), dot(z, normal(b))), 1 / dot(b, b))
  }
}
export function roots(s: State) {
  switch (s.mode) {
    case 'quadratic': return realQuadratic(s.linear, s.constant)
    case 'square': return squareRoots(s.z)
    case 'cubic': return realCubic(s.z, s.real).roots
    case 'cube': return cubeRoots(s.constant)
    default: return []
  }
}

// Project the centre onto the supporting line. The open ray only admits positive parameters.
export function circleRay(s: State) {
  const u = rayDirection(s)
  const foot = dot(sub(s.a, s.b), u)
  const h2 = s.radius ** 2 - dot(sub(s.a, s.b), normal(u)) ** 2
  const parameters = near(h2, 0) ? [foot] : h2 < 0 ? [] : [foot - Math.sqrt(h2), foot + Math.sqrt(h2)]
  return { parameters, points: parameters.filter(t => t > 1e-9).map(t => add(s.b, scale(u, t))) }
}
export function extrema(a: Point, radius: number) {
  const d = norm(a)
  const e = d ? unit(a) : p(1)
  const min = add(a, scale(e, -radius)), max = add(a, scale(e, radius))
  const foot = d > radius ? scale(a, 1 - (radius / d) ** 2) : O
  const offset = scale(normal(e), radius * Math.sqrt(Math.max(0, 1 - (radius / (d || 1)) ** 2)))
  const tangents = d > radius && radius > 0 ? [sub(foot, offset), add(foot, offset)]
    .map(q=>p(near(q.x,0)?0:q.x,near(q.y,0)?0:q.y)) : []
  return { min, max, tangents }
}

export function probe(s: State) {
  const d = sub(s.z, s.a)
  const da = norm(d), db = distance(s.z, s.b)
  const theta = angleOf(s.mode === 'ray' && s.reverse ? scale(d, -1) : d)
  const alpha = s.angle * Math.PI / 180
  const radial = compare(da, s.arc ? '≤' : '<', s.radius)
  const angular = theta !== null && compare(0, s.lower ? '≤' : '<', theta) && compare(theta, s.edge ? '≤' : '<', alpha)
  const inside = s.mode === 'circle' ? compare(da, s.relation, s.radius)
    : s.mode === 'bisector' ? compare(da, s.relation, db)
    : s.mode === 'ray' ? theta !== null && near(theta, alpha)
    : angular && radial
  return { da, db, theta, radial, angular, inside }
}

export const hasProbe = (mode: Mode) => ['circle', 'bisector', 'ray', 'sector'].includes(mode)
export const hasOperand = (op: Operation) => op !== 'polar' && op !== 'conjugate'
export function editable(s: State): Key[] {
  if (s.mode === 'intersection') return ['a', 'b']
  if (s.mode === 'bisector') return ['z', 'a', 'b']
  if (hasProbe(s.mode)) return ['z', 'a']
  if (s.mode === 'number' && hasOperand(s.operation)) return ['z', 'b']
  return s.mode === 'quadratic' || s.mode === 'cube' ? [] : ['z']
}
export const label = (s: State, k: Key) => k === 'z' && s.mode === 'square' ? 'w' :
  k === 'z' && s.mode === 'cubic' ? 'u' : k === 'b' && s.mode === 'number' ? 'w' : k

export function fitPoints(s: State) {
  const points = [O, ...editable(s).map(k => s[k]), ...roots(s)]
  if (s.mode === 'circle' || s.mode === 'intersection') {
    for (const sign of [-1, 1]) points.push(add(s.a, p(s.radius * sign, s.radius * sign)))
  }
  if (s.mode === 'ray') points.push(add(s.a, scale(rayDirection(s), 3)))
  if (s.mode === 'sector') {
    for (const angle of [0, Math.min(s.angle, 90), s.angle]) points.push(add(s.a, scale(direction(angle), s.radius)))
  }
  if (s.mode === 'number') points.push(operate(s.z, s.b, s.operation) ?? O)
  return points
}
