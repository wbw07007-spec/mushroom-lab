import { MathText } from '../MathText'
import { StudyTerms } from '../StudyTerms'
import { SignGraph } from '../SignGraph'
import { formatExactEntry } from './answer-notation'
import { StatisticsPlot } from './StatisticsPlot'
import { ProbabilityTree } from './ProbabilityTree'
import { CoordinatePlot } from './CoordinatePlot'
import { GeometryDiagram } from './GeometryDiagram'
import { DescriptiveChart } from './DescriptiveChart'
import type { FoundationFigure } from './types'

type Translate = (en: string, zh: string) => string

function ModulusComparison({ figure, t }: {
  figure: Extract<FoundationFigure, { type: 'modulus-comparison' }>; t: Translate
}) {
  const [min, max] = figure.bounds
  const linear = ([a, b]: readonly [number, number], x: number) => a * x + b
  const left = (x: number) => Math.abs(linear(figure.left, x))
  const right = (x: number) => {
    const y = linear(figure.right, x)
    return figure.rightModulus ? Math.abs(y) : y
  }
  const changePoints = (a: number, b: number) => {
    const vertex = -b / a
    return a !== 0 && vertex > min && vertex < max ? [min, vertex, max] : [min, max]
  }
  const leftPoints = changePoints(...figure.left)
  const rightPoints = figure.rightModulus ? changePoints(...figure.right) : [min, max]
  const top = Math.max(...leftPoints.map(left), ...rightPoints.map(right)) * 1.1
  const bottom = Math.min(0, ...rightPoints.map(right))
  const xPixel = (x: number) => 31 + (x - min) / (max - min) * 331
  const yPixel = (y: number) => 191 - (y - bottom) / (top - bottom) * 163
  const points = (breaks: number[], y: (x: number) => number) => breaks.map(x => [xPixel(x), yPixel(y(x))].join(',')).join(' ')
  const limits = [min, ...figure.crossings.map(crossing => crossing.x), max]
  const onAxis = yPixel(0)
  const regionLabel = figure.solution === 'at-or-above'
    ? t('Shaded regions satisfy the inequality. Filled endpoints are included.', '阴影区域满足不等式。实心端点表示可以取到。')
    : t('The shaded region satisfies the inequality. The open endpoint is excluded.', '阴影区域满足不等式。空心端点表示不能取到。')
  const equation = ([a, b]: readonly [number, number], modulus: boolean) => {
    const ax = a === 1 ? 'x' : a === -1 ? '-x' : a ? a + 'x' : ''
    const expression = ax ? ax + (b > 0 ? '+' + b : b < 0 ? String(b) : '') : String(b)
    return '$y=' + (modulus ? '\\lvert ' + expression + '\\rvert' : expression) + '$'
  }
  return <figure className="foundation-figure foundation-modulus-figure">
    <svg className="foundation-diagram" viewBox="0 0 390 224" role="img"
      aria-label={t('Comparison of a solid modulus graph with a dashed graph. Vertical guides mark the crossings.',
        '实线为绝对值图像，虚线为对照图像。竖直辅助线标出交点横坐标。')}>
      <rect className="foundation-modulus-background" x="1" y="1" width="388" height="222" rx="7" />
      {figure.solution && limits.slice(0, -1).map((start, i) => {
        const end = limits[i + 1]
        const midpoint = (start + end) / 2
        return left(midpoint) > right(midpoint) && <rect className="foundation-modulus-region" key={start}
          x={xPixel(start)} y="28" width={xPixel(end) - xPixel(start)} height="163" />
      })}
      <path className="foundation-grid-axes" d={'M 31 ' + onAxis + ' H 372 m -6 -4 l 6 4 -6 4'} />
      <path className="foundation-grid-axes" d={'M ' + xPixel(0) + ' 199 V 21 m -4 6 l 4 -6 4 6'} />
      <g className="foundation-grid-labels">
        <text x="377" y={onAxis + 4}>x</text>
        <text x={xPixel(0) + 8} y="22">y</text>
        <text x={xPixel(0) + 5} y={onAxis + 18}>0</text>
      </g>
      <polyline className="foundation-reference-curve" points={points(leftPoints, left)} />
      <polyline className="foundation-reference-line" points={points(rightPoints, right)} />
      {figure.crossings.map(({ x }, i) => <g key={x}>
        <line className="foundation-modulus-guide" x1={xPixel(x)} x2={xPixel(x)}
          y1={yPixel(left(x))} y2={onAxis} />
        <circle className="foundation-modulus-crossing" cx={xPixel(x)} cy={yPixel(left(x))} r="4" />
        {figure.solution && <circle className={figure.solution === 'above'
          ? 'foundation-modulus-endpoint is-open' : 'foundation-modulus-endpoint'} cx={xPixel(x)} cy={onAxis} r="4.5" />}
        <text className="foundation-figure-labels" x={xPixel(x)} y={onAxis + 19} textAnchor="middle">
          {figure.crossings.length === 1 ? 'x₀' : i === 0 ? 'x₁' : 'x₂'}
        </text>
      </g>)}
    </svg>
    <figcaption>
      <div className="foundation-modulus-legend">
        <span className="foundation-legend-curve"><MathText value={equation(figure.left, true)} /></span>
        <span className="foundation-legend-level"><MathText value={equation(figure.right, Boolean(figure.rightModulus))} /></span>
      </div>
      <div className="foundation-modulus-legend">{figure.crossings.map(({ x, exact }, i) => <span key={x}>
        <MathText value={'$x_' + (figure.crossings.length === 1 ? 0 : i + 1) + '=' + formatExactEntry(exact) + '$'} />
      </span>)}</div>
      {figure.solution && <span className="foundation-modulus-caption"><StudyTerms>{regionLabel}</StudyTerms></span>}
    </figcaption>
  </figure>
}

function CosinePlot({ level, t }: { level: number; t: Translate }) {
  const x = (degrees: number) => 45 + degrees
  const y = (height: number) => 112 - 77 * height
  const ticks = [0, 45, 90, 135, 180, 225, 270, 315, 360]
  const curve = Array.from({ length: 181 }, (_, step) => {
    const degrees = 2 * step
    return x(degrees) + ',' + y(Math.cos(degrees * Math.PI / 180))
  }).join(' ')
  return <figure className="foundation-figure">
    <svg viewBox="0 0 435 225" role="img" className="foundation-diagram"
      aria-label={t('Cosine curve and a horizontal reference line from 0 to 360 degrees. Grid lines are 45 degrees apart.',
        '从 0 度到 360 度的余弦曲线与水平参考线。竖向网格线间距为 45 度。')}>
      <g className="foundation-grid-lines">
        {ticks.map(degrees => <line key={degrees} x1={x(degrees)} x2={x(degrees)} y1="24" y2="195" />)}
        <line x1="45" x2="405" y1={y(1)} y2={y(1)} />
        <line x1="45" x2="405" y1={y(-1)} y2={y(-1)} />
      </g>
      <g className="foundation-grid-axes">
        <line x1="45" x2="417" y1={y(0)} y2={y(0)} />
        <line x1="45" x2="45" y1="23" y2="195" />
      </g>
      <g className="foundation-grid-labels">
        <text x="32" y={y(1) + 4} textAnchor="end">1</text>
        <text x="32" y={y(0) + 4} textAnchor="end">0</text>
        <text x="32" y={y(-1) + 4} textAnchor="end">−1</text>
        <text x="421" y={y(0) + 4}>x</text>
        <text x="49" y="19">y</text>
        {ticks.filter(degrees => degrees % 90 === 0).map(degrees =>
          <text key={degrees} x={x(degrees)} y="216" textAnchor="middle">{degrees}°</text>)}
      </g>
      <polyline className="foundation-reference-curve" points={curve} />
      <line className="foundation-reference-line" x1="45" x2="405" y1={y(level)} y2={y(level)} />
    </svg>
    <figcaption>
      <span className="foundation-legend-curve"><MathText value={String.raw`$y=\cos x$`} /></span>
      <span className="foundation-legend-level"><MathText value={level === -Math.SQRT1_2
        ? String.raw`$y=-\dfrac{\sqrt{2}}{2}$`
        : '$y=' + level + '$'} /></span>
    </figcaption>
  </figure>
}

function CirclePlot({ figure, t }: { figure: Extract<FoundationFigure, { type: 'circle' }>; t: Translate }) {
  const cx = 180
  const cy = 112
  const radius = 86
  const halfAngle = figure.centralAngle / 2
  const offset = radius * Math.sin(halfAngle)
  const chordY = cy - radius * Math.cos(halfAngle)
  const a = (cx - offset) + ' ' + chordY
  const b = (cx + offset) + ' ' + chordY
  const o = cx + ' ' + cy
  const minorArc = 'A ' + radius + ' ' + radius + ' 0 0 1 ' + b
  const majorArc = 'A ' + radius + ' ' + radius + ' 0 1 1 ' + a
  const triangle = 'M ' + a + ' L ' + o + ' L ' + b + ' Z'
  const region = {
    'chord': '',
    'triangle': triangle,
    'minor-sector': 'M ' + a + ' ' + minorArc + ' L ' + o + ' Z',
    'minor-segment': 'M ' + a + ' ' + minorArc + ' Z',
    'major-segment': 'M ' + b + ' ' + majorArc + ' Z',
  }[figure.highlight]
  const diagramLabel = t('Circle with centre O and chord AB.', '圆心为 O，圆中画出了弦 AB。')
  const segmentLabel = figure.highlight === 'minor-segment'
    ? t(' Shading lies between chord AB and the shorter arc.', '阴影位于弦 AB 和较短的弧之间。')
    : figure.highlight === 'major-segment'
      ? t(' Shading lies between chord AB and the longer arc.', '阴影位于弦 AB 和较长的弧之间。') : ''
  return <figure className="foundation-figure">
    <svg viewBox="62 12 238 200" className="foundation-diagram foundation-circle-diagram" role="img"
      aria-label={diagramLabel + segmentLabel + (figure.bisect ? t(' The perpendicular from O meets the chord at M.',
        '从 O 向弦作垂线，垂足为 M。') : '')}>
      <circle cx={cx} cy={cy} r={radius} className="foundation-circle-outline" />
      {region && <path d={region} className="foundation-circle-region" />}
      <path d={'M ' + a + ' L ' + o + ' L ' + b} className="foundation-circle-radius" />
      <path d={'M ' + a + ' L ' + b} className={figure.highlight === 'chord' ?
        'foundation-circle-chord foundation-circle-chord-active' : 'foundation-circle-chord'} />
      {figure.compare && <path d={'M ' + a + ' ' + minorArc + ' L ' + o + ' Z'} className="foundation-circle-construction" />}
      {figure.bisect && <g className="foundation-circle-construction">
        <line x1={cx} x2={cx} y1={cy} y2={chordY} />
        <path d={'M ' + cx + ' ' + (chordY + 8) + ' h 8 v -8'} />
      </g>}
      <g className="foundation-figure-labels">
        <text x={cx - offset - 7} y={chordY + 3} textAnchor="end">A</text>
        <text x={cx + offset + 7} y={chordY + 3}>B</text>
        <text x={cx} y={cy + 17} textAnchor="middle">O</text>
        {figure.bisect && <text x={cx} y={chordY - 6} textAnchor="middle">M</text>}
      </g>
    </svg>
    <figcaption>
      {([['OA', figure.radius], ['\\angle AOB', figure.angle], ['AB', figure.chord]] as const).map(([name, value]) => {
        if (!value) return null
        const centimetres = value.endsWith(' cm')
        const formula = formatExactEntry(centimetres ? value.slice(0, -3) : value)
        return formula && <span key={name}><MathText
          value={'$' + name + '=' + formula + (centimetres ? '\\,\\mathrm{cm}' : '') + '$'} /></span>
      })}
      {figure.schematic && <span>{t('Diagram not to scale.', '示意图未按比例绘制。')}</span>}
    </figcaption>
  </figure>
}

export function PracticeFigure({ figure, t }: { figure: FoundationFigure; t: Translate }) {
  switch (figure.type) {
    case 'coordinate-grid': return <CoordinatePlot figure={figure} t={t} />
    case 'geometry-diagram': return <GeometryDiagram figure={figure} t={t} />
    case 'statistics-scatter':
    case 'statistics-bar-chart':
    case 'statistics-pictogram': return <DescriptiveChart figure={figure} t={t} />
    case 'statistics-probability-tree': return <ProbabilityTree figure={figure} t={t} />
    case 'statistics-probability-mass':
    case 'statistics-frequency-table':
    case 'statistics-venn':
    case 'statistics-stem':
    case 'statistics-box':
    case 'statistics-histogram':
    case 'statistics-cumulative-frequency': return <StatisticsPlot figure={figure} t={t} />
    case 'quadratic-sign': return <SignGraph graph={figure.graph} showSolution={false} t={t} />
    case 'cosine': return <CosinePlot level={figure.level} t={t} />
    case 'modulus-comparison': return <ModulusComparison figure={figure} t={t} />
    case 'circle': return <CirclePlot figure={figure} t={t} />
  }
}
