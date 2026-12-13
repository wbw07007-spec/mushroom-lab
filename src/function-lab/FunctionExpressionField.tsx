import { useLayoutEffect, useRef, useState } from 'react'
import type { DetailedHTMLProps, HTMLAttributes } from 'react'
import { convertAsciiMathToLatex, MathfieldElement } from 'mathlive'
import 'mathlive/fonts.css'
import { MathText } from '../MathText'
import { normalizeVisualFunction } from './function-expression'

MathfieldElement.fontsDirectory = null
MathfieldElement.soundsDirectory = null

declare module 'react' {
  namespace JSX {
    interface IntrinsicElements {
      'math-field': DetailedHTMLProps<HTMLAttributes<MathfieldElement>, MathfieldElement>
    }
  }
}

type Translate = (en: string, zh: string) => string

const templates = [
  { en: 'Square root', zh: '根号', button: String.raw`\sqrt{\square}`, insert: String.raw`\sqrt{#0}` },
  { en: 'Fraction', zh: '分数', button: String.raw`\frac{\square}{\square}`, insert: String.raw`\frac{#0}{#?}` },
  { en: 'Power', zh: '幂', button: String.raw`x^{\square}`, insert: '#@^{#?}' },
  { en: 'Absolute value', zh: '绝对值', button: '|x|', insert: String.raw`\left|#0\right|` },
  { en: 'Pi', zh: '圆周率 π', button: String.raw`\pi`, insert: String.raw`\pi` },
]

export function FunctionExpressionField({ id, expression, draftLatex, latex, color, active, invalid, incomplete, t, onFocus, onChange }: {
  id: number
  expression: string
  draftLatex?: string
  latex?: string
  color: string
  active: boolean
  invalid: boolean
  incomplete: boolean
  t: Translate
  onFocus: () => void
  onChange: (expression: string, latex?: string) => void
}) {
  const [textMode, setTextMode] = useState(false)
  const formula = useRef<MathfieldElement>(null)
  const textInput = useRef<HTMLInputElement>(null)
  const name = t(`Function ${id}`, `函数 ${id}`)
  const inputId = `fl-function-${id}`
  const describedBy = invalid || incomplete ? `fl-error-${id}` : 'fl-input-help'

  useLayoutEffect(() => {
    const field = formula.current
    if (!field) return
    field.mathVirtualKeyboardPolicy = 'manual'
    field.menuItems = []
    field.defaultMode = 'inline-math'
    field.setAttribute('placeholder', 'x^2')
  }, [textMode])

  useLayoutEffect(() => {
    const field = formula.current
    if (!field) return
    const next = draftLatex ?? latex ?? convertAsciiMathToLatex(expression)
    if (field.value !== next) field.setValue(next, { silenceNotifications: true })
  }, [draftLatex, expression, latex, textMode])

  function readFormula(field: MathfieldElement) {
    onChange(normalizeVisualFunction(field.getValue('ascii-math')), field.value)
  }

  function insert(template: string) {
    const field = formula.current
    if (!field) return
    field.focus()
    field.insert(template, { format: 'latex', selectionMode: 'placeholder', silenceNotifications: true })
    readFormula(field)
  }

  function changeMode() {
    setTextMode(!textMode)
    requestAnimationFrame(() => (textMode ? formula.current : textInput.current)?.focus())
  }

  return <>
    <div className="fl-expression">
      <label className="fl-function-name" htmlFor={inputId} style={{ color }}>
        <var>y</var><sub>{id}</sub> =
      </label>
      {textMode
        ? <input ref={textInput} id={inputId} type="text" autoComplete="off" spellCheck={false}
            maxLength={240} data-function-input={id} aria-label={name} aria-invalid={invalid || undefined}
            aria-describedby={describedBy} placeholder="sqrt(x+2)" value={expression}
            onFocus={onFocus} onChange={event => onChange(event.target.value)} />
        : <math-field ref={formula} className="fl-math-field" id={inputId} data-function-input={id}
            aria-label={name} aria-invalid={invalid || undefined} aria-describedby={describedBy}
            onFocus={onFocus} onInput={() => formula.current && readFormula(formula.current)} />}
    </div>

    {active && <div className="fl-symbols" role="group" aria-label={t('Math input', '数学输入')}>
      {!textMode && templates.map(template => <button type="button" key={template.en} className="fl-symbol"
        aria-label={t(template.en, template.zh)} title={t(template.en, template.zh)}
        onPointerDown={event => event.preventDefault()} onClick={() => insert(template.insert)}>
        <MathText value={`$${template.button}$`} />
      </button>)}
      {!textMode && <button type="button" className="fl-symbol" aria-label={t('Math keyboard', '数学键盘')}
        title={t('Math keyboard', '数学键盘')} onPointerDown={event => event.preventDefault()} onClick={() => {
          const field = formula.current
          field?.focus()
          field?.executeCommand('toggleVirtualKeyboard')
        }}>⌨</button>}
      <button type="button" className="fl-mode-toggle" onClick={changeMode}>
        {textMode ? t('Formula input', '公式输入') : t('Text input', '文本输入')}
      </button>
    </div>}
    {textMode && latex && <div className="fl-expression-preview"><MathText value={`$${latex}$`} /></div>}
  </>
}
