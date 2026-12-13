import { useEffect, useRef } from 'react'
import type { PointerEvent as ReactPointerEvent } from 'react'
import { traceFunctionCurve } from './function-curve'

export type PlotViewport = { x: number; y: number; scale: number }
export type PlotCurve = { id: string; color: string; evaluate: (x: number) => number }
type Coordinate = { x: number; y: number }

export function clampPlotScale(scale: number) {
  return Math.max(6, Math.min(900, scale))
}

function gridStep(scale: number) {
  const target = 72 / scale
  const decade = 10 ** Math.floor(Math.log10(target))
  return ([1, 2, 5, 10].find(value => value * decade >= target) ?? 10) * decade
}

function drawAxes(ctx: CanvasRenderingContext2D, width: number, height: number, view: PlotViewport) {
  const left = view.x - width / (2 * view.scale)
  const bottom = view.y - height / (2 * view.scale)
  const step = gridStep(view.scale)
  const originX = -left * view.scale
  const originY = height + bottom * view.scale
  const axisX = Math.max(14, Math.min(height - 17, originY))
  const axisY = Math.max(20, Math.min(width - 28, originX))
  const countX = Math.ceil(width / (step * view.scale)) + 1
  const countY = Math.ceil(height / (step * view.scale)) + 1
  ctx.strokeStyle = '#dde6dd'
  ctx.fillStyle = '#536158'
  ctx.lineWidth = 1
  ctx.font = '12px system-ui, sans-serif'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'top'
  for (let i = 0; i < countX; i++) {
    const value = (Math.ceil(left / step) + i) * step
    const x = (value - left) * view.scale
    ctx.beginPath()
    ctx.moveTo(x, 0)
    ctx.lineTo(x, height)
    ctx.stroke()
    if (value !== 0 && x > 12 && x < width - 12) ctx.fillText(String(Number(value.toPrecision(6))), x, axisX + 4)
  }
  ctx.textAlign = 'right'
  ctx.textBaseline = 'middle'
  for (let i = 0; i < countY; i++) {
    const value = (Math.ceil(bottom / step) + i) * step
    const y = height - (value - bottom) * view.scale
    ctx.beginPath()
    ctx.moveTo(0, y)
    ctx.lineTo(width, y)
    ctx.stroke()
    if (value !== 0 && y > 10 && y < height - 10) ctx.fillText(String(Number(value.toPrecision(6))), axisY - 5, y)
  }
  ctx.strokeStyle = '#657f71'
  ctx.lineWidth = 1.25
  ctx.beginPath()
  if (originY >= 0 && originY <= height) {
    ctx.moveTo(0, originY)
    ctx.lineTo(width, originY)
  }
  if (originX >= 0 && originX <= width) {
    ctx.moveTo(originX, 0)
    ctx.lineTo(originX, height)
  }
  ctx.stroke()
  ctx.fillStyle = '#274a3b'
  ctx.font = '600 14px system-ui, sans-serif'
  ctx.fillText('x', width - 9, axisX - 10)
  ctx.fillText('y', axisY + 15, 12)
  if (originX > 18 && originX < width && originY >= 0 && originY < height - 10) {
    ctx.fillText('0', originX - 5, originY + 9)
  }
}

function drawCurve(ctx: CanvasRenderingContext2D, curve: PlotCurve, width: number, height: number, view: PlotViewport) {
  const fromPixel = (pixel: number) => view.x + (pixel - width / 2) / view.scale
  const at = (pixel: number) => height / 2 - (curve.evaluate(fromPixel(pixel)) - view.y) * view.scale
  ctx.strokeStyle = curve.color
  ctx.lineWidth = 2.25
  ctx.lineJoin = 'round'
  ctx.lineCap = 'round'
  ctx.beginPath()
  let pathEnd: number | undefined
  traceFunctionCurve(width, height, at, (left, leftY, right, rightY) => {
    if (left !== pathEnd) ctx.moveTo(left, leftY)
    ctx.lineTo(right, rightY)
    pathEnd = right
  })
  ctx.stroke()
}

function draw(canvas: HTMLCanvasElement, curves: readonly PlotCurve[], view: PlotViewport) {
  const width = canvas.clientWidth
  const height = canvas.clientHeight
  if (!width || !height) return
  const dpr = Math.min(window.devicePixelRatio || 1, 2)
  const pixelWidth = Math.round(width * dpr)
  const pixelHeight = Math.round(height * dpr)
  if (canvas.width !== pixelWidth) canvas.width = pixelWidth
  if (canvas.height !== pixelHeight) canvas.height = pixelHeight
  const ctx = canvas.getContext('2d')
  if (!ctx) return
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  ctx.fillStyle = '#fffefa'
  ctx.fillRect(0, 0, width, height)
  drawAxes(ctx, width, height, view)
  for (const curve of curves) drawCurve(ctx, curve, width, height, view)
}

function anchoredViewport(view: PlotViewport, before: Coordinate, after: Coordinate, scale: number): PlotViewport {
  return { scale,
    x: view.x + before.x / view.scale - after.x / scale,
    y: view.y - before.y / view.scale + after.y / scale }
}

export function FunctionPlot({ curves, viewport, onViewportChange, onResize, label }: {
  curves: readonly PlotCurve[]
  viewport: PlotViewport
  onViewportChange: (view: PlotViewport) => void
  onResize?: (size: { width: number; height: number }) => void
  label: string
}) {
  const element = useRef<HTMLCanvasElement>(null)
  const live = useRef({ curves, viewport, onViewportChange })
  live.current = { curves, viewport, onViewportChange }
  const pointers = useRef(new Map<number, Coordinate>())

  function update(view: PlotViewport) {
    live.current.viewport = view
    live.current.onViewportChange(view)
  }

  function relative(canvas: HTMLCanvasElement, clientX: number, clientY: number): Coordinate {
    const rect = canvas.getBoundingClientRect()
    return { x: clientX - (rect.left + rect.width / 2), y: clientY - (rect.top + rect.height / 2) }
  }

  useEffect(() => {
    const canvas = element.current
    if (!canvas) return
    const redraw = () => {
      if (canvas.clientWidth && canvas.clientHeight) {
        onResize?.({ width: canvas.clientWidth, height: canvas.clientHeight })
      }
      draw(canvas, live.current.curves, live.current.viewport)
    }
    const observer = new ResizeObserver(redraw)
    observer.observe(canvas)
    function wheel(event: WheelEvent) {
      if (!element.current) return
      event.preventDefault()
      const point = relative(element.current, event.clientX, event.clientY)
      const view = live.current.viewport
      const delta = event.deltaY * (event.deltaMode === 1 ? 14 : event.deltaMode === 2 ? 200 : 1)
      const scale = clampPlotScale(view.scale * Math.exp(-delta * 0.002))
      update(anchoredViewport(view, point, point, scale))
    }
    canvas.addEventListener('wheel', wheel, { passive: false })
    return () => {
      observer.disconnect()
      canvas.removeEventListener('wheel', wheel)
    }
  }, [onResize])

  useEffect(() => {
    const canvas = element.current
    if (!canvas) return
    const frame = requestAnimationFrame(() => draw(canvas, curves, viewport))
    return () => cancelAnimationFrame(frame)
  }, [curves, viewport])

  function pointerDown(event: ReactPointerEvent<HTMLCanvasElement>) {
    if (event.button !== 0 || pointers.current.size >= 2) return
    const canvas = event.currentTarget
    pointers.current.set(event.pointerId, relative(canvas, event.clientX, event.clientY))
    canvas.setPointerCapture(event.pointerId)
  }

  function pointerMove(event: ReactPointerEvent<HTMLCanvasElement>) {
    const previous = pointers.current.get(event.pointerId)
    if (!previous) return
    const next = relative(event.currentTarget, event.clientX, event.clientY)
    const other = [...pointers.current].find(([id]) => id !== event.pointerId)?.[1]
    pointers.current.set(event.pointerId, next)
    const view = live.current.viewport
    if (!other) {
      update(anchoredViewport(view, previous, next, view.scale))
      return
    }
    const startLength = Math.hypot(previous.x - other.x, previous.y - other.y)
    const endLength = Math.hypot(next.x - other.x, next.y - other.y)
    const scale = startLength > 0 ? clampPlotScale(view.scale * endLength / startLength) : view.scale
    const midpoint = (point: Coordinate) => ({ x: (point.x + other.x) / 2, y: (point.y + other.y) / 2 })
    update(anchoredViewport(view, midpoint(previous), midpoint(next), scale))
  }

  function finishPointer(event: ReactPointerEvent<HTMLCanvasElement>) {
    pointers.current.delete(event.pointerId)
  }

  return <canvas className="fl-canvas" ref={element} role="img" aria-label={label} tabIndex={0}
    onPointerDown={pointerDown} onPointerMove={pointerMove} onPointerUp={finishPointer}
    onPointerCancel={finishPointer} onLostPointerCapture={finishPointer}
    onKeyDown={event => {
      const view = live.current.viewport
      const offset = 36 / view.scale
      switch (event.key) {
        case 'ArrowLeft': update({ ...view, x: view.x - offset }); break
        case 'ArrowRight': update({ ...view, x: view.x + offset }); break
        case 'ArrowUp': update({ ...view, y: view.y + offset }); break
        case 'ArrowDown': update({ ...view, y: view.y - offset }); break
        case '+': update({ ...view, scale: clampPlotScale(view.scale * 1.25) }); break
        case '-': update({ ...view, scale: clampPlotScale(view.scale * 0.8) }); break
        default: return
      }
      event.preventDefault()
    }} />
}
