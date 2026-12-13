import { MathText } from '../MathText'
import { StudyTerms } from '../StudyTerms'
import { isZero } from './vector-math'
import type { Vec } from './vector-math'
import type { ExploreComparison, ExploreObject } from './vector-explore-model'
import { formatVectorNumber } from './vector-scenes'
import type { Diagram } from './vector-scenes'

type Translate = (en: string, zh: string) => string

export const comparisonArrows = ['position-start', 'position-end', 'displacement'] as const

const coordinateList = (vector: Vec) => vector.map(formatVectorNumber).join(', ')
const column = (vector: Vec) => String.raw`\begin{pmatrix}${vector.map(formatVectorNumber).join('\\\\')}\end{pmatrix}`

export function PositionDisplacementPanel({ t, comparison, points, diagram, picking, onChange, onPick }: {
  t: Translate
  comparison: ExploreComparison
  points: ExploreObject[]
  diagram: Diagram
  picking: 'start' | 'end' | null
  onChange: (change: Partial<ExploreComparison>) => void
  onPick: () => void
}) {
  const { startId, endId, referenceId, showStart, showEnd, showDisplacement } = comparison
  const origin = referenceId ? "O'" : 'O'
  const start = diagram.points.find(point => point.id === startId)
  const end = diagram.points.find(point => point.id === endId)
  const displacement = diagram.arrows.find(arrow => arrow.id === 'displacement')?.components
  const arrows = [
    ['position-start', 'showStart', showStart, start, t('Position vector of A', 'A 的位置向量'), String.raw`\overrightarrow{${origin}A}`],
    ['position-end', 'showEnd', showEnd, end, t('Position vector of B', 'B 的位置向量'), String.raw`\overrightarrow{${origin}B}`],
    ['displacement', 'showDisplacement', showDisplacement, start && end, t('Displacement A → B', 'A 到 B 的位移'), String.raw`\overrightarrow{AB}`],
  ] as const

  const options = <>
    <option value="origin">Origin O</option>
    {points.map(point => <option value={point.id} key={point.id}>
      {point.id === referenceId ? 'O′ = ' + point.label : point.label}
    </option>)}
  </>

  return <details className="card vl-controls vl-position-displacement" open>
    <summary>
      <h2 id="vl-position-displacement"><StudyTerms passive english={'Position & displacement'}>{t('Position & displacement', '位置与位移')}</StudyTerms></h2>
    </summary>
    <div className="vl-compare-points">
      <label><StudyTerms passive>{t('Start A', '起点 A')}</StudyTerms>
        <select value={startId ?? ''} onChange={event => onChange({ startId: event.target.value || null })}>
          <option value="" disabled>{t('Choose a point', '选择一点')}</option>{options}
        </select>
      </label>
      <label><StudyTerms passive>{t('End B', '终点 B')}</StudyTerms>
        <select value={endId ?? ''} onChange={event => onChange({ endId: event.target.value || null })}>
          <option value="" disabled>{t('Choose a point', '选择一点')}</option>{options}
        </select>
      </label>
    </div>
    <div className="vl-compare-actions">
      <button type="button" onClick={onPick} aria-pressed={picking !== null}>
        {picking ? t('Cancel picking', '取消选点') : t('Pick A and B on diagram', '从图中选 A、B')}
      </button>
      <button type="button" disabled={startId === null || endId === null || endId === startId}
        onClick={() => startId && endId && onChange({ startId: endId, endId: startId })}>
        {t('Swap A and B', '交换 A、B')}
      </button>
    </div>
    {picking && <p className="vl-caption" role="status">
      {picking === 'start' ? t('Select the start point A on the diagram.', '请在图中选起点 A。')
        : t('Select the end point B on the diagram.', '请在图中选终点 B。')}
    </p>}
    <label className="vl-compare-reference"><StudyTerms passive>{t('Reference origin', '参考原点')}</StudyTerms>
      <select value={referenceId ?? ''} onChange={event => onChange({ referenceId: event.target.value || null })}>
        <option value="">Origin O</option>
        {points.map(point => <option key={point.id} value={point.id}>{`O′ = ${point.label}`}</option>)}
      </select>
    </label>
    {(start || end) && <p className="vl-compare-coordinates">
      {start && <MathText value={`$A=(${coordinateList(start.at)})$`} />}
      {end && <MathText value={`$B=(${coordinateList(end.at)})$`} />}
    </p>}
    <div className="vl-compare-arrows" role="group" aria-label={t('Show vectors', '显示向量')}>
      {arrows.map(([id, key, shown, available, label, notation]) => {
        const vector = diagram.arrows.find(arrow => arrow.id === id)
        return <div className="vl-compare-arrow" key={id}>
          <label>
            <input type="checkbox" checked={shown} disabled={!available} onChange={event => onChange({ [key]: event.target.checked })} />
            <StudyTerms passive>{label}</StudyTerms>
          </label>
          {vector?.components && <div className="vl-compare-components">
            <MathText value={`$${notation}=${column(vector.components)}$`} />
          </div>}
        </div>
      })}
    </div>
    {displacement && <p className="vl-compare-relation">
      <MathText value={String.raw`$\overrightarrow{AB}=\overrightarrow{${origin}B}-\overrightarrow{${origin}A}$`} />
      {start && isZero(start.at) && <span>
        <StudyTerms>{t('A is at the reference origin, so this displacement is also B’s position vector.', 'A 在参考原点，所以这段位移也是 B 的位置向量。')}</StudyTerms>
      </span>}
    </p>}
  </details>
}
