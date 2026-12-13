import { Fragment, useEffect, useId, useMemo, useState } from 'react'
import type { FormEvent } from 'react'
import { practiceGraphHref } from '../function-lab/practice-graphs'
import { grade, parseNumericResponse } from '../grading'
import { MathText, type MathVocabulary } from '../MathText'
import { StudyTerms } from '../StudyTerms'
import { StudyTools, VectorExample } from '../StudyTools'
import { SignGraph } from '../SignGraph'
import { gradeExact, gradeExpression, gradeIntervals, gradeLine, gradeRange, gradeSet } from './answer-grading'
import { readPercentage, stripAnswerUnit } from './answer-notation'
import { AnswerInput } from './AnswerInput'
import { foundationCheckId, readLastFoundationQuestion, rememberFoundationQuestion } from './learning-navigation'
import { isP1LearningRoute, p1ChapterHref, p1LessonHref, p1StudyHome } from './p1-learning-routes'
import type { P1LearningGroup } from './p1-learning-types'
import { P1Learning, P1StudyHome } from './P1Learning'
import { advanceProgress, decodeProgress, legacyProgressKey, progressKey } from './practice-progress'
import type { AttemptRecord, Completion, FoundationProgress, PracticeEvent, RetryTarget } from './practice-progress'
import { buildPracticeReview } from './practice-review'
import { PracticeFigure } from './PracticeFigure'
import { SketchQuestion } from './SketchQuestion'
import { StatisticsPlot } from './StatisticsPlot'
import type { FoundationAnswer, FoundationChapter, FoundationCheck, FoundationCourse, FoundationQuestion, FoundationSection, QuestionTranslation } from './types'
import './foundation.css'

type Translate = (en: string, zh: string) => string
export type FoundationRouteProps = { route: string; t: Translate }
type Feedback = 'ready' | 'missing' | 'retry' | 'incomplete' | 'correct'
type WrittenAnswer = Exclude<FoundationAnswer, { type: 'sketch' | 'trig-sketch' }>
type QuestionHref = (chapter: FoundationChapter, section: FoundationSection, question: FoundationQuestion) => string
type RecordEvent = (event: PracticeEvent, retryTarget?: RetryTarget) => void
const checkDirectoryHref = '#foundation/p1/checks'
const functionsTransformationsHref = '#foundation/p1/2/graph-transformations'
const notesStartByChapter = [2, 5, 7, 9, 11, 17, 20, 22, 25]
const p3NotesStartByChapter = [2, 7, 12, 20, 27, 31, 34, 40, 53, 60, 63]
const p3NotesBySection: Partial<Record<string, number>> = {
  'modulus-inequalities': 3,
  linearisation: 11,
  'double-angle-formulae': 15,
  'implicit-differentiation': 25,
  'reciprocal-linear-integrals': 28,
  'distinct-linear-factors': 35,
  'integration-by-substitution': 43,
  'integration-by-parts': 47,
  'scalar-product-and-angles': 55,
  'vector-equation-of-a-line': 56,
  'differential-equation-models': 62,
  'argand-diagram-modulus-and-argument': 65,
}
const homeworkByChapter: Partial<Record<FoundationChapter['number'], string>> = {
  1: 'p1-01-quadratics.pdf',
  2: 'p1-02-functions.pdf#page=4',
  3: 'p1-03-coordinate-geometry.pdf',
  9: 'p1-09-integration.pdf',
}
const movedQuestions: Record<string, string> = {
  'p1-foundation-6-binomial-term-count': 'p1-foundation-6-binomial-first-three-terms',
}
const storageKeys = {
  p1: progressKey,
  p3: 'mushroom:p3-foundation:v1',
  s1: 'mushroom:s1-foundation:v1',
  ig0580: 'mushroom:ig0580-foundation:v1',
}
const ig0580SyllabusPages: readonly number[] = [32, 37, 43, 45, 49, 51, 53, 54, 55]
const s1SyllabusByChapter: Partial<Record<FoundationChapter['number'], readonly [page: number, section: string]>> = {
  4: [35, '5.3'],
  5: [34, '5.2'],
  6: [35, '5.4'],
  7: [35, '5.4'],
}

function readProgress(course: FoundationCourse, knownQuestions: ReadonlySet<string>): FoundationProgress {
  try {
    const legacy = course === 'p1' ? localStorage.getItem(legacyProgressKey) : null
    return decodeProgress(legacy, localStorage.getItem(storageKeys[course]), knownQuestions)
  } catch { return {} }
}

function score(answer: WrittenAnswer, input: string, fields: string[]): boolean | null {
  const unit = 'unit' in answer ? answer.unit : undefined
  const response = stripAnswerUnit(input, unit, answer.type === 'intervals')
  switch (answer.type) {
    case 'number': return grade({ type: 'number', correct: answer.expected }, response.normalize('NFKC'))
    case 'exact': {
      const percent = answer.acceptPercent ? readPercentage(response) : undefined
      return gradeExact(percent === undefined ? response : '(' + percent + ')/100', answer.expected)
    }
    case 'expression': return gradeExpression(response, answer.expected, answer.allowConstantDifference)
    case 'line': return gradeLine(response, answer.expected)
    case 'range': return gradeRange(response, answer.boundary, answer.direction)
    case 'intervals': return gradeIntervals(response, answer.expected, answer.variable)
    case 'choice': return response === '' ? null : Number(response) === answer.correct
    case 'set': return gradeSet(fields.filter(value => value.trim()).map(value => stripAnswerUnit(value, unit)), answer.expected)
    case 'ordered': {
      const results = answer.expected.map((value, index) => gradeExact(fields[index], value))
      return results.includes(null) ? null : results.every(Boolean)
    }
    case 'point':
    case 'vector': {
      const results = coordinateResults(answer, fields)
      return results.includes(null) ? null : results.every(Boolean)
    }
  }
}

function coordinateResults(answer: Extract<WrittenAnswer, { type: 'point' | 'vector' }>, fields: string[]) {
  return answer.expected.map((value, index) => grade({ type: 'number', correct: value }, (fields[index] ?? '').normalize('NFKC')))
}

function completionLabel(completion: Completion, t: Translate) {
  switch (completion) {
    case 'first': return t('Correct independently on first try', '首次独立答对')
    case 'retry': return t('Correct independently after retry', '重试后独立答对')
    case 'assisted': return t('Correct with help', '借助帮助后答对')
    case 'legacy': return t('Completed, method unknown', '已完成，作答方式未知')
    case 'self-check': return t('Self-check complete', '已完成自检')
  }
}

function ChapterResources({ chapter, section, course, t }: {
  chapter: FoundationChapter; section?: FoundationSection; course: FoundationCourse; t: Translate
}) {
  if (course === 'ig0580') {
    const page = section ? section.notePage : 1
    const pdf = 'ig0580-' + String(chapter.number).padStart(2, '0') + '.pdf'
    const syllabusPage = ig0580SyllabusPages[chapter.number - 1] ?? ig0580SyllabusPages[0]
    return <nav className="foundation-resources" aria-label={t('Study resources', '学习资料')}>
      {page && <a href={import.meta.env.BASE_URL + 'study-notes/' + pdf + '#page=' + page} target="_blank" rel="noopener">
        {t('Study notes (PDF)', '知识点讲义（PDF）')}
      </a>}
      <a href={'https://www.cambridgeinternational.org/Images/662466-2025-2027-syllabus.pdf#page=' + syllabusPage}
        target="_blank" rel="noopener">{t('Official 0580 syllabus', '0580 官方考纲')}</a>
    </nav>
  }
  if (course === 's1') {
    const [page, topic] = s1SyllabusByChapter[chapter.number] ?? [34, '5.1']
    return <nav className="foundation-resources" aria-label={t('Syllabus', '考纲')}>
      <a href={'https://www.cambridgeinternational.org/Images/697427-2026-2027-syllabus.pdf#page=' + page} target="_blank" rel="noopener">
        {t('Official syllabus · §', '官方考纲 · §')}{topic}
      </a>
    </nav>
  }

  const chapterPage = (course === 'p1' ? notesStartByChapter : p3NotesStartByChapter)[chapter.number - 1]
  const sectionPage = course === 'p3' && section ? p3NotesBySection[section.id] : undefined
  const notesPage = sectionPage ?? chapterPage
  const notes = course === 'p1' ? 'p1-chapters-1-9.pdf' : 'p3-chapters-1-11.pdf'
  const homework = course === 'p1' ? homeworkByChapter[chapter.number] : chapter.number === 8 ? 'p3-08-further-calculus.pdf' : undefined
  const label = sectionPage ? t('Section resources', '本节资料') : t('Chapter resources', '本章资料')
  return <nav className="foundation-resources" aria-label={label}>
    <strong>{label}</strong>
    <a href={`${import.meta.env.BASE_URL}study-notes/${notes}${notesPage ? '#page=' + notesPage : ''}`}
      target="_blank" rel="noopener">
      {t('Study notes (PDF)', '知识点讲义（PDF）')}
    </a>
    {homework && <a href={`${import.meta.env.BASE_URL}homework-solutions/${homework}`}
      target="_blank" rel="noopener">
      {t('Homework worked solutions (PDF)', '作业详解（PDF）')}
    </a>}
    {!section && <StudyTools course={course} chapter={chapter.number} t={t} />}
    {course === 'p3' && chapter.number === 9 && <a href="#p3-vectors"><StudyTerms passive>{t('Vector demonstrations', '向量课堂演示')}</StudyTerms></a>}
  </nav>
}

function ProgressSummary({ questions, progress, t }: {
  questions: readonly FoundationQuestion[]
  progress: FoundationProgress
  t: Translate
}) {
  const categories: readonly { completion: Completion; label: string }[] = [
    { completion: 'first', label: t('Independent on first try', '首次独立答对') },
    { completion: 'retry', label: t('Independent after retry', '重试后独立答对') },
    { completion: 'assisted', label: t('Correct with help', '借助帮助后答对') },
    { completion: 'self-check', label: t('Self-checked', '完成自检') },
    { completion: 'legacy', label: t('Method unknown', '作答方式未知') },
  ]
  const counts: Record<Completion, number> = { first: 0, retry: 0, assisted: 0, 'self-check': 0, legacy: 0 }
  for (const question of questions) {
    const completion = progress[question.id]?.completion
    if (completion) counts[completion] += 1
  }
  const completed = Object.values(counts).reduce((total, count) => total + count, 0)

  return <section className="foundation-progress" aria-label={t('Practice progress', '练习进度')}>
    <h2>{t('Practice progress', '练习进度')} <span>{completed}/{questions.length} {t('completed', '已完成')}</span></h2>
    <dl>
      {categories.map(({ completion, label }) => <div key={completion}>
        <dt>{label}</dt><dd>{counts[completion]}</dd>
      </div>)}
    </dl>
  </section>
}

function PracticeReview({ review, questionHref, t }: {
  review: ReturnType<typeof buildPracticeReview>
  questionHref: QuestionHref
  t: Translate
}) {
  if (review.corrections.length === 0 && review.followUps.length === 0) {
    return <p>{t('You have no questions to review. Questions to finish and follow-up practice appear here after you practise.',
      '目前没有待复习的题。练习中尚未订正的错题和待做的巩固题会出现在这里。')}</p>
  }
  const groups = [
    { title: t('Finish corrections', '继续订正'), items: review.corrections },
    { title: t('Practise the same skill', '同知识点巩固'), items: review.followUps },
  ]
  return <div className="foundation-review">
    {groups.filter(group => group.items.length > 0).map(({ title, items }) => <section key={title}>
      <h2>{title}</h2>
      <ul>
        {items.map(item => <li key={item.question.id}>
          {'lesson' in item ? <a className="card" href={p1LessonHref(item.lesson.id, item.question.id, item.chapterNumber)}>
            <strong>{t('Exercise ' + item.exerciseNumber, '第 ' + item.exerciseNumber + ' 题')} · <StudyTerms passive>{t(...item.question.skill)}</StudyTerms></strong>
            <span>{t('Self-study · Chapter ' + item.chapterNumber, '自学 · 第 ' + item.chapterNumber + ' 章')} · <StudyTerms passive>{t(...item.lesson.title)}</StudyTerms></span>
          </a> : <a className="card" href={questionHref(item.chapter, item.section, item.question)}>
            <strong>Q{item.chapter.number}.{item.question.number} · <StudyTerms passive>{t(...item.question.skill)}</StudyTerms></strong>
            <span><StudyTerms passive english={item.chapter.title[0]}>{t(...item.chapter.title)}</StudyTerms> · <StudyTerms passive>{t(...item.section.title)}</StudyTerms></span>
          </a>}
        </li>)}
      </ul>
    </section>)}
  </div>
}

function ChineseReading({ translation, onToggle }: { translation: QuestionTranslation; onToggle?: (open: boolean) => void }) {
  const [open, setOpen] = useState(false)
  const id = useId()
  return <div className="foundation-question-translation" lang="zh-CN">
    <button type="button" aria-expanded={open} aria-controls={id} onClick={() => {
      setOpen(!open)
      onToggle?.(!open)
    }}>{open ? '收起中文题意' : '看中文题意'}</button>
    <div id={id} hidden={!open} className="foundation-question-translation-text">
      {translation.context && <p><MathText value={translation.context} /></p>}
      <p><MathText value={translation.prompt} /></p>
    </div>
  </div>
}

function AnswerForm({ question, answer, vocabulary, record, reviewHref, translation, t, onEvent }: {
  question: FoundationQuestion
  answer: WrittenAnswer
  vocabulary: MathVocabulary
  record?: AttemptRecord
  reviewHref?: string
  translation?: QuestionTranslation
  t: Translate
  onEvent: RecordEvent
}) {
  const [input, setInput] = useState('')
  const [readingChinese, setReadingChinese] = useState(false)
  const isCoordinate = answer.type === 'point' || answer.type === 'vector'
  const dimensions = isCoordinate ? answer.expected.length : 2
  const [fields, setFields] = useState<string[]>(() => Array<string>(answer.type === 'set' ? 1 : dimensions).fill(''))
  const pointPlot = answer.type === 'point' && dimensions === 2 && question.figure?.type === 'statistics-cumulative-frequency'
    && question.figure.editablePoint ? question.figure : undefined
  const plottedX = pointPlot ? parseNumericResponse(fields[0].normalize('NFKC')) : null
  const plottedY = pointPlot ? parseNumericResponse(fields[1].normalize('NFKC')) : null
  const unit = 'unit' in answer ? answer.unit : undefined
  const acceptPercent = answer.type === 'exact' ? answer.acceptPercent : undefined
  const usesFields = answer.type === 'set' || answer.type === 'ordered' || isCoordinate
  const [feedback, setFeedback] = useState<Feedback>('ready')
  const [opened, setOpened] = useState<'hint' | 'solution' | null>(null)
  const [submittedRetryTarget, setSubmittedRetryTarget] = useState<RetryTarget>()
  const hint = answer.type === 'expression'
    ? t(String.raw`Enter an expression in $x$. Type ^ for powers, for example $2x^2-1$.`,
        String.raw`输入关于 $x$ 的表达式。用 ^ 表示乘方，例如 $2x^2-1$。`)
    : answer.type === 'line' ? t(String.raw`Enter an equation for the line, for example $x=7$.`,
      String.raw`输入直线方程，例如 $x=7$。`)
    : answer.type === 'intervals'
      ? t('Use inequalities or interval notation. Join separate ranges with “or” or ∪.',
        '用不等式或区间表示。分开的范围用「或」或 ∪ 连接。')
    : answer.type === 'range'
      ? t(String.raw`Use an inequality or interval notation, for example $x>2$.`, String.raw`用不等式或区间表示，例如 $x>2$。`)
    : acceptPercent ? t('Enter a fraction, decimal or percentage.', '输入分数、小数或百分数。')
    : answer.type === 'exact' ? t('Enter an exact value.', '输入精确值。')
    : unit === 'degree' ? t('Enter the value in degrees.', '以度为单位输入数值。')
    : t(String.raw`Enter a number or a fraction such as $\frac{7}{4}$.`, String.raw`输入数值或分数，例如 $\frac{7}{4}$。`)

  function clearFeedback() {
    setFeedback('ready')
    setOpened(null)
    setSubmittedRetryTarget(undefined)
  }

  function changeInput(value: string) {
    setInput(value)
    clearFeedback()
  }

  function submit(event: FormEvent) {
    event.preventDefault()
    const result = score(answer, input, fields)
    setOpened(null)
    let target: RetryTarget | undefined
    if (result === false && answer.type === 'choice') target = { kind: 'option', index: Number(input) }
    let incomplete = false
    if (result === false && answer.type === 'set') {
      const submitted = fields.filter(value => value.trim()).map(value => stripAnswerUnit(value, unit))
      const matched = submitted.map(value => answer.expected.findIndex(target => gradeExact(value, target) === true))
      incomplete = matched.length < answer.expected.length && matched.every(index => index >= 0) &&
        new Set(matched).size === matched.length
    }
    if (result === false && isCoordinate) {
      const incorrect = coordinateResults(answer, fields).flatMap((correct, index) => correct === false ? [index] : [])
      if (incorrect.length === 1) target = { kind: 'component', index: incorrect[0] }
    }
    setSubmittedRetryTarget(target)
    setFeedback(result === null ? 'missing' : result ? 'correct' : incomplete ? 'incomplete' : 'retry')
    if (result !== null) onEvent(result ? 'correct' : 'incorrect', target)
  }

  function toggleHelp(kind: 'hint' | 'solution') {
    if (opened === kind) setOpened(null)
    else {
      setOpened(kind)
      onEvent(kind)
    }
  }

  const workedLines = t(...question.solution).split('\n')
  const comparisonDiagram = question.solutionFigure?.type === 'modulus-comparison'
    && Boolean(question.solutionFigure.solution)
  const solutionDiagram = question.solutionFigure && <PracticeFigure figure={question.solutionFigure} t={t} />
  const solution = <>
    <div className={workedLines.length > 1 ? 'foundation-worked-lines' : undefined}>
      {workedLines.map((line, index) => <Fragment key={line}>
        {comparisonDiagram && index === workedLines.length - 1 && solutionDiagram}
        <p><MathText value={line} component={vocabulary} translate /></p>
      </Fragment>)}
    </div>
    {question.signGraph && <SignGraph graph={question.signGraph} t={t} />}
    {!comparisonDiagram && solutionDiagram}
  </>
  const target = submittedRetryTarget ?? record?.retryTarget
  const targetedHint = target?.kind === 'option' ? question.optionRetry?.[target.index]
    : target?.kind === 'component' ? question.componentRetry?.[target.index]
    : undefined
  const retryLabel = targetedHint ?? question.retry
  const showActions = Boolean(record?.attempts || record?.completion) && feedback !== 'correct'
  const canShowHint = !record?.completion || feedback === 'retry' || feedback === 'incomplete'

  return <>
    <form onSubmit={submit}>
      <fieldset>
        <legend><MathText value={question.prompt} component={vocabulary} translate /></legend>
        {translation && <ChineseReading translation={translation} onToggle={setReadingChinese} />}
        {pointPlot ? <>
          <p className="foundation-entry-help"><StudyTerms>{t('Tap a grid intersection or enter both coordinates, then check your answer.',
            '点击一个网格交点，或输入两个坐标，再检查答案。')}</StudyTerms></p>
          <StatisticsPlot figure={pointPlot} t={t} pointEntry={{
            value: plottedX === null || plottedY === null ? undefined : [plottedX, plottedY],
            onPick: coordinates => { setFields(coordinates.map(String)); clearFeedback() },
          }} />
        </> : question.figure && <PracticeFigure figure={question.figure} t={t} />}
        {answer.type === 'choice' ? <div className="foundation-choices">
          {answer.options.map((option, index) => {
            const translatedOption = readingChinese ? translation?.options?.[index] : undefined
            return <label key={option}>
              <input type="radio" name={question.id} checked={input === String(index)} onChange={() => changeInput(String(index))} />
              <span className="foundation-choice-text"><MathText value={option} component={vocabulary} translate />
                {translatedOption && <span className="foundation-choice-translation" lang="zh-CN">
                  <MathText value={translatedOption} />
                </span>}
              </span>
            </label>
          })}
        </div> : usesFields ? <>
          {answer.type === 'set' && <p className="foundation-entry-help">{t(
            'Enter one value per box, in any order. Add a box for each further value.',
            '每栏填写一个值，顺序不限。还有解时可添加输入框。',
          )}</p>}
          <div className={'foundation-point-entry' + (answer.type === 'vector' ? ' foundation-vector-entry'
            : dimensions === 3 ? ' foundation-point-entry-three' : '')}>
            {fields.map((value, index) => {
              const axis = ['x', 'y', 'z'][index]
              const label = answer.type === 'set' ? t('Value ' + (index + 1), '第 ' + (index + 1) + ' 个值')
                : answer.type === 'ordered' ? t(...answer.labels[index])
                : pointPlot ? [t('Horizontal coordinate', '横坐标'), t('Cumulative frequency', '累计频数')][index]
                : answer.type === 'vector' && dimensions === 2
                  ? [t('Horizontal component', '水平分量'), t('Vertical component', '竖直分量')][index]
                : answer.type === 'vector' ? t(`${axis}-component`, `${axis} 分量`)
                : t(`${axis}-coordinate`, `${axis} 坐标`)
              return <div key={index} className="foundation-value-field">
                <AnswerInput label={label} value={value} t={t} maxLength={80} unit={unit}
                  exact={answer.type === 'set' || answer.type === 'ordered'} change={next => {
                    setFields(fields.map((old, i) => i === index ? next : old))
                    clearFeedback()
                  }} />
                {answer.type === 'set' && index > 0 && <button type="button" className="foundation-remove-value"
                  aria-label={t('Remove value ' + (index + 1), '移除第 ' + (index + 1) + ' 个值')}
                  onClick={() => { setFields(fields.filter((_, i) => i !== index)); clearFeedback() }}>
                  {t('Remove', '移除')}
                </button>}
              </div>
            })}
          </div>
          {answer.type === 'set' && fields.length < 12 && <button type="button" className="foundation-add-value"
            onClick={() => { setFields([...fields, '']); clearFeedback() }}>{t('Add a value', '添加一个值')}</button>}
        </> : <AnswerInput label={hint} value={input} t={t} maxLength={160} unit={unit}
          exact={answer.type === 'exact'} algebraic={answer.type === 'expression' || answer.type === 'line'}
          acceptPercent={acceptPercent} change={changeInput} />}
      </fieldset>
      <div className="actions foundation-answer-actions">
        <button className="button" type="submit">{t('Check answer', '检查答案')}</button>
      </div>
    </form>
    <div aria-live="polite">
      {feedback === 'missing' && <p className="feedback retry">{answer.type === 'choice'
        ? t('Choose one answer.', '请选择一个答案。')
        : t('Enter an answer using the format shown.', '请按提示的格式输入答案。')}</p>}
      {feedback === 'retry' && <p className="feedback retry">{t('Try again.', '再试一次。')}</p>}
      {feedback === 'incomplete' && <p className="feedback retry">
        {t('The values entered are correct, but the answer is incomplete.', '已填的值正确，请检查是否漏解。')}
      </p>}
      {reviewHref && (feedback === 'retry' || feedback === 'incomplete') &&
        <a className="foundation-feedback-link" href={reviewHref}>
          <StudyTerms passive>{t('Review graph transformations', '复习图像变换')}</StudyTerms> →
        </a>}
      {feedback === 'correct' && <div className="feedback">
        <strong>{t('Correct', '回答正确')}</strong>
        {solution}
      </div>}
    </div>
    {showActions && <div className="foundation-solution">
      <div className="actions foundation-help-actions">
        {canShowHint && <button type="button" aria-expanded={opened === 'hint'} onClick={() => toggleHelp('hint')}>
          {t('Show hint', '看提示')}
        </button>}
        <button type="button" aria-expanded={opened === 'solution'} onClick={() => toggleHelp('solution')}>
          {t('Worked solution', '完整解析')}
        </button>
      </div>
      {opened === 'hint' && <p className="feedback"><MathText value={t(...retryLabel)} component={vocabulary} translate /></p>}
      {opened === 'solution' && <div className="feedback">{solution}</div>}
    </div>}
  </>
}

function QuestionCard({ question, chapter, course, record, reviewHref, lessonIndex, translation, t, onEvent }: {
  question: FoundationQuestion
  chapter: FoundationChapter
  course: FoundationCourse
  record?: AttemptRecord
  reviewHref?: string
  lessonIndex?: number
  translation?: QuestionTranslation
  t: Translate
  onEvent: RecordEvent
}) {
  const answerType = question.answer.type === 'choice' ? t('Single choice', '单选题')
    : question.answer.type === 'sketch' || question.answer.type === 'trig-sketch'
      ? t('Sketch', '草绘')
      : question.figure?.type === 'statistics-cumulative-frequency' && question.figure.editablePoint
        ? t('Plot a point', '作图标点') : t('Written answer', '独立作答')
  const graphHref = (record?.completion || record?.solutionSeen) ? practiceGraphHref(question.id) : undefined
  const vocabulary = course === 'p1' && chapter.number === 5 ? 'p1-trig' : course
  return <article className="card question foundation-question">
    <p className="foundation-question-number">{lessonIndex === undefined ? 'Q' + chapter.number + '.' + question.number
      : t('Exercise ' + (lessonIndex + 1), '第 ' + (lessonIndex + 1) + ' 题')} · {answerType} · {question.marks} {
      t(question.marks === 1 ? 'mark' : 'marks', '分')}</p>
    <h2><StudyTerms>{t(...question.skill)}</StudyTerms></h2>
    {record?.completion && <p className="foundation-completion" role="status">{completionLabel(record.completion, t)}</p>}
    {question.context && <p><MathText value={question.context} component={vocabulary} translate /></p>}
    {question.answer.type === 'sketch' || question.answer.type === 'trig-sketch' ? <>
      <p className="foundation-sketch-prompt"><MathText value={question.prompt} component={vocabulary} translate /></p>
      {translation && <ChineseReading translation={translation} />}
      <SketchQuestion graph={question.answer.graph} t={t} onComplete={() => onEvent('self-check')}
        solution={<MathText value={t(...question.solution)} component={vocabulary} translate />} />
    </> : <AnswerForm question={question} answer={question.answer} vocabulary={vocabulary} record={record}
      reviewHref={reviewHref} translation={translation} t={t} onEvent={onEvent} />}
    {graphHref && <a className="foundation-feedback-link" href={graphHref}>
      {t('View on the graph', '在图上验证')} →
    </a>}
  </article>
}

const emptyLearningGroups: readonly P1LearningGroup[] = []

export function FoundationPractice({ course, chapters, checks = [], learningGroups = emptyLearningGroups,
  questionTranslations, route, t }: FoundationRouteProps & {
  course: FoundationCourse
  chapters: readonly FoundationChapter[]
  checks?: readonly FoundationCheck[]
  learningGroups?: readonly P1LearningGroup[]
  questionTranslations?: Readonly<Record<string, QuestionTranslation>>
}) {
  const questionsById = useMemo(() => new Map(chapters.flatMap(chapter => chapter.sections
    .flatMap(section => section.questions.map(question => [question.id, question] as const)))), [chapters])
  const knownQuestions = useMemo(() => {
    const ids = new Set(questionsById.keys())
    for (const group of learningGroups) for (const lesson of group.lessons) for (const task of lesson.practice) {
      if (typeof task !== 'string') ids.add(task.id)
    }
    return ids
  }, [questionsById, learningGroups])
  const [progress, setProgress] = useState(() => readProgress(course, knownQuestions))
  const learning = course === 'p1' && isP1LearningRoute(route)
  const directoryHref = '#foundation/' + course
  const practiceReviewHref = directoryHref + '/review'
  const courseName = course === 'ig0580' ? 'IGCSE 0580' : course.toUpperCase()
  const practiceTitle = course === 'ig0580' ? t('IGCSE 0580 Extended Practice', 'IGCSE 0580 Extended 基础练习')
    : t(courseName + ' Foundation Practice', courseName + ' 基础练习')
  const chapterHref = (chapter: FoundationChapter) => directoryHref + '/' + chapter.number
  const questionHref = (chapter: FoundationChapter, section: FoundationSection, question: FoundationQuestion) =>
    chapterHref(chapter) + '/' + section.id + '/' + question.id
  const [, , chapterNumber, sectionId, requestedQuestion, extra] = route.split('/')
  const checkDirectory = course === 'p1' && chapterNumber === 'checks' && !sectionId && !requestedQuestion
  const reviewDirectory = chapterNumber === 'review' && !sectionId && !requestedQuestion
  const questionId = course === 'p1' ? movedQuestions[requestedQuestion] ?? requestedQuestion : requestedQuestion
  const chapter = chapters.find(item => String(item.number) === chapterNumber)
  const section = chapter?.sections.find(item => questionId && item.questions.some(candidate => candidate.id === questionId))
    ?? chapter?.sections.find(item => item.id === sectionId)
  const question = questionId ? section?.questions.find(item => item.id === questionId) : section?.questions[0]
  const unavailable = Boolean((chapterNumber && !chapter && !checkDirectory && !reviewDirectory) ||
    (sectionId && !section) || (questionId && !question) || extra)
  const currentHref = chapter && section && question ? questionHref(chapter, section, question) : undefined

  useEffect(() => {
    if (chapter && section && question && currentHref && !unavailable && !learning) {
      rememberFoundationQuestion({
        href: currentHref, chapter: chapter.title, section: section.title, question: question.skill,
      }, course)
    }
  }, [chapter, course, currentHref, learning, section, question, unavailable])

  function updateProgress(id: string, event: PracticeEvent, retryTarget?: RetryTarget) {
    const next = { ...progress, ...readProgress(course, knownQuestions) }
    next[id] = advanceProgress(next[id], event, retryTarget)
    setProgress(next)
    try { localStorage.setItem(storageKeys[course], JSON.stringify(next)) } catch { /* Session progress still works. */ }
  }

  if (learning && !chapterNumber) {
    return <P1StudyHome chapters={chapters} groups={learningGroups} progress={progress} t={t} practiceReviewHref={practiceReviewHref} />
  }
  if (learning && chapter) {
    return <P1Learning chapter={chapter} groups={learningGroups.filter(group => group.chapter === chapter.number)}
      lessonId={extra !== undefined || sectionId === '' ? 'invalid' : sectionId}
      exerciseId={requestedQuestion} practiceReviewHref={practiceReviewHref}
      questions={questionsById} progress={progress} t={t}
      markExampleHelp={task => updateProgress(task.id, 'hint')}
      renderQuestion={(task, index) => <QuestionCard key={task.id} question={task} chapter={chapter} course={course}
        record={progress[task.id]} lessonIndex={index} translation={questionTranslations?.[task.id]} t={t}
        onEvent={(event, retryTarget) => updateProgress(task.id, event, retryTarget)} />} />
  }

  if (unavailable) {
    return <><h1 className="practice-title">{t('Practice unavailable', '该练习无法访问')}</h1>
      <a href={directoryHref}>{t(`Back to ${courseName} foundation practice`, `返回 ${courseName} 基础练习`)}</a></>
  }

  const position = question && section ? section.questions.indexOf(question) : -1
  const previousQuestion = position > 0 ? section?.questions[position - 1] : undefined
  const nextQuestion = position >= 0 ? section?.questions[position + 1] : undefined
  const record = question ? progress[question.id] : undefined
  const followUp = question?.followUpId && (record?.completion || record?.solutionSeen)
    ? section?.questions.find(item => item.id === question.followUpId)
    : undefined
  const originalQuestion = question ? section?.questions.find(item => item.followUpId === question.id) : undefined
  const followUpCompletion = followUp ? progress[followUp.id]?.completion : undefined
  const review = reviewDirectory || !chapterNumber ? buildPracticeReview(chapters, progress, learningGroups) : undefined
  const lastCourseQuestion = (course === 'ig0580' || course === 's1') && !chapterNumber ? readLastFoundationQuestion(course) : null
  const inCheck = section?.id === foundationCheckId
  return <div className="foundation-practice">
    <div className="practice-heading">
      <a href="#academy">{t('Academy', '课程中心')}</a>
      {(chapter || checkDirectory || reviewDirectory) && <> / <a href={directoryHref}>{practiceTitle}</a></>}
      {chapter && section && <> / <a href={chapterHref(chapter)}>{t('Chapter ', '第 ')}{chapter.number}{t('', ' 章')}</a></>}
      {inCheck && <> / <a href={checkDirectoryHref}>{t('All foundation checks', '各章基础小测')}</a></>}
      <h1 className="practice-title">{chapter && !section
        ? <>{t(`Chapter ${chapter.number} · `, `第 ${chapter.number} 章 · `)}
          <StudyTerms english={chapter.title[0]}>{t(...chapter.title)}</StudyTerms></>
        : <StudyTerms>{chapter && section ? t(...section.title)
        : checkDirectory ? t('P1 Foundation Checks', 'P1 基础小测')
        : reviewDirectory ? t(`${courseName} Review`, `${courseName} 复习清单`)
        : practiceTitle}</StudyTerms>}</h1>
      {chapter && section && !inCheck && <div className="study-links">
        <StudyTools course={course} chapter={chapter.number} t={t} />
      </div>}
      {checkDirectory && <p>{t('Two single-choice questions and one written answer per chapter.',
        '每章两道单选和一道独立作答题。')}</p>}
      {!chapterNumber && <div className="actions">
        {lastCourseQuestion && <a className="button" href={lastCourseQuestion.href}>
          {t('Continue ' + courseName + ' practice', '继续上次的 ' + courseName + ' 练习')} →
        </a>}
        {review && <a className={lastCourseQuestion ? undefined : 'button'} href={practiceReviewHref}>
          {t('Review my practice', '我的复习清单')} · {review.corrections.length + review.followUps.length}
        </a>}
        {course === 'p1' && <a href={checkDirectoryHref} className="foundation-check-entry">
          {t('Try the foundation checks', '试做各章基础小测')} →
        </a>}
        {course === 'p1' && <a href="#foundation/p3">{t('P3 Foundation Practice', 'P3 基础练习')}</a>}
        {course === 'p3' && <a href="#p3">{t('P3 course page', 'P3 课程页')}</a>}
        {(course === 'p1' || course === 'p3') && <>
          <a href="#m1">{t('M1 Practice', 'M1 练习')}</a>
          <a href="#foundation/s1">{t('S1 Foundation Practice', 'S1 基础练习')}</a>
        </>}
      </div>}
    </div>
    {reviewDirectory && review && <PracticeReview review={review} questionHref={questionHref} t={t} />}
    {course === 'p1' && (!chapterNumber || (chapter && !section)) &&
      <p className="actions"><a href={chapter ? p1ChapterHref(chapter.number) : p1StudyHome}>
        {chapter ? t('Learn this chapter by skill', '按知识点自学本章') : t('P1 self-study · Chapters 1–9', 'P1 自学 · 第 1–9 章')} →</a></p>}
    {chapter && !section && <ChapterResources chapter={chapter} course={course} t={t} />}
    {chapter && <ProgressSummary questions={section?.questions ?? chapter.sections.flatMap(item => item.questions)}
      progress={progress} t={t} />}
    {!chapterNumber && <div className="cards foundation-directory">
      {chapters.map(item => {
        const all = item.sections.flatMap(topic => topic.questions)
        return <a className="card" key={item.number} href={chapterHref(item)}>
          <h2>{t('Chapter ' + item.number, '第 ' + item.number + ' 章')} · <StudyTerms passive english={item.title[0]}>{t(...item.title)}</StudyTerms></h2>
          <p>{all.filter(q => progress[q.id]?.completion).length}/{all.length} {t('completed', '已完成')}</p>
        </a>
      })}
    </div>}
    {checkDirectory && <div className="cards foundation-directory">
      {checks.flatMap(sample => {
        const item = chapters.find(chapter => chapter.number === sample.chapter)
        const check = item?.sections.find(part => part.id === foundationCheckId)
        if (!item || !check) return []
        const completed = check.questions.filter(q => progress[q.id]?.completion).length
        const next = check.questions.find(q => !progress[q.id]?.completion) ?? check.questions[0]
        return <a className="card" key={item.number} href={questionHref(item, check, next)}>
          <h2>{t('Chapter ' + item.number, '第 ' + item.number + ' 章')} · <StudyTerms passive english={item.title[0]}>{t(...item.title)}</StudyTerms></h2>
          <p><StudyTerms passive>{t(...sample.title)}</StudyTerms></p>
          <p>{completed}/{check.questions.length} {t('completed', '已完成')}</p>
        </a>
      })}
    </div>}
    {chapter && !section && <div className="cards foundation-directory">
      {(course === 'ig0580'
        ? chapter.sections.toSorted((a, b) => (a.notePage ?? Infinity) - (b.notePage ?? Infinity))
        : chapter.sections).map(item => {
        const first = item.questions.find(q => !progress[q.id]?.completion) ?? item.questions[0]
        const choices = item.questions.filter(q => q.answer.type === 'choice').length
        const written = item.questions.length - choices
        return <a className="card" href={questionHref(chapter, item, first)} key={item.id}>
          <h2><StudyTerms passive>{t(...item.title)}</StudyTerms></h2>
          <p>{t(
            choices + ' single-choice · ' + written + (written === 1 ? ' independent task' : ' independent tasks'),
            choices + ' 道单选 · ' + written + ' 道独立作答',
          )}</p>
          <p>{item.questions.filter(q => progress[q.id]?.completion).length}/{item.questions.length} {t('completed', '已完成')}</p>
        </a>
      })}
    </div>}
    {chapter && section && question && <div className="foundation-layout">
      <aside className="card foundation-skills">
        <h2>{t('Skills in this section', '本节知识点')}</h2>
        <ul>
          {section.questions.map(item => <li key={item.id}>
            <a href={questionHref(chapter, section, item)} aria-current={item.id === question.id ? 'step' : undefined}>
              <span>Q{chapter.number}.{item.number} · <StudyTerms passive>{t(...item.skill)}</StudyTerms></span>
              {progress[item.id]?.completion && <span aria-label={completionLabel(progress[item.id].completion!, t)}>✓</span>}
            </a>
          </li>)}
        </ul>
      </aside>
      <div className="foundation-work">
        <QuestionCard key={question.id} question={question} chapter={chapter} course={course} record={record} t={t}
          translation={questionTranslations?.[question.id]}
          reviewHref={chapter.number === 2 && inCheck ? functionsTransformationsHref : undefined}
          onEvent={(event, retryTarget) => updateProgress(question.id, event, retryTarget)} />
        {course === 'p3' && chapter.number === 9 && (record?.completion || record?.solutionSeen) &&
          <VectorExample section={section.id} t={t} />}
        {followUp && <div className="foundation-followup">
          <p><StudyTerms>{followUpCompletion ? completionLabel(followUpCompletion, t) : t(...followUp.skill)}</StudyTerms></p>
          <a className="button" href={questionHref(chapter, section, followUp)}>
            {followUpCompletion ? t('Review the follow-up', '回看巩固题') : t('Try a similar question', '再练一道同知识点题')} →
          </a>
        </div>}
        <div className="foundation-page-actions">
          {originalQuestion && <a href={questionHref(chapter, section, originalQuestion)}>{t('← Back to the original question', '← 返回原题')}</a>}
          {previousQuestion && previousQuestion !== originalQuestion &&
            <a href={questionHref(chapter, section, previousQuestion)}>{t('← Previous question', '← 上一题')}</a>}
          {nextQuestion
            ? nextQuestion !== followUp && <a href={questionHref(chapter, section, nextQuestion)}>{t('Next question →', '下一题 →')}</a>
            : inCheck ? <a href={checkDirectoryHref}>{t('Back to foundation checks', '返回基础小测')}</a>
            : <a href={chapterHref(chapter)}>{t('Back to sections', '返回小节目录')}</a>}
          <a href={practiceReviewHref}>{t('Review my practice', '我的复习清单')}</a>
        </div>
        <ChapterResources chapter={chapter} section={section} course={course} t={t} />
      </div>
    </div>}
  </div>
}
