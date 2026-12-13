import { useId, useRef } from 'react'
import { MathText } from '../MathText'
import { formatExactEntry, readPercentage, unitLabel } from './answer-notation'
import type { AnswerUnit } from './types'

type Translate = (en: string, zh: string) => string

export function AnswerInput({ label, value, change, t, exact, algebraic, unit, acceptPercent, maxLength }: {
  label: string
  value: string
  change: (value: string) => void
  t: Translate
  exact?: boolean
  algebraic?: boolean
  unit?: AnswerUnit
  acceptPercent?: true
  maxLength: number
}) {
  const id = useId()
  const ref = useRef<HTMLInputElement>(null)
  const percent = acceptPercent ? readPercentage(value) : undefined
  const preview = percent ? percent + '\\%' : exact || algebraic ? formatExactEntry(value, unit, algebraic) : undefined
  const showSymbols = exact && unit !== 'degree' && !acceptPercent

  function insert(symbol: '√' | 'π') {
    const input = ref.current
    if (!input) return
    const start = input.selectionStart ?? value.length
    const end = input.selectionEnd ?? value.length
    const selected = value.slice(start, end)
    const token = symbol === '√' ? '√(' + selected + ')' : 'π'
    const next = value.slice(0, start) + token + value.slice(end)
    if (next.length > maxLength) return
    const caret = start + (symbol === '√' && !selected ? 2 : token.length)
    change(next)
    input.focus()
    requestAnimationFrame(() => input.setSelectionRange(caret, caret))
  }

  return <div className="foundation-answer-input">
    <label htmlFor={id}><MathText value={label} passive /></label>
    <div className="foundation-input-row">
      <input id={id} ref={ref} value={value} onChange={event => change(event.target.value)}
        autoComplete="off" autoCapitalize="off" aria-describedby={unit ? id + '-unit' : undefined}
        spellCheck={false} maxLength={maxLength} />
      {unit && <span id={id + '-unit'} className="foundation-unit">{unitLabel[unit]}</span>}
      {showSymbols && <div className="foundation-symbols">
        <button type="button" aria-label={t('Insert square root', '插入根号')}
          onPointerDown={event => event.preventDefault()} onClick={() => insert('√')}>
          <MathText value={String.raw`$ \sqrt{\square} $`} />
        </button>
        <button type="button" aria-label={t('Insert pi', '插入圆周率')}
          onPointerDown={event => event.preventDefault()} onClick={() => insert('π')}>
          <MathText value={String.raw`$ \pi $`} />
        </button>
      </div>}
    </div>
    {preview && <div className="foundation-answer-preview">
      <span>{t('Preview', '预览')}</span>
      <MathText value={'$' + preview + '$'} />
    </div>}
  </div>
}
