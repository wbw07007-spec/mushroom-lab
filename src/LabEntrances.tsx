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

function ArgandPreview() {
  return <svg viewBox="0 0 220 180" fill="none" aria-hidden="true">
    <g stroke="#80572e" strokeWidth=".7" opacity=".22">
      {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${14 + 24 * i} 4v172`} />)}
      {Array.from({ length: 7 }, (_, i) => <path key={i} d={`M4 ${8 + 24 * i}h212`} />)}
    </g>
    <circle cx="110" cy="80" r="60" fill="#dd7d32" fillOpacity=".16" stroke="#a7461e" strokeWidth="2.7" strokeDasharray="6 4" />
    <path d="M4 104H212l-6 -3m6 3 -6 3M86 176V6l-3 6m3 -6 3 6" stroke="currentColor" strokeWidth="1.5" />
    <path d="M110 80L142 56" stroke="#1b6754" strokeWidth="3" />
    <circle cx="110" cy="80" r="4" fill="currentColor" />
    <circle cx="142" cy="56" r="5" fill="#1b6754" />
    <g fill="currentColor" fontFamily="Georgia,serif" fontSize="17">
      <text x="190" y="96">Re</text><text x="58" y="18">Im</text>
      <text x="146" y="47" fontStyle="italic" fontSize="20">z</text>
    </g>
  </svg>
}

const labTools = {
  graph: {
    href: '#function-lab', Preview: GraphPreview, term: 'Cartesian plane', name: ['Function Graphs', '平面坐标系'],
    description: ['Plot functions and explore transformations.', '绘制函数，比较图像变换前后的关系。'],
  },
  vector: {
    href: vectorExploreRoute, Preview: VectorPreview, term: '3D vectors', name: ['3D Vectors', '三维向量'],
    description: ['Move points, vectors and lines in space.', '移动点、向量与直线，观察空间关系。'],
  },
  argand: {
    href: '#argand-lab', Preview: ArgandPreview, term: 'Argand diagram', name: ['Argand diagram', '复平面'],
    description: ['Drag a point to explore complex roots and loci.', '拖动复数对应的点，观察方程的根与轨迹。'],
  },
} as const

export function LabCard({ tool, t, compact = false }: {
  tool: keyof typeof labTools
  t: Translate
  compact?: boolean
}) {
  const { href, Preview, term, name, description } = labTools[tool]
  const Title = compact ? 'strong' : 'h2'
  return <a href={href}
    className={`lab-entry lab-entry-${tool}${compact ? ' lab-entry-compact' : ''}`}>
    <Preview />
    <div>
      {compact && tool === 'argand' && <small>{t('Chapter 11', '第十一章')}</small>}
      <Title><StudyTerms passive english={term}>{t(name[0], name[1])}</StudyTerms></Title>
      {!compact && <p><StudyTerms passive>{t(description[0], description[1])}</StudyTerms></p>}
    </div>
    <span aria-hidden="true">→</span>
  </a>
}

export function LabEntrances({ t, includeArgand = false }: { t: Translate; includeArgand?: boolean }) {
  return <section className="lab-entries" aria-label={t('Math Lab', '数学实验室')}>
    <LabCard tool="graph" t={t} />
    <LabCard tool="vector" t={t} />
    {includeArgand && <LabCard tool="argand" t={t} />}
  </section>
}
