import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import katex from 'katex'
import { grade } from '../grading.ts'
import { findNotationIssue } from '../practice-notation.ts'
import { gradeExact, gradeExpression, gradeIntervals, gradeLine, gradeRange, gradeSet } from './answer-grading.ts'
import { formatExactEntry, readPercentage, stripAnswerUnit } from './answer-notation.ts'
import { foundationChapters, foundationCheckId, foundationChecks } from './chapters.ts'
import { p3Chapters } from './p3-chapters.ts'
import { s1Chapters } from './s1-chapters.ts'
import { ig0580Chapters } from './ig0580-chapters.ts'
import { foundationCourseForRoute } from './learning-navigation.ts'
import { buildCoverage } from '../../scripts/generate-p1-foundation-coverage.mjs'
import { advanceProgress, decodeProgress } from './practice-progress.ts'
import { buildPracticeReview } from './practice-review.ts'

const items = chapter => chapter.sections.flatMap(section => section.questions)
const firstSampleNumbers = [21, 18, 18, 16, 17, 19, 10, 6, 16]

function assertFormulae(question) {
  const { answer, prompt, context, skill, solution, retry, id, marks, seconds, optionRetry, componentRetry } = question
  assert.ok(prompt && [...skill, ...solution, ...retry].every(Boolean) && marks > 0 && seconds > 0, id)
  assert.notDeepEqual(solution, retry, id)
  const texts = [prompt, context ?? '', ...skill, ...solution, ...retry, ...(componentRetry?.flat() ?? []),
    ...(optionRetry?.filter(Boolean).flat() ?? []), ...(answer.type === 'choice' ? answer.options : []),
    ...(answer.type === 'ordered' ? answer.labels.flat() : [])]
  for (const text of texts) assert.equal(findNotationIssue(text), undefined, id + ' · ' + text)
  for (const line of solution.flatMap(worked => worked.split('\n'))) {
    assert.equal(findNotationIssue(line), undefined, id + ' · ' + line)
  }
}

function assertAnswerKey(question) {
  const { answer, id, optionRetry } = question
  switch (answer.type) {
    case 'choice':
      assert.ok(answer.options.length >= 2, id)
      assert.equal(new Set(answer.options).size, answer.options.length, id)
      assert.ok(Number.isInteger(answer.correct) && answer.correct >= 0 && answer.correct < answer.options.length, id)
      assert.equal(optionRetry?.length, answer.options.length, id)
      for (const [option, hint] of optionRetry.entries()) {
        if (option === answer.correct) assert.equal(hint, null, id)
        else assert.ok(Array.isArray(hint) && hint.length === 2 && hint.every(Boolean), id)
      }
      break
    case 'exact':
      assert.equal(gradeExact(answer.expected, answer.expected), true, id)
      break
    case 'expression':
      assert.equal(gradeExpression(answer.expected, answer.expected, answer.allowConstantDifference), true, id)
      break
    case 'line':
      assert.equal(gradeLine(answer.expected, answer.expected), true, id)
      break
    case 'range': {
      const symbol = answer.direction === 'greater' ? '>' : '<'
      assert.equal(gradeRange('x' + symbol + answer.boundary, answer.boundary, answer.direction), true, id)
      assert.equal(gradeRange('x' + symbol + '=' + answer.boundary, answer.boundary, answer.direction), false, id)
      break
    }
    case 'set':
      assert.equal(gradeSet([...answer.expected].reverse(), answer.expected), true, id)
      assert.equal(gradeSet(answer.expected.map(() => answer.expected[0]), answer.expected), answer.expected.length === 1, id)
      break
    case 'ordered':
      assert.equal(answer.expected.length, 2, id)
      assert.equal(answer.labels.length, 2, id)
      answer.expected.forEach(value => assert.equal(gradeExact(value, value), true, id))
      break
    case 'intervals': {
      const notation = answer.expected.map(interval =>
        (interval.includeMin ? '[' : '(') + (interval.min ?? '-∞') + ',' +
        (interval.max ?? '∞') + (interval.includeMax ? ']' : ')')).join('∪')
      assert.equal(gradeIntervals(notation, answer.expected, answer.variable), true, id)
      break
    }
    case 'number':
      assert.ok(Number.isFinite(answer.expected), id)
      assert.equal(grade({ type: 'number', correct: answer.expected }, String(answer.expected)), true, id)
      break
    case 'point':
    case 'vector':
      assert.ok([2, 3].includes(answer.expected.length) && answer.expected.every(Number.isFinite), id)
      if (question.componentRetry) assert.equal(question.componentRetry.length, answer.expected.length, id)
      break
    case 'trig-sketch': {
      const { shift, xBounds } = answer.graph
      assert.equal(xBounds[0], -Math.PI / 2 - shift, id)
      assert.equal(xBounds[1], Math.PI / 2 - shift, id)
      break
    }
    case 'sketch': {
      const { coefficients: [a, b, c], stationary: [x, y], xBounds, yBounds } = answer.graph
      assert.equal(x, -b / (2 * a), id)
      assert.equal(y, a * x ** 2 + b * x + c, id)
      assert.ok(xBounds[0] < x && x < xBounds[1] && yBounds[0] < y && y < yBounds[1], id)
      break
    }
  }
}

test('the nine chapters use choice first and keep an independent task in every section', () => {
  assert.deepEqual(foundationChapters.map(chapter => chapter.number), [1, 2, 3, 4, 5, 6, 7, 8, 9])
  const all = foundationChapters.flatMap(items)
  assert.equal(new Set(all.map(question => question.id)).size, all.length)
  for (const chapter of foundationChapters) {
    const questions = items(chapter)
    const numbers = questions.map(question => question.number).sort((a, b) => a - b)
    assert.deepEqual(numbers, Array.from({ length: numbers.length }, (_, index) => index + 1), chapter.title[0])
    const regular = chapter.sections.filter(section => section.id !== foundationCheckId)
    const regularQuestions = regular.flatMap(section => section.questions)
    const choiceCount = regularQuestions.filter(question => question.answer.type === 'choice').length
    assert.ok(choiceCount * 2 > regularQuestions.length, chapter.title[0] + ' should have a single-choice majority')
    for (const section of chapter.sections) {
      const count = section.questions.filter(question => question.answer.type === 'choice').length
      assert.ok(count > 0 && count < section.questions.length, section.id)
      assert.ok(section.questions.slice(0, count).every(question => question.answer.type === 'choice'), section.id)
    }
  }
  for (const question of all) {
    assertFormulae(question)
    assertAnswerKey(question)
  }
})

test('the initial three-question samples keep their original sequence and numbers', () => {
  assert.deepEqual(foundationChecks.map(sample => sample.chapter), [1, 2, 3, 4, 5, 6, 7, 8, 9])
  for (const [index, { questions: sample }] of foundationChecks.entries()) {
    const chapter = foundationChapters[index]
    assert.deepEqual(chapter.sections.find(section => section.id === foundationCheckId)?.questions, sample)
    assert.deepEqual(sample.map(question => question.number), [0, 1, 2].map(offset => firstSampleNumbers[index] + offset))
    assert.equal(sample[0].answer.type, 'choice')
    assert.equal(sample[1].answer.type, 'choice')
    assert.notEqual(sample[2].answer.type, 'choice')
  }
})

test('P3 sections keep diagnostics before independent work and follow the typesetting standard', () => {
  const known = new Set(foundationChapters.flatMap(items).map(question => question.id))
  for (const chapter of p3Chapters) {
    const numbers = items(chapter).map(question => question.number).sort((a, b) => a - b)
    assert.deepEqual(numbers, numbers.map((_, index) => index + 1))
    for (const section of chapter.sections) {
      const independent = section.questions.findIndex(question => question.answer.type !== 'choice')
      assert.ok(independent > 0, section.id)
      assert.ok(section.questions.slice(independent).every(question => question.answer.type !== 'choice'), section.id)
    }
    for (const question of items(chapter)) {
      assert.match(question.id, /^p3-foundation-/)
      assert.ok(!known.has(question.id), question.id)
      known.add(question.id)
      assertFormulae(question)
      assertAnswerKey(question)
    }
  }
})

test('P3 modulus solution diagrams show the crossings and regions of their own questions', () => {
  const questions = p3Chapters[0].sections.find(section => section.id === 'modulus-inequalities').questions
  assert.deepEqual(questions.map(question => question.solutionFigure.crossings.map(({ x }) => x)), [[-3, 2], [-0.5], [-2.5, 0.75]])
  for (const question of questions) {
    assert.equal(question.figure, undefined, question.id)
    const figure = question.solutionFigure
    const left = x => Math.abs(figure.left[0] * x + figure.left[1])
    const right = x => {
      const height = figure.right[0] * x + figure.right[1]
      return figure.rightModulus ? Math.abs(height) : height
    }
    for (const { x, exact } of figure.crossings) {
      assert.equal(left(x), right(x), question.id)
      assert.equal(gradeExact(exact, String(x)), true, question.id)
    }
  }
  assert.equal(questions[1].solutionFigure.solution, 'above')
  assert.equal(questions[2].solutionFigure.solution, 'at-or-above')
})

test('S1 keeps the teaching chapter order and valid, distinct answer keys', () => {
  assert.deepEqual(s1Chapters.map(chapter => [chapter.number, chapter.title[0], items(chapter).length]), [
    [1, 'Representation of data', 27],
    [2, 'Measures of central tendency', 6],
    [3, 'Measures of variation', 9],
    [4, 'Probability', 18],
    [5, 'Permutations and combinations', 18],
    [6, 'Probability distributions', 12],
    [7, 'The binomial and geometric distributions', 21],
  ])
  assert.deepEqual(s1Chapters[0].sections.map(section => section.id), [
    'types-of-data', 'stem-and-leaf', 'class-boundaries-and-density', 'histograms', 'histogram-estimates',
    'cumulative-frequency-construction', 'plotting-cumulative-frequency', 'cumulative-frequency', 'choosing-a-display',
  ])
  const ids = new Set([...foundationChapters, ...p3Chapters].flatMap(items).map(question => question.id))
  for (const chapter of s1Chapters) {
    const questions = items(chapter)
    assert.deepEqual(questions.map(question => question.number).sort((a, b) => a - b),
      questions.map((_, index) => index + 1), chapter.title[0])
    for (const question of questions) {
      assert.ok(question.id.startsWith('s1-foundation-' + chapter.number + '-'))
      assert.ok(!ids.has(question.id), question.id)
      ids.add(question.id)
      assertFormulae(question)
      assertAnswerKey(question)
      if (question.figure?.type === 'statistics-frequency-table') {
        for (const header of question.figure.headers.flat()) assert.equal(findNotationIssue(header), undefined, question.id)
        for (const row of question.figure.rows) {
          assert.equal(row.length, question.figure.headers.length, question.id)
          for (const cell of row) assert.equal(findNotationIssue(cell), undefined, question.id)
        }
      }
      if (question.figure?.type === 'statistics-stem') {
        for (const key of question.figure.key) assert.equal(findNotationIssue(key), undefined, question.id)
        for (const row of question.figure.rows) {
          assert.deepEqual(row.right, [...row.right].sort((a, b) => a - b), question.id)
          if (row.left) assert.deepEqual(row.left, [...row.left].sort((a, b) => b - a), question.id)
        }
      }
    }
  }
  assert.equal(foundationCourseForRoute('foundation/s1/1/histograms'), 's1')
  assert.equal(foundationCourseForRoute('foundation/s1/review'), 's1')
  assert.equal(foundationCourseForRoute('foundation/s10'), undefined)
})

test('S1 probability trees have complete branch weights and reveal emphasis in the solution', () => {
  const trees = items(s1Chapters[3]).filter(question => question.figure?.type === 'statistics-probability-tree')
  assert.ok(trees.length >= 5)
  const fraction = value => value.trim().replace(/\\[dt]?frac\{(\d+)\}\{(\d+)\}/g, '$1/$2')
  function checkBranchPair(pair, id) {
    for (const { probability } of pair) assert.equal(findNotationIssue('$' + probability + '$'), undefined, id)
    assert.equal(gradeExact(pair.map(branch => '(' + fraction(branch.probability) + ')').join('+'), '1'), true, id)
  }
  for (const { id, figure, solutionFigure } of trees) {
    checkBranchPair(figure.first, id)
    for (const branch of figure.first) if (branch.next) checkBranchPair(branch.next, id)
    assert.equal(figure.highlightPaths, undefined, id)
    assert.deepEqual(solutionFigure.first, figure.first, id)
    assert.ok(solutionFigure.highlightPaths.length > 0, id)
    for (const [first, second] of solutionFigure.highlightPaths)
      assert.ok(solutionFigure.first[first]?.next?.[second], id)
  }
  const { figure, answer } = trees.find(question => question.number === 18)
  const paths = figure.first.map(branch => '(' + fraction(branch.probability) +
    ')*(' + fraction(branch.next[0].probability) + ')')
  assert.equal(gradeExact('(' + paths[0] + ')/(' + paths.join('+') + ')', answer.expected), true)
})

test('S1 probability mass graphs show separated outcomes with a complete distribution', () => {
  const massQuestions = s1Chapters.slice(5).flatMap(items)
    .filter(question => question.figure?.type === 'statistics-probability-mass')
  assert.ok(massQuestions.length > 0)
  for (const { id, figure, solutionFigure } of massQuestions) {
    const masses = figure.masses
    const ticks = figure.yTicks
    assert.equal(ticks[0].value, 0, id)
    assert.ok(ticks.every(({ value }, i) => i === 0 || value > ticks[i - 1].value), id)
    assert.ok(masses.every(([x, p], i) => Number.isFinite(x) && (i === 0 || x > masses[i - 1][0]) &&
      p >= 0 && p <= ticks.at(-1).value), id)
    assert.ok(Math.abs(masses.reduce((sum, [, p]) => sum + p, 0) - 1) < 1e-12, id)
    assert.equal(figure.highlightValues, undefined, id)
    if (solutionFigure?.type === 'statistics-probability-mass') {
      assert.deepEqual(solutionFigure.masses, masses, id)
      for (const target of solutionFigure.highlightValues ?? []) assert.ok(masses.some(([x]) => x === target), id)
    }
    for (const { label } of ticks) if (label) assert.equal(findNotationIssue('$' + label + '$'), undefined, id)
  }
})

test('0580 Extended has original chapter and section links, valid workings and unique grading keys', () => {
  assert.deepEqual(ig0580Chapters.map(chapter => chapter.number), [1, 2, 3, 4, 5, 6, 7, 8, 9])
  const pageCounts = [7, 12, 2, 6, 3, 4, 2, 2, 4]
  const known = new Set([...foundationChapters, ...p3Chapters, ...s1Chapters].flatMap(items).map(question => question.id))
  for (const chapter of ig0580Chapters) {
    assert.deepEqual(items(chapter).map(question => question.number).sort((a, b) => a - b),
      items(chapter).map((_, index) => index + 1))
    assert.equal(new Set(chapter.sections.map(section => section.id)).size, chapter.sections.length)
    for (const section of chapter.sections) {
      if (section.notePage !== undefined) assert.ok(Number.isInteger(section.notePage) && section.notePage >= 1 &&
        section.notePage <= pageCounts[chapter.number - 1], section.id)
      const choices = section.questions.filter(question => question.answer.type === 'choice')
      assert.ok(choices.length >= 2 && choices.length < section.questions.length, section.id)
      for (const question of section.questions) {
        assert.ok(question.id.startsWith('ig0580-foundation-' + chapter.number + '-'), question.id)
        assert.ok(!known.has(question.id), question.id)
        known.add(question.id)
        assertFormulae(question)
        assertAnswerKey(question)
        const texts = [question.context ?? '', question.prompt, ...question.solution, ...question.retry,
          ...(question.optionRetry?.filter(Boolean).flat() ?? []), ...(question.answer.options ?? [])]
        for (const source of texts) for (const [, math] of source.matchAll(/\$([^$]+)\$/g)) {
          assert.doesNotThrow(() => katex.renderToString(math, { strict: 'error', throwOnError: true }), question.id)
        }
      }
    }
  }
  assert.equal(foundationCourseForRoute('foundation/ig0580/3'), 'ig0580')
  assert.equal(foundationCourseForRoute('foundation/ig0580/review'), 'ig0580')
})

test('0580 volume and area accept the displayed unit and reject a different dimension', () => {
  assert.equal(gradeExact(stripAnswerUnit('128π cm³', 'cm3'), '128*pi'), true)
  assert.equal(gradeExact(stripAnswerUnit('3.25 m^2', 'm2'), '13/4'), true)
  assert.equal(gradeExact(stripAnswerUnit('15 m3', 'm3'), '15'), true)
  assert.equal(gradeExact(stripAnswerUnit('128π cm²', 'cm3'), '128*pi'), null)
  assert.equal(gradeExact(stripAnswerUnit('15 cm³', 'm3'), '15'), null)
})

test('0580 probability percentages retain decimal precision and require a percent sign', () => {
  assert.equal(readPercentage(' ６２.５％ '), '62.5')
  assert.equal(readPercentage('0%'), '0')
  assert.equal(readPercentage('5/8%'), undefined)
  assert.equal(readPercentage('62.5'), undefined)
})

test('0580 plotted points agree with the line equation and the distance in the worked solution', () => {
  const questions = items(ig0580Chapters[2])
  const line = questions.find(question => question.id.endsWith('form-equation-from-graph'))
  const [a, b] = line.figure.points
  const horizontal = b.x - a.x
  const vertical = b.y - a.y
  const intercept = horizontal * a.y - vertical * a.x
  const equation = horizontal + 'y = ' + vertical + 'x + ' + intercept
  assert.equal(gradeLine(equation, line.answer.expected), true)
  const distance = questions.find(question => question.solutionFigure?.guides?.length && question.answer.type === 'exact')
  const [r, s] = distance.solutionFigure.points
  assert.equal(gradeExact('sqrt(' + ((s.x - r.x) ** 2 + (s.y - r.y) ** 2) + ')', distance.answer.expected), true)
  assert.equal(distance.figure, undefined)
})

test('S1 graph data match the median, frequency area, cumulative proportion and IQR keys', () => {
  const questionFor = (chapter, number) => items(s1Chapters[chapter - 1]).find(question => question.number === number)
  const stem = questionFor(1, 6)
  const times = stem.figure.rows.flatMap(row => row.right.map(leaf => 10 * row.stem + leaf))
  assert.equal(gradeExact(String((times[3] + times[4]) / 2), stem.answer.expected), true)
  const histogram = questionFor(1, 12)
  const { from, to, density } = histogram.figure.bars.find(bar => bar.from === 15)
  assert.equal((to - from) * density, histogram.answer.expected)
  const cumulative = questionFor(1, 15)
  const graph = new Map(cumulative.figure.points)
  const total = cumulative.figure.points.at(-1)[1]
  assert.equal(gradeExact((graph.get(40) - graph.get(20)) + '/' + total, cumulative.answer.expected), true)
  assert.equal(gradeExact('0.375', cumulative.answer.expected), true)
  const box = questionFor(3, 6)
  const [, lower, , upper] = box.figure.values
  assert.equal(upper - lower, box.answer.expected)
})

test('the S1 cumulative-point task shows only the given points until the solution', () => {
  const tasks = s1Chapters[0].sections.find(section => section.id === 'plotting-cumulative-frequency').questions
  assert.deepEqual(tasks.map(question => question.answer.expected), [[8, 0], [18, 16], [15, 15]])
  for (const { id, figure, answer, solutionFigure } of tasks) {
    const [x, y] = answer.expected
    assert.equal(figure.editablePoint, true, id)
    assert.ok(figure.xTicks.includes(x) && figure.yTicks.includes(y), id)
    assert.ok(!figure.points.some(([value]) => value === x), id)
    assert.deepEqual(solutionFigure.points.filter(([value]) => value === x), [[x, y]], id)
    assert.deepEqual(solutionFigure.points.filter(([value]) => value !== x), figure.points, id)
    assert.equal(solutionFigure.editablePoint, undefined, id)
  }
})

test('S1 displayed grouping and Venn values give the authored answers', () => {
  const dataFor = (chapter, number) => items(s1Chapters[chapter - 1]).find(question => question.number === number)
  const groupValues = question => question.figure.rows.map(([interval, frequency]) => {
    const [lower, upper] = interval.match(/\d+/g).map(Number)
    return [(lower + upper) / 2, Number(frequency.replaceAll('$', ''))]
  })
  const mean = dataFor(2, 6)
  const meanData = groupValues(mean)
  const count = rows => rows.reduce((total, [, f]) => total + f, 0)
  const weighted = meanData.reduce((sum, [midpoint, f]) => sum + midpoint * f, 0)
  assert.equal(gradeExact(weighted + '/' + count(meanData), mean.answer.expected), true)

  const deviation = dataFor(3, 9)
  const deviationData = groupValues(deviation)
  const total = count(deviationData)
  const centre = deviationData.reduce((sum, [midpoint, f]) => sum + midpoint * f, 0) / total
  const squaredDistances = deviationData.reduce((sum, [midpoint, f]) => sum + f * (midpoint - centre) ** 2, 0)
  assert.equal(gradeExact('sqrt(' + squaredDistances + '/' + total + ')', deviation.answer.expected), true)

  const { figure, answer } = dataFor(4, 5)
  const allVisitors = figure.counts.reduce((sum, value) => sum + value, 0)
  const inGalleries = allVisitors - figure.counts[3]
  assert.equal(inGalleries / allVisitors, 0.75)
  assert.equal(answer.options[answer.correct], '$\\dfrac{3}{4}$')
})

test('paired follow-ups are distinct independent questions within the same section', () => {
  const chapters = [...foundationChapters, ...p3Chapters]
  const sections = chapters.flatMap(chapter => chapter.sections)
  const followUps = sections.flatMap(section => section.questions.filter(question => question.followUpId).map(source => ({ section, source })))
  assert.ok(followUps.length > 0)
  const targets = new Set()
  for (const { section, source } of followUps) {
    const target = section.questions.find(question => question.id === source.followUpId)
    assert.ok(target, source.id)
    assert.notEqual(target.id, source.id)
    assert.notDeepEqual([target.context, target.prompt], [source.context, source.prompt])
    assert.ok(!['choice', 'sketch', 'trig-sketch'].includes(target.answer.type), target.id)
    assert.ok(!targets.has(target.id), target.id)
    targets.add(target.id)
  }
})

test('the regular independent questions accept equivalent workings and complete answer sets', () => {
  const answer = (chapter, number) =>
    items(foundationChapters[chapter - 1]).find(question => question.number === number).answer
  assert.equal(gradeExact('√(6^2+3^2)', answer(3, 1).expected), true)
  assert.equal(gradeExact(stripAnswerUnit('√(64) cm', 'cm'), answer(4, 10).expected), true)
  assert.equal(gradeSet(['3π/4', 'π/4'], answer(5, 14).expected), true)
  assert.equal(gradeSet(['π/4'], answer(5, 14).expected), false)

  assert.equal(gradeExpression('8x^3-6x', answer(7, 3).expected), true)
  assert.equal(gradeExpression('-8/(4x+1)^3', answer(7, 5).expected), true)
  assert.equal(gradeExpression('-2/(4x+1)^3', answer(7, 5).expected), false)
  assert.equal(gradeLine('y-4=3(x+1)', answer(7, 6).expected), true)
  assert.equal(gradeLine('y+1=-(x-2)/2', answer(7, 8).expected), true)
  assert.equal(gradeExpression('18x-4', answer(7, 9).expected), true)

  const { coefficients: [a, b, c], stationary } = answer(8, 5).graph
  const x = -b / (2 * a)
  assert.deepEqual(answer(8, 2).expected, [x, a * x ** 2 + b * x + c])
  assert.deepEqual(stationary, answer(8, 2).expected)
  const decreasing = answer(8, 4)
  assert.equal(gradeRange('(-∞,-3/2)', decreasing.boundary, decreasing.direction), true)

  assert.equal(gradeExpression('10x^5/5-9x^3/3+4x', answer(9, 1).expected), true)
  assert.equal(gradeExpression('(243x^5-1620x^4+4320x^3-5760x^2+3840x-1024)/15', answer(9, 3).expected), true)
  assert.equal(gradeExact('(4*2-2^3/3)+(3^3/3-4*3)-(2^3/3-4*2)', answer(9, 8).expected), true)
  assert.equal(gradeExact('6/2^2', answer(9, 11).expected), true)
  assert.equal(gradeExact('π*(3^3/3+2*3^2)', answer(9, 14).expected), true)
  assert.equal(gradeExact('π*((3^3-1^3)/3+3^2-1^2)', answer(9, 15).expected), true)
})

test('audited student notation is rendered and scored as the same mathematics', () => {
  assert.equal(gradeExact('√((2-(-4))^2+(4-1)^2)', '3*sqrt(5)'), true)
  const formula = formatExactEntry('√(2)/2')
  assert.equal(formula, '\\frac{\\sqrt{2}}{2}')
  assert.match(katex.renderToString(formula, { throwOnError: true }), /<msqrt>/)
  assert.equal(formatExactEntry('2³'), '2^{3}')
  assert.equal(formatExactEntry('1/√3'), '\\frac{1}{\\sqrt{3}}')
  assert.equal(formatExactEntry('1/2+3/4'), '\\frac{1}{2}+\\frac{3}{4}')
  assert.equal(formatExactEntry('3/2π'), '\\frac{3}{2}\\pi ')
  assert.equal(formatExactEntry('6/2^2'), '\\frac{6}{2^{2}}')
  assert.equal(formatExactEntry('x-1/2x', undefined, true), 'x-\\frac{1}{2}x')
  assert.equal(formatExactEntry('√()'), undefined)
  assert.equal(formatExactEntry('1/'), undefined)
  assert.equal(formatExactEntry('\\href{https://example.test}{2}'), undefined)

  for (const [unit, submitted, expected] of [
    ['degree', '１０５°', '105'],
    ['cm', '(15π/4)/(3π/4) cm', '5'],
    ['cm', '√(64) cm', '8'],
    ['cm2', '(4π-8) cm²', '4*pi-8'],
    ['radian', 'π/2 rad', 'pi/2'],
  ]) {
    assert.equal(gradeExact(stripAnswerUnit(submitted, unit), expected), true, submitted)
  }
  assert.equal(gradeExact(stripAnswerUnit('1°0°5°', 'degree'), '105'), null)
  assert.equal(gradeExact(stripAnswerUnit('8 cm²', 'cm'), '8'), null)
  const strict = [{ min: -2, max: 5, includeMin: false, includeMax: false }]
  assert.equal(gradeIntervals('x∈(-2,5)', strict), true)
  const range = [{ min: -5, max: -1, includeMin: true, includeMax: true }]
  assert.equal(gradeIntervals('-5≤f(x)≤-1', range, 'y'), true)
  assert.equal(gradeSet(['135'], ['135', '225']), false)
  assert.equal(gradeSet(['225', '135'], ['135', '225']), true)
})

test('teacher coverage and answers are in sync with the student bank', () => {
  const table = buildCoverage()
  const stored = readFileSync(new URL('../../docs/p1-foundation-coverage.md', import.meta.url), 'utf8')
  assert.equal(stored.replaceAll('\r\n', '\n'), table)
})

test('independent retries, help before a correct answer and legacy completions keep their meaning', () => {
  const known = new Set(['legacy', 'solution'])
  const first = advanceProgress(undefined, 'correct')
  assert.equal(first.completion, 'first')
  assert.equal(first.firstCorrect, true)
  assert.deepEqual(advanceProgress(first, 'solution'), first)
  assert.deepEqual(advanceProgress(first, 'correct'), first)

  const wrong = advanceProgress(undefined, 'incorrect')
  const retry = advanceProgress(wrong, 'correct')
  assert.equal(retry.completion, 'retry')
  assert.equal(retry.attempts, 2)
  assert.equal(retry.firstCorrect, false)
  assert.equal(advanceProgress(advanceProgress(wrong, 'hint'), 'correct').completion, 'assisted')

  const opened = advanceProgress(wrong, 'solution')
  const restored = decodeProgress('["legacy","deleted"]', JSON.stringify({ solution: opened }), known)
  assert.equal(restored.legacy.completion, 'legacy')
  assert.equal(restored.deleted, undefined)
  assert.equal(restored.solution.attempts, 1)
  assert.equal(advanceProgress(restored.solution, 'correct').completion, 'assisted')
  assert.equal(advanceProgress(undefined, 'self-check').completion, 'self-check')
})

test('a stored mistake restores targeted feedback without marking assistance', () => {
  const retryTarget = { kind: 'component', index: 2 }
  const wrong = advanceProgress(undefined, 'incorrect', retryTarget)
  const stored = JSON.stringify({ enrolled: wrong, malformed: { ...wrong, retryTarget: { kind: 'option', index: -1 } } })
  const restored = decodeProgress(null, stored, new Set(['enrolled', 'malformed']))
  assert.deepEqual(restored.enrolled.retryTarget, retryTarget)
  assert.equal(restored.enrolled.hintUsed, false)
  assert.equal(restored.malformed.retryTarget, undefined)
  const corrected = advanceProgress(restored.enrolled, 'correct')
  assert.equal(corrected.completion, 'retry')
  assert.equal(corrected.retryTarget, undefined)
})

test('review shows only outstanding corrections and earned follow-up practice for the current course', () => {
  const source = p3Chapters[0].sections[0].questions.find(question => question.followUpId)
  const sourceId = source.id
  const targetId = source.followUpId
  const ids = items => items.map(item => item.question.id)
  const wrong = advanceProgress(undefined, 'incorrect')
  const firstTry = advanceProgress(undefined, 'correct')
  const assisted = advanceProgress(advanceProgress(wrong, 'hint'), 'correct')
  const queue = records => buildPracticeReview(p3Chapters, records)

  assert.deepEqual(queue({ [sourceId]: firstTry }), { corrections: [], followUps: [] })
  assert.deepEqual(ids(queue({ [sourceId]: wrong }).corrections), [sourceId])
  const sawSolution = queue({ [sourceId]: advanceProgress(wrong, 'solution') })
  assert.deepEqual(ids(sawSolution.corrections), [sourceId])
  assert.deepEqual(ids(sawSolution.followUps), [targetId])
  assert.deepEqual(ids(queue({ [sourceId]: assisted }).followUps), [targetId])
  const attemptedFollowUp = queue({ [sourceId]: assisted, [targetId]: wrong })
  assert.deepEqual(ids(attemptedFollowUp.corrections), [targetId])
  assert.deepEqual(attemptedFollowUp.followUps, [])
  assert.deepEqual(queue({ [sourceId]: assisted, [targetId]: firstTry }), { corrections: [], followUps: [] })
  assert.deepEqual(buildPracticeReview(foundationChapters, { [sourceId]: wrong }), { corrections: [], followUps: [] })
})
