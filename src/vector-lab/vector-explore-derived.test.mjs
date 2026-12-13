import assert from 'node:assert/strict'
import { test } from 'node:test'
import { buildDerivedDiagram } from './vector-explore-derived.ts'
import { readComparison } from './vector-explore-model.ts'

function point(id, origin, visible = true) {
  return { kind: 'point', id, label: id, color: '#118055', origin, direction: [0, 0, 0], visible }
}
const a = point('A', [1, -2, 2])
const b = point('B', [4, 1, -1])
const c = point('C', [2, 0, -1])
const definitions = [
  { id: 'oa', kind: 'position', pointId: 'A' },
  { id: 'ob', kind: 'position', pointId: 'B' },
  { id: 'ab', kind: 'displacement', fromId: 'A', toId: 'B' },
]

test('rebasing shifts positions and arrow endpoints while preserving displacement', () => {
  const original = buildDerivedDiagram([a, b, c], definitions, null)
  const rebased = buildDerivedDiagram([a, b, c], definitions, 'C')
  assert.deepEqual(original.arrows.map(arrow => arrow.components), [[1, -2, 2], [4, 1, -1], [3, 3, -3]])
  assert.deepEqual(rebased.arrows.map(arrow => arrow.components), [[-1, -2, 3], [2, 1, 0], [3, 3, -3]])
  assert.deepEqual(rebased.arrows[2].from, [-1, -2, 3])
  assert.deepEqual(rebased.arrows[2].to, [2, 1, 0])
  assert.deepEqual(rebased.points.find(entry => entry.id === 'origin').at, [-2, 0, 1])
  assert.equal(rebased.points.find(entry => entry.id === 'C').label, 'O′ = C')
})

test('displacement reverses with endpoints swapped and includes zero vectors', () => {
  const reversed = buildDerivedDiagram([a, b], [{ id: 'ba', kind: 'displacement', fromId: 'B', toId: 'A' }], 'A')
  assert.deepEqual(reversed.arrows[0].from, [3, 3, -3])
  assert.deepEqual(reversed.arrows[0].to, [0, 0, 0])
  assert.deepEqual(reversed.arrows[0].components, [-3, -3, 3])
  const samePoint = buildDerivedDiagram([a], [
    { id: 'aa', kind: 'displacement', fromId: 'A', toId: 'A' },
    { id: 'oa', kind: 'position', pointId: 'A' },
    { id: 'oa-old', kind: 'displacement', fromId: 'origin', toId: 'A' },
  ], 'A')
  assert.deepEqual(samePoint.arrows.map(arrow => arrow.components), [[0, 0, 0], [0, 0, 0], [1, -2, 2]])
})

test('missing and hidden points do not supply arrow endpoints', () => {
  const hiddenReference = point('C', [2, 0, -1], false)
  const diagram = buildDerivedDiagram([point('A', a.origin, false), b, hiddenReference], definitions, 'C')
  assert.deepEqual(diagram.arrows.map(arrow => arrow.id), ['ob'])
  assert.deepEqual(diagram.arrows[0].components, [2, 1, 0])
  assert.equal(buildDerivedDiagram([b], definitions, 'C').arrows[0].label, 'OB')
})

test('existing saved boards gain comparison defaults and deleted points clear stale choices', () => {
  assert.deepEqual(readComparison(undefined, [a, b]), {
    startId: 'origin', endId: 'A', referenceId: null,
    showStart: false, showEnd: false, showDisplacement: false,
  })
  assert.deepEqual(readComparison({ startId: 'A', endId: 'B', referenceId: 'C', showDisplacement: true }, [b]), {
    startId: null, endId: 'B', referenceId: null,
    showStart: false, showEnd: false, showDisplacement: true,
  })
  assert.equal(readComparison({ startId: null, endId: 'B' }, [b]).startId, null)
  assert.equal(readComparison({ startId: 'origin', endId: 'B' }, [b]).startId, 'origin')
})
