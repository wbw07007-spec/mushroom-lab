import { Fragment, useEffect, useRef, useState, type ReactNode } from 'react'
import { MathText } from '../MathText'
import { StudyTerms } from '../StudyTerms'
import { lessonGraphHref } from '../function-lab/practice-graphs'
import { GraphLink } from '../StudyTools'
import { FunctionRevisionNotes } from '../FunctionRevisionNotes'
import { PracticeFigure } from './PracticeFigure'
import type { P1LearningGroup, P1Lesson } from './p1-learning-types'
import { p1ChapterHref, p1LessonHref, p1StudyHome } from './p1-learning-routes'
import { foundationCheckId } from './learning-navigation'
import type { FoundationProgress } from './practice-progress'
import type { FoundationChapter, FoundationQuestion } from './types'
import './p1-learning.css'

type Translate = (en: string, zh: string) => string
type LearningProps = {
  chapter: FoundationChapter
  groups: readonly P1LearningGroup[]
  lessonId?: string
  exerciseId?: string
  practiceReviewHref: string
  questions: ReadonlyMap<string, FoundationQuestion>
  progress: FoundationProgress
  renderQuestion: (question: FoundationQuestion, index: number) => ReactNode
  markExampleHelp: (question: FoundationQuestion) => void
  t: Translate
}

const lastChapterKey = 'mushroom:p1-learn:chapter:v1'
function lastLessonKey(number: number) {
  return 'mushroom:p1-learn:' + (number === 1 ? 'quadratics' : number) + ':last:v1'
}

function readLast(key: string) {
  try { return localStorage.getItem(key) } catch { return null }
}

function practiceId(task: P1Lesson['practice'][number]) {
  return typeof task === 'string' ? task : task.id
}

function revealSection(heading: HTMLHeadingElement | null) {
  heading?.focus({ preventScroll: true })
  heading?.scrollIntoView({ block: 'start' })
}

function lessonProgress(groups: readonly P1LearningGroup[], number: number, progress: FoundationProgress) {
  const lessons = groups.flatMap(group => group.lessons)
  const finished = (item: P1Lesson) => item.practice.every(task => progress[practiceId(task)]?.completion)
  const lastId = readLast(lastLessonKey(number))
  const last = lessons.findIndex(item => item.id === lastId)
  const resume = lessons.find((item, index) => index >= last && !finished(item)) ?? lessons.find(item => !finished(item))
  return { lessons, finished, lastId, resume, completed: lessons.filter(finished).length }
}

export function P1StudyHome({ chapters, groups, progress, practiceReviewHref, t }:
  Pick<LearningProps, 'groups' | 'progress' | 'practiceReviewHref' | 't'> & { chapters: readonly FoundationChapter[] }) {
  const course = chapters.map(chapter => {
    const topics = groups.filter(item => item.chapter === chapter.number)
    return { ...chapter, ...lessonProgress(topics, chapter.number, progress) }
  })
  const last = Number(readLast(lastChapterKey) ?? 1)
  const current = course.find(item => item.number === last && item.resume) ?? course.find(item => item.resume)
  const remaining = Object.values(progress).filter(record => !record.completion && record.attempts > 0).length
  return <div className="foundation-practice p1-learning">
    <div className="practice-heading">
      <a href="#academy">{t('Academy', '课程中心')}</a> / Pure Mathematics 1
      <h1 className="practice-title">{t('P1 self-study', 'P1 自学')}</h1>
    </div>
    <section className="p1-course-start">
      <div>
        <p>{t('Study a worked example, then try the skill on your own.', '先看例题，再独立练习同一个知识点。')}</p>
        {current?.resume && <h2>{t('Chapter ', '第 ')}{current.number}{t(' · ', ' 章 · ')}<StudyTerms>{t(...current.resume.title)}</StudyTerms></h2>}
        {!current && <h2>{t('You’ve completed every lesson.', '已完成全部知识点练习。')}</h2>}
      </div>
      {current?.resume && <a className="button" href={p1LessonHref(current.resume.id, undefined, current.number)}>
        {current.lastId || current.completed ? t('Continue learning', '继续学习') : t('Start learning', '开始学习')} →
      </a>}
    </section>
    <div className="p1-course-chapters">
      {course.map(({ number, title, lessons, completed }) => {
        const questions = lessons.reduce((total, lesson) => total + lesson.practice.length, 0)
        return <a className="card" key={number} href={p1ChapterHref(number)}>
          <span className="eyebrow">{t('Chapter ' + number, '第 ' + number + ' 章')} <span aria-hidden="true">→</span></span>
          <h2><StudyTerms passive english={title[0]}>{t(...title)}</StudyTerms></h2>
          <progress aria-label={title[0]} value={completed} max={lessons.length} />
          <span className="p1-learning-stat">{t(completed + ' of ' + lessons.length + ' skills · ' + questions + ' exercises',
            '已练 ' + completed + ' / ' + lessons.length + ' 个知识点 · ' + questions + ' 题')}</span>
        </a>
      })}
    </div>
    <div className="actions p1-learning-resources">
      <a href={practiceReviewHref}>{remaining ? t('Finish corrections', '继续订正') + ' · ' + remaining : t('Review my practice', '我的复习清单')}</a>
      <a href="#foundation/p1/checks">{t('Chapter checks', '各章基础小测')}</a>
      <a href="#foundation/p1">{t('P1 practice bank', 'P1 基础题库')}</a>
    </div>
  </div>
}

export function P1Learning({ chapter, groups, lessonId, exerciseId, practiceReviewHref, questions, progress, renderQuestion, markExampleHelp, t }: LearningProps) {
  const { number, title } = chapter
  const { lessons, finished, lastId, resume, completed } = lessonProgress(groups, number, progress)
  const chapterHeading = (link = false) => <>{t('Chapter ' + number + ' · ', '第 ' + number + ' 章 · ')}
    <StudyTerms passive={link} english={title[0]}>{t(...title)}</StudyTerms></>
  const directory = p1ChapterHref(number)
  const check = chapter.sections.find(section => section.id === foundationCheckId)
  const nextCheck = check?.questions.find(q => !progress[q.id]?.completion) ?? check?.questions[0]
  const index = lessons.findIndex(item => item.id === lessonId)
  const exercises = lessons[index]?.practice.map(task => typeof task === 'string' ? questions.get(task) : task)
    .filter(task => task !== undefined) ?? []
  const initialIndex = exerciseId === undefined ? undefined : exercises.findIndex(task => task.id === exerciseId)
  const lesson = initialIndex === -1 ? undefined : lessons[index]

  useEffect(() => {
    if (!lesson) return
    try {
      localStorage.setItem(lastLessonKey(number), lesson.id)
      localStorage.setItem(lastChapterKey, String(number))
    } catch { /* The lesson remains available. */ }
  }, [lesson, number])

  return <div className="foundation-practice p1-learning">
    <div className="practice-heading p1-learning-heading">
      <a href="#academy">{t('Academy', '课程中心')}</a> / <a href={p1StudyHome}>{t('P1 self-study', 'P1 自学')}</a>
      {lesson && <> / <a href={directory}>{chapterHeading(true)}</a></>}
      <h1 className="practice-title">{lesson ? <StudyTerms>{t(...lesson.title)}</StudyTerms> : chapterHeading()}</h1>
    </div>
    {lesson ? <Lesson key={exerciseId ?? lesson.id} chapter={chapter} lesson={lesson} index={index} lessons={lessons}
      exercises={exercises} initialIndex={initialIndex} practiceReviewHref={practiceReviewHref}
      progress={progress} renderQuestion={renderQuestion} markExampleHelp={markExampleHelp} t={t} />
      : lessonId ? <p>{t('This lesson is unavailable.', '未找到这个知识点。')} <a href={directory}>
        {t('Choose a lesson', '选择知识点')}</a></p> : <>
        <section className="p1-learning-overview" aria-label={t('Self-study progress', '自学进度')}>
          <div>
            <p>{t('Work through the topics in order, or choose the skill you need.', '可以按讲义顺序学习，也可以直接选择要补的知识点。')}</p>
            <progress aria-label={t('Lessons practised', '已完成配套练习的知识点')} value={completed} max={lessons.length} />
            <p className="p1-learning-stat">{t(completed + ' of ' + lessons.length + ' lessons practised',
              lessons.length + ' 个知识点，已完成 ' + completed + ' 节练习')}</p>
          </div>
          {resume && <a className="button" href={p1LessonHref(resume.id, undefined, number)}>
            {t(lastId || completed ? 'Continue self-study' : 'Start self-study', lastId || completed ? '继续自学' : '开始自学')} →
          </a>}
          {!resume && nextCheck && <a className="button" href={'#foundation/p1/' + number + '/' + foundationCheckId + '/' + nextCheck.id}>
            {t('Try the chapter check', '试做本章小测')} →
          </a>}
        </section>
        {number === 2 && <FunctionRevisionNotes t={t} />}
        <div className="p1-learning-directory">
          {groups.map(group => <section className="card p1-learning-group" key={group.title[0]}>
            <h2><StudyTerms>{t(...group.title)}</StudyTerms></h2>
            <ol>
              {group.lessons.map(item => <li key={item.id}>
                <a href={p1LessonHref(item.id, undefined, number)}>
                  <span><StudyTerms passive>{t(...item.title)}</StudyTerms></span>
                  {finished(item) ? <span className="p1-learning-tick" aria-label={t('Practice complete', '练习已完成')}>✓</span>
                    : <small className="p1-learning-tick">{item.practice.filter(task => progress[practiceId(task)]?.completion).length} / {item.practice.length}</small>}
                </a>
              </li>)}
            </ol>
          </section>)}
        </div>
        <p className="actions p1-learning-resources"><a href={'#foundation/p1/' + number}>{t('Chapter practice', '本章题库')}</a>
          <a href={practiceReviewHref}>{t('Review my practice', '我的复习清单')}</a>
          <GraphLink t={t} />
          <a href={import.meta.env.BASE_URL + 'study-notes/p1-chapters-1-9.pdf#page=' + lessons[0].notePage} target="_blank" rel="noopener">
            {t('Chapter notes (PDF)', '本章讲义（PDF）')}</a></p>
      </>}
  </div>
}

function Lesson({ chapter, lesson, lessons, index, exercises, initialIndex, practiceReviewHref, progress, renderQuestion, markExampleHelp, t }: {
  lesson: P1Lesson
  lessons: readonly P1Lesson[]
  index: number
  exercises: readonly FoundationQuestion[]
  initialIndex?: number
} & Pick<LearningProps, 'chapter' | 'practiceReviewHref' | 'progress' | 'renderQuestion' | 'markExampleHelp' | 't'>) {
  const [started, setStarted] = useState(initialIndex !== undefined)
  const [active, setActive] = useState(() => initialIndex ?? Math.max(0, exercises.findIndex(question => !progress[question.id]?.completion)))
  const [diagramShown, setDiagramShown] = useState(false)
  const [focusPractice, setFocusPractice] = useState(initialIndex !== undefined)
  const exampleHeading = useRef<HTMLHeadingElement>(null)
  const practiceHeading = useRef<HTMLHeadingElement>(null)
  const { example } = lesson
  const vocabulary = chapter.number === 5 ? 'p1-trig' : 'p1'
  const diagram = example.diagram
  const needsPrediction = Boolean(diagram?.prediction && !diagramShown)
  const graphHref = !needsPrediction && lessonGraphHref(lesson.id)
  const steps = needsPrediction ? example.steps.slice(0, diagram?.afterStep) : example.steps
  const current = exercises[active]
  const completed = exercises.filter(question => progress[question.id]?.completion).length
  const next = lessons[index + 1]
  const previous = lessons[index - 1]

  useEffect(() => {
    if (focusPractice) {
      revealSection(practiceHeading.current)
      setFocusPractice(false)
    }
  }, [focusPractice])

  function startPractice() {
    setStarted(true)
    setFocusPractice(true)
  }

  function chooseExercise(position: number) {
    if (initialIndex === undefined) {
      setActive(position)
      setFocusPractice(true)
    } else window.location.hash = p1LessonHref(lesson.id, exercises[position].id, chapter.number)
  }

  function revisitExample() {
    if (!current) return
    markExampleHelp(current)
    revealSection(exampleHeading.current)
  }

  return <div className="p1-lesson">
    <div className="p1-lesson-meta">
      <p>{t('Lesson ' + (index + 1) + ' of ' + lessons.length, '第 ' + (index + 1) + ' 节，共 ' + lessons.length + ' 节')}</p>
      <a href={import.meta.env.BASE_URL + 'study-notes/p1-chapters-1-9.pdf#page=' + lesson.notePage} target="_blank" rel="noopener">
        {t('Open the notes (p. ' + lesson.notePage + ')', '查看讲义（第 ' + lesson.notePage + ' 页）')}
      </a>
    </div>
    <section className="p1-lesson-rule" aria-labelledby="p1-lesson-goal">
      <h2 id="p1-lesson-goal"><MathText value={t(...lesson.objective)} component={vocabulary} translate /></h2>
      <p><MathText value={t(...lesson.rule)} component={vocabulary} translate /></p>
      {t('en', 'zh') === 'zh' && <small className="study-word-help">悬停或点按带虚线的英文术语，可查看中文。</small>}
    </section>
    <section className="card p1-lesson-example" aria-labelledby="p1-lesson-example">
      <h2 id="p1-lesson-example" ref={exampleHeading} tabIndex={-1}>{t('Worked example', '例题')}</h2>
      <p className="p1-lesson-example-prompt"><MathText value={t(...example.prompt)} component={vocabulary} translate /></p>
      <div className="p1-lesson-steps">
        {steps.map(({ math, reason }, step) => <Fragment key={step}>
          <div className="p1-lesson-step">
            <div className="p1-lesson-math"><MathText value={'$' + String.raw`\displaystyle ` + math + '$'} /></div>
            <p><MathText value={t(...reason)} component={vocabulary} translate /></p>
          </div>
          {diagram && step + 1 === diagram.afterStep && <div className="p1-lesson-figure">
            {diagram.prediction && <div className="p1-lesson-predict">
              <p><MathText value={t(...diagram.prediction)} component={vocabulary} translate /></p>
              {!diagramShown && <button type="button" onClick={() => setDiagramShown(true)}>
                <StudyTerms passive>{t('Reveal the graph', '显示图像')}</StudyTerms></button>}
            </div>}
            {!needsPrediction && <PracticeFigure figure={diagram.figure} t={t} />}
          </div>}
        </Fragment>)}
      </div>
      {current && <div className="actions">
        <button type="button" className="button" onClick={startPractice}>
          {started ? t('Return to practice', '返回练习') : completed > 0 ? t('Continue practice', '继续本节练习') :
            t('Start practice', '开始练习')} →
        </button>
        {!started && <span>{t(exercises.length + ' exercises', exercises.length + ' 道题')}</span>}
        {graphHref && <a className="study-tool" href={graphHref} onClick={() => {
          if (started) markExampleHelp(current)
        }}>
          <StudyTerms passive>{t('Explore the example on a graph', '在坐标系中探索例题')}</StudyTerms>
          {started && !progress[current.id]?.completion && t(' · Counts as help', ' · 计为求助')} →
        </a>}
      </div>}
    </section>
    {started && current && <section className="p1-lesson-practice" aria-labelledby="p1-lesson-practice">
      <div className="p1-lesson-practice-heading">
        <h2 id="p1-lesson-practice" ref={practiceHeading} tabIndex={-1}>{t('Practice this skill', '练习这个知识点')}</h2>
        <button type="button" onClick={revisitExample}>{t('Review the example', '回看本节例题')}</button>
      </div>
      <div className="p1-lesson-exercise-bar">
        <span>{t('Exercise ' + (active + 1) + ' of ' + exercises.length, '第 ' + (active + 1) + ' 题，共 ' + exercises.length + ' 题')}</span>
        <div role="group" aria-label={t('Choose an exercise', '选择题号')}>
          {exercises.map((question, position) => <button key={question.id} type="button"
            aria-current={active === position ? 'step' : undefined} onClick={() => chooseExercise(position)}>
            {position + 1}{progress[question.id]?.completion && <span aria-label={t('Complete', '已完成')}> ✓</span>}
          </button>)}
        </div>
      </div>
      {renderQuestion(current, active)}
      {completed === exercises.length && <p className="p1-learning-stat" role="status">
        {t('Lesson practice complete.', '本节练习已完成。')}
      </p>}
      <div className="foundation-page-actions">
        <a href={practiceReviewHref}>{t('Review my practice', '我的复习清单')}</a>
        {progress[current.id]?.completion && completed < exercises.length && <button type="button" className="button"
          onClick={() => chooseExercise(exercises.findIndex(question => !progress[question.id]?.completion))}>
          {t('Next unfinished exercise', '继续下一道未完成的题')} →
        </button>}
      </div>
    </section>}
    <nav className="p1-lesson-nav" aria-label={t('Lesson navigation', '知识点导航')}>
      {previous ? <a href={p1LessonHref(previous.id, undefined, chapter.number)}>← <StudyTerms passive>{t(...previous.title)}</StudyTerms></a>
        : <a href={p1ChapterHref(chapter.number)}>← {t('All chapter lessons', '本章知识点')}</a>}
      {next ? <a href={p1LessonHref(next.id, undefined, chapter.number)}><StudyTerms passive>{t(...next.title)}</StudyTerms> →</a>
        : <a href={p1ChapterHref(chapter.number)}>{t('Back to chapter', '返回本章')} →</a>}
    </nav>
  </div>
}
