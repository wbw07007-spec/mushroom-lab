import { useEffect, useMemo, useRef, useState } from 'react'
import { MathText } from '../MathText'
import { StudyTerms } from '../StudyTerms'
import { isP1LearningRoute } from '../foundation/p1-learning-routes'
import { FunctionExpressionField } from './FunctionExpressionField'
import { clampPlotScale, FunctionPlot, type PlotViewport } from './FunctionPlot'
import { normalizeVisualFunction, parseFunction } from './function-expression'
import { lessonViewport, type PracticeGraphContext } from './practice-graphs'
import './function-lab.css'

type Translate = (en: string, zh: string) => string
type Row = { id: number; expression: string; draftLatex?: string; visible: boolean }
type Transform = { sourceId: number | null; enabled: boolean; a: string; b: string; h: string; k: string }
type Board = { rows: Row[]; nextId: number; transform: Transform }
type Parameter = 'a' | 'b' | 'h' | 'k'

const storageKey = 'mushroom:function-lab:v1'
const initialViewport = { x: 0, y: 0, scale: 48 }
const colors = ['#166854', '#225ca1', '#85518e', '#875c17', '#0d697b', '#965064']
const transformColor = '#bd481f'
const parameters = ['a', 'b', 'h', 'k'] as const
const parameterLabels = {
  a: ['Vertical factor', '纵向倍数'],
  b: ['Input factor', '自变量倍数'],
  h: ['Horizontal shift', '水平平移'],
  k: ['Vertical shift', '竖直平移'],
} as const

function emptyBoard(): Board {
  return {
    rows: [{ id: 1, expression: '', visible: true }],
    nextId: 2,
    transform: { sourceId: null, enabled: false, a: '1', b: '1', h: '2', k: '-1' },
  }
}

function boardFromPractice(practice: PracticeGraphContext): Board {
  const board = emptyBoard()
  board.rows[0].expression = practice.expression
  if (practice.secondExpression) {
    board.rows.push({ id: board.nextId++, expression: practice.secondExpression, visible: true })
  }
  const transform = practice.transformation
  if (transform) board.transform = {
    enabled: true, sourceId: 1,
    a: String(transform.a), b: String(transform.b), h: String(transform.h), k: String(transform.k),
  }
  return board
}

function record(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null
}

function readBoard(): Board {
  const fallback = emptyBoard()
  try {
    const value: unknown = JSON.parse(localStorage.getItem(storageKey) ?? 'null')
    if (!record(value) || !Array.isArray(value.rows)) return fallback
    const rows: Row[] = []
    const ids = new Set<number>()
    for (const row of value.rows as unknown[]) {
      if (!record(row) || typeof row.id !== 'number' || !Number.isSafeInteger(row.id) || row.id < 1 ||
        ids.has(row.id) || typeof row.expression !== 'string' || typeof row.visible !== 'boolean') continue
      ids.add(row.id)
      const draftLatex = typeof row.draftLatex === 'string' ? row.draftLatex.slice(0, 2400) : undefined
      const expression = draftLatex === undefined ? row.expression : normalizeVisualFunction(row.expression)
      rows.push({
        id: row.id, expression: expression.slice(0, 240), visible: row.visible, draftLatex,
      })
    }
    if (!rows.length) return fallback
    const nextId = typeof value.nextId === 'number' && Number.isSafeInteger(value.nextId) ? value.nextId : 1
    const saved = record(value.transform) ? value.transform : {}
    const transform = { ...fallback.transform, enabled: saved.enabled === true,
      sourceId: typeof saved.sourceId === 'number' && ids.has(saved.sourceId) ? saved.sourceId : null }
    for (const key of parameters) {
      const entry = saved[key]
      if (typeof entry === 'string') transform[key] = entry
    }
    return { rows, nextId: Math.max(nextId, Math.max(...ids) + 1), transform }
  } catch {
    return fallback
  }
}

function readParameter(text: string) {
  const decimal = text.trim().replace('−', '-')
  const value = Number(decimal)
  return /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(decimal) && Math.abs(value) <= 100 ? value : null
}

function transformedFormula(a: number, b: number, h: number, k: number) {
  const shifted = h === 0 ? 'x' : 'x' + (h > 0 ? '-' : '+') + Math.abs(h)
  const argument = b === 0 ? '0' : b === 1 ? shifted : String.raw`${b}\left(${shifted}\right)`
  const factor = a === 1 ? '' : a === -1 ? '-' : String(a)
  const vertical = k === 0 ? '' : k > 0 ? '+' + k : String(k)
  return String.raw`g(x)=${factor}f\left(${argument}\right)${vertical}`
}

function ParameterInput({ name, value, t, onChange }: {
  name: Parameter
  value: string
  t: Translate
  onChange: (value: string) => void
}) {
  const [en, zh] = parameterLabels[name]
  const label = t(en, zh)
  const numeric = readParameter(value)
  const extent = Math.max(name === 'h' || name === 'k' ? 10 : 4, Math.ceil(Math.abs(numeric ?? 0)))
  return <div className="fl-parameter">
    <label><span><var>{name}</var> <StudyTerms passive english={en}>{label}</StudyTerms></span>
      <input type="text" inputMode="decimal" aria-label={label} value={value}
        aria-invalid={numeric === null || undefined} onChange={event => onChange(event.target.value)} />
    </label>
    <input type="range" min={-extent} max={extent} step="0.25" value={numeric ?? 0}
      aria-label={t(label + ' slider', label + '滑块')}
      onChange={event => onChange(event.target.value)} />
  </div>
}

export function FunctionLab({ t, practice, backHref }: { t: Translate; practice?: PracticeGraphContext; backHref?: string }) {
  const [board, setBoard] = useState(() => practice ? boardFromPractice(practice) : readBoard())
  const [plotSize, setPlotSize] = useState({ width: 260, height: 280 })
  const resetViewport = practice?.lessonId
    ? lessonViewport(practice.viewport, plotSize.width, plotSize.height)
    : practice?.viewport ?? initialViewport
  const [viewport, setViewport] = useState<PlotViewport | null>(null)
  const [focusId, setFocusId] = useState<number | null>(null)
  const [activeInput, setActiveInput] = useState<number | null>(null)
  const workspace = useRef<HTMLDivElement>(null)
  const compiled = useMemo(() => board.rows.map(row => {
    const parsed = parseFunction(row.expression)
    return { ...row, color: colors[(row.id - 1) % colors.length], evaluate: parsed?.evaluate, latex: parsed?.latex }
  }), [board.rows])
  const activeId = compiled.find(row => row.id === activeInput)?.id ?? compiled[0]?.id
  const transform = board.transform
  const source = compiled.find(row => row.id === transform.sourceId) ?? compiled.find(row => row.evaluate)
  const [a, b, h, k] = parameters.map(name => readParameter(transform[name]))
  const canTransform = Boolean(source?.evaluate) && a !== null && b !== null && h !== null && k !== null
  const curves = useMemo(() => {
    const result = compiled.flatMap(row => row.visible && row.evaluate
      ? [{ id: String(row.id), color: row.color, evaluate: row.evaluate }]
      : [])
    if (transform.enabled && source?.evaluate && a !== null && b !== null && h !== null && k !== null) {
      const evaluate = source.evaluate
      result.push({ id: 'transform', color: transformColor, evaluate: x => a * evaluate(b * (x - h)) + k })
    }
    return result
  }, [compiled, source?.evaluate, transform.enabled, a, b, h, k])

  useEffect(() => {
    if (practice) return
    try { localStorage.setItem(storageKey, JSON.stringify(board)) } catch { /* The current board still works. */ }
  }, [board, practice])

  useEffect(() => {
    if (focusId !== null) workspace.current?.querySelector<HTMLElement>(`[data-function-input="${focusId}"]`)?.focus()
  }, [focusId])

  function addRow() {
    setFocusId(board.nextId)
    setActiveInput(board.nextId)
    setBoard(current => ({ ...current, nextId: current.nextId + 1,
      rows: [...current.rows, { id: current.nextId, expression: '', visible: true }] }))
  }

  function editRow(id: number, change: Partial<Omit<Row, 'id'>>) {
    setBoard(current => ({ ...current, rows: current.rows.map(row => row.id === id ? { ...row, ...change } : row) }))
  }

  function removeRow(id: number) {
    setBoard(current => ({
      ...current,
      rows: current.rows.length === 1 ? [{ id, expression: '', visible: true }] : current.rows.filter(row => row.id !== id),
      transform: current.transform.sourceId === id ? { ...current.transform, sourceId: null } : current.transform,
    }))
  }

  function editTransform(change: Partial<Transform>) {
    setBoard(current => ({ ...current, transform: { ...current.transform, ...change } }))
  }

  function zoom(factor: number) {
    setViewport(previous => {
      const view = previous ?? resetViewport
      return { ...view, scale: clampPlotScale(view.scale * factor) }
    })
  }

  const returnHref = backHref ?? practice?.returnHref
  const returnLabel = returnHref === '#library' ? t('← Back to notes', '← 返回复习笔记')
    : practice?.lessonId ? t('← Back to example', '← 返回例题')
    : returnHref && isP1LearningRoute(returnHref.slice(1)) ? t('← Back to lessons', '← 返回知识点目录')
    : practice ? t('← Back to question', '← 返回这道题')
    : t('← Back to practice', '← 返回练习')
  return <div className={practice?.lessonId ? 'fl fl-lesson' : 'fl'} ref={workspace}>
    <div className="fl-crumb">
      {returnHref ? <a href={returnHref}>{returnLabel}</a>
        : <a href="#math-lab">{t('Math Lab', '数学实验室')}</a>}
    </div>
    <h1 className="practice-title"><StudyTerms english={'Function graphs'}>{t('Function Graphs', '函数绘图')}</StudyTerms></h1>
    {practice && <p><MathText value={t(...practice.caption)} /></p>}
    <div className="fl-layout">
      <section className="card fl-graph" aria-label={t('Cartesian graph', '平面坐标系')}>
        {practice?.lessonId && <div className="fl-lesson-key">
          {compiled.map(row => row.visible && row.latex && <span key={row.id} style={{ color: row.color }}>
            <MathText value={`$y_{${row.id}}=${row.latex}$`} />
          </span>)}
          {transform.enabled && canTransform && a !== null && b !== null && h !== null && k !== null && <span style={{ color: transformColor }}>
            <MathText value={`$${transformedFormula(a, b, h, k)}$`} />
          </span>}
        </div>}
        <div className="fl-graph-bar">
          <div className="fl-graph-actions" role="group" aria-label={t('Graph view', '视图操作')}>
            <button type="button" aria-label={t('Zoom in', '放大')} onClick={() => zoom(1.25)}>+</button>
            <button type="button" aria-label={t('Zoom out', '缩小')} onClick={() => zoom(0.8)}>−</button>
            <button type="button" onClick={() => setViewport(null)}>{t('Reset view', '重置视图')}</button>
          </div>
          <span>{t('Drag to pan · Scroll or pinch to zoom', '拖动平移 · 滚轮或双指缩放')}</span>
        </div>
        <FunctionPlot curves={curves} viewport={viewport ?? resetViewport} onViewportChange={setViewport}
          onResize={practice?.lessonId ? setPlotSize : undefined}
          label={t('Cartesian plane for plotting functions', '可绘制函数图像的平面坐标系')} />
      </section>

      <div className="fl-sidebar">
        <section className="card fl-panel fl-functions-panel" aria-labelledby="fl-functions">
          <div className="fl-panel-title">
            <h2 id="fl-functions"><StudyTerms english={'Functions'}>{t('Functions', '函数')}</StudyTerms></h2>
            <button type="button" onClick={addRow}><StudyTerms passive>{t('+ Function', '+ 添加函数')}</StudyTerms></button>
          </div>
          <div className={practice?.secondExpression ? 'fl-function-list fl-paired' : 'fl-function-list'}>{compiled.map(row => {
            const incomplete = row.draftLatex?.includes('\\placeholder') ?? false
            const invalid = row.expression.trim() !== '' && !row.evaluate && !incomplete
            return <div className="fl-function-row" key={row.id}>
              <FunctionExpressionField id={row.id} expression={row.expression} draftLatex={row.draftLatex} latex={row.latex}
                color={row.color} active={activeId === row.id} invalid={invalid} incomplete={incomplete} t={t}
                onFocus={() => setActiveInput(row.id)}
                onChange={(expression, draftLatex) => editRow(row.id, { expression, draftLatex })} />
              <div className="fl-row-actions">
                <button type="button" aria-pressed={row.visible} aria-label={t(`Show function ${row.id}`, `显示函数 ${row.id}`)}
                  onClick={() => editRow(row.id, { visible: !row.visible })}>{row.visible ? t('On', '开') : t('Off', '关')}</button>
                <button type="button" aria-label={t(`Remove function ${row.id}`, `移除函数 ${row.id}`)}
                  onClick={() => removeRow(row.id)}>×</button>
              </div>
              {invalid && <p className="fl-error" id={`fl-error-${row.id}`}>
                <StudyTerms>{t('Check the expression. For example, enter x^2 or 1/(x-2).', '请检查表达式，例如输入 x^2 或 1/(x-2)。')}</StudyTerms>
              </p>}
              {incomplete && <p className="fl-caption fl-input-status" id={`fl-error-${row.id}`}>
                {t('Fill the blank in the formula to plot it.', '填完公式中的空位即可绘图。')}
              </p>}
            </div>
          })}</div>
          <p className="fl-caption" id="fl-input-help"><StudyTerms>{t('Use x, for example 2x+1, sqrt(x), or sin(x). Trig uses radians.',
            '以 x 为自变量，例如 2x+1、sqrt(x)、sin(x)。三角函数使用弧度。')}</StudyTerms></p>
        </section>

        <section className="card fl-panel" aria-labelledby="fl-transformation">
          <div className="fl-panel-title">
            <h2 id="fl-transformation"><StudyTerms english={'Transformations'}>{t('Transformations', '函数变换')}</StudyTerms></h2>
            <button type="button" aria-expanded={transform.enabled} onClick={() => editTransform({ enabled: !transform.enabled })}>
              {transform.enabled ? t('Close', '收起') : t('Open', '打开')}
            </button>
          </div>
          {transform.enabled && <div className="fl-transform-settings">
            <label className="fl-source"><StudyTerms passive>{t('Base function f(x)', '原函数 f(x)')}</StudyTerms>
              <select value={source?.id ?? ''} onChange={event => editTransform({ sourceId: Number(event.target.value) })}>
                <option value="" disabled>{t('Choose a function', '选择一个 function')}</option>
                {compiled.map(row => <option value={row.id} key={row.id}>{`Function ${row.id}`}</option>)}
              </select>
            </label>
            {source?.latex && <div className="fl-formula" style={{ color: source.color }}>
              <MathText value={`$f(x)=${source.latex}$`} />
            </div>}
            <div className="fl-formula"><MathText value={String.raw`$g(x)=a f\bigl(b(x-h)\bigr)+k$`} /></div>
            <div className="fl-parameters">{parameters.map(name => <ParameterInput name={name} key={name} value={transform[name]}
              t={t} onChange={value => editTransform({ [name]: value })} />)}</div>
            {!source?.evaluate && <p className="fl-caption"><StudyTerms>{t('Enter a function to see its transformed curve.', '输入原函数后即可看到变换后的曲线。')}</StudyTerms></p>}
            {[a, b, h, k].some(value => value === null) && <p className="fl-error">{t('Use numbers from −100 to 100.',
              '请输入 −100 到 100 之间的数。')}</p>}
            {canTransform && a !== null && b !== null && h !== null && k !== null && <div className="fl-transform-result">
              <span style={{ color: transformColor }}><MathText value={`$${transformedFormula(a, b, h, k)}$`} /></span>
              {a === 1 && b === 1 && <span><MathText value={t(
                String.raw`Translation $\begin{pmatrix}${h}\\${k}\end{pmatrix}$`,
                String.raw`平移向量 $\begin{pmatrix}${h}\\${k}\end{pmatrix}$`,
              )} /></span>}
            </div>}
            <button type="button" onClick={() => editTransform({ a: '1', b: '1', h: '0', k: '0' })}>
              {t('Reset transformation', '重置变换')}
            </button>
          </div>}
        </section>
      </div>
    </div>
  </div>
}
