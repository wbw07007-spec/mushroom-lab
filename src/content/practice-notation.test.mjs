import test from 'node:test'
import assert from 'node:assert/strict'
import katex from 'katex'
import { functionNotes } from './function-notes.ts'
import { practiceTopicCatalog } from './practice-topic-catalog.ts'
import { practiceTopics } from './practice-topics.ts'
import { bank } from './questions.ts'
import { grade } from '../grading.ts'
import { findNotationIssue } from '../practice-notation.ts'

test('Academy metadata keeps the existing P1 routes, chapter links and exercise counts', () => {
  assert.deepEqual(practiceTopicCatalog.map(({ id, foundationChapter }) => [id, foundationChapter]), [
    ['practice', 2], ['quadratics', 1], ['functions-companions', 2],
    ['coordinate-geometry', 3], ['circular-measure', 4], ['trigonometry', 5],
    ['series', 6], ['differentiation', 7], ['applications-of-differentiation', 8], ['integration', 9],
  ])
  assert.deepEqual(
    practiceTopicCatalog.map(({ id, title, exerciseCount }) => ({ id, title, exerciseCount })),
    practiceTopics.map(({ id, title, exercises }) => ({ id, title, exerciseCount: exercises.length })),
  )
  assert.equal(practiceTopicCatalog[0].title[0], bank.topic)
})

test('student-facing guided practice and function notes follow the math typesetting standard', () => {
  const failures = []
  function check(id, ...values) {
    for (const value of values.flat().filter(Boolean)) {
      const issue = findNotationIssue(value)
      if (issue) failures.push({ id, issue, value })
    }
  }
  for (const { exercises } of practiceTopics) {
    for (const { id, context, tasks } of exercises) {
      check(id, context)
      for (const { id, prompt, answer, solution, misconception } of tasks) {
        check(id, prompt, solution, misconception, 'choices' in answer ? answer.choices : [])
      }
    }
  }
  for (const { title, rule, example } of functionNotes) check(title[0], rule, example)
  assert.deepEqual(failures, [])
})

test('restricted inverse cosine options render stacked fractions and keep the correct inverse domain', () => {
  const exercise = practiceTopics.find(({ id }) => id === 'trigonometry').exercises.find(({ id }) => id === 'p1-revised-trig-15')
  const { answer } = exercise.tasks[0]
  assert.equal(exercise.title, 'Solve with a restricted inverse cosine')
  for (const [index, choice] of answer.choices.entries()) {
    const [, expression, , domain] = choice.split('$')
    const correct = /\{x-2\}\{3\}/.test(expression) && /^-1\\leq?\s*x\s*\\leq?\s*5$/.test(domain)
    assert.match(katex.renderToString(expression), /<mfrac>/)
    assert.equal(grade(answer, [index]), correct, choice)
  }
})

test('notation checks target authored math and leave ordinary prose alone', () => {
  assert.equal(findNotationIssue(String.raw`Use $\cos^{-1}\!\left(\frac{x-2}{3}\right)$ and $\sqrt{x^2+1}$.`), undefined)
  assert.equal(findNotationIssue('Select a positive/negative value.'), undefined)
  assert.equal(findNotationIssue('Find $x/3$.'), 'fraction')
  assert.equal(findNotationIssue('Compare 1/2 with $x$.'), 'plain')
  assert.equal(findNotationIssue('Find x/3.'), 'plain')
  assert.equal(findNotationIssue('Find √2.'), 'plain')
  assert.equal(findNotationIssue('Find x^2.'), 'plain')
  assert.equal(findNotationIssue('Find $x.'), 'delimiters')
  assert.equal(findNotationIssue(String.raw`Find $\frac{1}{$.`), 'tex')
})
