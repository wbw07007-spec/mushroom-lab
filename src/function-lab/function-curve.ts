type SampleY = (x: number) => number
type DrawSegment = (left: number, leftY: number, right: number, rightY: number) => void

/** Trace a curve in CSS pixels, leaving gaps where samples fail to join smoothly. */
export function traceFunctionCurve(width: number, height: number, sampleY: SampleY, draw: DrawSegment) {
  const margin = 2
  const tolerance = 0.6
  const maxDepth = 6

  function trace(left: number, leftY: number, right: number, rightY: number, depth: number) {
    const middle = (left + right) / 2
    const middleY = sampleY(middle)
    const samples = [leftY, middleY, rightY]
    if (samples.every(y => y < -margin) || samples.every(y => y > height + margin)) return
    if (samples.every(Number.isFinite)) {
      const chordY = leftY / 2 + rightY / 2
      if (Math.abs(middleY - chordY) <= tolerance) {
        draw(left, leftY, right, rightY)
        return
      }
    } else if (samples.every(y => !Number.isFinite(y))) {
      return
    }

    // A jump can occur even when its endpoints differ by only a few pixels.
    // Keep refining the suspect interval; if it never settles, leave a gap.
    if (depth >= maxDepth) return
    trace(left, leftY, middle, middleY, depth + 1)
    trace(middle, middleY, right, rightY, depth + 1)
  }

  let previous = sampleY(0)
  for (let right = 1; right <= width; right++) {
    const next = sampleY(right)
    trace(right - 1, previous, right, next, 0)
    previous = next
  }
}
