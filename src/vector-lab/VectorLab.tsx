import { lazy, Suspense, useEffect, useMemo, useRef, useState } from 'react'
import katex from 'katex'
import { MathText } from '../MathText'
import { StudyTerms } from '../StudyTerms'
import { toggleComponent, toggleComponentPath, visibleComponentGuides } from './vector-component-selection'
import type { ComponentSelection, SelectedGuide } from './vector-component-selection'
import { parseScalar } from './vector-math'
import type { ComponentAxis, Vec } from './vector-math'
import { buildScene, componentGuide, lineBaseDiagram, palette } from './vector-scenes'
import type { Diagram, Mode, Operation, SceneInput, Step } from './vector-scenes'
import { vectorExploreRoute, vectorRoute, vectorScenes } from './vector-routes'
import { classroomColor } from './vector-theme'
import './vector-lab.css'
import './vector-classroom.css'

const VectorCanvas = lazy(() => import('./VectorCanvas').then(module => ({ default: module.VectorCanvas })))
type Translate = (en: string, zh: string) => string
type View = 'space' | 'xy' | 'xz' | 'yz'
type CameraAction = 'reset' | 'in' | 'out' | 'left' | 'right' | 'up' | 'down' | 'fit'
type Draft = { fields: Record<string, string>; op: Operation; positions: boolean; displacement: boolean }
type ClassState = 'normal' | 'predict' | 'check'
type Phase = 'observe' | 'predict' | 'explain' | 'check'
type Panel = 'settings' | 'solution'
type VectorGroup = 'a' | 'b' | 'd' | 'u' | 'v'
const axes = ['x', 'y', 'z'] as const
const hiddenAxisByView = { space: null, xy: 'z', xz: 'y', yz: 'x' } as const
const groups: Record<Mode, VectorGroup[]> = { points: ['a','b'], operations: ['u','v'], line: ['a','d'], relations: ['a','u','b','v'] }
const captions: Record<VectorGroup, readonly [string, string, string]> = {
  a: ['Position of A', 'A 的坐标', 'A'], b: ['Position of B', 'B 的坐标', 'B'],
  d: ['Direction vector', '方向向量', 'd'], u: ['Vector u', '向量 u', 'u'], v: ['Vector v', '向量 v', 'v'],
}
const presets = {
  projection: { a: [0,0,0], u: [1,0,0], b: [0,0,1], v: [0,1,0] },
  intersecting: { a: [1,0,2], u: [1,2,-1], b: [3,1,3], v: [0,1,-1] },
  parallel: { a: [1,-2,3], u: [2,1,-1], b: [1,-1,3], v: [-4,-2,2] },
  coincident: { a: [1,-2,3], u: [2,1,-1], b: [5,0,1], v: [-4,-2,2] },
  skew: { a: [0,0,0], u: [1,1,0], b: [0,1,1], v: [1,-1,0] },
} satisfies Record<string, Partial<Record<VectorGroup, Vec>>>
const lessonA: Vec = [1,-2,3]
const lessonD: Vec = [2,1,-1]
const emptyDiagram: Diagram = { points: [], arrows: [], lines: [] }
const noHighlights: readonly string[] = []
const noSelectedGuides: readonly SelectedGuide[] = []
const phases = [
  ['observe', 'Observe', '观察'], ['predict', 'Predict', '预测'],
  ['explain', 'Explain', '讲解'], ['check', 'Classroom check', '课堂检查'],
] as const
const predictionQuestion: Record<Mode, [string, string]> = {
  points: ['What is the displacement from A to B?', '从 A 到 B 的位移是多少？'],
  operations: ['What is the result of this vector operation?', '这次向量运算的结果是什么？'],
  line: ['Where is P at the displayed value of t?', '在当前参数 t 下，点 P 在哪里？'],
  relations: ['What is the relationship between the two lines?', '两条直线的位置关系是什么？'],
}

function draftFrom(vectors: Partial<Record<VectorGroup, Vec>>, scalars: Record<string, string> = {}): Draft {
  const fields = { ...scalars }
  for (const [group, values] of Object.entries(vectors)) {
    axes.forEach((axis, i) => { fields[group + axis] = String(values[i]) })
  }
  return { fields, op: 'add', positions: false, displacement: true }
}

function defaultDraft(mode: Mode) {
  switch (mode) {
    case 'points': return draftFrom({ a: [-1,2,3], b: [2,-2,1] })
    case 'operations': return draftFrom({ u: [1,-2,3], v: [-2,1,4] }, { k: '-2' })
    case 'line': return draftFrom({ a: lessonA, d: lessonD }, { t: '0' })
    case 'relations': return draftFrom(presets.projection)
  }
}

function readVec(fields: Draft['fields'], name: VectorGroup): Vec | null {
  const [x,y,z] = axes.map(axis => parseScalar(fields[name + axis] ?? ''))
  return x === null || y === null || z === null ? null : [x,y,z]
}

function readScene(mode: Mode, draft: Draft): SceneInput | null {
  const vectors = new Map(groups[mode].map(name => [name, readVec(draft.fields, name)]))
  if ([...vectors.values()].some(value => value === null)) return null
  const at = (name: VectorGroup) => vectors.get(name)!
  switch (mode) {
    case 'points': return { mode, a: at('a'), b: at('b'), positions: draft.positions, displacement: draft.displacement }
    case 'operations': {
      const k = draft.op === 'scale' ? parseScalar(draft.fields.k) : 0
      return k === null ? null : { mode, u: at('u'), v: at('v'), k, op: draft.op }
    }
    case 'line': {
      const t = parseScalar(draft.fields.t)
      return t === null ? null : { mode, a: at('a'), d: at('d'), t }
    }
    case 'relations': return { mode, a: at('a'), u: at('u'), b: at('b'), v: at('v') }
  }
}

const sameVec = (a: Vec, b: Vec) => a.every((entry, i) => entry === b[i])

function Formula({ value, classroom = false, className }: { value: string; classroom?: boolean; className?: string }) {
  const math = classroom ? value.replace(/(\\textcolor\{)(#[0-9a-f]{6})(\})/gi,
    (_, before: string, color: string, after: string) => before + classroomColor(color) + after) : value
  return <div className={className ? 'vl-formula ' + className : 'vl-formula'} dangerouslySetInnerHTML={{ __html: katex.renderToString(
    math, { displayMode: true, throwOnError: false },
  ) }} />
}

function NumericInput({ name, value, onChange }: {
  name: string; value: string; onChange: (value: string) => void
}) {
  return <input type="text" autoComplete="off" spellCheck={false} aria-label={name} aria-describedby="vl-input-range"
    aria-invalid={parseScalar(value) === null || undefined} value={value} onChange={event => onChange(event.target.value)} />
}

function ScalarControl({ symbol, field, value, base, t, onChange }: {
  symbol: string; field: string; value: string; base: number; t: Translate; onChange: (value: string) => void
}) {
  const number = parseScalar(value)
  const [expanded, setExpanded] = useState(base)
  const inputBound = Math.ceil(Math.abs(number ?? 0))
  const bound = Math.max(expanded, inputBound)
  useEffect(() => { if (inputBound > expanded) setExpanded(inputBound) }, [inputBound, expanded])
  return <div className="vl-scalar">
    <label><span>{symbol}</span><NumericInput name={field} value={value} onChange={onChange} /></label>
    <input type="range" step=".1" min={-bound} max={bound} value={number ?? 0} disabled={number === null}
      aria-label={t(field + ' slider', field + ' 滑块')} onChange={event => onChange(event.target.value)} />
    <span className="vl-range-limit">−{bound} <span>{bound}</span></span>
  </div>
}

function LineCheck({ t, equation, classroom, onBack }: { t: Translate; equation: string; classroom: boolean; onBack: () => void }) {
  const [showA, setShowA] = useState(false)
  const [showB, setShowB] = useState(false)
  return <section className={classroom ? 'card vl-check vl-present-check' : 'card vl-check'}>
    <button type="button" onClick={onBack}><StudyTerms passive>{t('Back to the line', '返回直线')}</StudyTerms></button>
    <h2>{t('Classroom check', '课堂检查')}</h2>
    {!classroom && <Formula value={equation} />}
    <section><h3>{t('Question A', '问题 A')}</h3>
      <p><MathText value={t('The point $Q=(7,1,0)$ lies on the line. Find $t$.', '点 $Q=(7,1,0)$ 在直线上。求 $t$。')} /></p>
      <button type="button" aria-expanded={showA} onClick={() => setShowA(!showA)}>{showA ? t('Hide answer', '收起答案') : t('Show check', '查看核查')}</button>
      {showA && <>
        <Formula value={"\\begin{aligned}1+2t=7&\\Rightarrow t=3\\\\-2+t=1&\\Rightarrow t=3\\\\3-t=0&\\Rightarrow t=3\\end{aligned}"} />
        <p><StudyTerms>{t('All three components give the same parameter.', '三个分量给出同一个参数。')}</StudyTerms></p>
      </>}
    </section>
    <section><h3>{t('Question B', '问题 B')}</h3>
      <p><MathText value={t('Does $R=(7,1,1)$ lie on the line? Give a reason.', '点 $R=(7,1,1)$ 在直线上吗？说明理由。')} /></p>
      <button type="button" aria-expanded={showB} onClick={() => setShowB(!showB)}>{showB ? t('Hide answer', '收起答案') : t('Show check', '查看核查')}</button>
      {showB && <>
        <Formula value={"\\begin{aligned}1+2t=7&\\Rightarrow t=3\\\\-2+t=1&\\Rightarrow t=3\\\\3-t=1&\\Rightarrow t=2\\end{aligned}"} />
        <p><StudyTerms>{t('R is off the line because no single parameter satisfies all three components.', '三个分量无法共用同一个参数，所以 R 不在直线上。')}</StudyTerms></p>
      </>}
    </section>
  </section>
}

function WorkedRows({ steps, current, classroom = false, t, onChoose }: {
  steps: Step[]; current?: string; classroom?: boolean; t: Translate; onChoose: (id: string) => void
}) {
  return <ol className={classroom ? 'vl-full-steps' : undefined}>{steps.map((entry, i) =>
    <li key={entry.id} className={current === entry.id ? 'vl-current-step' : undefined}>
      <div className="vl-step-math">
        <button type="button" aria-pressed={current === entry.id} onClick={() => onChoose(entry.id)}>{t('Step ', '步骤 ')}{i+1}</button>
        <Formula value={entry.math} classroom={classroom} />
      </div>
      <p><MathText value={t(entry.en, entry.zh)} translate /></p>
    </li>
  )}</ol>
}

export function VectorLab({ mode, t, backHref, onToggleLanguage }: { mode: Mode; t: Translate; backHref?: string; onToggleLanguage: () => void }) {
  const [drafts, setDrafts] = useState(() => ({
    points: defaultDraft('points'), operations: defaultDraft('operations'), line: defaultDraft('line'), relations: defaultDraft('relations'),
  }))
  const [view, setView] = useState<View>('space')
  const [guides, setGuides] = useState(false)
  const [componentSelections, setComponentSelections] = useState<Partial<Record<Mode, readonly ComponentSelection[]>>>({})
  const [command, setCommand] = useState<{ id: number; action: CameraAction }>({ id: 0, action: 'reset' })
  const [stepsOpen, setStepsOpen] = useState<Partial<Record<Mode, boolean>>>({})
  const [chosen, setChosen] = useState<Partial<Record<Mode, string>>>({})
  const [classStates, setClassStates] = useState<Partial<Record<Mode, ClassState>>>({})
  const [resetVersion, setResetVersion] = useState(0)
  const [presentation, setPresentation] = useState<'native' | 'page' | null>(null)
  const [presentingSteps, setPresentingSteps] = useState(false)
  const [panel, setPanel] = useState<Panel | null>(null)
  const lab = useRef<HTMLDivElement>(null)
  const fullscreenButton = useRef<HTMLButtonElement>(null)
  const presentDialog = useRef<HTMLDialogElement>(null)
  const wasPresenting = useRef(false)
  const editor = useRef<HTMLDetailsElement>(null)
  const last = useRef<Partial<Record<Mode, Diagram>>>({})
  const draft = drafts[mode]
  const input = useMemo(() => readScene(mode, draft), [mode, draft])
  const scene = useMemo(() => input ? buildScene(input) : null, [input])
  const presenting = Boolean(presentation)
  const classState = classStates[mode] ?? 'normal'
  const predicting = classState === 'predict'
  const classReady = input?.mode === 'line' && sameVec(input.a, lessonA) && sameVec(input.d, lessonD)
  const checking = classState === 'check' && classReady
  const concealing = predicting || checking
  const open = !concealing && (presenting ? presentingSteps : stepsOpen[mode] ?? mode !== 'line')
  const steps = scene?.steps ?? []
  const step = steps.find(entry => entry.id === chosen[mode]) ?? steps[0]
  const stepIndex = step ? steps.indexOf(step) : 0
  const highlights = open ? step?.highlight ?? noHighlights : noHighlights
  const phase: Phase = checking ? 'check' : predicting ? 'predict' : open ? 'explain' : 'observe'

  useEffect(() => {
    if (scene) last.current[mode] = scene.diagram
  }, [mode, scene])

  useEffect(() => {
    const element = lab.current
    function syncFullscreen(event: Event) {
      if (document.fullscreenElement === element) setPresentation('native')
      else {
        setPresentation(current => current === 'native' ? null : current)
        if (event.target === element) setPanel(null)
      }
    }
    document.addEventListener('fullscreenchange', syncFullscreen)
    return () => document.removeEventListener('fullscreenchange', syncFullscreen)
  }, [])

  useEffect(() => {
    if (!presenting) return
    if (panel && !presentDialog.current?.open) presentDialog.current?.showModal()
  }, [panel, presenting])

  useEffect(() => {
    if (presenting || wasPresenting.current) fullscreenButton.current?.focus({ preventScroll: true })
    wasPresenting.current = presenting
  }, [presenting])

  function setClassState(value: ClassState) {
    setClassStates(current => ({ ...current, [mode]: value }))
  }

  function chooseStep(id: string) {
    setChosen(current => ({ ...current, [mode]: id }))
  }

  function advanceStep(offset: number) {
    const target = steps[stepIndex + offset]
    if (target) chooseStep(target.id)
  }

  useEffect(() => {
    if (!presentation) return
    function handleKeys(event: KeyboardEvent) {
      if (event.defaultPrevented || presentDialog.current?.open) return
      if (event.key === 'Escape') {
        event.preventDefault()
        if (document.fullscreenElement === lab.current) void document.exitFullscreen().catch(() => {})
        else setPresentation(null)
        return
      }
      if (!open || event.altKey || event.ctrlKey || event.metaKey ||
        (event.target instanceof Element && event.target.closest('input, select, textarea, [contenteditable], [role="slider"]'))) return
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
      event.preventDefault()
      const target = steps[stepIndex + (event.key === 'ArrowLeft' ? -1 : 1)]
      if (target) setChosen(current => ({ ...current, [mode]: target.id }))
    }
    document.addEventListener('keydown', handleKeys)
    return () => document.removeEventListener('keydown', handleKeys)
  }, [mode, open, presentation, stepIndex, steps])

  async function toggleFullscreen() {
    const element = lab.current
    if (!element) return
    if (document.fullscreenElement === element) {
      await document.exitFullscreen().catch(() => {})
      return
    }
    if (presentation === 'page') {
      setPanel(null)
      setPresentation(null)
      return
    }
    if (document.fullscreenEnabled && element.requestFullscreen) {
      try {
        await element.requestFullscreen()
        return
      } catch {
        // Embedded browsers may block native fullscreen. Use the page viewport instead.
      }
    }
    if (element.isConnected) setPresentation('page')
  }

  function transform(change: (current: Draft) => Draft) {
    setDrafts(current => ({ ...current, [mode]: change(current[mode]) }))
  }
  function put(key: string, value: string) {
    transform(current => ({ ...current, fields: { ...current.fields, [key]: value } }))
  }
  function camera(action: CameraAction) {
    if (action === 'reset' || ['left','right','up','down'].includes(action)) setView('space')
    setCommand(current => ({ id: current.id + 1, action }))
  }
  function resetData() {
    setComponentSelections(current => ({ ...current, [mode]: undefined }))
    transform(() => defaultDraft(mode))
    setResetVersion(version => version + 1)
    setChosen(current => ({ ...current, [mode]: undefined }))
    if (mode === 'line') {
      if (editor.current) editor.current.open = false
      setClassState('normal')
      setStepsOpen(current => ({ ...current, line: false }))
      setPresentingSteps(false)
    }
  }
  function chooseExample(key: keyof typeof presets) {
    transform(() => draftFrom(presets[key]))
    setResetVersion(version => version + 1)
    setChosen(current => ({ ...current, relations: undefined }))
  }
  function predict(value?: number) {
    if (value !== undefined) put('t', String(value))
    setClassState('predict')
  }

  function reveal() {
    setClassState('normal')
    if (presenting) setPresentingSteps(false)
    else if (mode === 'line') setStepsOpen(current => ({ ...current, line: true }))
  }

  function selectPhase(next: Phase) {
    if (next === 'predict') predict()
    else if (next === 'check') setClassState('check')
    else {
      setClassState('normal')
      setPresentingSteps(next === 'explain')
    }
  }

  const diagram = useMemo<Diagram>(() => {
    if (concealing) {
      const current = scene?.diagram ?? emptyDiagram
      if (mode === 'line') {
        const base = readVec(draft.fields, 'a')
        return { ...(base ? lineBaseDiagram(base) : emptyDiagram), lines: current.lines }
      }
      const given = mode === 'operations' ? ['origin', 'u', 'v'] : ['origin', 'a', 'b']
      return {
        points: current.points.filter(point => given.includes(point.id)),
        arrows: current.arrows.filter(arrow => given.includes(arrow.id)),
        lines: current.lines,
      }
    }
    const plot = scene?.diagram ?? last.current[mode] ?? emptyDiagram
    if (mode === 'line' && !guides) return {
      ...plot,
      arrows: plot.arrows.filter(arrow => arrow.id === 'oa' || arrow.id === 'op' || highlights.includes(arrow.id)),
    }
    if (mode === 'relations' && presenting) return {
      ...plot,
      points: plot.points.filter(point => !['p1', 'p2'].includes(point.id) || highlights.includes(point.id)),
    }
    return plot
  }, [concealing, mode, scene, draft.fields, highlights, guides, presenting])

  const inspectComponents = Boolean(guides && scene && !concealing)
  const selections = componentSelections[mode]
  const selectedGuides = useMemo(() => inspectComponents && selections?.length
    ? visibleComponentGuides(diagram, selections) : noSelectedGuides, [diagram, inspectComponents, selections])

  function selectComponent(id: string, axis: ComponentAxis | null) {
    if (!inspectComponents || !componentGuide(diagram, id)) return
    setComponentSelections(current => ({ ...current, [mode]: toggleComponent(current[mode] ?? [], id, axis) }))
    if (axis && hiddenAxisByView[view] === axis) {
      const previous = selectedGuides.find(guide => guide.id === id)
      if (previous?.axis !== axis || previous.fullPath) setView('space')
    }
  }

  function selectComponentPath(guide: SelectedGuide) {
    setComponentSelections(current => ({ ...current, [mode]: toggleComponentPath(current[mode] ?? [], guide.id) }))
    if (!guide.fullPath) setView('space')
  }

  const projectionExample = mode === 'relations'
    && Object.entries({ ax:0, ay:0, az:0, ux:1, uy:0, uz:0, bx:0, by:0, vx:0, vy:1, vz:0 })
      .every(([field, expected]) => parseScalar(draft.fields[field]) === expected)
  const unavailable = t('3D view is unavailable. You can still use the inputs, results and worked steps.',
    '此浏览器无法显示三维画布。输入、结果和计算步骤仍可使用。')
  const fields = groups[mode].map(group => {
    const [en, zh, symbol] = captions[group]
    const themeColor = group === 'd' ? palette.u : palette[group]
    const color = presenting ? classroomColor(themeColor) : themeColor
    return <fieldset className="vl-vector" key={group} style={{ borderInlineStartColor: color }}>
      <legend><span className="vl-symbol" style={{ color }}>{symbol}</span> <StudyTerms>{t(en, zh)}</StudyTerms></legend>
      <div className="vl-coordinate-fields">{axes.map(axis =>
        <label key={axis}><span>{axis}</span><NumericInput name={symbol + ' ' + axis} value={draft.fields[group+axis]}
          onChange={value => put(group+axis, value)} /></label>)}</div>
    </fieldset>
  })

  const title = vectorScenes.find(entry => entry.mode === mode)!.title
  const currentPhase = phases.find(([id]) => id === phase)!
  const inputRule = t('Use numbers from −100 to 100, with up to six decimal places.', '请输入 −100 到 100 的数，最多六位小数。')
  const canCheck = Boolean(classReady && scene?.equationMath)
  const lessonSteps = <details className="vl-editor"><summary>{t('Lesson sequence · 10–12 min', '课堂流程 · 10–12 分钟')}</summary>
    <ol className="vl-lesson">
      <li><StudyTerms>{t('At t = 0, identify A in the equation.', 't = 0 时，在方程里找到基准点 A。')}</StudyTerms></li>
      <li><StudyTerms>{t('Predict the point at t = 1 and t = 2. Compare the change between them.', '先预测 t = 1 和 t = 2 时的点。比较两点坐标的变化。')}</StudyTerms></li>
      <li><StudyTerms>{t('Predict t = −1. Then try t = −2 and reveal the displacement.', '先预测 t = −1，再试 t = −2 并揭示位移。')}</StudyTerms></li>
      <li>{t('Change t and rotate the view. What remains the same?', '改变 t 并旋转视角，观察什么保持不变。')}</li>
      <li><StudyTerms>{t('Use the classroom check to compare all three components.', '用课堂检查题核对三个分量能否共用同一个参数。')}</StudyTerms></li>
    </ol>
    {classReady && <div className="vl-lesson-actions">{[1,2,-1,-2].map(value =>
      <button type="button" key={value} onClick={() => { presentDialog.current?.close(); predict(value) }}>
        {t('Predict t = ', '预测 t = ')}{value < 0 ? '−' + -value : value}
      </button>)}</div>}
  </details>
  const resetLabel = mode === 'line' ? t('Load classroom example', '载入课堂示例') : t('Restore defaults', '恢复默认数据')

  return <div className={presenting ? 'vl vl-presenting' : 'vl'} ref={lab}>
    {presenting ? <>
      <div className="vl-present-header">
        <div className="vl-present-title"><h1><StudyTerms english={title[0]}>{t(title[0], title[1])}</StudyTerms></h1><span className="vl-phase-label">{t(currentPhase[1], currentPhase[2])}</span></div>
        <div className="vl-present-equation">
          {scene?.presentationMath && <Formula value={scene.presentationMath} classroom />}
        </div>
        <div className="vl-present-actions">
          <button type="button" onClick={onToggleLanguage} lang={t('zh-CN', 'en')}>{t('中文', 'English')}</button>
          <button type="button" onClick={() => setPanel('settings')}>{t('Settings', '更多设置')}</button>
          <button ref={fullscreenButton} className="vl-exit" type="button" onClick={toggleFullscreen}>{t('Exit presentation', '退出演示')}</button>
        </div>
      </div>
      <div className="vl-present-bar">
        <div className="vl-phase-tabs" role="group" aria-label={t('Classroom phase', '课堂阶段')}>
          {phases.map(([id, en, zh]) => <button type="button" key={id} aria-pressed={phase === id}
            disabled={(predicting && id !== 'predict') || (id === 'check' && !canCheck) || (id === 'explain' && !steps.length)}
            onClick={() => selectPhase(id)}>{t(en, zh)}</button>)}
        </div>
        <select className="vl-present-scenes" aria-label={t('Vector scene', '向量场景')} value={mode}
          onChange={event => { location.hash = vectorRoute(event.target.value as Mode) }}>
          {vectorScenes.map(entry => <option value={entry.mode} key={entry.mode}>{entry.title[0]}</option>)}
        </select>
      </div>
    </> : <>
      <div className="vl-crumbs">
        {backHref && <a href={backHref}>{t('← Back to practice', '← 返回练习')}</a>}
        <a href="#math-lab">{t('Math Lab', '数学实验室')}</a>
        <a href="#p3-vectors">{t('P3 · Chapter 9', 'P3 · 第九章')}</a>
      </div>
      <div className="vl-heading">
        <h1 className="practice-title">P3 Vector Lab</h1>
        <button ref={fullscreenButton} className="button" type="button" onClick={toggleFullscreen}>{t('Present', '课堂演示')}</button>
      </div>
      <nav className="vl-tabs" aria-label={t('Vector scenes', '向量场景')}>
        <a href={vectorExploreRoute}>{t('Free explorer', '自由探索')}</a>
        {vectorScenes.map(entry => <a href={vectorRoute(entry.mode)} key={entry.mode} aria-current={entry.mode === mode ? 'page' : undefined}>
          <StudyTerms passive english={entry.title[0]}>{t(entry.title[0], entry.title[1])}</StudyTerms>
        </a>)}
      </nav>
    </>}
    <div className="vl-workspace" hidden={checking}>
        <div className="vl-layout">
          {!presenting && mode === 'line' && scene?.equationMath && <div className="vl-equation"><Formula value={scene.equationMath} /></div>}
          <section className="card vl-view">
            <div className="vl-view-bar">
              <div className="vl-view-tabs" role="group" aria-label={t('Camera view', '观察视角')}>
                {(['space','xy','xz','yz'] as const).map(item => <button type="button" key={item} aria-pressed={item === view}
                  onClick={() => setView(item)}>{item === 'space' ? t('3D', '空间') : item}</button>)}
              </div>
              <label className="vl-check-toggle" title={t('Show the grid and projections. Click a vector to show or hide its components.', '显示网格和投影线。点选向量即可显示或收起其分量。')}>
                <input type="checkbox" checked={guides} onChange={event => setGuides(event.target.checked)} />
                <StudyTerms passive>{t('Coordinate guides', '坐标辅助线')}</StudyTerms></label>
            </div>
            <Suspense fallback={<div className="vector-canvas-fallback vl-canvas-loading" role="status">{t('Loading 3D view…', '正在载入三维视图…')}</div>}>
              <VectorCanvas key={mode} diagram={diagram} highlighted={highlights} guides={guides} view={view} command={command} presentation={presenting}
                inspectComponents={inspectComponents} selectedGuides={selectedGuides} onComponentSelect={selectComponent}
                componentLanguage={t('en', 'zh') === 'zh' ? 'zh' : 'en'}
                unavailable={unavailable} label={t('Interactive 3D vector diagram', '三维向量交互图')}
                guideLabel={t('Drag to rotate. Scroll or pinch to zoom.', '拖动可旋转，滚动或双指捏合可缩放。')} />
            </Suspense>
            <div className="vl-commands">
              <div className="vl-icon-actions" role="group" aria-label={t('Rotate and zoom', '旋转与缩放')}>
                {([
                  ['left','←','Rotate left','向左旋转'], ['right','→','Rotate right','向右旋转'],
                  ['up','↑','Rotate up','向上旋转'], ['down','↓','Rotate down','向下旋转'],
                  ['in','+','Zoom in','放大'], ['out','−','Zoom out','缩小'],
                ] as const).map(([action,label,en,zh]) => <button type="button" key={action} aria-label={t(en,zh)}
                  onClick={() => camera(action)}>{label}</button>)}
              </div>
              <button type="button" onClick={() => camera('fit')}>{t('Fit diagram', '适配图形')}</button>
              <button type="button" onClick={() => camera('reset')}>{t('Reset view', '重置视角')}</button>
              {selectedGuides.map(guide => <button className="vl-component-path" type="button" key={guide.id}
                aria-pressed={guide.fullPath} onClick={() => selectComponentPath(guide)}>
                {guide.label} · <StudyTerms passive>{t('x → y → z path', 'x → y → z 分量路径')}</StudyTerms>
              </button>)}
              {inspectComponents && !selectedGuides.length && <span className="vl-component-hint">
                <StudyTerms>{t('Click a vector to show or hide its components.', '点选向量显示或收起它的分量。')}</StudyTerms>
              </span>}
              {selectedGuides.map(guide => guide.axis && guide.components[axes.indexOf(guide.axis)] === 0 &&
                <span className="vl-component-zero" role="status" key={guide.id}><StudyTerms>{t(
                  `${guide.label} has no movement along ${guide.axis}`, `${guide.label} 的 ${guide.axis} 分量为零`)}</StudyTerms></span>)}
            </div>
            {(mode === 'line' || mode === 'relations') && <p className="vl-caption"><StudyTerms>{t(
              'The drawn segments extend as infinite lines. Use the calculations to check the geometry.',
              '图中的线段代表无限延伸的直线。位置关系请以计算结果为准。')}</StudyTerms></p>}
          </section>
          <section className="card vl-controls">
            {!presenting && <div className="vl-controls-title"><h2>{t('Inputs', '输入')}</h2>
              <button type="button" onClick={resetData}>{resetLabel}</button>
            </div>}
            {mode === 'line' ? <>
              <ScalarControl key={resetVersion} symbol="t" field="t" value={draft.fields.t} base={3} t={t} onChange={value => put('t', value)} />
              {!presenting && <>
                <p className="vl-caption"><StudyTerms>{t('The slider shows the current viewing interval. The line allows any real parameter t.',
                  '滑块只表示当前观察区间。直线方程中的参数 t 可以取任意实数。')}</StudyTerms></p>
                <details ref={editor} className="vl-editor"><summary><StudyTerms passive>{t('Edit the line', '修改直线')}</StudyTerms></summary>{fields}</details>
                <div className="vl-lesson-actions">
                  {!predicting && <button type="button" onClick={() => predict()}>{t('Predict first', '先预测')}</button>}
                  <button type="button" disabled={!classReady || predicting} onClick={() => setClassState('check')}>
                    {t('Classroom check', '课堂检查')}</button>
                </div>
                {!classReady && <p className="vl-caption">{t('Load the classroom example to use the two check questions.', '载入课堂示例后可使用两道课堂检查题。')}</p>}
                {lessonSteps}
              </>}
              {presenting && !classReady && !predicting && <button className="vl-classroom-restore" type="button" onClick={resetData}>{resetLabel}</button>}
              {presenting && classReady && predicting && <div className="vl-lesson-actions" aria-label={t('Target parameter', '目标参数')}>
                {[1,2,-2].map(value => <button type="button" key={value} aria-pressed={input?.mode === 'line' && input.t === value}
                  onClick={() => put('t', String(value))}>t = {value < 0 ? '−' + -value : value}</button>)}
              </div>}
            </> : <>
              {mode === 'relations' && !predicting && <div className="vl-examples" aria-label={t('Line examples', '空间直线示例')}>
                {([
                  ['projection','Projection example','投影示例'], ['parallel','Distinct parallel','平行且不同'],
                  ['coincident','Coincident','重合'], ['intersecting','Intersecting','相交'], ['skew','Skew','异面'],
                ] as const).map(([key,en,zh]) => <button type="button" key={key} onClick={() => chooseExample(key)}><StudyTerms passive>{t(en,zh)}</StudyTerms></button>)}</div>}
              {(!presenting || mode === 'points') && fields}
              {presenting && mode === 'operations' && <div className="vl-known-vectors">
                {(['u', 'v'] as const).filter(symbol => symbol === 'u' || draft.op !== 'scale').map(symbol => {
                  const vector = readVec(draft.fields, symbol)
                  return vector && <Formula key={symbol} classroom value={`\\textcolor{${palette[symbol]}}{\\mathbf ${symbol}}=(${vector.join(',')})`} />
                })}
              </div>}
              {mode === 'points' && <div className="vl-checks">
                <label><input type="checkbox" checked={draft.positions} onChange={event => {
                  const checked = event.target.checked
                  transform(current => ({ ...current, positions: checked }))
                }} /><StudyTerms passive>{t('Show position vectors', '显示位置向量')}</StudyTerms></label>
                <label><input type="checkbox" checked={draft.displacement} onChange={event => {
                  const checked = event.target.checked
                  transform(current => ({ ...current, displacement: checked }))
                }} /><StudyTerms passive>{t('Show displacement vector', '显示位移向量')}</StudyTerms></label>
              </div>}
              {mode === 'operations' && <>
                <div className="vl-op" role="group" aria-label={t('Operation', '运算')}>
                  {([['add','u + v'], ['subtract','u − v'], ['scale','k u']] as const).map(([op,label]) =>
                    <button type="button" key={op} aria-pressed={op === draft.op} onClick={() => transform(current => ({ ...current, op }))}>{label}</button>)}
                </div>
                {draft.op === 'scale' && <ScalarControl key={resetVersion} symbol="k" field="k" value={draft.fields.k} base={8} t={t} onChange={value => put('k', value)} />}
              </>}
              {projectionExample && <>
                <ScalarControl key={resetVersion} symbol="h" field="h" value={draft.fields.bz} base={5} t={t} onChange={value => put('bz', value)} />
                <p className="vl-caption"><StudyTerms>{t('h equals the z-coordinate of B. Compare the xy view with the 3D view.',
                  'h 是 B 的 z 坐标。试着比较 xy 视角和空间视角。')}</StudyTerms></p>
              </>}
            </>}
            <p className={presenting && scene ? 'vl-input-rule' : 'vl-caption'} id="vl-input-range">{inputRule}</p>
            {!scene && <p className="vl-error" role="status">{t('Input pending. Correct the marked fields to apply the changes.', '输入尚未应用。请修正标出的输入框。')}</p>}
            {predicting ? <div className="vl-prediction">
                <p role="status" className={scene?.status?.tone === 'error' ? 'vl-error' : undefined}>
                  <StudyTerms>{scene?.status?.tone === 'error' ? t(scene.status.en, scene.status.zh) :
                    t(predictionQuestion[mode][0], predictionQuestion[mode][1])}</StudyTerms></p>
                <button type="button" className="button" disabled={!scene || scene.status?.tone === 'error'}
                  onClick={reveal}>{t('Show result', '显示结果')}</button>
              </div>
              : scene && !checking && <div className="vl-result" aria-live="polite">
                  {scene.status && <p className={scene.status.tone === 'error' ? 'vl-error' : ''}><MathText value={t(scene.status.en, scene.status.zh)} translate /></p>}
                  {scene.resultMath && <Formula value={scene.resultMath} classroom={presenting} />}
                </div>}
          </section>
        </div>
        {presenting && !concealing && step && (open ? <section className="vl-present-steps" aria-label={t('Current calculation', '当前计算步骤')}>
          <div className="vl-step-toolbar">
            <strong role="status">{t('Step ', '步骤 ')}{stepIndex+1} / {steps.length}</strong>
            <button type="button" disabled={stepIndex === 0} onClick={() => advanceStep(-1)}>{t('Previous step', '上一步')}</button>
            <button type="button" disabled={stepIndex === steps.length-1} onClick={() => advanceStep(1)}>{t('Next step', '下一步')}</button>
            <button type="button" onClick={() => setPanel('solution')}>{t('Full solution', '查看完整解析')}</button>
            <button type="button" onClick={() => selectPhase('observe')}>{t('Hide steps', '收起步骤')}</button>
          </div>
          <div className="vl-step-current">
            <Formula value={step.presentationMath ?? step.math} classroom className={step.presentationMath ? 'vl-math-wide' : undefined} />
            {step.presentationMath && <Formula value={step.math} classroom className="vl-math-narrow" />}
            <p><MathText value={t(step.en,step.zh)} translate /></p>
          </div>
        </section> : <div className="vl-show-steps">
          <button type="button" onClick={() => selectPhase('explain')}>{t('Show worked steps', '显示计算步骤')}</button>
        </div>)}
        {!presenting && !concealing && steps.length > 0 && <section className="card vl-steps">
          <button type="button" className="vl-steps-toggle" aria-expanded={open}
            onClick={() => setStepsOpen(current => ({ ...current, [mode]: !open }))}>
            {t('Worked steps', '计算步骤')} <span aria-hidden="true">{open ? '−' : '+'}</span>
          </button>
          {open && <WorkedRows steps={steps} current={step?.id} t={t} onChoose={chooseStep} />}
        </section>}
    </div>
    {checking && scene?.equationMath && <LineCheck t={t} equation={scene.equationMath} classroom={presenting} onBack={() => setClassState('normal')} />}
    {presenting && <dialog className="vl-present-dialog" ref={presentDialog} aria-labelledby="vl-dialog-title" onClose={() => setPanel(null)}>
      <div className="vl-dialog-heading">
        <h2 id="vl-dialog-title">{panel === 'solution' ? t('Full solution', '完整解析') : t('Classroom settings', '课堂设置')}</h2>
        <button type="button" onClick={() => presentDialog.current?.close()}>{t('Close', '关闭')}</button>
      </div>
      {panel === 'settings' && <>
        <button type="button" onClick={() => { resetData(); presentDialog.current?.close() }}>{resetLabel}</button>
        {mode !== 'points' && <details className="vl-editor"><summary><StudyTerms passive>{mode === 'line' ? t('Edit the line', '修改直线') : t('Edit coordinates and vectors', '编辑坐标与向量')}</StudyTerms></summary>{fields}</details>}
        {mode === 'line' && lessonSteps}
        {mode === 'line' && <p><StudyTerms>{t('The slider shows the viewing interval. The line allows any real parameter t.',
          '滑块只表示观察区间。直线方程的参数 t 可以取任意实数。')}</StudyTerms></p>}
        <p>{inputRule}</p>
      </>}
      {panel === 'solution' && !concealing && <WorkedRows steps={steps} current={step?.id} classroom t={t}
        onChoose={id => { chooseStep(id); presentDialog.current?.close() }} />}
    </dialog>}
  </div>
}
