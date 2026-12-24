import test from 'node:test'
import assert from 'node:assert/strict'
import { initial, p } from './model.ts'
import { nearestHandle, displaced } from './drag.ts'

test('overlapping halos select the closest editable point, with z first at coincidence', () => {
  const s = { ...initial('circle'), z:p(1.2,1) }
  assert.equal(nearestHandle(s, p(1.05,1), .5), 'a')
  assert.equal(nearestHandle(s, p(1.15,1), .5), 'z')
  assert.equal(nearestHandle({ ...s, z:s.a }, s.a, .5), 'z')
  assert.equal(nearestHandle(s, p(3,3), .5), undefined)
  assert.equal(nearestHandle(initial('quadratic'), s.a, 10), undefined)
})

test('dragging uses the original point, positive imaginary direction up, and the input limits', () => {
  assert.deepEqual(displaced(p(1,1), 37,-25, 50), p(1.7,1.5))
  assert.deepEqual(displaced(p(-1,2), 0,100, 50), p(-1,0))
  assert.deepEqual(displaced(p(1,1.25), 50,2, 50), p(2,1.25))
  assert.deepEqual(displaced(p(-2.35,2), 1,-50, 50), p(-2.35,3))
  assert.deepEqual(displaced(p(29,-29), 200,200, 60), p(30,-30))
})
