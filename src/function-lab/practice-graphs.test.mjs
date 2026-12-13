import assert from 'node:assert/strict'
import test from 'node:test'
import { p1LearningGroups } from '../foundation/p1-learning.ts'
import { p1LessonHref } from '../foundation/p1-learning-routes.ts'
import { findNotationIssue } from '../practice-notation.ts'
import { parseFunction } from './function-expression.ts'
import { getPracticeGraph, lessonGraphHref, lessonViewport, practiceGraphHref } from './practice-graphs.ts'

test('each worked example opens its own editable graph and links back to the lesson', () => {
  for (const lesson of p1LearningGroups.flatMap(group => group.lessons)) {
    const href = lessonGraphHref(lesson.id)
    assert.ok(href, lesson.id)
    const graph = getPracticeGraph(href.slice(1))
    assert.equal(graph.lessonId, lesson.id)
    assert.equal(graph.returnHref, p1LessonHref(lesson.id))
    assert.match(graph.caption[1], /\p{Script=Han}/u)
    for (const caption of graph.caption) assert.equal(findNotationIssue(caption), undefined, caption)
  }
  assert.equal(lessonGraphHref('missing'), undefined)
  assert.equal(getPracticeGraph('function-lab/lesson/unknown'), undefined)
  for (const id of ['square-root-domain', 'translation-column-vector', 'reflection-axis']) {
    const question = 'p1-foundation-2-' + id
    const graph = getPracticeGraph(practiceGraphHref(question).slice(1))
    assert.equal(graph.questionId, question)
    assert.equal(graph.lessonId, undefined)
    assert.equal(graph.returnHref, '#foundation/p1/2/' + graph.sectionId + '/' + question)
  }
})

// [x, first ordinate, optional second ordinate] from the worked mathematics.
const points = {
  'standard-form': [[-7, 21, 21], [1, 5, 5]],
  'monic-factorisation': [[-4, 0], [3, 0], [-0.5, -12.25]],
  'nonmonic-factorisation': [[-0.5, 0], [2 / 3, 0], [0, -2]],
  'zero-product': [[-2, 0], [8 / 3, 0], [1 / 3, -49 / 3]],
  'square-inside-constant': [[3.5, 0], [2.5, 1]],
  'square-outside-constant': [[4, -13, 0], [5, -12, 1]],
  'complete-square-leading-coefficient': [[-2, -7], [-1, -4]],
  'vertex-from-completed-square': [[-2, 3], [-1, 1]],
  'square-root-branches': [[0, 9, 9], [6, 9, 9], [3, 0, 9]],
  'quadratic-formula': [[(1 - Math.sqrt(7)) / 3, 0], [(1 + Math.sqrt(7)) / 3, 0]],
  'line-parabola-intersections': [[-1, 1, 1], [4, 6, 6]],
  'hidden-quadratics': [[-3, 0], [-2, 0], [2, 0], [3, 0]],
  'quadratic-inequalities': [[-3, 0], [4, 0], [0.5, -12.25]],
  'discriminant': [[-2 / 3, 2 / 3], [0, 2]],
  'tangency': [[2, 3, 2], [3, 4, 4], [3.5, 5.25, 5]],
}

test('lesson graphs show key points and intersections within narrow and wide plots', () => {
  for (const [id, samples] of Object.entries(points)) {
    const graph = getPracticeGraph(lessonGraphHref(id))
    const curves = [graph.expression, graph.secondExpression].filter(Boolean).map(parseFunction)
    for (const [x, ...ordinates] of samples) {
      assert.equal(curves.length, ordinates.length, id)
      for (const [i, y] of ordinates.entries()) {
        assert.ok(Math.abs(curves[i].evaluate(x) - y) < 1e-9, id)
        for (const [w, h] of [[256, 278], [328, 428], [900, 490]]) {
          const view = lessonViewport(graph.viewport, w, h)
          assert.ok(Math.abs(x - view.x) * view.scale < w / 2 - 12, id)
          assert.ok(Math.abs(y - view.y) * view.scale < h / 2 - 12, id)
        }
      }
    }
  }
})
