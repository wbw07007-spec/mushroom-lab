import assert from 'node:assert/strict'
import { test } from 'node:test'
import katex from 'katex'
import { buildScene, lineBaseDiagram, palette } from './vector-scenes.ts'

const origin = [0, 0, 0]
const a = [1, -2, 3]
const d = [2, 1, -1]
const line = { mode: 'line', a, d }
const at = (diagram, id) => diagram.points.find(point => point.id === id)?.at
const arrow = (diagram, id) => diagram.arrows.find(mark => mark.id === id)
const withoutTupleSizing = math => math.replace(/\\(?:bigl|bigr|left|right)\b/g, '')

test('the default line point is A = P with one shared position arrow', () => {
  const { diagram, resultMath } = buildScene({ ...line, t: 0 })
  assert.deepEqual(at(diagram, 'p'), a)
  assert.match(diagram.points.find(point => point.id === 'p').label, /^A\s*=\s*P$/)
  assert.deepEqual(arrow(diagram, 'oa'), {
    id: 'oa', from: origin, to: a, label: 'OA = OP', color: palette.a,
    columnMath: String.raw`\begin{pmatrix}1\\-2\\3\end{pmatrix}`,
  })
  assert.equal(arrow(diagram, 'op'), undefined)
  assert.equal(arrow(diagram, 'td'), undefined)
  assert.equal(diagram.points.filter(point => point.at.every((value, i) => value === a[i])).length, 1)
  assert.match(withoutTupleSizing(resultMath), /\(1,-2,3\)/)
})

test('negative parameter changes AP and the point formula while the line stays fixed', () => {
  const initial = buildScene({ ...line, t: 0 })
  const moved = buildScene({ ...line, t: -2 })
  const displacement = arrow(moved.diagram, 'td')
  assert.deepEqual(displacement.from, a)
  assert.deepEqual(displacement.to, [-3, -4, 5])
  assert.equal(displacement.columnMath, String.raw`\begin{pmatrix}-4\\-2\\2\end{pmatrix}`)
  assert.deepEqual(arrow(moved.diagram, 'oa').from, origin)
  assert.deepEqual(arrow(moved.diagram, 'oa').to, a)
  assert.deepEqual(arrow(moved.diagram, 'op').from, origin)
  assert.deepEqual(arrow(moved.diagram, 'op').to, displacement.to)
  assert.equal(arrow(moved.diagram, 'op').columnMath, String.raw`\begin{pmatrix}-3\\-4\\5\end{pmatrix}`)
  assert.equal(arrow(moved.diagram, 'd').columnMath, String.raw`\begin{pmatrix}2\\1\\-1\end{pmatrix}`)
  assert.deepEqual(at(moved.diagram, 'p'), displacement.to)
  assert.deepEqual(moved.diagram.lines, initial.diagram.lines)
  assert.equal(moved.equationMath, initial.equationMath)
  assert.match(withoutTupleSizing(moved.resultMath), /\(-3,-4,5\)/)
  assert.ok(moved.steps.find(step => step.id === 'displacement').highlight.includes(displacement.id))
})

test('line arrows merge when a base point or variable point is at the origin', () => {
  const allAtOrigin = buildScene({ ...line, a: origin, t: 0 })
  assert.deepEqual(allAtOrigin.diagram.points.map(point => point.label), ['O = A = P'])
  assert.deepEqual(allAtOrigin.diagram.arrows.map(arrow => arrow.id), ['d'])

  const baseAtOrigin = buildScene({ ...line, a: origin, t: -2 })
  assert.deepEqual(baseAtOrigin.diagram.points.map(point => point.label), ['O = A', 'P'])
  assert.equal(arrow(baseAtOrigin.diagram, 'oa'), undefined)
  assert.equal(arrow(baseAtOrigin.diagram, 'td'), undefined)
  assert.deepEqual(arrow(baseAtOrigin.diagram, 'op'), {
    id: 'op', from: origin, to: [-4, -2, 2], label: 'OP = AP', color: palette.result,
    columnMath: String.raw`\begin{pmatrix}-4\\-2\\2\end{pmatrix}`,
  })
  assert.ok(baseAtOrigin.steps.find(step => step.id === 'displacement').highlight.includes('op'))

  const pointAtOrigin = buildScene({ ...line, a: [-2, -1, 1], t: 1 })
  assert.deepEqual(pointAtOrigin.diagram.points.map(point => point.label), ['A', 'O = P'])
  assert.equal(arrow(pointAtOrigin.diagram, 'op'), undefined)
  assert.deepEqual(arrow(pointAtOrigin.diagram, 'td').from, arrow(pointAtOrigin.diagram, 'oa').to)
  assert.deepEqual(arrow(pointAtOrigin.diagram, 'td').to, origin)
  assert.match(withoutTupleSizing(pointAtOrigin.resultMath), /\(0,0,0\)/)
})

test('the given line diagram contains only OA and preserves the origin merge without revealing P', () => {
  const given = lineBaseDiagram(a)
  assert.deepEqual(given.points.map(point => point.label), ['O', 'A'])
  assert.deepEqual(given.arrows.map(arrow => arrow.label), ['OA'])
  assert.deepEqual(given.arrows[0].to, a)
  katex.renderToString(given.arrows[0].columnMath, { throwOnError: true, strict: 'error' })
  const baseAtOrigin = lineBaseDiagram(origin)
  assert.deepEqual(baseAtOrigin.points.map(point => point.label), ['O = A'])
  assert.deepEqual(baseAtOrigin.arrows, [])
})

test('scaling the direction and compensating t keeps the locus and point', () => {
  const initial = buildScene({ ...line, t: -2 })
  const rescaled = buildScene({ ...line, d: [4, 2, -2], t: -1 })
  const [originalLine] = initial.diagram.lines
  const [rescaledLine] = rescaled.diagram.lines
  assert.deepEqual(rescaledLine.point, originalLine.point)
  assert.deepEqual(rescaledLine.direction, originalLine.direction.map(value => 2 * value))
  assert.deepEqual(at(rescaled.diagram, 'p'), [-3, -4, 5])
  assert.equal(rescaled.resultMath, initial.resultMath)
})

test('zero direction clears the line formula, point and steps', () => {
  const invalid = buildScene({ ...line, d: [0, 0, 0], t: -2 })
  assert.equal(invalid.status.tone, 'error')
  assert.deepEqual(invalid.diagram.lines, [])
  assert.deepEqual(invalid.diagram.arrows, [])
  assert.equal(at(invalid.diagram, 'p'), undefined)
  assert.deepEqual(invalid.steps, [])
  assert.equal(invalid.equationMath, undefined)
  assert.equal(invalid.resultMath, undefined)
})

test('the displacement and subtraction formulas match the plotted arrow endpoints', () => {
  const points = buildScene({ mode: 'points', a: [-1, 2, 3], b: [2, -2, 1], positions: false, displacement: true })
  const displacement = arrow(points.diagram, 'ab')
  assert.deepEqual(displacement.from, [-1, 2, 3])
  assert.deepEqual(displacement.to, [2, -2, 1])
  assert.match(points.resultMath, /\\sqrt\{29\}/)

  const subtraction = buildScene({ mode: 'operations', op: 'subtract', u: [1, -2, 3], v: [-2, 1, 4], k: -2 })
  assert.deepEqual(arrow(subtraction.diagram, 'negative-v').to, [2, -1, -4])
  assert.deepEqual(arrow(subtraction.diagram, 'translated').from, [1, -2, 3])
  assert.deepEqual(arrow(subtraction.diagram, 'translated').to, [3, -3, -1])
  assert.deepEqual(arrow(subtraction.diagram, 'result').to, [3, -3, -1])
  assert.ok(subtraction.resultMath.includes(String.raw`3\\-3\\-1`))

  const zero = buildScene({ mode: 'operations', op: 'scale', u: [1, -2, 3], v: [-2, 1, 4], k: 0 })
  assert.equal(arrow(zero.diagram, 'result'), undefined)
  assert.deepEqual(at(zero.diagram, 'result'), [0, 0, 0])
})

test('point vector guides show the exact position and displacement columns, including zero marks', () => {
  const pointInputs = { mode: 'points', a: [-1, 2, 3], b: [2, -2, 1], positions: true, displacement: true }
  const { diagram } = buildScene(pointInputs)
  assert.equal(arrow(diagram, 'oa').columnMath, String.raw`\begin{pmatrix}-1\\2\\3\end{pmatrix}`)
  assert.equal(arrow(diagram, 'ob').columnMath, String.raw`\begin{pmatrix}2\\-2\\1\end{pmatrix}`)
  assert.equal(arrow(diagram, 'ab').columnMath, String.raw`\begin{pmatrix}3\\-4\\-2\end{pmatrix}`)

  const zero = buildScene({ ...pointInputs, a: origin, b: origin })
  assert.deepEqual(zero.diagram.arrows, [])
  assert.deepEqual(zero.diagram.points.filter(mark => mark.columnMath).map(mark => mark.label), ['OA = 0', 'OB = 0', 'AB = 0'])
  for (const mark of zero.diagram.points.filter(mark => mark.columnMath)) {
    assert.equal(mark.columnMath, String.raw`\begin{pmatrix}0\\0\\0\end{pmatrix}`)
  }
})

test('operations guide columns follow u, v, -v and the result without duplicating a shifted arrow', () => {
  const input = { mode: 'operations', u: [1, -2, 3], v: [-2, 1, 4], k: 0 }
  const subtract = buildScene({ ...input, op: 'subtract' })
  assert.equal(arrow(subtract.diagram, 'u').columnMath, String.raw`\begin{pmatrix}1\\-2\\3\end{pmatrix}`)
  assert.equal(arrow(subtract.diagram, 'v').columnMath, String.raw`\begin{pmatrix}-2\\1\\4\end{pmatrix}`)
  assert.equal(arrow(subtract.diagram, 'negative-v').columnMath, String.raw`\begin{pmatrix}2\\-1\\-4\end{pmatrix}`)
  assert.equal(arrow(subtract.diagram, 'result').columnMath, String.raw`\begin{pmatrix}3\\-3\\-1\end{pmatrix}`)
  assert.equal(arrow(subtract.diagram, 'translated').columnMath, undefined)

  const scale = buildScene({ ...input, op: 'scale' })
  const zeroResult = scale.diagram.points.find(mark => mark.id === 'result')
  assert.equal(zeroResult.label, 'ku = 0')
  assert.equal(zeroResult.columnMath, String.raw`\begin{pmatrix}0\\0\\0\end{pmatrix}`)
})

test('relation guides show the given direction of each line and stay the same when the bases move', () => {
  const input = { mode: 'relations', a: [0, 0, 0], u: [1, -2, 3], v: [0, 4, -1] }
  const initial = buildScene({ ...input, b: [0, 0, 0] })
  const moved = buildScene({ ...input, b: [0, 0, 2] })
  const guideValues = [
    String.raw`\mathbf u=\begin{pmatrix}1\\-2\\3\end{pmatrix}`,
    String.raw`\mathbf v=\begin{pmatrix}0\\4\\-1\end{pmatrix}`,
  ]
  assert.deepEqual(initial.diagram.lines.map(line => line.guideMath), guideValues)
  assert.deepEqual(moved.diagram.lines.map(line => line.guideMath), guideValues)
  for (const value of guideValues) katex.renderToString(value, { throwOnError: true, strict: 'error' })
})

test('the xy projection example displays an intersection only when its heights agree', () => {
  const projection = { mode: 'relations', a: [0, 0, 0], u: [1, 0, 0], v: [0, 1, 0] }
  const skew = buildScene({ ...projection, b: [0, 0, 1] })
  const intersects = buildScene({ ...projection, b: [0, 0, 0] })
  assert.equal(at(skew.diagram, 'intersection'), undefined)
  assert.deepEqual(at(skew.diagram, 'p1'), [0, 0, 0])
  assert.deepEqual(at(skew.diagram, 'p2'), [0, 0, 1])
  assert.deepEqual(at(intersects.diagram, 'intersection'), [0, 0, 0])
  assert.match(skew.resultMath, /\\varnothing/)
  assert.match(withoutTupleSizing(intersects.resultMath), /\(0,0,0\)/)
  for (const scene of [skew, intersects]) {
    assert.ok(scene.steps.some(step => step.id === 'projection'))
    for (const step of scene.steps) katex.renderToString(step.math, { throwOnError: true })
  }
})
