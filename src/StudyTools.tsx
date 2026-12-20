import { vectorExploreRoute, vectorRoute } from './vector-lab/vector-routes'
import { StudyTerms } from './StudyTerms'

type Translate = (en: string, zh: string) => string

export function GraphLink({ t }: { t: Translate }) {
  return <a className="study-tool" href="#function-lab">
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
      <path d="M3 16H22M9 2V22M2 4Q11 31 22 3" />
    </svg>
    <StudyTerms passive>{t('Function Graphs', '平面坐标系 · 自由绘图')}</StudyTerms>
  </a>
}

export function StudyTools({ course, chapter, t }: { course: string; chapter: number; t: Translate }) {
  if (course === 'p1' && [1, 2, 3, 5, 7, 8, 9].includes(chapter)) return <GraphLink t={t} />
  if (course === 'p3' && chapter === 11) return <a className="study-tool" href="#argand-lab">
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
      <path d="M2 17H22M7 22V2M7 17L16 8" />
      <circle cx="13" cy="11" r="8" />
      <circle cx="16" cy="8" r="1.5" fill="currentColor" />
    </svg>
    <StudyTerms passive>{t('Argand diagram', '复平面')}</StudyTerms>
  </a>
  if (course !== 'p3' || chapter !== 9) return null

  return <a className="study-tool" href={vectorExploreRoute}>
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
      <path d="M9 2V15L22 21M9 15L2 20M9 15L20 5H14M20 5V11" />
    </svg>
    <StudyTerms passive>{t('3D Vectors', '三维向量 · 自由探索')}</StudyTerms>
  </a>
}

export function VectorExample({ section, t }: { section: string; t: Translate }) {
  if (section === 'position-and-displacement-vectors') return <a className="study-tool" href={vectorRoute('points')}>
    <StudyTerms passive>{t('Explore position and displacement', '探索位置向量与位移向量')}</StudyTerms> →
  </a>
  if (section === 'vector-equation-of-a-line') return <a className="study-tool" href={vectorRoute('line')}>
    <StudyTerms passive>{t('Explore the equation of a line', '探索直线向量方程')}</StudyTerms> →
  </a>
  return null
}
