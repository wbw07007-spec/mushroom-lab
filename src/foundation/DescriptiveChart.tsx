import { useId, type CSSProperties } from 'react'
import type { StatisticsFigure } from './types'

type Translate = (en: string, zh: string) => string
type Chart = Extract<StatisticsFigure, { type: 'statistics-scatter' | 'statistics-bar-chart' | 'statistics-pictogram' }>

const left = 44
const right = 361
const top = 35
const bottom = 180

export function DescriptiveChart({ figure, t }: { figure: Chart; t: Translate }) {
  const pattern = useId()
  if (figure.type === 'statistics-pictogram') {
    return <figure className="foundation-figure foundation-statistics">
      <figcaption>{t(...figure.label)}</figcaption>
      <table className="foundation-statistics-table">
        <caption>{t('Each square represents ', '每个方格代表 ')}{figure.keyValue}</caption>
        <tbody>{figure.categories.map((category, index) =>
          <tr key={category[0]}><th scope="row">{t(...category)}</th><td
            aria-label={figure.counts[index] + t(' symbols', ' 个图标')}>
            <span className="foundation-pictogram" aria-hidden="true">
              {Array.from({ length: Math.ceil(figure.counts[index]) }, (_, icon) =>
                <span key={icon} style={{ '--symbol-fill': Math.min(figure.counts[index] - icon, 1) * 100 + '%' } as CSSProperties} />)}
            </span>
          </td></tr>)}</tbody>
      </table>
    </figure>
  }

  const yMax = figure.yTicks.at(-1)!
  const yMin = figure.yTicks[0]
  const y = (value: number) => bottom - (bottom - top) * (value - yMin) / (yMax - yMin)
  const scatter = figure.type === 'statistics-scatter'
  const xTitle = scatter ? t(...figure.xLabel) : t(...figure.label)
  const yTitle = t(...figure.yLabel)
  const ariaData = scatter ? figure.points.map(point => '(' + point.join(', ') + ')') :
    figure.series.map(series => t(...series.label) + ' ' + series.values.join(', '))
  const plotTitle = scatter ? t('Scatter diagram', '散点图') : t('Bar chart', '条形图')
  const firstX = scatter ? figure.xTicks[0] : 0
  const lastX = scatter ? figure.xTicks.at(-1)! : figure.categories.length
  const x = (value: number) => left + (right - left) * (value - firstX) / (lastX - firstX)

  return <figure className="foundation-figure foundation-statistics">
    <svg className="foundation-diagram foundation-descriptive-chart" viewBox="0 0 390 232" role="img"
      aria-label={[plotTitle, xTitle, yTitle, ...(scatter ? [] : figure.categories.map(item => t(...item))), ...ariaData].join(' · ')}>
      <defs><pattern id={pattern} width="5" height="5" patternUnits="userSpaceOnUse">
        <rect width="5" height="5" fill="#f4dfc9" /><path d="M0 5L5 0" stroke="#784222" strokeWidth="1" />
      </pattern></defs>
      <g className="foundation-statistics-grid">{figure.yTicks.map(value =>
        <line key={value} x1={left} x2={right} y1={y(value)} y2={y(value)} />)}</g>
      {scatter ? <g className="foundation-descriptive-points">
        {figure.line && <line x1={x(figure.line[0][0])} y1={y(figure.line[0][1])}
          x2={x(figure.line[1][0])} y2={y(figure.line[1][1])} />}
        {figure.points.map(([a, b]) => <path key={a + ',' + b}
          d={'M' + (x(a) - 3) + ' ' + (y(b) - 3) + ' l6 6 m0 -6 l-6 6'} />)}
      </g> : <g className="foundation-descriptive-bars">{figure.categories.map((_, column) => {
        const groupWidth = x(1) - x(0)
        const barWidth = groupWidth * 0.65 / (figure.stacked ? 1 : figure.series.length)
        let cumulative = 0
        return figure.series.map((series, index) => {
          const start = figure.stacked ? cumulative : 0
          const end = start + series.values[column]
          cumulative = end
          return <rect key={column + '-' + index} x={x(column) + groupWidth * 0.175 + (figure.stacked ? 0 : index * barWidth)}
            y={y(end)} width={barWidth} height={y(start) - y(end)}
            fill={index % 2 ? 'url(#' + pattern + ')' : '#9dc8b3'} />
        })
      })}</g>}
      <path className="foundation-grid-axes" d={'M' + left + ' ' + top + ' V' + bottom + ' H' + right} />
      <g className="foundation-statistics-labels">
        {figure.yTicks.map(value => <text key={value} x={left - 7} y={y(value) + 4} textAnchor="end">{value}</text>)}
        {scatter ? figure.xTicks.map(value => <text key={value} x={x(value)} y="199" textAnchor="middle">{value}</text>) :
          figure.categories.map((category, index) => <text key={category[0]} x={x(index + 0.5)} y="199"
            textAnchor="middle">{t(...category)}</text>)}
        <text className="foundation-statistics-axis-title" x={left} y="20">{yTitle}</text>
        <text className="foundation-statistics-axis-title" x={(left + right) / 2} y="221" textAnchor="middle">{xTitle}</text>
      </g>
    </svg>
    {!scatter && figure.series.length > 1 && <ul className="foundation-chart-legend">{figure.series.map((series, index) =>
      <li key={series.label[0]}><span className={index % 2 ? 'hatched' : undefined} aria-hidden="true" />{t(...series.label)}</li>)}</ul>}
  </figure>
}
