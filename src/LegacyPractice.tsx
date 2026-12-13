import { StudyTerms } from './StudyTerms'
import { useState } from 'react'
import { ChordOfContactDiagram } from './ChordOfContactDiagram'
import { practiceTopicCatalog } from './content/practice-topic-catalog'
import { practiceTopics } from './content/practice-topics'
import { bank } from './content/questions'
import type { Exercise, Task } from './content/questions'
import { Question } from './LegacyQuestion'
import { StudyTools } from './StudyTools'

type Translate = (en: string, cn: string) => string
const foundationDirectory = '#foundation/p1'
const storageKey = 'mushroom:p1:' + bank.version
const tasks = practiceTopics.flatMap(topic => topic.tasks)
let sessionProgress: string[] | undefined

function readProgress(): string[] {
  try {
    const data: unknown = JSON.parse(localStorage.getItem(storageKey) ?? '[]')
    return Array.isArray(data) ? tasks.filter(task => data.includes(task.id)).map(task => task.id) : []
  } catch { return [] }
}

export function LegacyPractice({ t, topicId }: { t: Translate; topicId: string }) {
  const topic = practiceTopics.find(item => item.id === topicId)!
  const [progress, setProgress] = useState(() => sessionProgress ?? readProgress())
  function complete(id: string) {
    const next = [...new Set([...progress, id])]
    sessionProgress = next
    setProgress(next)
    try { localStorage.setItem(storageKey, JSON.stringify(next)) } catch { /* Session progress is still available. */ }
  }
  return <Practice key={topic.id} topicId={topic.id} t={t} progress={progress} complete={complete}
    exercises={topic.exercises} topicTasks={topic.tasks} title={t(topic.title[0], topic.title[1])} />
}

type PracticeProps = { t: Translate; progress: string[]; complete: (id: string) => void }
function Practice({ t, progress, complete, exercises, topicTasks, title, topicId }: PracticeProps & {
  exercises: Exercise[]; topicTasks: Task[]; title: string; topicId: string
}) {
  const [index, setIndex] = useState(() => Math.max(0, topicTasks.findIndex(task => !progress.includes(task.id))))
  const task = topicTasks[index]
  const exercise = exercises.find(item => item.tasks.some(step => step.id === task.id))!
  const exerciseStart = topicTasks.findIndex(step => step.id === exercise.tasks[0].id)
  const completedCount = topicTasks.filter(step => progress.includes(step.id)).length
  const foundationChapter = practiceTopicCatalog.find(topic => topic.id === topicId)?.foundationChapter
  return <>
    <div className="practice-heading">
      <a href="#academy">{t('Academy','课程中心')}</a><span> / Cambridge 9709 / Pure Mathematics 1</span>
      <h1 className="practice-title"><StudyTerms>{title}</StudyTerms></h1>
      {foundationChapter && <div className="study-links">
        <a href={foundationDirectory + '/' + foundationChapter}>{t('Practise individual skills', '逐项基础练习')}</a>
        <StudyTools course="p1" chapter={foundationChapter} t={t} />
      </div>}
      <label className="exercise-picker" style={{ maxWidth: 420 }}>{t('P1 chapter', 'P1 章节')}
        <select value={topicId} onChange={event => { location.hash = event.target.value }}>
          {practiceTopics.map(topic => <option key={topic.id} value={topic.id}>{topic.title[0]}</option>)}
        </select>
      </label>
    </div>
    <div className="practice-layout">
      <aside className="card"><p>{t('Progress','学习进度')} · {completedCount}/{topicTasks.length}</p>
      <progress aria-label={t('Progress','学习进度')} value={completedCount} max={topicTasks.length} />
      <label className="exercise-picker">{t('Exercise','选择练习')}
        <select value={exercise.id} onChange={event => {
          const selected = exercises.find(item => item.id === event.target.value)
          if (selected) setIndex(topicTasks.findIndex(step => step.id === selected.tasks[0].id))
        }}>
          {exercises.map((item, position) => <option key={item.id} value={item.id}>
            {position + 1}. {item.title}{item.tasks.every(step => progress.includes(step.id)) ? ' ✓' : ''}
          </option>)}
        </select>
      </label></aside>
      <Question key={task.id} task={task} context={exercise.context} step={exercise.tasks.length > 1 ? (index-exerciseStart+1) + '/' + exercise.tasks.length : undefined}
        diagram={exercise.id === 'p1-cg-07' && <ChordOfContactDiagram label={t('Two tangents from T touch the circle at A and B. C is the centre.', '从圆外点 T 引两条切线，切点为 A 和 B，圆心为 C。')} />}
        t={t} onCorrect={() => complete(task.id)} previous={index > 0 ? () => setIndex(index-1) : undefined}
        next={index < topicTasks.length-1 ? () => setIndex(index+1) : undefined} />
    </div>
    <p className="muted">{t('Progress measures completed practice tasks. Cambridge exam grades use separate assessment criteria.','进度记录已完成的练习任务。Cambridge 考试使用独立的评分标准。')}</p>
  </>
}
