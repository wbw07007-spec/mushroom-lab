import { useState } from 'react'
import type { FormEvent, ReactNode } from 'react'
import type { Task } from './content/questions'
import { grade } from './grading'
import { MathText } from './MathText'
import { StudyTerms } from './StudyTerms'
import { SignGraph } from './SignGraph'

type Translate = (en: string, cn: string) => string

export function Question({ task, context, step, diagram, t, onCorrect, previous, next }: {
  task: Task; context?: string; step?: string; diagram?: ReactNode; t: Translate;
  onCorrect: () => void; previous?: () => void; next?: () => void
}) {
  const [response, setResponse] = useState<number[]>([])
  const [number, setNumber] = useState('')
  const [vector, setVector] = useState<[string, string]>(['', ''])
  const [feedback, setFeedback] = useState<'ready'|'correct'|'retry'|'missing'>('ready')
  const answer = task.answer
  function submit(event: FormEvent) {
    event.preventDefault()
    const result = grade(answer, answer.type === 'vector' ? vector : answer.type === 'number' ? number : response)
    setFeedback(result === null ? 'missing' : result ? 'correct' : 'retry')
    if (result) onCorrect()
  }
  return <article className="card question">
    <p className="eyebrow">{step ? t('Guided practice · Step ', '分步练习 · 步骤 ') + step : t('Guided practice','引导练习')}</p>
    {context && <p><MathText value={context} translate /></p>}
    {diagram}
    <form onSubmit={submit}><fieldset><legend><MathText value={task.prompt} translate /></legend>
      {answer.type === 'vector'
        ? <div className="vector-entry">
            <p><StudyTerms>{t('Translation by the vector','平移向量')}</StudyTerms></p>
            <div className="column-vector">
              <input aria-label={t('Horizontal displacement','水平位移')} autoComplete="off" value={vector[0]} onChange={event => {setVector([event.target.value, vector[1]]); setFeedback('ready')}} />
              <input aria-label={t('Vertical displacement','竖直位移')} autoComplete="off" value={vector[1]} onChange={event => {setVector([vector[0], event.target.value]); setFeedback('ready')}} />
            </div>
          </div>
        : answer.type === 'number'
        ? <label className="numeric"><StudyTerms passive>{t('Enter a number or fraction','输入数值或分数')}</StudyTerms><input value={number} onChange={event => {setNumber(event.target.value); setFeedback('ready')}} /></label>
        : answer.choices.map((choice, i) => <label className="choice" key={choice}>
            <input name="answer" type={answer.type === 'single' ? 'radio' : 'checkbox'} checked={response.includes(i)}
              onChange={event => {setFeedback('ready'); setResponse(answer.type === 'single' ? [i] : event.target.checked ? [...response,i] : response.filter(value => value !== i))}} />
            <span className="choice-text"><MathText value={choice} /></span>
          </label>)}</fieldset>
      <div className="actions"><button className="button" type="submit">{t('Check answer','检查答案')}</button>
        {previous && <button type="button" onClick={previous}>{t('Previous','上一步')}</button>}
        {next && <button type="button" onClick={next}>{t('Next','下一步')} →</button>}</div>
    </form>
    <div aria-live="polite">{feedback === 'correct' && <div className="feedback"><strong>{t('Correct','回答正确')}</strong><p><MathText value={task.solution} /></p>{task.signGraph && <SignGraph graph={task.signGraph} />}</div>}
    {feedback === 'retry' && <p className="feedback retry"><strong>{t('Try again','再试一次')}</strong> · <MathText value={task.misconception} /></p>}
    {feedback === 'missing' && <p className="feedback retry"><StudyTerms>{answer.type === 'vector'
      ? t('Enter a valid number in both rows of the column vector.','请在列向量的上下两行分别输入有效数值。')
      : t('Enter a valid answer or select an option.','请输入有效答案或选择选项。')}</StudyTerms></p>}</div>
    {feedback !== 'correct' && <details><summary>{t('Worked solution','完整解析')}</summary><p><MathText value={task.solution} /></p>{task.signGraph && <SignGraph graph={task.signGraph} />}</details>}
  </article>
}
