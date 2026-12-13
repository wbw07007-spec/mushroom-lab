import type { FoundationFigure } from './types'

type Translate = (en: string, zh: string) => string
type Diagram = Extract<FoundationFigure, { type: 'geometry-diagram' }>

export function GeometryDiagram({ figure, t }: { figure: Diagram; t: Translate }) {
  const { bounds: [minX, maxX, minY, maxY], arcs = [], segments = [], labels = [], points = [] } = figure
  const scale = Math.min(316 / (maxX - minX), 219 / (maxY - minY))
  const height = Math.ceil((maxY - minY) * scale + 54)
  const x = (value: number) => 195 + (value - (minX + maxX) / 2) * scale
  const y = (value: number) => height / 2 - (value - (minY + maxY) / 2) * scale

  return <figure className="foundation-figure">
    <svg className="foundation-diagram foundation-geometry" viewBox={'0 0 390 ' + height} role="img"
      aria-label={[t(...figure.label), ...labels.map(item => item.text)].join(' · ')}>
      {segments.map(({ from, to, dashed }, index) =>
        <line key={index} x1={x(from[0])} y1={y(from[1])} x2={x(to[0])} y2={y(to[1])}
          className={dashed ? 'foundation-guide' : 'foundation-geometry-line'} />)}
      {arcs.map(({ center, radius, start, end, dashed }, index) => {
        const steps = Math.max(2, Math.ceil(Math.abs(end - start) / 4))
        const polyline = Array.from({ length: steps + 1 }, (_, step) => {
          const angle = (start + (end - start) * step / steps) * Math.PI / 180
          return x(center[0] + radius * Math.cos(angle)) + ',' + y(center[1] + radius * Math.sin(angle))
        }).join(' ')
        return <polyline key={index} points={polyline}
          className={dashed ? 'foundation-guide' : 'foundation-geometry-line'} />
      })}
      {points.map(([a, b]) => <circle key={a + ',' + b} cx={x(a)} cy={y(b)} r="3.1" />)}
      {labels.map(({ at, text }, index) => <text key={index} x={x(at[0])} y={y(at[1])} textAnchor="middle">{text}</text>)}
    </svg>
  </figure>
}
