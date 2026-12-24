import { distance, editable, p, type Key, type Point, type State } from './model.ts'

export const snap = (n: number) => Math.min(30, Math.max(-30, Math.round(n * 10) / 10))

// Enlarged touch targets can overlap. Compare actual distances and keep z first on ties.
export function nearestHandle(s: State, at: Point, tolerance: number) {
  let key: Key | undefined
  for (const candidate of editable(s)) {
    const d = distance(s[candidate], at)
    if (d < tolerance) {
      key = candidate
      tolerance = d
    }
  }
  return key
}

export function displaced(start: Point, dx: number, dy: number, pixelsPerUnit: number) {
  // Ignore small sideways jitter so a precisely entered ordinate survives a horizontal drag.
  const shift = (n: number, delta: number) => Math.abs(delta) < 3 ? n : snap(n + delta / pixelsPerUnit)
  return p(shift(start.x, dx), shift(start.y, -dy))
}
