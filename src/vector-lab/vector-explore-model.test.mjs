import assert from 'node:assert/strict'
import { test } from 'node:test'
import { addExploreObject, buildExploreDiagram, emptyBoard, initialBoard } from './vector-explore-model.ts'

test('free objects keep distinct identities after deletion and addition', () => {
  const original = initialBoard()
  const surviving = original.objects.at(-1)
  const board = addExploreObject({ ...original, objects: [surviving] }, 'line')
  assert.equal(board.objects[0], surviving)
  assert.notEqual(board.objects[0].id, board.objects[1].id)
  assert.equal(buildExploreDiagram(board.objects).lines.length, 2)
})

test('offset vectors, hidden objects, and invalid lines draw independently', () => {
  const [point, vector, line] = initialBoard().objects
  const diagram = buildExploreDiagram([
    { ...point, visible: false },
    { ...vector, origin: [4, 2, -1], direction: [-3, 0, 2] },
    { ...line, direction: [0, 0, 0] },
  ])
  assert.equal(diagram.points.length, 1)
  assert.equal(diagram.lines.length, 0)
  assert.deepEqual(diagram.arrows[0].to, [1, 2, 1])
  assert.deepEqual(diagram.arrows[0].components, [-3, 0, 2])
  assert.deepEqual(buildExploreDiagram(addExploreObject(emptyBoard(), 'vector').objects).arrows[0].from, [0, 0, 0])
})
