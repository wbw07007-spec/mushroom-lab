import assert from 'node:assert/strict'
import test from 'node:test'
import { foundationChapters, foundationCheckId } from './chapters.ts'
import { p1LearningGroups, p1QuestionTranslations } from './p1-study.ts'
import { isP1LearningRoute, p1StudyHome, p1ChapterHref, p1LessonHref } from './p1-learning-routes.ts'
import { buildPracticeReview } from './practice-review.ts'
import { advanceProgress, decodeProgress } from './practice-progress.ts'
import { findNotationIssue } from '../practice-notation.ts'
import { lessonGraphHref, getPracticeGraph } from '../function-lab/practice-graphs.ts'
import { parseFunction } from '../function-lab/function-expression.ts'

const lessonsFor = number => p1LearningGroups.filter(group => group.chapter === number).flatMap(group => group.lessons)
const formulae = text => [...text.matchAll(/\$([^$]+)\$/g)].map(([, math]) =>
  math.replace(/\\sqrt\s+([a-z])/g, '\\sqrt{$1}').replace(/\s+/g, '')).sort()

function checkText(id, texts) {
  for (const text of texts) {
    assert.ok(text?.trim(), id)
    assert.equal(findNotationIssue(text), undefined, id + ' · ' + text)
  }
}

test('P1 lessons follow the notes, use their own chapter bank, and link to unique independent exercises', () => {
  assert.ok(isP1LearningRoute(p1StudyHome.slice(1)))
  const lessons = new Set()
  const ids = new Set()
  const firstPages = [2, 5, 7, 9, 11, 17, 20, 22, 25, 30]
  for (const chapter of foundationChapters) {
    const n = chapter.number
    assert.ok(isP1LearningRoute(p1ChapterHref(n).slice(1)))
    const bank = new Map(chapter.sections.filter(s => s.id !== foundationCheckId).flatMap(s => s.questions.map(q => [q.id, q])))
    const section = lessonsFor(n)
    assert.ok(section.length, 'Empty chapter ' + n)
    let page = firstPages[n - 1]
    for (const lesson of section) {
      assert.ok(!lessons.has(lesson.id), lesson.id)
      lessons.add(lesson.id)
      assert.ok(lesson.notePage >= page && lesson.notePage < firstPages[n], lesson.id)
      page = lesson.notePage
      const { example } = lesson
      assert.ok(example.steps.length >= 2 && lesson.practice.length >= 2, lesson.id)
      checkText(lesson.id, [...lesson.title, ...lesson.objective, ...lesson.rule, ...example.prompt,
        ...example.steps.flatMap(s => ['$' + s.math + '$', ...s.reason]), ...(example.diagram?.prediction ?? [])])
      if (example.diagram) assert.ok(example.diagram.afterStep > 0 && example.diagram.afterStep <= example.steps.length)
      let independent = false
      for (const task of lesson.practice) {
        const q = typeof task === 'string' ? bank.get(task) : task
        assert.ok(q, String(task))
        assert.ok(!ids.has(q.id), q.id)
        ids.add(q.id)
        if (typeof task !== 'string') assert.ok(!bank.has(q.id), q.id)
        assert.ok(isP1LearningRoute(p1LessonHref(lesson.id, q.id, n).slice(1)))
        assert.ok(q.marks > 0 && q.seconds > 0)
        if (q.answer.type !== 'choice') independent = true
        const zh = p1QuestionTranslations[q.id]
        assert.ok(zh, q.id)
        assert.match(zh.prompt, /\p{Script=Han}/u, q.id)
        assert.equal(Boolean(zh.context), Boolean(q.context), q.id)
        assert.deepEqual(formulae((zh.context ?? '') + zh.prompt), formulae((q.context ?? '') + q.prompt), q.id)
        if (q.answer.type === 'choice') {
          if (zh.options) assert.equal(zh.options.length, q.answer.options.length)
          q.answer.options.forEach((option, index) => {
            const hasWords = /[a-z]/i.test(option.replace(/\$[^$]+\$/g, '')) || /\\text\{[^}]*[a-z]/i.test(option)
            assert.equal(Boolean(zh.options?.[index]), hasWords, q.id + ' · ' + option)
          })
        } else assert.equal(zh.options, undefined)
        checkText(q.id, [q.prompt, ...q.skill, ...q.retry, ...q.solution, zh.prompt,
          ...(zh.context ? [zh.context] : []), ...(zh.options ?? []).filter(Boolean)])
      }
      assert.ok(independent, lesson.id)
    }
  }
  assert.deepEqual(new Set(Object.keys(p1QuestionTranslations)), ids)
})

test('P1 mistakes survive reload once and link back to the correct chapter and exercise', () => {
  const routes = new Map()
  for (const group of p1LearningGroups) for (const lesson of group.lessons) {
    for (const task of lesson.practice) {
      const id = typeof task === 'string' ? task : task.id
      routes.set(id, p1LessonHref(lesson.id, id, group.chapter))
    }
  }
  const stored = Object.fromEntries([...routes.keys()].map(id => [id, advanceProgress(undefined, 'incorrect')]))
  const progress = decodeProgress(null, JSON.stringify(stored), new Set(routes.keys()))
  const review = () => buildPracticeReview(foundationChapters, progress, p1LearningGroups).corrections
  const errors = review()
  assert.equal(errors.length, routes.size)
  assert.deepEqual(new Set(errors.map(item => item.question.id)), new Set(routes.keys()))
  for (const item of errors) {
    const id = item.question.id
    if ('lesson' in item) assert.equal(p1LessonHref(item.lesson.id, id, item.chapterNumber), routes.get(id))
    progress[id] = advanceProgress(progress[id], 'correct')
    assert.equal(progress[id].completion, 'retry')
  }
  assert.deepEqual(review(), [])
})

test('editable graphs return to the source lesson, including direct links from later P1 chapters', () => {
  const checked = new Set()
  for (const group of p1LearningGroups) for (const lesson of group.lessons) {
    const href = lessonGraphHref(lesson.id)
    if (!href) continue
    const graph = getPracticeGraph(href)
    assert.equal(graph.returnHref, p1LessonHref(lesson.id, undefined, group.chapter))
    checkText(lesson.id, graph.caption)
    for (const expression of [graph.expression, graph.secondExpression].filter(Boolean)) {
      assert.ok(parseFunction(expression)?.evaluate, expression)
    }
    checked.add(group.chapter)
  }
  assert.deepEqual([...checked], [1, 2, 3, 5, 7, 8, 9])
})

test('transformation boards map the original point to the coordinates in the worked example', () => {
  for (const [id, x, y, newX, newY] of [
    ['translate-graph', 0, 0, -3, 2], ['reflect-graph', 3, 2, -3, 2], ['stretch-horizontal', 4, 3, 2, 3],
    ['stretch-vertical', 1, -2, 1, 5], ['combined-map', 4, 2, 3, 1],
  ]) {
    const graph = getPracticeGraph(lessonGraphHref(id))
    const f = parseFunction(graph.expression).evaluate
    const { a, b, h, k } = graph.transformation
    assert.equal(f(x), y)
    assert.equal(b * (newX - h), x)
    assert.equal(a * f(x) + k, newY)
  }
})
