import test from 'node:test'
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { readFileSync, readdirSync } from 'node:fs'
import { homeworkSolutions } from './homework-solutions.ts'

test('homework downloads have one version per chapter, including the existing links', () => {
  const folder = new URL('../../public/homework-solutions/', import.meta.url)
  const linked = []
  for (const [paper, entries] of Object.entries(homeworkSolutions)) {
    let last = 0
    for (const {chapter, pages, file, version} of entries) {
      assert.ok(chapter > last && pages > 0, file)
      last = chapter
      assert.ok(file.startsWith(paper + '-' + String(chapter).padStart(2, '0') + '-'), file)
      const data = readFileSync(new URL(file, folder))
      assert.equal(data.toString('ascii',0,5), '%PDF-')
      assert.equal(createHash('sha256').update(data).digest('hex').slice(0,8), version, file)
      linked.push(file)
    }
  }
  assert.deepEqual(linked.sort(),readdirSync(folder).filter(name=>name.endsWith('.pdf')).sort())
  for (const file of ['p1-01-quadratics.pdf','p1-02-functions.pdf','p1-03-coordinate-geometry.pdf','p1-09-integration.pdf','p3-08-further-calculus.pdf']) {
    assert.ok(linked.includes(file),file)
  }
})
