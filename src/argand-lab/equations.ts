export type Point = { x: number; y: number }

// Keep signed zero out of labels and atan2, without erasing small non-zero components.
function unsignedZero(value: number) {
  return value === 0 ? 0 : value
}

function point(x: number, y = 0): Point {
  return { x: unsignedZero(x), y: unsignedZero(y) }
}

/** Distinct solutions of z² = w, principal square root first. */
export function squareRoots({ x, y }: Point): Point[] {
  if (x === 0 && y === 0) return [point(0)]
  // Compute the larger component first. For the smaller one, 2ab = y
  // avoids subtracting almost equal values near the real axis.
  const sum = Math.hypot(x, y) + Math.abs(x)
  const large = Number.isFinite(sum) && sum >= 1e-300
    ? Math.sqrt(sum / 2)
    : scaledComponent(x, y)
  const small = y / (2 * large)
  const a = x >= 0 ? large : Math.abs(small)
  const b = x >= 0 ? small : y < 0 ? -large : large
  return [point(a, b), point(-a, -b)]
}

function scaledComponent(x: number, y: number) {
  const s = Math.max(Math.abs(x), Math.abs(y))
  return Math.sqrt(s) * Math.sqrt((Math.hypot(x / s, y / s) + Math.abs(x / s)) / 2)
}

/** Distinct solutions of z² + bz + c = 0 with real coefficients. */
export function realQuadratic(b: number, c: number): Point[] {
  if (c === 0) return b === 0 ? [point(0)] : [point(Math.max(0, -b)), point(Math.min(0, -b))]
  const centre = -b / 2
  const delta = centre * centre - c
  if (delta === 0) return [point(centre)]
  if (delta < 0) {
    const height = Math.sqrt(-delta)
    return [point(centre, height), point(centre, -height)]
  }
  // Use the product of the roots to retain the root close to zero.
  const offset = Number.isFinite(delta) ? Math.sqrt(delta) : Math.abs(centre)
  const far = centre < 0 ? centre - offset : centre + offset
  const near = c / far
  return [point(Math.max(far, near)), point(Math.min(far, near))]
}

/** Expand (z − u)(z − u*)(z − r). Coefficients follow the leading 1. */
export function realCubic({ x, y }: Point, r: number): {
  coefficients: [number, number, number]
  roots: Point[]
} {
  const normSquared = x * x + y * y
  const roots = [point(x, y)]
  if (y !== 0) roots.push(point(x, -y))
  if (y !== 0 || x !== r) roots.push(point(r))
  return {
    coefficients: [unsignedZero(-2 * x - r), unsignedZero(normSquared + 2 * x * r), unsignedZero(-normSquared * r)],
    roots,
  }
}

/** Distinct solutions of z³ = k for real k, obtained by scaling the cube roots of unity. */
export function cubeRoots(k: number): Point[] {
  if (k === 0) return [point(0)]
  const t = Math.cbrt(k)
  const height = Math.abs(t) * Math.sqrt(3) / 2
  return [point(t), point(-t / 2, height), point(-t / 2, -height)]
}
