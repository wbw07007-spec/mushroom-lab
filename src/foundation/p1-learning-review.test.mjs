import assert from 'node:assert/strict'
import test from 'node:test'
import { foundationChapters } from './chapters.ts'
import { p1LearningGroups } from './p1-learning.ts'
import { isP1LearningRoute, p1LessonHref } from './p1-learning-routes.ts'
import { advanceProgress, decodeProgress } from './practice-progress.ts'
import { buildPracticeReview } from './practice-review.ts'

const lessons = p1LearningGroups.flatMap(group => group.lessons)
const tasks = lessons.flatMap(lesson => lesson.practice)
const ids = tasks.map(task => typeof task === 'string' ? task : task.id)

test('every attempted but unfinished self-study exercise appears once, with shared items in the regular bank', () => {
  const stored = Object.fromEntries(ids.map(id => [id, advanceProgress(undefined, 'incorrect')]))
  const progress = decodeProgress(null, JSON.stringify(stored), new Set(ids))
  const { corrections, followUps } = buildPracticeReview(foundationChapters, progress, p1LearningGroups)
  assert.deepEqual(corrections.map(item => item.question.id).sort(), ids.toSorted())
  assert.deepEqual(followUps, [])
  const regular = corrections.filter(item => 'chapter' in item)
  assert.deepEqual(regular.map(item => item.question.id).sort(), tasks.filter(task => typeof task === 'string').sort())
  assert.deepEqual(regular, buildPracticeReview(foundationChapters, progress).corrections)
  for (const item of corrections.filter(item => 'lesson' in item)) {
    assert.equal(item.lesson.practice[item.exerciseNumber - 1], item.question)
    const href = p1LessonHref(item.lesson.id, item.question.id)
    assert.equal(isP1LearningRoute(href.slice(1)), true)
    assert.equal(href, '#learn/p1/1/' + item.lesson.id + '/' + item.question.id)
  }
})

test('a second exercise can be reviewed before the first, and leaves the queue after correction', () => {
  const [first, second] = lessons.find(lesson => lesson.id === 'standard-form').practice
  const progress = { [first.id]: advanceProgress(undefined, 'hint'), [second.id]: advanceProgress(undefined, 'incorrect') }
  const corrections = () => buildPracticeReview(foundationChapters, progress, p1LearningGroups).corrections
  assert.equal(corrections().length, 1)
  const [item] = corrections()
  assert.equal(item.exerciseNumber, 2)
  assert.equal(p1LessonHref(item.lesson.id, item.question.id),
    '#learn/p1/1/standard-form/p1-learn-standard-form-collect-both-sides')
  progress[second.id] = advanceProgress(progress[second.id], 'correct')
  assert.equal(progress[second.id].completion, 'retry')
  assert.deepEqual(corrections(), [])
})
