import assert from 'node:assert/strict'
import test from 'node:test'
import katex from 'katex'
import { foundationChapters } from './chapters.ts'
import { p1LearningGroups } from './p1-learning.ts'
import { p1QuestionTranslations } from './p1-question-translations.ts'
import { isP1LearningRoute, p1LessonHref, p1LearningDirectory } from './p1-learning-routes.ts'
import { findNotationIssue } from '../practice-notation.ts'

test('P1 chapter lessons follow the note pages and link to distinct, gradable exercises', () => {
  const bank = foundationChapters[0].sections.flatMap(section => section.questions)
  const lessonIds = new Set()
  const taskIds = new Set()
  const lessons = p1LearningGroups.flatMap(group => group.lessons)
  assert.equal(lessons[0].id, 'standard-form')
  assert.deepEqual(lessons.map(lesson => lesson.notePage), lessons.map(lesson => lesson.notePage).sort())
  for (const lesson of lessons) {
    assert.ok(!lessonIds.has(lesson.id), lesson.id)
    lessonIds.add(lesson.id)
    assert.equal(isP1LearningRoute(p1LessonHref(lesson.id).slice(1)), true)
    assert.equal(lesson.practice.length, 2, lesson.id)
    let independent = false
    const { example } = lesson
    assert.ok(example.steps.length >= 2, lesson.id)
    if (example.diagram) assert.ok(example.diagram.afterStep > 0 && example.diagram.afterStep < example.steps.length)
    for (const task of lesson.practice) {
      const question = typeof task === 'string' ? bank.find(item => item.id === task) : task
      assert.ok(question, String(task))
      assert.ok(!taskIds.has(question.id), question.id)
      taskIds.add(question.id)
      if (typeof task !== 'string') assert.ok(!bank.some(item => item.id === question.id), question.id)
      if (question.answer.type !== 'choice') independent = true
    }
    assert.ok(independent, lesson.id)
    const text = [...lesson.title, ...lesson.objective, ...lesson.rule, ...example.prompt,
      ...example.steps.flatMap(step => ['$' + step.math + '$', ...step.reason]),
      ...(example.diagram?.prediction ?? [])]
    for (const item of text) {
      assert.ok(item.trim(), lesson.id)
      assert.equal(findNotationIssue(item), undefined, lesson.id + ' · ' + item)
      for (const [, math] of item.matchAll(/\$([^$]+)\$/g)) {
        assert.doesNotThrow(() => katex.renderToString(math, { throwOnError: true, strict: 'error' }), lesson.id)
      }
    }
  }
  assert.equal(isP1LearningRoute(p1LearningDirectory.slice(1)), true)
  assert.equal(isP1LearningRoute('learn/p1/10'), false)
  assert.equal(isP1LearningRoute('foundation/p1/1'), false)
})

test('every P1 self-study exercise has a Chinese reading aid that preserves the mathematics', () => {
  const bank = new Map(foundationChapters[0].sections.flatMap(section => section.questions)
    .map(question => [question.id, question]))
  const tasks = p1LearningGroups.flatMap(group => group.lessons.flatMap(lesson => lesson.practice))
  const formulae = text => [...text.matchAll(/\$([^$]+)\$/g)].map(([, math]) => math
    .replace(/\\sqrt\s+([a-z])/g, '\\sqrt{$1}').replace(/\s+/g, '')).sort()
  assert.equal(Object.keys(p1QuestionTranslations).length, tasks.length)
  for (const task of tasks) {
    const question = typeof task === 'string' ? bank.get(task) : task
    const translation = p1QuestionTranslations[question.id]
    assert.match(translation.prompt, /\p{Script=Han}/u, question.id)
    assert.equal(Boolean(translation.context), Boolean(question.context), question.id)
    assert.deepEqual(formulae((translation.context ?? '') + translation.prompt),
      formulae((question.context ?? '') + question.prompt), question.id)
    if (question.answer.type === 'choice') {
      if (translation.options) assert.equal(translation.options.length, question.answer.options.length, question.id)
      question.answer.options.forEach((option, index) => {
        const hasEnglish = /[a-z]/i.test(option.replace(/\$[^$]+\$/g, '')) || /\\text\{[^}]*[a-z]/i.test(option)
        assert.equal(Boolean(translation.options?.[index]), hasEnglish, question.id + ' choice ' + (index + 1))
      })
    } else {
      assert.equal(translation.options, undefined, question.id)
    }
    for (const text of [translation.prompt, translation.context ?? '', ...(translation.options ?? []).filter(Boolean)]) {
      assert.equal(findNotationIssue(text), undefined, question.id)
      for (const [, math] of text.matchAll(/\$([^$]+)\$/g)) {
        assert.doesNotThrow(() => katex.renderToString(math, { strict: 'error', throwOnError: true }), question.id)
      }
    }
  }
})
