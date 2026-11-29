import { useEffect, useRef, useState } from 'react'
import katex from 'katex'
import {
  Box3, BufferGeometry, ConeGeometry, Group, Line, LineBasicMaterial,
  LineDashedMaterial, Mesh, MeshBasicMaterial, OrthographicCamera, Quaternion, Scene, SphereGeometry,
  Vector3, WebGLRenderer,
} from 'three'
import type { Material, Object3D } from 'three'
import { OrbitControls } from 'three/addons/controls/OrbitControls.js'
import { Line2 } from 'three/addons/lines/Line2.js'
import { LineGeometry } from 'three/addons/lines/LineGeometry.js'
import { LineMaterial } from 'three/addons/lines/LineMaterial.js'
import type { Vec } from './vector-math'
import type { Diagram } from './vector-scenes'
import { classroomCanvasColor, classroomColor } from './vector-theme'

type View = 'space' | 'xy' | 'xz' | 'yz'
type CameraAction = 'reset' | 'in' | 'out' | 'left' | 'right' | 'up' | 'down' | 'fit'
type CameraCommand = { id: number; action: CameraAction }
type CanvasProps = {
  diagram: Diagram
  highlighted: readonly string[]
  guides: boolean
  view: View
  command: CameraCommand
  unavailable: string
  label: string
  guideLabel?: string
  presentation?: boolean
}
type RendererInputs = Pick<CanvasProps, 'diagram' | 'highlighted' | 'guides'>
type ProjectedLabel = { at: Vector3; node: HTMLSpanElement; priority: number }
type Rect = { x: number; y: number; w: number; h: number }

const axisColors = ['#864834', '#346e5e', '#495d8f']
const classroomAxisColors = ['#e9a99b', '#a2d3a9', '#b7bde7']
const normalCanvasColor = '#fffefa'
const presets: Record<View, { towardCamera: Vec; up: Vec }> = {
  space: { towardCamera: [1.32, -1.65, 1.22], up: [0, 0, 1] },
  xy: { towardCamera: [0, 0, 1], up: [0, 1, 0] },
  xz: { towardCamera: [0, -1, 0], up: [0, 0, 1] },
  yz: { towardCamera: [1, 0, 0], up: [0, 0, 1] },
}
const worldUp = new Vector3(0, 1, 0)
const toThree = (v: Vec) => new Vector3(...v)
const isFiniteVector = (vector: Vec) => vector.every(Number.isFinite)
const clamp = (n: number, lo: number, hi: number) => Math.max(lo, Math.min(n, hi))

function overlapArea(a: Rect, b: Rect, gap = 0) {
  const w = Math.min(a.x+a.w, b.x+b.w+gap) - Math.max(a.x, b.x-gap)
  const h = Math.min(a.y+a.h, b.y+b.h+gap) - Math.max(a.y, b.y-gap)
  return Math.max(0, w) * Math.max(0, h)
}

function releaseGeometry(group: Object3D) {
  const materials = new Set<Material>()
  group.traverse(object => {
    if (!(object instanceof Mesh || object instanceof Line)) return
    object.geometry.dispose()
    for (const material of Array.isArray(object.material) ? object.material : [object.material]) materials.add(material)
  })
  materials.forEach(material => material.dispose())
}

function diagramPositions(diagram: Diagram, includeRelationPoints: boolean) {
  // Solving only two equations can also yield remote candidate points on skew
  // lines. Include those, as well as the intersection, when the learner fits.
  const points = diagram.points
    .filter(point => includeRelationPoints || !/intersect|crossing|^p[12]$/i.test(point.id))
    .map(point => point.at)
  return [...points, ...diagram.arrows.flatMap(arrow => [arrow.from, arrow.to]), ...diagram.lines.map(line => line.point)]
    .filter(isFiniteVector).map(toThree)
}

function createCanvas(host: HTMLDivElement, initial: RendererInputs & { view: View; presentation: boolean }, onUnavailable: (unavailable: boolean) => void) {
  const canvas = document.createElement('canvas')
  let context: WebGL2RenderingContext | null = null
  let renderer: WebGLRenderer
  try {
    context = canvas.getContext('webgl2', { antialias: true, alpha: true })
    if (!context) return
    renderer = new WebGLRenderer({ canvas, context, antialias: true, alpha: true })
  } catch {
    context?.getExtension('WEBGL_lose_context')?.loseContext()
    return
  }

  const labelsLayer = document.createElement('div')
  labelsLayer.setAttribute('aria-hidden', 'true')
  Object.assign(labelsLayer.style, { position: 'absolute', inset: '0', pointerEvents: 'none', overflow: 'hidden' })
  Object.assign(canvas.style, { position: 'absolute', inset: '0', width: '100%', height: '100%', display: 'block' })
  canvas.setAttribute('aria-hidden', 'true')
  host.append(canvas, labelsLayer)
  renderer.setClearColor(initial.presentation ? classroomCanvasColor : normalCanvasColor, 1)
  const scene = new Scene()
  const content = new Group()
  scene.add(content)
  const camera = new OrthographicCamera(-1, 1, 1, -1)

  let controls: OrbitControls | undefined
  let current: RendererInputs = initial
  let view = initial.view
  let presentation = initial.presentation
  let frame = 0
  let labels: ProjectedLabel[] = []
  let center = new Vector3()
  let radius = 5
  let width = 0
  let height = 0
  let manual = false
  let lost = false

  function placeLabels() {
    const visible = labels.flatMap(item => {
      const p = item.at.clone().project(camera)
      item.node.hidden = ![p.x, p.y, p.z].every(coordinate => Math.abs(coordinate) <= 1)
      return item.node.hidden ? [] : [{
        ...item, x: (p.x+1)*width/2, y: (1-p.y)*height/2,
      }]
    })
    const anchors = visible.filter(item => item.priority > 0).map(({ x, y }) => ({ x: x-4, y: y-4, w: 8, h: 8 }))
    const measured = visible.map(item => ({ ...item, w: item.node.offsetWidth, h: item.node.offsetHeight }))
    const used: Rect[] = []
    for (const { node, x, y, priority, w, h } of measured) {
      const near = presentation ? 9 : 7
      const far = h + near
      const offsets = [
        [near, -h-near], [near, near], [-w-near, -h-near], [-w-near, near],
        [-w/2, -h-near], [-w/2, near], [near, -h/2], [-w-near, -h/2],
        [near, -h-far], [near, far], [-w-near, -h-far], [-w-near, far],
        [far, -h/2], [-w-far, -h/2],
      ]
      const candidates = offsets.map(([dx, dy]) => ({
        x: clamp(x+dx, 3, Math.max(3, width-w-3)),
        y: clamp(y+dy, 3, Math.max(3, height-h-3)), w, h,
      }))
      let choice = candidates[0]
      let best = Number.POSITIVE_INFINITY
      for (const candidate of candidates) {
        const labelOverlap = used.reduce((total, other) => total + overlapArea(candidate, other, 3), 0)
        const anchorOverlap = anchors.reduce((total, other) => total + overlapArea(candidate, other), 0)
        const score = labelOverlap + anchorOverlap * 2
        if (score < best) {
          choice = candidate
          best = score
        }
        if (!score) break
      }
      if (best && priority < 0) {
        node.hidden = true
        continue
      }
      used.push(choice)
      node.style.left = choice.x + 'px'
      node.style.top = choice.y + 'px'
    }
  }

  function queueRender() {
    if (frame || lost || !width || !height) return
    frame = requestAnimationFrame(() => {
      frame = 0
      try {
        renderer.render(scene, camera)
        placeLabels()
      } catch {
        showUnavailable()
      }
    })
  }

  function sizeCamera() {
    const aspect = width / Math.max(height, 1)
    const halfWidth = radius * Math.max(1, aspect)
    const halfHeight = radius * Math.max(1, 1/Math.max(aspect, 0.05))
    camera.left = -halfWidth
    camera.right = halfWidth
    camera.top = halfHeight
    camera.bottom = -halfHeight
    camera.near = Math.max(0.001, radius / 100)
    camera.far = radius * 38
    camera.updateProjectionMatrix()
    queueRender()
  }

  function resize() {
    width = host.clientWidth
    height = host.clientHeight
    if (!width || !height) return
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    renderer.setSize(width, height, false)
    sizeCamera()
  }

  function labelAt(at: Vector3, value: string, color: string, priority: number, highlighted = false, guideMath?: string) {
    const node = document.createElement('span')
    node.className = 'vector-canvas-label'
    node.textContent = value
    if (guideMath) {
      const components = document.createElement('span')
      components.className = 'vector-label-components'
      katex.render(guideMath, components, { throwOnError: false })
      node.classList.add('vector-canvas-label-with-components')
      node.append(components)
    }
    node.style.setProperty('--vector-label-color', color)
    node.style.position = 'absolute'
    node.style.whiteSpace = 'nowrap'
    if (highlighted) node.dataset.highlighted = 'true'
    if (priority === 0) node.dataset.axis = 'true'
    if (priority < 0) node.dataset.tick = 'true'
    labelsLayer.append(node)
    labels.push({ at, node, priority })
  }

  function guideStroke(points: Vector3[], color: string, opacity: number, dash?: [number, number]) {
    const geometry = new BufferGeometry().setFromPoints(points)
    const parameters = { color, opacity, transparent: true, depthWrite: false }
    const material = dash
      ? new LineDashedMaterial({ ...parameters, dashSize: dash[0], gapSize: dash[1] })
      : new LineBasicMaterial(parameters)
    const line = new Line(geometry, material)
    if (dash) line.computeLineDistances()
    content.add(line)
  }

  function solidStroke(from: Vector3, to: Vector3, color: string, linewidth: number) {
    const geometry = new LineGeometry().setPositions([...from.toArray(), ...to.toArray()])
    // Line2 uses the renderer's CSS viewport size; WebGL pixel ratio is applied separately.
    const material = new LineMaterial({ color, linewidth, worldUnits: false, alphaToCoverage: true })
    content.add(new Line2(geometry, material))
  }

  function dot(at: Vector3, r: number, color: string) {
    const mesh = new Mesh(new SphereGeometry(r, 14, 10), new MeshBasicMaterial({ color }))
    mesh.position.copy(at)
    content.add(mesh)
  }

  function rebuild() {
    releaseGeometry(content)
    content.clear()
    labelsLayer.replaceChildren()
    labels = []
    const { diagram, highlighted, guides } = current
    const emphasis = new Set(highlighted)
    const vectorComponents = (columnMath?: string) => guides && columnMath ? '=' + columnMath : undefined
    const markColor = presentation ? classroomColor : (color: string) => color
    const axes = presentation ? classroomAxisColors : axisColors
    const gridColor = presentation ? '#8db4a5' : '#a5b4a8'
    const thickness = radius * 0.006
    const axesLength = radius * 0.92
    const step = 10 ** Math.floor(Math.log10(axesLength/3))
    const gridStep = step * (axesLength/step > 10 ? 5 : axesLength/step > 5 ? 2 : 1)
    const gridWidth = Math.max(gridStep, Math.floor(axesLength / gridStep) * gridStep)
    const axisA = view === 'yz' ? 1 : 0
    const axisB = view === 'xz' || view === 'yz' ? 2 : 1
    const gridNormal = 3-axisA-axisB
    const gridPoint = (a: number, b: number) => new Vector3().setComponent(axisA, a).setComponent(axisB, b)

    if (guides) {
      for (let i = -Math.round(gridWidth/gridStep); i <= Math.round(gridWidth/gridStep); i++) {
        if (!i) continue
        const level = i * gridStep
        guideStroke([gridPoint(-gridWidth, level), gridPoint(gridWidth, level)], gridColor, 0.25)
        guideStroke([gridPoint(level, -gridWidth), gridPoint(level, gridWidth)], gridColor, 0.25)
      }
    }

    const hiddenAxis = { space: -1, xy: 2, xz: 1, yz: 0 }[view]
    for (let i = 0; i < 3; i++) {
      if (i === hiddenAxis) continue
      const end = new Vector3().setComponent(i, axesLength)
      const negative = end.clone().negate()
      const origin = new Vector3()
      guideStroke([negative, origin], axes[i], presentation ? 0.53 : 0.32, [thickness*5, thickness*3])
      solidStroke(origin, end, axes[i], presentation ? 1.9 : 1.2)
      if (guides) {
        const tickPos = new Vector3().setComponent(i, gridStep)
        const tickDirection = new Vector3().setComponent((i+1)%3, thickness * 4)
        guideStroke([tickPos.clone().sub(tickDirection), tickPos.clone().add(tickDirection)], axes[i], 0.6)
        labelAt(tickPos, String(gridStep), axes[i], -1)
      }
      labelAt(end, 'xyz'[i], axes[i], 0)
    }

    for (const object of diagram.lines) {
      const direction = toThree(object.direction)
      if (!isFiniteVector(object.point) || !isFiniteVector(object.direction) || direction.lengthSq() === 0) continue
      direction.normalize()
      const base = toThree(object.point)
      const nearest = base.clone().addScaledVector(direction, center.clone().sub(base).dot(direction))
      const active = emphasis.has(object.id)
      const color = markColor(object.color)
      const span = radius * 16
      solidStroke(nearest.clone().addScaledVector(direction, -span), nearest.clone().addScaledVector(direction, span),
        color, active ? 4 : 3.5)
      const guideMath = guides ? object.guideMath : undefined
      const label = guideMath ? object.label + ':' : object.label
      labelAt(nearest.clone().addScaledVector(direction, radius*0.37), label, color, active ? 3 : 1, active, guideMath)
    }

    for (const arrow of diagram.arrows) {
      if (!isFiniteVector(arrow.from) || !isFiniteVector(arrow.to)) continue
      const from = toThree(arrow.from)
      const to = toThree(arrow.to)
      const active = emphasis.has(arrow.id)
      const color = markColor(arrow.color)
      const guideMath = vectorComponents(arrow.columnMath)
      const delta = to.clone().sub(from)
      const length = delta.length()
      if (length === 0) {
        dot(to, thickness * (active ? 3.3 : 2.5), color)
        labelAt(to, arrow.label, color, active ? 3 : 1, active, guideMath)
        continue
      }
      const headLength = Math.min(thickness * (presentation ? 12 : 9), length * 0.48)
      const headRadius = Math.min(thickness * (presentation ? 4 : 3), length * 0.22)
      const direction = delta.normalize()
      const tail = to.clone().addScaledVector(direction, -headLength)
      solidStroke(from, tail, color, active ? 4 : 3.5)
      const head = new Mesh(new ConeGeometry(headRadius, headLength, 12), new MeshBasicMaterial({ color }))
      head.position.copy(tail).lerp(to, 0.5)
      head.quaternion.setFromUnitVectors(worldUp, direction)
      content.add(head)
      labelAt(from.clone().lerp(to, 0.62), arrow.label, color, active ? 3 : 1, active, guideMath)
    }

    for (const point of diagram.points) {
      if (!isFiniteVector(point.at)) continue
      const at = toThree(point.at)
      const active = emphasis.has(point.id)
      const color = markColor(point.color)
      if (guides && at.lengthSq()) {
        const a = at.getComponent(axisA)
        const b = at.getComponent(axisB)
        const foot = at.clone().setComponent(gridNormal, 0)
        guideStroke([at, foot, gridPoint(a, 0)], color, 0.4, [thickness*8, thickness*5])
        guideStroke([foot, gridPoint(0, b)], color, 0.4, [thickness*8, thickness*5])
      }
      const size = presentation ? 2.9 : 2.1
      dot(at, thickness * (size + (active ? 0.8 : 0)), color)
      const guideMath = vectorComponents(point.columnMath)
      const label = guideMath ? point.label.replace(/ = 0$/, '') : point.label
      labelAt(at, label, color, active ? 4 : 2, active, guideMath)
    }
    labels.sort((a, b) => b.priority - a.priority)
    queueRender()
  }

  function markManual() { manual = true }

  function disconnect() {
    controls?.removeEventListener('change', queueRender)
    controls?.removeEventListener('start', markManual)
    controls?.dispose()
    controls = undefined
  }

  function connect() {
    controls = new OrbitControls(camera, canvas)
    controls.enableRotate = view === 'space'
    controls.minZoom = 0.16
    controls.maxZoom = 10
    controls.target.copy(center)
    controls.update()
    canvas.style.touchAction = view === 'space' ? 'none' : 'pan-y'
    controls.addEventListener('change', queueRender)
    controls.addEventListener('start', markManual)
  }

  function frameView(includeRelationPoints: boolean, preserveDirection = false) {
    const positions = diagramPositions(current.diagram, includeRelationPoints)
    const bounds = new Box3().setFromPoints([new Vector3(), ...positions])
    const target = includeRelationPoints ? bounds.getCenter(new Vector3()) : new Vector3()
    const needed = Math.max(2.5, ...positions.map(p => p.distanceTo(target))) * 1.3
    const direction = preserveDirection ? camera.position.clone().sub(controls?.target ?? center).normalize() : toThree(presets[view].towardCamera).normalize()
    disconnect()
    center = target
    radius = needed
    camera.up.copy(toThree(presets[view].up))
    camera.position.copy(center).addScaledVector(direction, radius*3.2)
    camera.zoom = 1
    camera.lookAt(center)
    sizeCamera()
    connect()
    rebuild()
  }

  function setView(next: View) {
    if (view === next) return
    view = next
    frameView(false)
    manual = false
  }

  function update(data: RendererInputs) {
    if (data.diagram === current.diagram && data.highlighted === current.highlighted && data.guides === current.guides) return
    const diagramChanged = data.diagram !== current.diagram
    current = data
    if (diagramChanged && !manual) {
      const needed = Math.max(2.5, ...diagramPositions(data.diagram, false).map(p => p.distanceTo(center))) * 1.3
      if (needed > radius*1.05) {
        frameView(false, true)
        return
      }
    }
    rebuild()
  }

  function setPresentation(next: boolean) {
    if (presentation === next) return
    presentation = next
    renderer.setClearColor(presentation ? classroomCanvasColor : normalCanvasColor, 1)
    rebuild()
  }

  function apply(command: CameraAction) {
    if (command === 'reset' || command === 'fit') {
      frameView(command === 'fit', command === 'fit')
      manual = command === 'fit'
    } else if (controls) {
      manual = true
      if (command === 'in' || command === 'out') {
        camera.zoom = clamp(camera.zoom * (command === 'in' ? 1.22 : 1/1.22), controls.minZoom, controls.maxZoom)
        camera.updateProjectionMatrix()
      } else if (view === 'space') {
        const offset = camera.position.clone().sub(controls.target)
        const axis = command === 'left' || command === 'right'
          ? camera.up.clone()
          : new Vector3().crossVectors(camera.up, offset).normalize()
        const quaternion = new Quaternion().setFromAxisAngle(axis, (command === 'left' || command === 'up' ? 1 : -1) * Math.PI/12)
        camera.position.copy(controls.target).add(offset.applyQuaternion(quaternion))
      }
      controls.update()
      queueRender()
    }
  }

  function showUnavailable() {
    lost = true
    if (frame) cancelAnimationFrame(frame)
    frame = 0
    canvas.style.visibility = labelsLayer.style.visibility = 'hidden'
    onUnavailable(true)
  }
  function onLost(event: Event) {
    event.preventDefault()
    showUnavailable()
  }
  function onRestored() {
    lost = false
    canvas.style.visibility = labelsLayer.style.visibility = 'visible'
    onUnavailable(false)
    queueRender()
  }

  const observer = typeof ResizeObserver === 'undefined' ? undefined : new ResizeObserver(resize)
  if (observer) observer.observe(host)
  else window.addEventListener('resize', resize)
  canvas.addEventListener('webglcontextlost', onLost)
  canvas.addEventListener('webglcontextrestored', onRestored)
  resize()
  frameView(false)

  return {
    setView, setPresentation, update, apply,
    dispose() {
      observer?.disconnect()
      if (!observer) window.removeEventListener('resize', resize)
      disconnect()
      if (frame) cancelAnimationFrame(frame)
      canvas.removeEventListener('webglcontextlost', onLost)
      canvas.removeEventListener('webglcontextrestored', onRestored)
      releaseGeometry(content)
      renderer.dispose()
      renderer.forceContextLoss()
      canvas.remove()
      labelsLayer.remove()
    },
  }
}

export function VectorCanvas({ unavailable, label, guideLabel, diagram, highlighted, guides, view, command, presentation = false }: CanvasProps) {
  const host = useRef<HTMLDivElement>(null)
  const engine = useRef<ReturnType<typeof createCanvas>>(undefined)
  const first = useRef({ diagram, highlighted, guides, view, presentation })
  const lastCommandId = useRef(command.id)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    if (!host.current) return
    const instance = createCanvas(host.current, first.current, setFailed)
    engine.current = instance
    setFailed(!instance)
    return () => {
      engine.current = undefined
      instance?.dispose()
    }
  }, [])

  useEffect(() => engine.current?.setView(view), [view])
  useEffect(() => engine.current?.setPresentation(presentation), [presentation])
  useEffect(() => engine.current?.update({ diagram, highlighted, guides }), [diagram, highlighted, guides])
  useEffect(() => {
    if (command.id === lastCommandId.current) return
    lastCommandId.current = command.id
    engine.current?.apply(command.action)
  }, [command.id, command.action])

  return <div className="vector-canvas" ref={host} data-presentation={presentation || undefined} role={failed ? undefined : 'img'} aria-label={label} title={guideLabel}>
    {failed && <div className="vector-canvas-fallback" role="status">{unavailable}</div>}
  </div>
}
