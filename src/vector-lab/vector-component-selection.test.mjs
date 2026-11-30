import test from 'node:test'
import assert from 'node:assert/strict'
import { displayedComponentSteps, toggleComponent, toggleComponentPath, visibleComponentGuides } from './vector-component-selection.ts'
import { buildScene, lineBaseDiagram } from './vector-scenes.ts'

const a = [-1, 2, 3]
const b = [2, -2, 1]
const origin = [0, 0, 0]
const points = buildScene({ mode: 'points', a, b, positions: true, displacement: true }).diagram

test('OA and OB stay open independently until toggled again', () => {
  const oa = toggleComponent([], 'oa', null)
  const both = toggleComponent(oa, 'ob', null)
  assert.deepEqual(visibleComponentGuides(points, both).map(guide => [guide.label, guide.components]), [
    ['OA', a],
    ['OB', b],
  ])
  assert.deepEqual(toggleComponent(both, 'oa', null), [{ id: 'ob', axis: null, fullPath: false }])
  assert.deepEqual(toggleComponent(both, 'ob', null), oa)
})

test('component rows and complete paths belong to their own vectors', () => {
  const both = toggleComponent(toggleComponent([], 'oa', null), 'ob', null)
  const axes = toggleComponent(toggleComponent(both, 'oa', 'x'), 'ob', 'y')
  const steps = displayedComponentSteps(visibleComponentGuides(points, axes))
  assert.deepEqual(steps, [
    { axis: 'x', from: origin, to: [-1, 0, 0], value: -1, active: true },
    { axis: 'y', from: origin, to: [0, -2, 0], value: -2, active: true },
  ])
  const path = toggleComponentPath(axes, 'oa')
  const pathSteps = displayedComponentSteps(visibleComponentGuides(points, path))
  assert.deepEqual(pathSteps.map(step => step.axis), ['x', 'y', 'z', 'y'])
  assert.deepEqual(pathSteps[2].to, a)
  assert.deepEqual(pathSteps.at(-1), steps[1])
  const yOnly = toggleComponent(axes, 'oa', 'x')
  assert.deepEqual(yOnly.map(guide => guide.axis), [null, 'y'])
  assert.deepEqual(displayedComponentSteps(visibleComponentGuides(points, yOnly)), [steps[1]])
})

test('temporarily missing vectors cannot display stale components or paths', () => {
  const base = [1, -2, 3]
  const direction = [2, 1, -1]
  const oa = toggleComponent([], 'oa', 'x')
  const both = toggleComponent(oa, 'op', 'z')
  const line = t => buildScene({ mode: 'line', a: base, d: direction, t }).diagram
  const given = { ...lineBaseDiagram(base), lines: [] }
  assert.deepEqual(visibleComponentGuides(given, both).map(guide => guide.id), ['oa'])
  assert.deepEqual(visibleComponentGuides(line(0), both).map(guide => guide.id), ['oa'])
  const visible = visibleComponentGuides(line(2), both)
  assert.deepEqual(visible.map(guide => [guide.id, guide.components]), [
    ['oa', base],
    ['op', [5, 0, 1]],
  ])
  assert.deepEqual(displayedComponentSteps(visible).at(-1).to, [0, 0, 1])
})
