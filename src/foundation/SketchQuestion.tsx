import { useId, useRef, useState } from 'react'
import { StudyTerms } from '../StudyTerms'
import type { PointerEvent, ReactNode, SVGProps } from 'react'
import type { QuadraticSketch, TrigSketch } from './types'

type Translate = (en: string, zh: string) => string
type StrokePoint = readonly [number, number]

const surface = { width: 420, height: 320, left: 42, right: 402, top: 16, bottom: 290 }

type Sketch = QuadraticSketch | TrigSketch

function plot(graph: Sketch) {
  const [domainMin, domainMax] = graph.xBounds
  const padding = 'shift' in graph ? (domainMax - domainMin) / 9 : 0
  const xMin = domainMin - padding
  const xMax = domainMax + padding
  const [yMin, yMax] = graph.yBounds
  const x = (value: number) => surface.left + (value - xMin) / (xMax - xMin) * (surface.right - surface.left)
  const y = (value: number) => surface.bottom - (value - yMin) / (yMax - yMin) * (surface.bottom - surface.top)
  return { x, y }
}

function QuarterTurnTick({ value, x, bottom }: { value: number; x: number; bottom: number }) {
  const quarters = Math.round(value * 4 / Math.PI)
  const magnitude = Math.abs(quarters)
  const divisor = magnitude % 4 === 0 ? 4 : magnitude % 2 === 0 ? 2 : 1
  const factor = magnitude / divisor
  const numerator = factor === 0 ? '0' : (factor === 1 ? '' : factor) + 'π'
  const sign = quarters < 0 ? '−' : ''
  if (divisor === 4) return <text x={x} y={bottom + 17} textAnchor="middle">{sign}{numerator}</text>

  const halfBar = 3.5 * numerator.length + 1
  const centre = sign ? 4 : 0
  return <g transform={`translate(${x} ${bottom})`} fontSize="12" textAnchor="middle">
    {sign && <text x={centre - halfBar - 5} y="19">{sign}</text>}
    <text x={centre} y="12">{numerator}</text>
    <line x1={centre - halfBar} x2={centre + halfBar} y1="15" y2="15" stroke="currentColor" />
    <text x={centre} y="27">{4 / divisor}</text>
  </g>
}

function ticks([min, max]: readonly [number, number], step: number) {
  const first = Math.ceil(min / step) * step
  return Array.from({ length: Math.floor((max - first) / step) + 1 }, (_, index) => first + index * step)
}

function Grid({ graph, label, children, ...handlers }: SVGProps<SVGSVGElement> & {
  graph: Sketch; label: string; children?: ReactNode
}) {
  const id = useId()
  const { x, y } = plot(graph)
  const { width, height, left, right, top, bottom } = surface
  const trig = 'shift' in graph
  const xTicks = trig ? ticks(graph.xBounds, Math.PI / 4) : ticks(graph.xBounds, 1)
  const yTicks = ticks(graph.yBounds, 2)
  return <svg {...handlers} viewBox={`0 0 ${width} ${height}`} role="img" aria-label={label}>
    <defs><clipPath id={id}><rect x={left} y={top} width={right - left} height={bottom - top} /></clipPath></defs>
    <rect className="foundation-grid-background" x={left} y={top} width={right - left} height={bottom - top} />
    <g className="foundation-grid-lines">
      {xTicks.map(value => <line key={value} x1={x(value)} x2={x(value)} y1={top} y2={bottom} />)}
      {yTicks.map(value => <line key={value} x1={left} x2={right} y1={y(value)} y2={y(value)} />)}
    </g>
    <g className="foundation-grid-axes">
      <line x1={left} x2={right} y1={y(0)} y2={y(0)} />
      <line x1={x(0)} x2={x(0)} y1={top} y2={bottom} />
      <path d={`M ${right - 5} ${y(0) - 4} L ${right} ${y(0)} l -5 4 M ${x(0) - 4} ${top + 5} L ${x(0)} ${top} l 4 5`} />
    </g>
    <g className="foundation-grid-labels">
      {xTicks.map(value => trig
        ? <QuarterTurnTick key={value} value={value} x={x(value)} bottom={bottom} />
        : <text key={value} x={x(value)} y={bottom + 17} textAnchor="middle">{value}</text>)}
      {yTicks.map(value => <text key={value} x={left - 8} y={y(value) + 4} textAnchor="end">{value}</text>)}
      <text x={right + 5} y={y(0) - 7}>x</text>
      <text x={x(0) + 9} y={top + 8}>y</text>
    </g>
    <g clipPath={`url(#${id})`}>{children}</g>
  </svg>
}

function TangentReference({ graph, t }: { graph: TrigSketch; t: Translate }) {
  const [left, right] = graph.xBounds
  const [bottom, top] = graph.yBounds
  const { x, y } = plot(graph)
  const center = Math.round(((left + right) / 2 + graph.shift) / Math.PI) * Math.PI - graph.shift
  const curve = Array.from({ length: 101 }, (_, index) => {
    const height = bottom + (top - bottom) * index / 100
    return x(center + Math.atan(height)) + ',' + y(height)
  }).join(' ')
  return <Grid className="foundation-reference-plot" graph={graph}
    label={t('Reference tangent graph with the two vertical asymptotes', '标出两条竖直渐近线的正切函数标准图')}>
    {[left, right].map(value => <line className="foundation-reference-line" key={value}
      x1={x(value)} x2={x(value)} y1={surface.top} y2={surface.bottom} />)}
    <polyline className="foundation-reference-curve" points={curve} />
    <circle className="foundation-stationary-point" cx={x(center)} cy={y(0)} r="4.5" />
  </Grid>
}

function ReferencePlot({ graph, label }: { graph: QuadraticSketch; label: string }) {
  const [a, b, c] = graph.coefficients
  const [start, end] = graph.xBounds
  const [sx, sy] = graph.stationary
  const { x, y } = plot(graph)
  const curve = Array.from({ length: 101 }, (_, index) => {
    const input = start + (end - start) * index / 100
    return `${x(input)},${y(a * input * input + b * input + c)}`
  }).join(' ')
  return <Grid className="foundation-reference-plot" graph={graph} label={label}>
    <polyline className="foundation-reference-curve" points={curve} />
    <circle className="foundation-stationary-point" cx={x(sx)} cy={y(sy)} r="4.5" />
    <text className="foundation-point-label" x={x(sx) + 9} y={y(sy) - 8}>({sx}, {sy})</text>
  </Grid>
}

function location(event: PointerEvent<SVGSVGElement>): StrokePoint {
  const matrix = event.currentTarget.getScreenCTM()
  const point = matrix ? new DOMPoint(event.clientX, event.clientY).matrixTransform(matrix.inverse()) : null
  return [point?.x ?? 0, point?.y ?? 0]
}

export function SketchQuestion({ graph, solution, t, onComplete }: {
  graph: Sketch; solution: ReactNode; t: Translate; onComplete: () => void
}) {
  const [strokes, setStrokes] = useState<StrokePoint[][]>([])
  const [compared, setCompared] = useState(false)
  const [checked, setChecked] = useState(false)
  const pointer = useRef<number | null>(null)

  function start(event: PointerEvent<SVGSVGElement>) {
    if (!event.isPrimary || event.button !== 0 || pointer.current !== null) return
    const point = location(event)
    if (point[0] < surface.left || point[0] > surface.right ||
      point[1] < surface.top || point[1] > surface.bottom) return
    pointer.current = event.pointerId
    event.currentTarget.setPointerCapture(event.pointerId)
    setStrokes(current => [...current, [point]])
  }

  function move(event: PointerEvent<SVGSVGElement>) {
    if (pointer.current !== event.pointerId) return
    const point = location(event)
    setStrokes(current => {
      const last = current.at(-1)
      return last ? [...current.slice(0, -1), [...last, point]] : current
    })
  }

  function end(event: PointerEvent<SVGSVGElement>) {
    if (pointer.current === event.pointerId) pointer.current = null
  }

  return <>
    <p className="muted"><StudyTerms>{t('Sketch on the grid or on paper, then compare your work.', '在坐标网格或纸上草绘，然后对照标准图。')}</StudyTerms></p>
    <Grid graph={graph} label={t('Blank coordinate grid for your sketch', '草绘用空白坐标网格')}
      className="foundation-sketch-grid" onPointerDown={start} onPointerMove={move} onPointerUp={end}
      onPointerCancel={end} onLostPointerCapture={end}>
      {strokes.map((stroke, index) => stroke.length === 1
        ? <circle key={index} className="foundation-sketch-dot" cx={stroke[0][0]} cy={stroke[0][1]} r="1.7" />
        : <polyline key={index} className="foundation-sketch-ink" points={stroke.map(point => point.join(',')).join(' ')} />)}
    </Grid>
    <div className="actions foundation-answer-actions">
      {!compared && <button className="button" type="button" onClick={() => setCompared(true)}>{t('Compare my sketch', '对照标准图')}</button>}
      <button type="button" disabled={!strokes.length} onClick={() => setStrokes(current => current.slice(0, -1))}>
        {t('Undo last stroke', '撤销上一笔')}
      </button>
      <button type="button" disabled={!strokes.length} onClick={() => setStrokes([])}>{t('Clear sketch', '清空草绘')}</button>
    </div>
    {compared && <section className="foundation-solution" aria-label={t('Sketch self-check', '草绘自检')}>
      <h3><StudyTerms>{t('Reference sketch', '标准草图')}</StudyTerms></h3>
      {'shift' in graph ? <TangentReference graph={graph} t={t} />
        : <ReferencePlot graph={graph} label={t('Reference graph with the stationary point marked', '标出驻点的标准图')} />}
      <p>{solution}</p>
      <div aria-live="polite">{checked ? t('Self-check complete.', '已完成自检。') :
        <button type="button" onClick={() => { setChecked(true); onComplete() }}>{t('Mark self-check complete', '完成自检')}</button>}
      </div>
    </section>}
  </>
}
