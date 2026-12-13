import { useEffect, useMemo, useState } from 'react'
import { MathText } from '../MathText'
import { StudyTerms } from '../StudyTerms'
import { PositionDisplacementPanel, comparisonArrows } from './PositionDisplacementPanel'
import { VectorCanvas } from './VectorCanvas'
import { toggleComponent, toggleComponentPath, visibleComponentGuides } from './vector-component-selection'
import type { ComponentSelection } from './vector-component-selection'
import { add, isZero, norm, parseScalar, scalarLimit, sub } from './vector-math'
import type { ComponentAxis, Vec } from './vector-math'
import { addExploreObject, readComparison, readExploreBoard, saveExploreBoard } from './vector-explore-model'
import type { ExploreBoard, ExploreComparison, ExploreObject } from './vector-explore-model'
import { buildDerivedDiagram } from './vector-explore-derived'
import type { DerivedVector } from './vector-explore-derived'
import { vectorExploreRoute, vectorRoute, vectorScenes } from './vector-routes'
import { formatVectorColumn, formatVectorNumber } from './vector-scenes'
import './vector-lab.css'
import './vector-explore.css'

type Translate = (en: string, zh: string) => string
type View = 'space' | 'xy' | 'xz' | 'yz'
type CameraAction = 'fit' | 'reset' | 'in' | 'out'
type VectorField = 'origin' | 'direction'

const axes = ['x', 'y', 'z'] as const
const views = ['space', 'xy', 'xz', 'yz'] as const
const hiddenAxis = { space: null, xy: 'z', xz: 'y', yz: 'x' } as const
const zero: Vec = [0, 0, 0]
const objectNames = {
  point: ['Point', '点'],
  vector: ['Vector', '向量'],
  line: ['Line', '直线'],
} as const

function CoordinateField({ name, value, onChange }: { name: string; value: number; onChange: (value: number) => void }) {
  const [draft, setDraft] = useState<{ text: string; coordinate: number } | null>(null)
  const text = draft?.coordinate === value ? draft.text : String(value)
  return <input
    type="text"
    autoComplete="off"
    spellCheck={false}
    value={text}
    aria-label={name}
    aria-describedby="vl-explore-coordinate-help"
    aria-invalid={parseScalar(text) === null || undefined}
    onBlur={() => setDraft(null)}
    onChange={event => {
      const next = event.target.value
      const coordinate = parseScalar(next)
      setDraft({ text: next, coordinate: coordinate ?? value })
      if (coordinate !== null) onChange(coordinate)
    }}
  />
}

function ObjectCoordinates({ object, field, title, onEdit }: {
  object: ExploreObject
  field: VectorField
  title: string
  onEdit: (field: VectorField, index: number, value: number) => void
}) {
  return <fieldset className="vl-vector" style={{ borderInlineStartColor: object.color }}>
    <legend><StudyTerms>{title}</StudyTerms></legend>
    <div className="vl-coordinate-fields">{axes.map((axis, index) => <label key={axis}>
      <span>{axis}</span>
      <CoordinateField name={object.label + ' ' + title + ' ' + axis}
        value={object[field][index]} onChange={value => onEdit(field, index, value)} />
    </label>)}</div>
  </fieldset>
}

const coordinates = (vector: Vec) => '(' + vector.map(formatVectorNumber).join(', ') + ')'

function magnitude(vector: Vec) {
  const length = norm(vector)
  if (Number.isInteger(length)) return formatVectorNumber(length)
  const square = vector.reduce((sum, component) => sum + component ** 2, 0)
  const exact = vector.every(Number.isInteger) && Number.isSafeInteger(square) ? `\\sqrt{${square}}` : ''
  return exact + '\\approx ' + formatVectorNumber(length)
}

export function VectorExplore({ t, backHref }: { t: Translate; backHref?: string }) {
  const [board, setBoard] = useState(readExploreBoard)
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [undoBoard, setUndoBoard] = useState<ExploreBoard | null>(null)
  const [view, setView] = useState<View>('space')
  const [dragTarget, setDragTarget] = useState<'origin' | 'tip'>('origin')
  const [guides, setGuides] = useState(true)
  const [picking, setPicking] = useState<'start' | 'end' | null>(null)
  const [selections, setSelections] = useState<readonly ComponentSelection[]>([])
  const [command, setCommand] = useState<{ id: number; action: CameraAction }>({ id: 0, action: 'fit' })
  const selected = board.objects.find(object => object.id === selectedId) ?? board.objects[0]
  const comparison = board.comparison
  const points = useMemo(() => board.objects.filter(object => object.kind === 'point'), [board.objects])
  const reference = points.find(point => point.id === comparison.referenceId)
  const referenceOrigin = reference?.origin ?? zero
  const pickPointIds = useMemo(() => picking
    ? ['origin', ...points.filter(point => point.visible).map(point => point.id)]
    : undefined, [picking, points])
  const diagram = useMemo(() => {
    const { startId, endId, showStart, showEnd, showDisplacement, referenceId } = comparison
    const [start, end, displacement] = comparisonArrows
    const vectors: DerivedVector[] = []
    if (showStart && startId) vectors.push({ id: start, kind: 'position', pointId: startId })
    if (showEnd && endId) vectors.push({ id: end, kind: 'position', pointId: endId })
    if (showDisplacement && startId && endId) vectors.push({ id: displacement, kind: 'displacement', fromId: startId, toId: endId })
    return buildDerivedDiagram(board.objects, vectors, referenceId)
  }, [board.objects, comparison])
  const selectedGuides = useMemo(() => guides ? visibleComponentGuides(diagram, selections) : [], [diagram, guides, selections])
  const highlighted = useMemo(() => selected ? [selected.id] : [], [selected?.id])

  useEffect(() => saveExploreBoard(board), [board])

  function changeBoard(change: (current: ExploreBoard) => ExploreBoard) {
    setUndoBoard(null)
    setBoard(change)
  }

  function editObject(id: string, edit: (object: ExploreObject) => ExploreObject) {
    changeBoard(current => ({ ...current, objects: current.objects.map(object => object.id === id ? edit(object) : object) }))
  }

  function addObject(kind: ExploreObject['kind']) {
    const next = addExploreObject(board, kind)
    const added = next.objects.at(-1)
    if (!added || next === board) return
    changeBoard(() => next)
    setSelectedId(added.id)
  }

  function changeComparison(change: Partial<ExploreComparison>) {
    changeBoard(current => ({ ...current, comparison: { ...current.comparison, ...change } }))
    if (change.referenceId !== undefined && change.referenceId !== comparison.referenceId) camera('fit')
  }

  function selectPoint(id: string) {
    if (picking === 'start') {
      changeComparison({ startId: id })
      setPicking('end')
    } else if (picking === 'end') {
      changeComparison({ endId: id, showDisplacement: true })
      setPicking(null)
    }
  }

  function removeObjects(id?: string) {
    setUndoBoard(board)
    const objects = id === undefined ? [] : board.objects.filter(object => object.id !== id)
    setBoard({ ...board, objects, comparison: readComparison(id === undefined ? null : comparison, objects) })
    if (id === undefined || id === comparison.referenceId) camera('fit')
    if (id === undefined) setSelections([])
    else setSelections(current => current.filter(selection => selection.id !== id))
  }

  function restoreObjects() {
    if (!undoBoard) return
    setBoard(undoBoard)
    setUndoBoard(null)
  }

  function setCoordinate(field: VectorField, index: number, value: number) {
    if (!selected) return
    editObject(selected.id, object => {
      const vector: [number, number, number] = [...object[field]]
      vector[index] = value
      return { ...object, [field]: vector }
    })
  }

  function selectComponent(id: string, axis: ComponentAxis | null) {
    setSelections(current => toggleComponent(current, id, axis))
    if (axis && hiddenAxis[view] === axis) setView('space')
  }

  function camera(action: CameraAction) {
    if (action === 'reset') setView('space')
    setCommand(current => ({ id: current.id + 1, action }))
  }

  const dragHandles = useMemo(() => {
    if (!selected?.visible || selected.id === reference?.id || picking) return []
    const id = selected.kind === 'vector' ? dragTarget : 'origin'
    const at = id === 'tip' ? add(selected.origin, selected.direction) : selected.origin
    return [{ id, at: sub(at, referenceOrigin), color: selected.color }]
  }, [selected, dragTarget, reference?.id, referenceOrigin, picking])

  function dragHandle(id: string, at: Vec) {
    if (!selected?.visible) return
    const field: VectorField = id === 'tip' ? 'direction' : 'origin'
    const world = add(at, referenceOrigin)
    const source = field === 'direction' ? sub(world, selected.origin) : world
    editObject(selected.id, object => {
      const values = object[field]
      const next: [number, number, number] = [...values]
      axes.forEach((axis, index) => {
        // Unprojecting the pointer can introduce tiny drift along an untouched axis.
        if (axis === hiddenAxis[view] || Math.abs(source[index] - values[index]) < 1e-8) return
        const rounded = Math.round(source[index] * 100) / 100
        next[index] = Math.max(-scalarLimit, Math.min(scalarLimit, rounded))
      })
      return next.every((value, index) => value === values[index]) ? object : { ...object, [field]: next }
    })
  }

  return <div className="vl vl-explore">
    <div className="vl-crumbs">
      {backHref && <a href={backHref}>{t('← Back to practice', '← 返回练习')}</a>}
      <a href="#math-lab">{t('Math Lab', '数学实验室')}</a>
    </div>
    <h1 className="practice-title"><StudyTerms english={'3D Vector Lab'}>{t('3D Vector Lab', '三维向量实验室')}</StudyTerms></h1>
    <nav className="vl-tabs" aria-label={t('Vector tools', '向量工具')}>
      <a href={vectorExploreRoute} aria-current="page">{t('Free explorer', '自由探索')}</a>
      {vectorScenes.map(scene => <a key={scene.mode} href={vectorRoute(scene.mode)}><StudyTerms passive english={scene.title[0]}>{t(scene.title[0], scene.title[1])}</StudyTerms></a>)}
    </nav>

    <div className="vl-explore-layout">
      <section className="card vl-view vl-explore-view" aria-label={t('3D workspace', '三维画布')}>
        <div className="vl-view-bar">
          <div className="vl-view-tabs" role="group" aria-label={t('Camera view', '观察视角')}>
            {views.map(item => <button type="button" key={item} aria-pressed={item === view} onClick={() => setView(item)}>
              {item === 'space' ? t('3D', '空间') : item}
            </button>)}
          </div>
          <label className="vl-check-toggle">
            <input type="checkbox" checked={guides} onChange={event => setGuides(event.target.checked)} />
            <StudyTerms passive>{t('Coordinate guides', '坐标辅助线')}</StudyTerms>
          </label>
        </div>
        <VectorCanvas diagram={diagram} highlighted={highlighted} guides={guides} inspectComponents={guides}
          selectedGuides={selectedGuides} onComponentSelect={selectComponent} componentLanguage={t('en', 'zh') === 'zh' ? 'zh' : 'en'}
          view={view} command={command} dragHandles={dragHandles} onHandleDrag={dragHandle}
          pickPointIds={pickPointIds} onPointSelect={selectPoint}
          label={t('Interactive 3D vector diagram', '三维向量交互图')}
          unavailable={t('The 3D view is unavailable. You can still edit objects and inspect their coordinates.',
            '此浏览器无法显示三维图形。仍可编辑对象并查看坐标。')} />
        <div className="vl-commands">
          <button type="button" aria-label={t('Zoom in', '放大')} onClick={() => camera('in')}>+</button>
          <button type="button" aria-label={t('Zoom out', '缩小')} onClick={() => camera('out')}>−</button>
          <button type="button" onClick={() => camera('fit')}>{t('Fit diagram', '适配图形')}</button>
          <button type="button" onClick={() => camera('reset')}>{t('Reset view', '重置视角')}</button>
          {selectedGuides.map(guide => <button type="button" key={guide.id} aria-pressed={guide.fullPath}
            onClick={() => {
              setSelections(current => toggleComponentPath(current, guide.id))
              if (!guide.fullPath) setView('space')
            }}>
            {guide.label} · <StudyTerms passive>{t('Component path', '分量路径')}</StudyTerms>
          </button>)}
        </div>
        {view !== 'space' && selected?.kind === 'vector' && selected.visible && <div className="vl-explore-drag-target">
          <span>{t('Drag', '拖动')}</span>
          <div className="vl-view-tabs" role="group" aria-label={t('Vector drag target', '向量拖动对象')}>
            <button type="button" aria-pressed={dragTarget === 'origin'} onClick={() => setDragTarget('origin')}>
              <StudyTerms passive>{t('Start point', '起点')}</StudyTerms>
            </button>
            <button type="button" aria-pressed={dragTarget === 'tip'} onClick={() => setDragTarget('tip')}>
              <StudyTerms passive>{t('End point', '终点')}</StudyTerms>
            </button>
          </div>
        </div>}
        <p className="vl-caption"><StudyTerms>{view === 'space'
          ? t('Drag the canvas to rotate. Choose xy, xz or yz to drag the selected object.', '拖动画布可旋转。切到 xy、xz 或 yz 可拖动选中的对象。')
          : t('Drag a coloured handle to edit in this plane. The third coordinate stays fixed.', '拖动彩色控制点可在当前平面内编辑，第三个坐标保持不变。')}</StudyTerms></p>
      </section>
      <div className="vl-explore-sidebar">
        <PositionDisplacementPanel t={t} comparison={comparison} points={points} diagram={diagram}
          picking={picking} onChange={changeComparison} onPick={() => setPicking(current => current ? null : 'start')} />
        <section className="card vl-controls" aria-labelledby="vl-explore-objects">
        <div className="vl-controls-title"><h2 id="vl-explore-objects">{t('Objects', '对象')}</h2></div>
        <div className="vl-explore-toolbar" role="group" aria-label={t('Add object', '添加对象')}>
          <button type="button" onClick={() => addObject('point')}>+ <StudyTerms passive english="Point">{t('Point','点')}</StudyTerms></button>
          <button type="button" onClick={() => addObject('vector')}><StudyTerms passive>{t('+ Vector', '+ 向量')}</StudyTerms></button>
          <button type="button" onClick={() => addObject('line')}><StudyTerms passive>{t('+ Line', '+ 直线')}</StudyTerms></button>
        </div>
        {board.objects.length ? <ul className="vl-explore-list">{board.objects.map(object => {
          const [en, zh] = objectNames[object.kind]
          return <li className="vl-explore-row" key={object.id}>
            <button type="button" aria-current={selected?.id === object.id}
              onClick={() => setSelectedId(object.id)}>
              <span className="vl-explore-swatch" aria-hidden="true" style={{ background: object.color }} />
              {object.label} <small>{t(en, zh)}</small>
            </button>
            <button type="button" className="vl-explore-visibility" aria-pressed={object.visible}
              aria-label={t(`Show ${object.label}`, `显示 ${object.label}`)}
              onClick={() => editObject(object.id, current => ({ ...current, visible: !current.visible }))}>
              {object.visible ? t('On', '开') : t('Off', '关')}
            </button>
          </li>
        })}</ul> : <p className="vl-caption">{t('Add an object to start drawing.', '添加一个对象开始作图。')}</p>}
        {selected && <div key={selected.id}>
          <ObjectCoordinates object={selected} field="origin" onEdit={setCoordinate}
            title={reference ? t('Coordinates in the original axes', '原坐标系中的坐标')
              : selected.kind === 'point' ? t('Coordinates', '坐标') : selected.kind === 'vector' ? t('Start point', '起点') : t('Point on the line', '直线上一点')} />
          {reference && <p className="vl-caption"><MathText value={t(
            `Coordinates from $O'$ $${coordinates(sub(selected.origin, referenceOrigin))}$`,
            `以 $O'$ 为原点的坐标 $${coordinates(sub(selected.origin, referenceOrigin))}$`,
          )} /></p>}
          {selected.kind !== 'point' && <ObjectCoordinates object={selected} field="direction" onEdit={setCoordinate}
            title={selected.kind === 'vector' ? t('Components', '分量') : t('Direction vector', '方向向量')} />}
          <p className="vl-caption" id="vl-explore-coordinate-help">
            {t('Enter numbers from −100 to 100, with up to six decimal places.', '请输入 −100 到 100 的数，最多六位小数。')}
          </p>
          {selected.kind === 'vector' && <p className="vl-explore-result">
            <MathText value={t(
              `End point $${coordinates(sub(add(selected.origin, selected.direction), referenceOrigin))}$ · Length $${magnitude(selected.direction)}$`,
              `终点 $${coordinates(sub(add(selected.origin, selected.direction), referenceOrigin))}$ · 长度 $${magnitude(selected.direction)}$`,
            )} />
          </p>}
          {selected.kind === 'line' && (isZero(selected.direction)
            ? <p className="vl-error" role="status"><StudyTerms>{t('A line needs a nonzero direction vector.', '直线的方向向量必须是非零向量。')}</StudyTerms></p>
            : <p className="vl-explore-result"><MathText value={`$\\mathbf r=${formatVectorColumn(sub(selected.origin, referenceOrigin))}+t${formatVectorColumn(selected.direction)}$`} /></p>)}
        </div>}
        <div className="vl-explore-actions">
          {selected && <button type="button" onClick={() => removeObjects(selected.id)}>{t(`Delete ${selected.label}`, `删除 ${selected.label}`)}</button>}
          {board.objects.length > 0 && <button type="button" onClick={() => removeObjects()}>{t('Clear all', '清空画布')}</button>}
          {undoBoard && <button type="button" onClick={restoreObjects}>{t('Undo', '撤销')}</button>}
        </div>
        </section>
      </div>
    </div>
  </div>
}
