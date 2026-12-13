import { useEffect, useRef } from 'react'
import type { Task } from './content/questions'
import { formatExactEntry } from './foundation/answer-notation'
import { MathText } from './MathText'

export function SignGraph({ graph, showSolution = true, t = (en: string) => en }: {
  graph: NonNullable<Task['signGraph']>;
  showSolution?: boolean;
  t?: (en: string, zh: string) => string;
}) {
  const ref = useRef<HTMLCanvasElement>(null)
  const [first, second] = graph.labels
  const [a, b] = graph.roots
  const span = b - a
  const left = a - span * .28
  const right = b + span * .28
  const height = showSolution ? 182 : 140
  const yAxis = left < 0 && right > 0 ? 25 - left * 350 / (right - left) : undefined
  const gradientAxis = graph.quantity === 'dy/dx'
  const quantity = graph.quantity ?? 'The discriminant'
  const inside = graph.region === 'inside'
  const positive = inside === Boolean(graph.opensDown)
  const description = showSolution ? t(
    `${quantity} is ${positive ? 'positive' : 'negative'} ${inside
      ? `between ${first} and ${second}`
      : `to the left of ${first} and to the right of ${second}`}. ${graph.includeRoots ? 'The solution includes both intercepts.' : ''}`.trim(),
    `${quantity} ${inside ? `在 ${first} 与 ${second} 之间` : `在 ${first} 左侧和 ${second} 右侧`}为${positive ? '正' : '负'}。${graph.includeRoots ? '解集包含两个端点。' : ''}`,
  ) : t(
    'A parabola opening ' + (graph.opensDown ? 'downwards' : 'upwards') + ' with intercepts at ' + first + ' and ' + second + '.',
    '开口向' + (graph.opensDown ? '下' : '上') + '的抛物线，与横轴的交点横坐标为 ' + first + ' 和 ' + second + '。',
  )

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const c = canvas.getContext('2d')
    if (!c) return
    const x = (value: number) => 25 + (value - left) * 350 / (right - left)
    const y = (value: number) => 73 - (graph.opensDown ? -112 : 112) * (value - a) * (value - b) / (span * span)
    c.clearRect(0, 0, canvas.width, canvas.height)
    c.strokeStyle = '#68746b'
    c.lineWidth = 1
    c.beginPath()
    c.moveTo(23, 73)
    c.lineTo(376, 73)
    if (yAxis !== undefined) {
      c.moveTo(yAxis, 19)
      c.lineTo(yAxis, 111)
    }
    c.stroke()
    c.strokeStyle = '#286b9c'
    c.lineWidth = 2
    c.beginPath()
    c.moveTo(x(left), y(left))
    for (let i = 1; i <= 96; i++) {
      const value = left + (right-left)*i/96
      c.lineTo(x(value), y(value))
    }
    c.stroke()
    c.fillStyle = '#173a30'
    c.font = '13px system-ui'
    if (!gradientAxis) c.fillText(graph.quantity ?? 'Δ', yAxis === undefined ? 16 : yAxis + 4, 17)
    c.fillText(graph.variable, 382, 77)
    for (const root of [a, b]) {
      c.fillStyle = '#173a30'
      c.strokeStyle = '#173a30'
      c.beginPath()
      c.arc(x(root), 73, 3, 0, 2*Math.PI)
      c.fill()
      c.stroke()
    }
    if (showSolution) {
      const axis = 145
      c.lineWidth = 1
      c.strokeStyle = '#68746b'
      c.beginPath()
      c.moveTo(25, axis)
      c.lineTo(375, axis)
      c.stroke()
      c.lineWidth = 2.5
      c.strokeStyle = '#ad4d28'
      c.beginPath()
      if (inside) {
        c.moveTo(x(a), axis)
        c.lineTo(x(b), axis)
      } else {
        c.moveTo(x(a), axis)
        c.lineTo(25, axis)
        c.lineTo(31, axis - 4)
        c.moveTo(25, axis)
        c.lineTo(31, axis + 4)
        c.moveTo(x(b), axis)
        c.lineTo(375, axis)
        c.lineTo(369, axis - 4)
        c.moveTo(375, axis)
        c.lineTo(369, axis + 4)
      }
      c.stroke()
      for (const root of [a, b]) {
        c.fillStyle = graph.includeRoots ? '#ad4d28' : '#fffdf6'
        c.beginPath()
        c.arc(x(root), axis, 4, 0, 2 * Math.PI)
        c.fill()
        c.stroke()
      }
    }
  }, [a, b, gradientAxis, graph, inside, left, right, showSolution, span, yAxis])

  return <div className="sign-graph-frame" aria-label={description} role="img">
    <canvas className="sign-graph" ref={ref} width={400} height={height} aria-hidden="true" />
    {gradientAxis && <span className="sign-graph-label sign-graph-axis-label"
      style={{ left: (yAxis === undefined ? 16 : yAxis + 4) / 4 + '%', top: 13 / height * 100 + '%' }} aria-hidden="true">
      <MathText value={String.raw`$\frac{\mathrm{d}y}{\mathrm{d}x}$`} />
    </span>}
    {(showSolution ? [120, 165] : [120]).map(top => ([[a, first], [b, second]] as const).map(([root, label]) => {
      const math = formatExactEntry(label)
      return <span key={`${top}-${root}`} className="sign-graph-label"
        style={{ left: (25 + (root - left) * 350 / (right - left)) / 4 + '%', top: top / height * 100 + '%' }}
        aria-hidden="true">{math ? <MathText value={'$' + math + '$'} /> : label}</span>
    }))}
  </div>
}
