import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import katex from 'katex'
import { applyAttempt, completionMethod, readHistory, writeHistory } from './attempt-history'
import type { AttemptEvent, AttemptHistory } from './attempt-history'
import { findM1Chapter, m1Chapters } from './content/m1-practice'
import type { MotionQuestion, MotionSection } from './content/m1-motion-types'
import { grade } from '../grading'
import { MathText } from '../MathText'
import { StudyTerms } from '../StudyTerms'
import { MotionPlot } from './MotionPlot'
import { ForceDiagram } from './ForceDiagram'
import { PlanarForceDiagram } from './PlanarForceDiagram'
import { buildM1Corrections } from './m1-review'
import { m1QuestionHref, m1ReviewRoute } from './m1-routes'
import './motion.css'

type Translate = (en: string, zh: string) => string
type Responses = Partial<Record<number, string | number>>
const reviewHref = '#' + m1ReviewRoute
const lastQuestionKey = 'mushroom:m1:last-question:v1'
const storage = {
  getItem: (key: string) => window.localStorage.getItem(key),
  setItem: (key: string, value: string) => window.localStorage.setItem(key, value),
}
const statusLabels = {
  first: ['Correct independently on first attempt', '首次独立答对'],
  retried: ['Correct independently after a retry', '重试后独立答对'],
  assisted: ['Correct after using help', '借助帮助后答对'],
  legacy: ['Completed · method unknown', '已完成 · 作答方式未知'],
} as const

function MotionText({ value }: { value: string }) {
  return <MathText value={value} component="m1" translate />
}

function getCursor(section: MotionSection) {
  try { return storage.getItem('mushroom:m1:cursor:v1:' + section.id) } catch { return null }
}

function MotionExercise({ question, history, t, mark }: {
  question: MotionQuestion; history: AttemptHistory; t: Translate; mark: (event: AttemptEvent) => void
}) {
  const [responses, setResponses] = useState<Responses>({})
  const [submission, setSubmission] = useState<{ responses: Responses; results: (boolean | null)[] }>()
  const [showHint, setShowHint] = useState(false)
  const [showSolution, setShowSolution] = useState(false)
  const method = completionMethod(history, false)
  const correct = submission?.results.every(result => result === true)
  const invalid = submission?.results.includes(null)
  const showStatus = submission && question.parts.every((_, index) => submission.responses[index] === responses[index])

  function submit(event: FormEvent) {
    event.preventDefault()
    const next = question.parts.map((part, index) => {
      const response = responses[index]
      if (part.choices) return typeof response === 'number' ? response === part.answer : null
      return grade({ type: 'number', correct: part.answer }, typeof response === 'string' ? response : '')
    })
    setSubmission({ responses, results: next })
    if (!next.includes(null)) mark(next.every(Boolean) ? 'correct' : 'incorrect')
  }
  function answer(index: number, value: string | number) {
    setResponses(current => ({ ...current, [index]: value }))
  }

  return <article className="card question motion-question">
    <p className="motion-task-meta"><strong>{method && t(statusLabels[method][0], statusLabels[method][1])}</strong>
      <span>{t('Valid attempts', '有效作答')} {history.attempts}</span></p>
    <div lang="en" className="motion-prompt"><MotionText value={question.prompt} /></div>
    {question.plot && <MotionPlot plot={question.plot} />}
    {question.forceDiagram && <ForceDiagram diagram={question.forceDiagram} caption={t('Force diagram · schematic', '受力示意图')} />}
    {question.planarDiagram && <PlanarForceDiagram diagram={question.planarDiagram} caption={t('Force diagram · schematic', '受力示意图')} />}
    <form onSubmit={submit}>
      {question.parts.map((part, index) => {
        const submitted = submission?.responses[index]
        const wrong = !invalid && submission?.results[index] === false && submitted === responses[index]
        const feedback = (typeof submitted === 'number' ? part.choiceFeedback?.[submitted] : undefined) ?? part.feedback
        return <fieldset key={index} lang="en" className="motion-part">
          <legend>{question.parts.length > 1 && <span className="motion-part-letter">({String.fromCharCode(97 + index)}) </span>}<MotionText value={part.prompt} /></legend>
          {part.choices ? (
            <div className={question.candidates ? 'motion-candidates' : 'motion-choice-list'}>
              {part.choices.map((choice, i) => {
                const id = question.id + '-part-' + index + '-option-' + i
                const graph = question.candidates?.[i]
                return <div className="motion-choice" key={choice}>
                  <div className="motion-choice-label">
                    <input id={id} type="radio" name={question.id + '-part-' + index}
                      aria-labelledby={id+'-label'} checked={responses[index] === i} onChange={() => answer(index, i)} />
                    {graph ? <label htmlFor={id} id={id+'-label'}>{choice}</label>
                      : <span id={id+'-label'} onClick={event => {
                          if (!(event.target as Element).closest('button')) answer(index, i)
                        }}><MotionText value={choice} /></span>}
                  </div>
                  {graph && <label htmlFor={id} className="motion-graph-select"><MotionPlot plot={graph} /></label>}
                </div>
              })}
            </div>
          ) : <label className="motion-number">
            <span lang={t('en', 'zh-CN')}>{question.parts.length > 1 ? t('Answer ', '答案 ') + '(' + String.fromCharCode(97 + index) + ')' : t('Answer', '答案')}</span>
            <input type="text" inputMode="text" autoComplete="off" spellCheck={false}
              value={String(responses[index] ?? '')} onChange={event => answer(index, event.target.value)} />
            {part.unit && <span className="motion-unit">{part.unit}</span>}
          </label>}
          {wrong && <p lang={t('en', 'zh-CN')} className="motion-part-feedback"><MotionText value={t(...feedback)} /></p>}
        </fieldset>
      })}
      <div className="actions motion-actions">
        <button type="submit" className="button">{t('Check answer', '检查答案')}</button>
        <button type="button" aria-expanded={showHint} onClick={() => {
          if (!showHint) mark('hint')
          setShowHint(!showHint)
        }}>{showHint ? t('Hide hint', '收起提示') : t('Give me a hint', '给我一点提示')}</button>
      </div>
    </form>
    {showStatus && <div role="status" className={'feedback' + (correct ? '' : ' retry')}>
      <StudyTerms>{invalid ? t('Complete each part using a number, fraction or the choices shown.', '请完成每个小问，输入数值、分数或选择选项。')
        : correct ? t('Correct.', '答对了。') : t('Try again. Read the feedback beside each part and revise your answer.', '再试一次。参考各小问旁的反馈，自行订正。')}</StudyTerms>
    </div>}
    {showHint && <p className="motion-hint"><MotionText value={t(...question.hint)} /></p>}
    <div className="motion-worked">
      <button type="button" aria-expanded={showSolution} onClick={() => {
        if (!showSolution) mark('solution')
        setShowSolution(!showSolution)
      }}>{t('Worked Solution', '完整解析')}</button>
      {showSolution && <section aria-label={t('Worked solution steps', '逐行解析')}>
        {question.workedForceDiagram && <ForceDiagram diagram={question.workedForceDiagram}
          caption={t('Forces used in the solution', '解析中的受力图')} />}
        {question.workedPlanarDiagram && <PlanarForceDiagram diagram={question.workedPlanarDiagram}
          caption={t('Forces and axes used in the solution', '解析中的受力与坐标轴')} />}
        {question.plot?.kind !== 'line' && question.plot?.analysis && <MotionPlot plot={question.plot} explain
          caption={t(question.plot.analysis.areas ? 'Signed area by region' : 'Gradient triangle',
            question.plot.analysis.areas ? '分区标注带符号面积' : '斜率三角形')} />}
        <ol className="motion-steps">
          {question.steps.map((row, i) => <li key={i} className="motion-step">
            <div className="motion-step-math" tabIndex={0} role="region" aria-label={t('Calculation ', '算式 ') + (i+1)}
              dangerouslySetInnerHTML={{ __html: katex.renderToString(row.math, { displayMode: true, throwOnError: false }) }} />
            <p className="motion-step-reason"><MotionText value={t(row.en, row.zh)} /></p>
          </li>)}
        </ol>
      </section>}
    </div>
  </article>
}

export function MotionPractice({ page, t }: { page: string; t: Translate }) {
  const [route, deepQuestion] = page.split('/')
  const review = page === m1ReviewRoute
  const chapter = findM1Chapter(route) ?? m1Chapters[0]
  const section = chapter.sections.find(item => item.id === route)
  const [histories, setHistories] = useState(() => Object.fromEntries(
    m1Chapters.flatMap(item => item.sections.flatMap(group =>
      group.questions.map(question => [question.id, readHistory(storage, question.id, 'm1')] as const))),
  ))
  const cursor = section && getCursor(section)
  const question = section && (section.questions.find(item => item.id === deepQuestion)
    ?? section.questions.find(item => item.id === cursor)
    ?? section.questions.find(item => !histories[item.id].completed)
    ?? section.questions[0])
  const currentQuestionId = question?.id
  useEffect(() => {
    if (!currentQuestionId) return
    try { storage.setItem(lastQuestionKey, currentQuestionId) } catch { /* The current question remains usable. */ }
  }, [currentQuestionId])

  const corrections = review || route === 'm1' ? buildM1Corrections(histories) : []
  const count = (questions: MotionQuestion[]) => questions.filter(question => histories[question.id].completed).length
  const notes = route === chapter.id+'-notes'
  const ordinal = t(...chapter.ordinal)
  const chapterTitle = t(...chapter.title)
  const chapterName = ordinal + ' · ' + chapterTitle
  const pdf = import.meta.env.BASE_URL + 'study-notes/' + chapter.pdf

  const breadcrumbs = <nav className="motion-breadcrumb" aria-label={t('Practice location', '练习位置')}>
    <a href="#academy">{t('Academy', '课程中心')}</a>
    {route !== 'm1' && <a href="#m1">{t('M1 Practice', 'M1 练习')}</a>}
    {route !== 'm1' && !review && route !== chapter.id && <a href={'#'+chapter.id}>{ordinal}</a>}
  </nav>

  if (route === 'm1') {
    let lastId: string | null = null
    try { lastId = storage.getItem(lastQuestionKey) } catch { /* Chapter links remain available. */ }
    const lastSection = lastId && m1Chapters.flatMap(item => item.sections)
      .find(group => group.questions.some(item => item.id === lastId))
    return <div className="motion-page">
      {breadcrumbs}
      <p className="eyebrow">Cambridge 9709 · Paper 4</p>
      <h1 className="practice-title">{t('M1 Practice', 'M1 练习')}</h1>
      <div className="actions motion-course-actions">
        {lastId && lastSection && <a className="button" href={m1QuestionHref(lastSection.id, lastId)}>
          {t('Continue M1 practice', '继续上次的 M1 练习')} →
        </a>}
        <a className={lastSection ? undefined : 'button'} href={reviewHref}>{t('My review', '我的复习')} · {corrections.length}</a>
      </div>
      {m1Chapters.map(item => {
        const questions = item.sections.flatMap(group => group.questions)
        return <a key={item.id} className="card motion-chapter-card" href={'#'+item.id}>
          <h2>{t(...item.ordinal)} · <StudyTerms passive english={item.title[0]}>{t(...item.title)}</StudyTerms></h2>
          <p>{count(questions)}/{questions.length} {t('completed', '已完成')}</p>
        </a>
      })}
    </div>
  }

  if (review) return <div className="motion-page">
    {breadcrumbs}
    <h1 className="practice-title">{t('My M1 review', '我的 M1 复习')}</h1>
    {corrections.length === 0
      ? <p>{t('You have no questions to correct. Questions you get wrong will appear here until you answer them correctly.',
        '目前没有待订正的题目。答错后，题目会出现在这里，答对后移出清单。')}</p>
      : <>
        <p>{t('Choose a question to finish correcting it.', '选择一道题继续订正。')}</p>
        <ul className="motion-sections">
          {corrections.map(item => <li className="card motion-section-card" key={item.href}>
            <div>
              <span className="muted">{t(...item.chapterOrdinal)} · <StudyTerms english={item.chapterTitle[0]}>{t(...item.chapterTitle)}</StudyTerms></span>
              <h2><a href={item.href}><StudyTerms passive>{t(...item.sectionTitle)}</StudyTerms> · {t('Question ' + item.questionNumber, '第 ' + item.questionNumber + ' 题')}</a></h2>
            </div>
          </li>)}
        </ul>
      </>}
  </div>

  if (!section || !question) return <div className="motion-page">
    {breadcrumbs}
    <h1 className="practice-title"><StudyTerms>{notes ? chapterTitle + t(' · Study Notes', ' · ' + ordinal + '笔记') : chapterName}</StudyTerms></h1>
    <div className="motion-library-links">
      {notes ? <a className="button" href={'#'+chapter.id}>{t('Practise ', '练习')+ordinal}</a>
        : <a className="button" href={'#'+chapter.id+'-notes'}>{t('Read the '+ordinal+' notes', '阅读'+ordinal+'笔记')}</a>}
      <a href={pdf + '#page=' + (chapter.notes[0]?.page ?? 1)}>{t('Open PDF', '打开 PDF')}</a>
    </div>
    <ul className="motion-sections">
      {chapter.notes.map(note => {
        const group = chapter.sections.find(item => item.id === note.sectionId)!
        const items = note.questionId ? group.questions.filter(question => question.id === note.questionId) : group.questions
        const href = '#'+note.sectionId+(note.questionId ? '/'+note.questionId : '')
        return <li key={note.page} className="card motion-section-card">
          <div><span className="eyebrow">{note.number} · {t('Notes p. ', '笔记第 ')}{note.page}{t('', ' 页')}</span>
            <h2><a href={href}><StudyTerms passive>{t(...note.title)}</StudyTerms></a></h2>
            <span className="muted">{count(items)}/{items.length} {t('completed', '已完成')}
              {note.questionId && ' · ' + t('in chapter independent practice', '见章节独立练习')}</span>
          </div>
          {notes && <a href={pdf + '#page=' + note.page} aria-label={t('Read notes page ', '打开笔记第 ') + note.page}>{t('Read PDF page', '阅读此页')}</a>}
        </li>
      })}
      {chapter.sections.filter(group => !chapter.notes.some(note => note.sectionId === group.id && !note.questionId)).map(group =>
        <li key={group.id} className="card motion-section-card">
          <div><h2><a href={'#'+group.id}><StudyTerms passive>{t(...group.title)}</StudyTerms></a></h2>
            <span className="muted">{count(group.questions)}/{group.questions.length} {t('completed', '已完成')}</span></div>
        </li>)}
    </ul>
  </div>

  const index = section.questions.indexOf(question)
  const questionHref = (item: MotionQuestion) => m1QuestionHref(section.id, item.id)
  const record = (event: AttemptEvent) => {
    const next = applyAttempt(histories[question.id], event)
    setHistories({ ...histories, [question.id]: next })
    writeHistory(storage, question.id, next, 'm1')
    try { storage.setItem('mushroom:m1:cursor:v1:' + section.id, question.id) } catch { /* History remains usable for this visit. */ }
  }
  const remember = (item: MotionQuestion) => {
    try { storage.setItem('mushroom:m1:cursor:v1:' + section.id, item.id) } catch { /* The question link still resumes across refresh. */ }
  }

  return <div className="motion-page">
    {breadcrumbs}
    <p className="eyebrow"><StudyTerms>{chapterName}</StudyTerms></p>
    <h1 className="practice-title motion-section-title"><StudyTerms>{t(...section.title)}</StudyTerms></h1>
    <div className="motion-section-nav">
      <span>{t('Question', '题目')} {index+1}/{section.questions.length} · {count(section.questions)} {t('completed', '已完成')}</span>
      <nav className="motion-question-numbers" aria-label={t('Section question numbers', '本节题号')}>
        {section.questions.map((item, i) => <a key={item.id} href={questionHref(item)}
          onClick={() => remember(item)} aria-current={item.id === question.id ? 'page' : undefined}
          aria-label={t('Question ', '第 ') + (i+1) + t('', ' 题') + (histories[item.id].completed ? t(', completed', '，已完成') : '')}>
          {i+1}{histories[item.id].completed && <span aria-hidden="true"> ✓</span>}
        </a>)}
      </nav>
    </div>
    <MotionExercise key={question.id} question={question} history={histories[question.id]} t={t} mark={record} />
    <nav className="actions motion-next" aria-label={t('Move between questions', '切换题目')}>
      {index > 0 && <a href={questionHref(section.questions[index-1])} onClick={() => remember(section.questions[index-1])}>{t('Previous question', '上一题')}</a>}
      {index < section.questions.length-1 && <a href={questionHref(section.questions[index+1])} onClick={() => remember(section.questions[index+1])}>{t('Next question →', '下一题 →')}</a>}
      {section.notePage && <a href={pdf + '#page=' + section.notePage}>{t('Read this section in the notes', '阅读本节笔记')}</a>}
      <a href={reviewHref}>{t('My review', '我的复习')}</a>
    </nav>
  </div>
}
