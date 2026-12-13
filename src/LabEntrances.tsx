import { vectorExploreRoute } from './vector-lab/vector-routes'
import './lab-entrances.css'
import { StudyTerms } from './StudyTerms'

type Translate = (en: string, zh: string) => string

// Small inline illustrations keep Three.js and the formula editor out of the landing page.
function GraphPreview() {
  return <svg viewBox="0 0 220 180" fill="none" aria-hidden="true">
    <g stroke="currentColor" strokeWidth=".7" opacity=".16">
      {Array.from({ length: 11 }, (_, i) => <path key={i} d={`M${16 + i * 20} 2v176 M2 ${8 + i * 20}h214`} />)}
    </g>
    <g stroke="currentColor" strokeWidth="1.4" opacity=".8">
      <path d="M4 128H211l-6 -3m6 3 -6 3M76 176V6l-3 6m3 -6 3 6" />
    </g>
    <g fill="currentColor" fontFamily="Georgia,serif" fontStyle="italic" fontSize="16">
      <text x="202" y="119">x</text><text x="61" y="15">y</text>
    </g>
    <g strokeWidth="3.2" strokeLinecap="round">
      <path d="M14 16Q76 240 138 16" stroke="#f4e8be" />
      <path d="M74 16Q136 240 198 16" stroke="#ffab72" />
    </g>
    <circle cx="76" cy="128" r="4.6" fill="#f4e8be" />
    <circle cx="136" cy="128" r="4.6" fill="#ffab72" />
    <path d="M78 148H134l-6 -3m6 3 -6 3" stroke="#ffab72" strokeWidth="1.8" />
  </svg>
}

function VectorPreview() {
  return <svg viewBox="0 0 220 180" fill="none" aria-hidden="true">
    <g transform="translate(93 103) matrix(15 7 -15 7 0 0)" stroke="#366151" strokeWidth=".05" opacity=".28">
      {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${i - 4} -4v8 M-4 ${i - 4}h8`} />)}
    </g>
    <g stroke="#477664" strokeWidth="1.3">
      <path d="M33 75L196 151l-7 -.2m7 .2 -4.5 -5M153 75L16 139l7 -.2m-7 .2 4.5 -5M93 144V10l-3 6m3 -6 3 6" />
    </g>
    <g fill="currentColor" fontFamily="Georgia,serif" fontStyle="italic" fontSize="16">
      <text x="198" y="164">x</text><text x="9" y="155">y</text><text x="100" y="16">z</text>
    </g>
    <path d="M93 103L168 124V47M93 103L48 110V62" stroke="#537666" strokeDasharray="4 4" strokeWidth="1.3" />
    <path d="M93 103L162 51" stroke="#b04b23" strokeWidth="3.6" />
    <path d="M168 47L161 60 154 51Z" fill="#b04b23" />
    <path d="M93 103L54 67" stroke="#12685b" strokeWidth="3.6" />
    <path d="M48 62L62 67 54 75Z" fill="#12685b" />
    <circle cx="93" cy="103" r="4.4" fill="currentColor" />
  </svg>
}

export function LabCard({ tool, t, compact = false }: {
  tool: 'graph' | 'vector'
  t: Translate
  compact?: boolean
}) {
  const graph = tool === 'graph'
  const name = graph ? t('Function Graphs', '平面坐标系') : t('3D Vectors', '三维向量')
  const description = graph
    ? t('Plot functions and explore transformations.', '绘制函数，比较图像变换前后的关系。')
    : t('Move points, vectors and lines in space.', '移动点、向量与直线，观察空间关系。')
  return <a href={graph ? '#function-lab' : vectorExploreRoute}
    className={`lab-entry lab-entry-${tool}${compact ? ' lab-entry-compact' : ''}`}>
    {graph ? <GraphPreview /> : <VectorPreview />}
    <div>
      {compact ? <strong><StudyTerms passive english={graph ? 'Cartesian plane' : '3D vectors'}>{name}</StudyTerms></strong> : <h2><StudyTerms passive english={graph ? 'Cartesian plane' : '3D vectors'}>{name}</StudyTerms></h2>}
      {!compact && <p><StudyTerms passive>{description}</StudyTerms></p>}
    </div>
    <span aria-hidden="true">→</span>
  </a>
}

export function LabEntrances({ t }: { t: Translate }) {
  return <section className="lab-entries" aria-label={t('Math Lab', '数学实验室')}>
    <LabCard tool="graph" t={t} />
    <LabCard tool="vector" t={t} />
  </section>
}
