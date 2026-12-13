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
import { displayedComponentSteps } from './vector-component-selection'
import type { SelectedGuide } from './vector-component-selection'
import type { ComponentAxis, Vec } from './vector-math'
import { formatVectorNumber } from './vector-scenes'
import type { Diagram } from './vector-scenes'
import { classroomCanvasColor, classroomColor } from './vector-theme'

type View = 'space' | 'xy' | 'xz' | 'yz'
type CameraAction = 'reset' | 'in' | 'out' | 'left' | 'right' | 'up' | 'down' | 'fit'
type CameraCommand = { id: number; action: CameraAction }
type DragHandle = { id: string; at: Vec; color: string }
type CanvasProps = {
  diagram: Diagram
  highlighted: readonly string[]
  guides: boolean
  inspectComponents: boolean
  selectedGuides: readonly SelectedGuide[]
  componentLanguage: 'en' | 'zh'
  onComponentSelect: (id: string, axis: ComponentAxis | null) => void
  dragHandles?: readonly DragHandle[]
  onHandleDrag?: (id: string, at: Vec) => void
  pickPointIds?: readonly string[]
  onPointSelect?: (id: string) => void
  view: View
  command: CameraCommand
  unavailable: string
  label: string
  guideLabel?: string
  presentation?: boolean
}
type RendererInputs = Pick<CanvasProps, 'diagram' | 'highlighted' | 'guides' | 'inspectComponents' | 'selectedGuides' | 'componentLanguage' | 'dragHandles' | 'pickPointIds'>
type ColumnLabel = { id: string; components: Vec }
type VectorTarget = { id: string; from: Vector3; to: Vector3 }
type ProjectedLabel = { at: Vector3; node: HTMLSpanElement; priority: number }
type Rect = { x: number; y: number; w: number; h: number }

const componentAxes = ['x', 'y', 'z'] as const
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

function createCanvas(
  host: HTMLDivElement,
  initial: RendererInputs & { view: View; presentation: boolean },
  onUnavailable: (unavailable: boolean) => void,
  onComponentSelect: CanvasProps['onComponentSelect'],
  onHandleDrag: NonNullable<CanvasProps['onHandleDrag']>,
  onPointSelect: NonNullable<CanvasProps['onPointSelect']>,
) {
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
  const handlesLayer = document.createElement('div')
  Object.assign(labelsLayer.style, { position: 'absolute', inset: '0', pointerEvents: 'none', overflow: 'hidden' })
  Object.assign(handlesLayer.style, { position: 'absolute', inset: '0', pointerEvents: 'none' })
  Object.assign(canvas.style, { position: 'absolute', inset: '0', width: '100%', height: '100%', display: 'block' })
  canvas.setAttribute('aria-hidden', 'true')
  host.append(canvas, labelsLayer, handlesLayer)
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
  let vectorTargets: VectorTarget[] = []
  let center = new Vector3()
  let radius = 5
  let width = 0
  let height = 0
  let manual = false
  let lost = false
  let restoreComponentFocus: { id: string; axis?: string } | undefined
  let pointerStart: { id: number; x: number; y: number } | undefined
  let drag: { pointer: number; id: string; x: number; y: number; at: Vec; projection: Vector3 } | undefined
  const handleNodes = new Map<string, HTMLSpanElement>()

  function placeHandles() {
    const visible = view === 'space' ? [] : current.dragHandles ?? []
    for (const [id, node] of handleNodes) {
      if (visible.some(handle => handle.id === id)) continue
      node.remove()
      handleNodes.delete(id)
      if (drag?.id === id) finishDrag()
    }
    for (const { id, at, color } of visible) {
      let node = handleNodes.get(id)
      if (!node) {
        node = document.createElement('span')
        node.className = 'vl-drag-handle'
        node.dataset.dragHandle = id
        node.setAttribute('aria-hidden', 'true')
        handleNodes.set(id, node)
        handlesLayer.append(node)
      }
      const projected = toThree(at).project(camera)
      node.hidden = ![projected.x, projected.y, projected.z].every(value => Math.abs(value) <= 1)
      node.style.setProperty('--handle-color', color)
      node.style.left = (projected.x + 1) * width / 2 + 'px'
      node.style.top = (1 - projected.y) * height / 2 + 'px'
    }
  }

  function startDrag(event: PointerEvent) {
    if (!event.isPrimary || event.button !== 0 || view === 'space') return
    const id = event.target instanceof HTMLElement ? event.target.dataset.dragHandle : undefined
    const handle = current.dragHandles?.find(handle => handle.id === id)
    if (!handle) return
    event.preventDefault()
    handlesLayer.setPointerCapture(event.pointerId)
    if (controls) controls.enabled = false
    manual = true
    drag = { pointer: event.pointerId, id: handle.id, x: event.clientX, y: event.clientY,
      at: handle.at, projection: toThree(handle.at).project(camera) }
  }

  function moveDrag(event: PointerEvent) {
    if (!drag || drag.pointer !== event.pointerId || !width || !height) return
    const location = drag.projection.clone()
    location.x += 2 * (event.clientX - drag.x) / width
    location.y -= 2 * (event.clientY - drag.y) / height
    location.unproject(camera)
    const [x, y, z] = drag.at
    onHandleDrag(drag.id, [view === 'yz' ? x : location.x,
      view === 'xz' ? y : location.y, view === 'xy' ? z : location.z])
  }

  function finishDrag(event?: PointerEvent) {
    if (!drag || (event && event.pointerId !== drag.pointer)) return
    const pointer = drag.pointer
    drag = undefined
    if (handlesLayer.hasPointerCapture(pointer)) handlesLayer.releasePointerCapture(pointer)
    if (controls) controls.enabled = true
  }

  handlesLayer.addEventListener('pointerdown', startDrag)
  handlesLayer.addEventListener('pointermove', moveDrag)
  handlesLayer.addEventListener('pointerup', finishDrag)
  handlesLayer.addEventListener('pointercancel', finishDrag)
  handlesLayer.addEventListener('lostpointercapture', finishDrag)

  function selectColumnRow(event: MouseEvent) {
    const row = event.target instanceof Element ? event.target.closest<HTMLButtonElement>('button[data-vector-id], button[data-point-id]') : null
    if (row?.dataset.pointId) {
      onPointSelect(row.dataset.pointId)
      return
    }
    const axis = componentAxes.find(value => value === row?.dataset.componentAxis) ?? null
    if (row?.dataset.vectorId) onComponentSelect(row.dataset.vectorId, axis)
  }
  labelsLayer.addEventListener('click', selectColumnRow)

  function startVectorPick(event: PointerEvent) {
    pointerStart = event.isPrimary && event.button === 0 && current.inspectComponents
      ? { id: event.pointerId, x: event.clientX, y: event.clientY } : undefined
  }

  function cancelVectorPick() { pointerStart = undefined }

  function moveVectorPick(event: PointerEvent) {
    if (pointerStart && Math.hypot(event.clientX - pointerStart.x, event.clientY - pointerStart.y) > 5) cancelVectorPick()
  }

  function pickVector(event: PointerEvent) {
    const start = pointerStart
    pointerStart = undefined
    // Drags and two-finger gestures belong to the camera and never pick a vector.
    if (!current.inspectComponents || !start || start.id !== event.pointerId ||
      Math.hypot(event.clientX - start.x, event.clientY - start.y) > 5) return
    const bounds = canvas.getBoundingClientRect()
    const x = event.clientX - bounds.left
    const y = event.clientY - bounds.top
    const tolerance = event.pointerType === 'touch' ? 15 : 9
    let best: { id: string; distance: number; depth: number } | undefined
    for (const target of vectorTargets) {
      const from = target.from.clone().project(camera)
      const to = target.to.clone().project(camera)
      const ax = (from.x + 1) * width / 2
      const ay = (1 - from.y) * height / 2
      const dx = (to.x - from.x) * width / 2
      const dy = (from.y - to.y) * height / 2
      const lengthSquared = dx * dx + dy * dy
      const closest = lengthSquared === 0 ? 0 : clamp(((x - ax) * dx + (y - ay) * dy) / lengthSquared, 0, 1)
      const distance = Math.hypot(x - ax - closest * dx, y - ay - closest * dy)
      const depth = from.z + closest * (to.z - from.z)
      if (distance > tolerance || Math.abs(depth) > 1) continue
      if (!best || distance < best.distance || (distance === best.distance && depth < best.depth)) {
        best = { id: target.id, distance, depth }
      }
    }
    if (best) onComponentSelect(best.id, null)
  }
  canvas.addEventListener('pointerdown', startVectorPick)
  canvas.addEventListener('pointermove', moveVectorPick)
  canvas.addEventListener('pointerup', pickVector)
  canvas.addEventListener('pointercancel', cancelVectorPick)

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
        placeHandles()
        if (restoreComponentFocus && document.activeElement === document.body) {
          const { id, axis } = restoreComponentFocus
          Array.from(labelsLayer.querySelectorAll<HTMLButtonElement>('button[data-vector-id]'))
            .find(row => row.dataset.vectorId === id && row.dataset.componentAxis === axis && !row.closest('[hidden]'))
            ?.focus({ preventScroll: true })
        }
        restoreComponentFocus = undefined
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
    finishDrag()
    width = host.clientWidth
    height = host.clientHeight
    if (!width || !height) return
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    renderer.setSize(width, height, false)
    sizeCamera()
  }

  function labelAt(at: Vector3, value: string, color: string, priority: number, highlighted = false, column?: ColumnLabel, pointId?: string) {
    const node = document.createElement('span')
    node.className = 'vector-canvas-label'
    if (pointId && current.pickPointIds?.includes(pointId)) {
      const trigger = document.createElement('button')
      trigger.type = 'button'
      trigger.className = 'vector-guide-trigger'
      trigger.dataset.pointId = pointId
      trigger.textContent = value
      trigger.setAttribute('aria-label', current.componentLanguage === 'zh' ? `选取点 ${value}` : `Select point ${value}`)
      node.append(trigger)
      priority = Math.max(priority, 5)
    } else if (current.inspectComponents && column) {
      const selection = current.selectedGuides.find(guide => guide.id === column.id)
      const trigger = document.createElement('button')
      trigger.type = 'button'
      trigger.className = 'vector-guide-trigger'
      trigger.dataset.vectorId = column.id
      trigger.textContent = value
      trigger.setAttribute('aria-expanded', String(Boolean(selection)))
      const triggerName = current.componentLanguage === 'zh' ? `向量 ${value} 的分量` : `Vector ${value} components`
      trigger.setAttribute('aria-label', triggerName)
      trigger.title = triggerName
      node.append(trigger)
      if (selection) {
        const operator = document.createElement('span')
        operator.textContent = '='
        operator.setAttribute('aria-hidden', 'true')
        const matrix = document.createElement('span')
        matrix.className = 'vector-label-components'
        const colors = presentation ? classroomAxisColors : axisColors
        column.components.forEach((component, index) => {
          const axis = componentAxes[index]
          const row = document.createElement('button')
          row.type = 'button'
          row.className = 'vector-component-row'
          row.dataset.vectorId = column.id
          row.dataset.componentAxis = axis
          row.style.setProperty('--component-axis-color', colors[index])
          row.setAttribute('aria-pressed', String(selection.axis === axis))
          const name = current.componentLanguage === 'zh'
            ? `${value} 的 ${axis} 分量 ${component}`
            : `${value}, ${axis} component ${component}`
          row.setAttribute('aria-label', name)
          row.title = name
          const numeral = document.createElement('span')
          numeral.className = 'vector-component-number'
          katex.render(formatVectorNumber(component), numeral, { throwOnError: false })
          const axisLabel = document.createElement('span')
          axisLabel.className = 'vector-component-axis'
          axisLabel.textContent = axis
          row.append(numeral, axisLabel)
          matrix.append(row)
        })
        node.classList.add('vector-canvas-label-with-components')
        node.append(operator, matrix)
        priority = 7
      }
    } else {
      node.textContent = value
      node.setAttribute('aria-hidden', 'true')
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

  function drawArrow(from: Vector3, to: Vector3, color: string, width: number, thickness: number) {
    const direction = to.clone().sub(from)
    const length = direction.length()
    if (length === 0) return false
    direction.normalize()
    const headLength = Math.min(thickness * (presentation ? 12 : 9), length * 0.48)
    const headRadius = Math.min(thickness * (presentation ? 4 : 3), length * 0.22)
    const tail = to.clone().addScaledVector(direction, -headLength)
    solidStroke(from, tail, color, width)
    const head = new Mesh(new ConeGeometry(headRadius, headLength, 12), new MeshBasicMaterial({ color }))
    head.position.copy(tail).lerp(to, 0.5)
    head.quaternion.setFromUnitVectors(worldUp, direction)
    content.add(head)
    return true
  }

  function rebuild() {
    releaseGeometry(content)
    content.clear()
    const focused = document.activeElement
    if (focused instanceof HTMLButtonElement && labelsLayer.contains(focused) && focused.dataset.vectorId) {
      restoreComponentFocus = { id: focused.dataset.vectorId, axis: focused.dataset.componentAxis }
    }
    labelsLayer.replaceChildren()
    labels = []
    vectorTargets = []
    const { diagram, highlighted, guides, selectedGuides } = current
    const emphasis = new Set(highlighted)
    const selectedIds = new Set(selectedGuides.map(guide => guide.id))
    const selectedAxes = new Set(selectedGuides.map(guide => guide.axis))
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
      const active = selectedAxes.has(componentAxes[i])
      guideStroke([negative, origin], axes[i], active ? 0.93 : presentation ? 0.53 : 0.32, [thickness*5, thickness*3])
      solidStroke(origin, end, axes[i], active ? 3.4 : presentation ? 1.9 : 1.2)
      if (guides) {
        const tickPos = new Vector3().setComponent(i, gridStep)
        const tickDirection = new Vector3().setComponent((i+1)%3, thickness * 4)
        guideStroke([tickPos.clone().sub(tickDirection), tickPos.clone().add(tickDirection)], axes[i], 0.6)
        labelAt(tickPos, String(gridStep), axes[i], -1)
      }
      labelAt(end, componentAxes[i], axes[i], 0, active)
    }

    for (const object of diagram.lines) {
      const direction = toThree(object.direction)
      if (!isFiniteVector(object.point) || !isFiniteVector(object.direction) || direction.lengthSq() === 0) continue
      direction.normalize()
      const base = toThree(object.point)
      const nearest = base.clone().addScaledVector(direction, center.clone().sub(base).dot(direction))
      const active = emphasis.has(object.id) || selectedIds.has(object.id)
      const color = markColor(object.color)
      const span = radius * 16
      const from = nearest.clone().addScaledVector(direction, -span)
      const to = nearest.clone().addScaledVector(direction, span)
      solidStroke(from, to, color, active ? 4 : 3.5)
      const label = current.inspectComponents && object.directionLabel ? `${object.label}: ${object.directionLabel}` : object.label
      const column = object.directionLabel ? { id: object.id, components: object.direction } : undefined
      if (current.inspectComponents && column) vectorTargets.push({ id: object.id, from, to })
      labelAt(nearest.clone().addScaledVector(direction, radius*0.37), label, color, active ? 3 : 1, active, column)
    }

    for (const arrow of diagram.arrows) {
      if (!isFiniteVector(arrow.from) || !isFiniteVector(arrow.to)) continue
      const from = toThree(arrow.from)
      const to = toThree(arrow.to)
      const active = emphasis.has(arrow.id) || selectedIds.has(arrow.id)
      const color = markColor(arrow.color)
      const column = arrow.components ? { id: arrow.id, components: arrow.components } : undefined
      if (current.inspectComponents && column) vectorTargets.push({ id: arrow.id, from, to })
      if (!drawArrow(from, to, color, active ? 4 : 3.5, thickness)) {
        dot(to, thickness * (active ? 3.3 : 2.5), color)
      }
      labelAt(from.clone().lerp(to, 0.62), arrow.label, color, active ? 3 : 1, active, column)
    }

    for (const point of diagram.points) {
      if (!isFiniteVector(point.at)) continue
      const at = toThree(point.at)
      const active = emphasis.has(point.id) || selectedIds.has(point.id)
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
      const column = point.components ? { id: point.id, components: point.components } : undefined
      const label = column && selectedIds.has(point.id) ? point.label.replace(/ = 0$/, '') : point.label
      if (current.inspectComponents && column) vectorTargets.push({ id: point.id, from: at, to: at })
      labelAt(at, label, color, active ? 4 : 2, active, column, point.id)
    }
    for (const component of displayedComponentSteps(selectedGuides)) {
      const { active } = component
      const color = axes[componentAxes.indexOf(component.axis)]
      const from = toThree(component.from)
      const to = toThree(component.to)
      if (!drawArrow(from, to, color, active ? 4 : 2.6, thickness * 0.8) && active) dot(from, thickness * 3, color)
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
    if (includeRelationPoints) positions.push(...displayedComponentSteps(current.selectedGuides).flatMap(step => [toThree(step.from), toThree(step.to)]))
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
    finishDrag()
    view = next
    frameView(false)
    manual = false
  }

  function update(data: RendererInputs) {
    if (data.diagram === current.diagram && data.highlighted === current.highlighted && data.guides === current.guides &&
      data.inspectComponents === current.inspectComponents && data.selectedGuides === current.selectedGuides &&
      data.componentLanguage === current.componentLanguage && data.dragHandles === current.dragHandles &&
      data.pickPointIds === current.pickPointIds) return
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
      finishDrag()
      observer?.disconnect()
      if (!observer) window.removeEventListener('resize', resize)
      disconnect()
      if (frame) cancelAnimationFrame(frame)
      canvas.removeEventListener('webglcontextlost', onLost)
      canvas.removeEventListener('webglcontextrestored', onRestored)
      canvas.removeEventListener('pointerdown', startVectorPick)
      canvas.removeEventListener('pointermove', moveVectorPick)
      canvas.removeEventListener('pointerup', pickVector)
      canvas.removeEventListener('pointercancel', cancelVectorPick)
      releaseGeometry(content)
      renderer.dispose()
      renderer.forceContextLoss()
      canvas.remove()
      labelsLayer.removeEventListener('click', selectColumnRow)
      handlesLayer.removeEventListener('pointerdown', startDrag)
      handlesLayer.removeEventListener('pointermove', moveDrag)
      handlesLayer.removeEventListener('pointerup', finishDrag)
      handlesLayer.removeEventListener('pointercancel', finishDrag)
      handlesLayer.removeEventListener('lostpointercapture', finishDrag)
      labelsLayer.remove()
      handlesLayer.remove()
    },
  }
}

export function VectorCanvas({
  unavailable, label, guideLabel, diagram, highlighted, guides, inspectComponents, selectedGuides,
  componentLanguage, onComponentSelect, dragHandles, onHandleDrag, pickPointIds, onPointSelect, view, command, presentation = false,
}: CanvasProps) {
  const host = useRef<HTMLDivElement>(null)
  const engine = useRef<ReturnType<typeof createCanvas>>(undefined)
  const first = useRef({ diagram, highlighted, guides, inspectComponents, selectedGuides, componentLanguage, dragHandles, pickPointIds, view, presentation })
  const selectComponent = useRef(onComponentSelect)
  selectComponent.current = onComponentSelect
  const editHandle = useRef(onHandleDrag)
  editHandle.current = onHandleDrag
  const pickPoint = useRef(onPointSelect)
  pickPoint.current = onPointSelect
  const lastCommandId = useRef(command.id)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    if (!host.current) return
    const instance = createCanvas(host.current, first.current, setFailed,
      (id, axis) => selectComponent.current(id, axis), (id, at) => editHandle.current?.(id, at), id => pickPoint.current?.(id))
    engine.current = instance
    setFailed(!instance)
    return () => {
      engine.current = undefined
      instance?.dispose()
    }
  }, [])

  useEffect(() => engine.current?.setView(view), [view])
  useEffect(() => engine.current?.setPresentation(presentation), [presentation])
  useEffect(() => engine.current?.update({ diagram, highlighted, guides, inspectComponents, selectedGuides, componentLanguage, dragHandles, pickPointIds }),
    [diagram, highlighted, guides, inspectComponents, selectedGuides, componentLanguage, dragHandles, pickPointIds])
  useEffect(() => {
    if (command.id === lastCommandId.current) return
    lastCommandId.current = command.id
    engine.current?.apply(command.action)
  }, [command.id, command.action])

  return <div className="vector-canvas" ref={host} data-presentation={presentation || undefined} role={failed ? undefined : 'group'} aria-label={label} title={guideLabel}>
    {failed && <div className="vector-canvas-fallback" role="status">{unavailable}</div>}
  </div>
}
