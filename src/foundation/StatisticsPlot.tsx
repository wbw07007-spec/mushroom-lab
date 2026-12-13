import type { MouseEvent } from 'react'
import { MathText } from '../MathText'
import { StudyTerms } from '../StudyTerms'
import type { StatisticsFigure } from './types'

type Translate = (en: string, zh: string) => string
type PlotPoint = readonly [number, number]
type PointEntry = { value?: PlotPoint; onPick: (value: PlotPoint) => void }

const frame = { left: 45, right: 373, top: 35, bottom: 183 }

// The label has its own space outside the plot, so looking up a term cannot plot a point.
function AxisTitle({ label, en, y, left = false }: { label: string; en: string; y: number; left?: boolean }) {
  if (label === en) return <text className="foundation-statistics-axis-title"
    x={left ? frame.left : 209} y={y} textAnchor={left ? 'start' : 'middle'}>{label}</text>
  return <foreignObject x={frame.left} y={y - 17} width={frame.right - frame.left} height="24">
    <div className="foundation-statistics-axis-title" style={{ textAlign: left ? 'left' : 'center', fontSize: 15, lineHeight: '22px' }}>
      <StudyTerms english={en}>{label}</StudyTerms>
    </div>
  </foreignObject>
}

function scale(min: number, max: number, start: number, end: number) {
  return (value: number) => start + (value - min) * (end - start) / (max - min)
}

function formatTick(value: number) {
  return String(value).replace('-', '−')
}

function nearestTick(ticks: readonly number[], position: number, project: (value: number) => number) {
  return ticks.reduce((nearest, value) => Math.abs(project(value) - position) < Math.abs(project(nearest) - position)
    ? value : nearest)
}

function cumulativeCurve(points: readonly PlotPoint[], x: (value: number) => number, y: (value: number) => number) {
  if (points.length < 2) return ''
  const secants = points.slice(1).map(([to, total], index) => {
    const [from, previousTotal] = points[index]
    return (total - previousTotal) / (to - from)
  })
  // The lesser adjacent slope keeps both control points inside each interval's rise.
  const slopes = points.map((_, index) =>
    Math.min(secants[index - 1] ?? Infinity, secants[index] ?? Infinity))
  const [start, initialTotal] = points[0]
  const segments = points.slice(1).map(([to, total], index) => {
    const [from, previousTotal] = points[index]
    const span = (to - from) / 3
    return [
      'C', x(from + span), y(previousTotal + span * slopes[index]),
      x(to - span), y(total - span * slopes[index + 1]), x(to), y(total),
    ].join(' ')
  })
  return ['M', x(start), y(initialTotal), ...segments].join(' ')
}

function FrequencyTable({ figure, t }: {
  figure: Extract<StatisticsFigure, { type: 'statistics-frequency-table' }>
  t: Translate
}) {
  return <figure className="foundation-figure foundation-statistics foundation-statistics-table">
    <table aria-label={figure.label ? t(...figure.label) : t('Frequency table', '频数表')}>
      <thead><tr>{figure.headers.map(header =>
        <th scope="col" key={header[0]}><MathText value={t(...header)} /></th>)}</tr></thead>
      <tbody>{figure.rows.map(row => <tr key={row[0]}>
        {row.map((value, index) => <td key={index}><MathText value={value} /></td>)}
      </tr>)}</tbody>
    </table>
  </figure>
}

function VennPlot({ figure, t }: {
  figure: Extract<StatisticsFigure, { type: 'statistics-venn' }>
  t: Translate
}) {
  const [left, right] = figure.events
  const [leftOnly, both, rightOnly, neither] = figure.counts
  const summary = t('Venn diagram. ' + left + ' only: ' + leftOnly + '. Both: ' + both + '. ' + right +
    ' only: ' + rightOnly + '. Neither: ' + neither + '.',
    '韦恩图。只有 ' + left + ' 为 ' + leftOnly + '，两者都有为 ' + both + '，只有 ' + right +
    ' 为 ' + rightOnly + '，两者都没有为 ' + neither + '。')
  return <figure className="foundation-figure foundation-statistics">
    <svg className="foundation-diagram" viewBox="0 0 390 210" role="img" aria-label={summary}>
      <rect className="foundation-statistics-universe" x="18" y="18" width="354" height="174" rx="3" />
      <g className="foundation-statistics-venn">
        <circle cx="145" cy="105" r="73" />
        <circle cx="245" cy="105" r="73" />
      </g>
      <g className="foundation-statistics-labels" textAnchor="middle">
        <text x="90" y="40">{left}</text>
        <text x="300" y="40">{right}</text>
        <text x="105" y="111">{leftOnly}</text>
        <text x="195" y="111">{both}</text>
        <text x="285" y="111">{rightOnly}</text>
        <text x="344" y="177">{neither}</text>
      </g>
    </svg>
  </figure>
}

function StemPlot({ figure, t }: {
  figure: Extract<StatisticsFigure, { type: 'statistics-stem' }>
  t: Translate
}) {
  return <figure className="foundation-figure foundation-statistics foundation-statistics-stem">
    <table aria-label={figure.groups ? t('Back-to-back stem-and-leaf diagram', '背靠背茎叶图')
      : t('Stem-and-leaf diagram', '茎叶图')}>
      <thead><tr>
        {figure.groups && <th scope="col">{t(...figure.groups[0])}</th>}
        <th scope="col"><StudyTerms english={'Stem'}>{t('Stem', '茎')}</StudyTerms></th>
        <th scope="col">{figure.groups ? t(...figure.groups[1]) : <StudyTerms english="Leaves">{t('Leaves', '叶')}</StudyTerms>}</th>
      </tr></thead>
      <tbody>{figure.rows.map(row => <tr key={row.stem}>
        {figure.groups && <td>{row.left?.join('  ')}</td>}
        <th scope="row">{row.stem}</th>
        <td>{row.right.join('  ')}</td>
      </tr>)}</tbody>
    </table>
    <figcaption><MathText value={t(...figure.key)} /></figcaption>
  </figure>
}

function BoxPlot({ figure, t }: {
  figure: Extract<StatisticsFigure, { type: 'statistics-box' }>
  t: Translate
}) {
  const x = scale(...figure.domain, frame.left, frame.right)
  const [min, lower, median, upper, max] = figure.values
  const axis = t(...figure.label)
  const summary = t('Minimum, lower quartile, median, upper quartile and maximum',
    '最小值、下四分位数、中位数、上四分位数和最大值')
  return <figure className="foundation-figure foundation-statistics">
    <svg className="foundation-diagram" viewBox="0 0 390 137" role="img"
      aria-label={t('Box-and-whisker plot', '箱线图') + ' · ' + axis + ' · ' + summary + ' ' + figure.values.map(formatTick).join(', ')}>
      <g className="foundation-statistics-grid">
        {figure.ticks.map(value => <line key={value} x1={x(value)} x2={x(value)} y1="15" y2="83" />)}
      </g>
      <path className="foundation-grid-axes" d={'M ' + frame.left + ' 83 H ' + frame.right} />
      <g className="foundation-statistics-labels" textAnchor="middle">
        {figure.ticks.map(value => <text key={value} x={x(value)} y="104">{formatTick(value)}</text>)}
        <AxisTitle label={axis} en={figure.label[0]} y={128} />
      </g>
      <g className="foundation-statistics-box">
        <line x1={x(min)} x2={x(lower)} y1="45" y2="45" />
        <line x1={x(upper)} x2={x(max)} y1="45" y2="45" />
        <line x1={x(min)} x2={x(min)} y1="35" y2="55" />
        <line x1={x(max)} x2={x(max)} y1="35" y2="55" />
        <rect x={x(lower)} width={x(upper) - x(lower)} y="28" height="34" />
        <line className="foundation-statistics-median" x1={x(median)} x2={x(median)} y1="28" y2="62" />
      </g>
    </svg>
  </figure>
}

function ProbabilityMassPlot({ figure, t }: {
  figure: Extract<StatisticsFigure, { type: 'statistics-probability-mass' }>
  t: Translate
}) {
  const { masses, yTicks } = figure
  const values = masses.map(([value]) => value)
  const unit = values.length === 1 ? 1 : Math.min(...values.slice(1).map((value, i) => value - values[i]))
  const x = scale(values[0] - unit / 2, values[values.length - 1] + unit / 2, frame.left, frame.right)
  const y = scale(0, yTicks[yTicks.length - 1].value, frame.bottom, frame.top)
  const barWidth = Math.min(24, (x(values[0] + unit) - x(values[0])) * 0.56)
  const xTitle = t(...figure.label)
  const probabilities = masses.map(([value, mass]) => {
    const tick = yTicks.find(item => Math.abs(item.value - mass) < 1e-12)
    const reading = tick?.label?.replace(/\\[dt]?frac\{(\d+)\}\{(\d+)\}/g,
      (_, numerator: string, denominator: string) => t(numerator + ' over ' + denominator, denominator + ' 分之 ' + numerator))
      ?? formatTick(mass)
    return t('At ', '当取值为 ') + formatTick(value) + t(', probability ', ' 时，概率为 ') + reading
  })
  return <figure className="foundation-figure foundation-statistics">
    <svg className="foundation-diagram" viewBox="0 0 390 233" role="img"
      aria-label={[t('Probability mass graph', '概率分布图'), xTitle, ...probabilities].join(' · ')}>
      <g className="foundation-statistics-grid">
        {yTicks.map(({ value }) => <line key={value} x1={frame.left} x2={frame.right} y1={y(value)} y2={y(value)} />)}
      </g>
      <g className="foundation-statistics-bars foundation-mass-bars">
        {masses.map(([value, probability]) => <rect key={value}
          className={figure.highlightValues?.includes(value) ? 'is-highlighted' : undefined}
          x={x(value) - barWidth / 2} width={barWidth} y={y(probability)} height={frame.bottom - y(probability)} />)}
      </g>
      <path className="foundation-grid-axes"
        d={'M ' + frame.left + ' ' + frame.top + ' V ' + frame.bottom + ' H ' + frame.right} />
      <g className="foundation-statistics-labels">
        {values.map(value => <text key={value} x={x(value)} y="204" textAnchor="middle">{formatTick(value)}</text>)}
        {yTicks.map(({ value, label }) => label && label.includes('\\') ? (
          <foreignObject key={value} x="1" y={y(value) - 13} width="38" height="26">
            <div className="foundation-mass-tick"><MathText value={'$' + label + '$'} /></div>
          </foreignObject>
        ) : <text key={value} x="37" y={y(value) + 5} textAnchor="end">{label ?? formatTick(value)}</text>)}
        <foreignObject x={frame.left} y="4" width="116" height="26">
          <div className="foundation-mass-axis"><MathText value="$P(X=x)$" /></div>
        </foreignObject>
        <AxisTitle label={xTitle} en={figure.label[0]} y={225} />
      </g>
    </svg>
  </figure>
}

function FrequencyPlot({ figure, pointEntry, t }: {
  figure: Extract<StatisticsFigure, { type: 'statistics-histogram' | 'statistics-cumulative-frequency' }>
  pointEntry?: PointEntry
  t: Translate
}) {
  const { xTicks, yTicks } = figure
  const x = scale(xTicks[0], xTicks[xTicks.length - 1], frame.left, frame.right)
  const y = scale(yTicks[0], yTicks[yTicks.length - 1], frame.bottom, frame.top)
  const histogram = figure.type === 'statistics-histogram'
  const smoothCumulative = !histogram && figure.smooth
  const xTitle = t(...figure.label)
  const yTitle = histogram ? t('Frequency density', '频数密度') + ' (' + t(...figure.densityUnit) + ')' :
    t('Cumulative frequency', '累计频数')
  const point = pointEntry?.value
  const visiblePoint = point && point[0] >= xTicks[0] && point[0] <= xTicks[xTicks.length - 1]
    && point[1] >= yTicks[0] && point[1] <= yTicks[yTicks.length - 1]
  function pickPoint(event: MouseEvent<SVGRectElement>) {
    const matrix = event.currentTarget.getScreenCTM()
    if (!matrix || !pointEntry) return
    const position = new DOMPoint(event.clientX, event.clientY).matrixTransform(matrix.inverse())
    pointEntry.onPick([nearestTick(xTicks, position.x, x), nearestTick(yTicks, position.y, y)])
  }
  const data = histogram ? figure.bars.map(({ from, to, density }) => {
    const start = formatTick(from)
    const end = formatTick(to)
    const height = formatTick(density)
    return t(start + ' to ' + end + ', height ' + height, start + ' 至 ' + end + '，柱高 ' + height)
  }) : figure.points.map(point => '(' + point.map(formatTick).join(', ') + ')')
  return <figure className="foundation-figure foundation-statistics">
    <svg className="foundation-diagram" viewBox="0 0 390 233" role="img"
      aria-label={[histogram ? t('Histogram', '直方图') : t('Cumulative frequency graph', '累计频数图'),
        xTitle, yTitle, ...data].join(' · ')}>
      <g className="foundation-statistics-grid">
        {xTicks.map(value => <line key={value} x1={x(value)} x2={x(value)} y1={frame.top} y2={frame.bottom} />)}
        {yTicks.map(value => <line key={value}
          x1={frame.left} x2={frame.right} y1={y(value)} y2={y(value)} />)}
      </g>
      {histogram ? <g className="foundation-statistics-bars">
        {figure.bars.map(({ from, to, density }) =>
          <rect key={from} x={x(from)} y={y(density)} width={x(to) - x(from)} height={frame.bottom - y(density)} />)}
      </g> : <g className="foundation-statistics-cumulative">
        {!figure.editablePoint && (smoothCumulative
          ? <path d={cumulativeCurve(figure.points, x, y)} />
          : <polyline points={figure.points.map(([value, count]) => x(value) + ',' + y(count)).join(' ')} />)}
        {figure.points.map(([value, count]) => smoothCumulative
          ? <path key={value} className="foundation-statistics-cumulative-cross"
              d={'M ' + (x(value) - 3.5) + ' ' + (y(count) - 3.5) + ' l 7 7 m -7 0 l 7 -7'} />
          : <circle key={value} cx={x(value)} cy={y(count)} r="3.1" />)}
      </g>}
      <path className="foundation-grid-axes"
        d={'M ' + frame.left + ' ' + frame.top + ' V ' + frame.bottom + ' H ' + frame.right} />
      <g className="foundation-statistics-labels">
        {xTicks.map(value => <text key={value} x={x(value)} y="204" textAnchor="middle">{formatTick(value)}</text>)}
        {yTicks.map(value => <text key={value} x="37" y={y(value) + 5} textAnchor="end">{formatTick(value)}</text>)}
        <AxisTitle label={yTitle} en={histogram ? 'Frequency density (' + figure.densityUnit[0] + ')' : 'Cumulative frequency'} y={22} left />
        <AxisTitle label={xTitle} en={figure.label[0]} y={225} />
      </g>
      {visiblePoint && <g className="foundation-statistics-picked" aria-hidden="true">
        <path d={'M ' + frame.left + ' ' + y(point[1]) + ' H ' + x(point[0]) + ' V ' + frame.bottom} />
        <circle cx={x(point[0])} cy={y(point[1])} r="5.5" />
      </g>}
      {pointEntry && <rect className="foundation-statistics-point-input" onClick={pickPoint}
        x={frame.left - 3} y={frame.top - 3} width={frame.right - frame.left + 6} height={frame.bottom - frame.top + 6} />}
    </svg>
  </figure>
}

export function StatisticsPlot({ figure, pointEntry, t }: {
  figure: Exclude<StatisticsFigure, { type: 'statistics-probability-tree' | 'statistics-scatter' | 'statistics-bar-chart' | 'statistics-pictogram' }>
  pointEntry?: PointEntry
  t: Translate
}) {
  if (figure.type === 'statistics-frequency-table') return <FrequencyTable figure={figure} t={t} />
  if (figure.type === 'statistics-venn') return <VennPlot figure={figure} t={t} />
  if (figure.type === 'statistics-probability-mass') return <ProbabilityMassPlot figure={figure} t={t} />
  if (figure.type === 'statistics-stem') return <StemPlot figure={figure} t={t} />
  if (figure.type === 'statistics-box') return <BoxPlot figure={figure} t={t} />
  return <FrequencyPlot figure={figure} pointEntry={pointEntry} t={t} />
}
