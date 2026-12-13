import type { FoundationFigure } from './types'

type Translate = (en: string, zh: string) => string
type Figure = Extract<FoundationFigure, { type: 'coordinate-grid' }>

const width = 390
const height = 300

function integerTicks(min: number, max: number) {
  const step = Math.max(1, Math.ceil((max - min) / 12))
  const start = Math.ceil(min / step) * step
  return Array.from({ length: Math.floor((max - start) / step) + 1 }, (_, index) => start + index * step)
}

function tickText(value: number) {
  return String(value).replace('-', '−')
}

export function CoordinatePlot({ figure, t }: { figure: Figure; t: Translate }) {
  const { xBounds: [minX, maxX], yBounds: [minY, maxY], points = [], segments = [], guides = [],
    curves = [], regions = [], axisLabels, separateScales } = figure
  const maxXScale = (width - 88) / (maxX - minX)
  const maxYScale = (height - 74) / (maxY - minY)
  const scale = Math.min(maxXScale, maxYScale)
  const xScale = separateScales ? maxXScale : scale
  const yScale = separateScales ? maxYScale : scale
  const plotWidth = (maxX - minX) * xScale
  const plotHeight = (maxY - minY) * yScale
  const left = (width - plotWidth) / 2
  const right = left + plotWidth
  const top = (height - plotHeight) / 2
  const bottom = top + plotHeight
  const x = (value: number) => left + (value - minX) * xScale
  const y = (value: number) => bottom - (value - minY) * yScale
  const axisX = x(Math.max(minX, Math.min(0, maxX)))
  const axisY = y(Math.max(minY, Math.min(0, maxY)))
  const xTicks = integerTicks(minX, maxX)
  const yTicks = integerTicks(minY, maxY)
  const domains = t('Coordinate grid, x from ' + minX + ' to ' + maxX + ', y from ' + minY + ' to ' + maxY,
    '坐标网格，x 轴从 ' + minX + ' 到 ' + maxX + '，y 轴从 ' + minY + ' 到 ' + maxY)
  const pointLabels = points.map(point => point.label + ' (' + point.x + ', ' + point.y + ')')
  const lineLabels = segments.map(([start, end]) =>
    t('Segment from ', '线段从 ') + '(' + start.join(', ') + ')' + t(' to ', ' 到 ') + '(' + end.join(', ') + ')')
  const guideLabels = guides.map(([start, end]) =>
    t('Dashed line from ', '虚线从 ') + '(' + start.join(', ') + ')' + t(' to ', ' 到 ') + '(' + end.join(', ') + ')')
  const regionLabels = regions.map(region => t('Shaded region with vertices ', '阴影区域顶点为 ') +
    region.map(point => '(' + point.join(', ') + ')').join(', '))
  const labels = axisLabels?.map(label => t(...label))
  const positions = (positions: readonly (readonly [number, number])[]) => positions.map(([a,b]) => x(a) + ',' + y(b)).join(' ')

  function lines(items: NonNullable<Figure['segments']>) {
    return items.map(([start, end]) =>
      <line key={start.join(',') + '/' + end.join(',')} x1={x(start[0])} y1={y(start[1])}
        x2={x(end[0])} y2={y(end[1])} />)
  }

  return <figure className="foundation-figure foundation-coordinate">
    <svg className="foundation-diagram" viewBox={'0 0 ' + width + ' ' + height} role="img"
      aria-label={[domains, ...(labels ?? []), ...pointLabels, ...lineLabels, ...guideLabels, ...regionLabels].join(' · ')}>
      <g className="foundation-coordinate-region">{regions.map(region =>
        <polygon key={positions(region)} points={positions(region)} />)}</g>
      <g className="foundation-coordinate-grid">
        {xTicks.map(value => <line key={value} x1={x(value)} y1={top} x2={x(value)} y2={bottom} />)}
        {yTicks.map(value => <line key={value} x1={left} y1={y(value)} x2={right} y2={y(value)} />)}
      </g>
      <g className="foundation-grid-axes">
        <path d={'M ' + left + ' ' + axisY + ' H ' + (right + 8) + ' m -5 -4 l 5 4 -5 4'} />
        <path d={'M ' + axisX + ' ' + bottom + ' V ' + (top - 8) + ' m -4 5 l 4 -5 4 5'} />
      </g>
      <g className="foundation-coordinate-labels">
        {xTicks.filter(value => value !== 0).map(value =>
          <text key={value} x={x(value)} y={axisY + 17} textAnchor="middle">{tickText(value)}</text>)}
        {yTicks.filter(value => value !== 0).map(value =>
          <text key={value} x={axisX - 7} y={y(value) + 5} textAnchor="end">{tickText(value)}</text>)}
        {minX <= 0 && maxX >= 0 && minY <= 0 && maxY >= 0 &&
          <text x={axisX - 7} y={axisY + 17} textAnchor="end">0</text>}
        {labels ? <>
          <text x={right} y={bottom + 35} textAnchor="end">{labels[0]}</text>
          <text x={left} y={top - 17}>{labels[1]}</text>
        </> : <>
          <text className="coordinate-axis-name" x={right + 15} y={axisY + 5}>x</text>
          <text className="coordinate-axis-name" x={axisX + 7} y={top - 13}>y</text>
        </>}
      </g>
      <g className="foundation-coordinate-guide">{lines(guides)}</g>
      <g className="foundation-coordinate-segment">{lines(segments)}{curves.map(curve =>
        <polyline key={positions(curve)} points={positions(curve)} fill="none" />)}</g>
      {points.map(point => {
        const cx = x(point.x)
        const cy = y(point.y)
        const labelOnLeft = cx > width - 56
        return <g key={point.label}>
          <circle className="foundation-coordinate-point" cx={cx} cy={cy} r="4.1" />
          <text className="foundation-coordinate-point-label" x={cx + (labelOnLeft ? -8 : 8)}
            y={cy + (cy <= top + 8 ? 18 : -7)} textAnchor={labelOnLeft ? 'end' : 'start'}>{point.label}</text>
        </g>
      })}
    </svg>
  </figure>
}
