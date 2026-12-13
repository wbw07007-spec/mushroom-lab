import { useId, useState } from 'react'
import katex from 'katex'
import { StudyTerms } from './StudyTerms'
import { glossary, ig0580Glossary, p1Glossary, p3Glossary, s1Glossary } from './content/math-glossary'
import { m1Glossary } from './mechanics/glossary'

function termPattern(dictionary: Record<string, string>) {
  const alternatives = Object.keys(dictionary).sort((a, b) => b.length - a.length)
    .map(term => term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
  return new RegExp('\\b(' + alternatives.join('|') + ')\\b', 'gi')
}

export type MathVocabulary = 'p1' | 'p1-trig' | 'p3' | 's1' | 'm1' | 'ig0580'
const dictionaries: Record<MathVocabulary, Record<string, string>> = {
  p1: { ...glossary, ...p1Glossary },
  'p1-trig': { ...glossary, ...p1Glossary, tangent: '正切。等于正弦除以余弦，余弦不能为零。' },
  p3: { ...glossary, ...p3Glossary },
  s1: { ...glossary, ...s1Glossary },
  m1: { ...glossary, ...m1Glossary },
  ig0580: { ...glossary, ...ig0580Glossary },
}
const terms = {
  p1: termPattern(dictionaries.p1),
  'p1-trig': termPattern(dictionaries['p1-trig']),
  p3: termPattern(dictionaries.p3),
  s1: termPattern(dictionaries.s1),
  m1: termPattern(dictionaries.m1),
  ig0580: termPattern(dictionaries.ig0580),
}

export function MathText({ value, translate = false, component = 'p1', passive = false }: {
  value: string
  translate?: boolean
  component?: MathVocabulary
  passive?: boolean
}) {
  return value.split('$').map((part, i) => {
    if (i % 2) return <span key={i} dangerouslySetInnerHTML={{ __html: katex.renderToString(part, { throwOnError: false }) }} />
    if (/\p{Script=Han}/u.test(part)) return <StudyTerms key={i} passive={passive}>{part}</StudyTerms>
    if (!translate) return part
    return part.split(terms[component]).map((word, j) => j % 2
      ? <Term key={i + '-' + j} word={word} meaning={dictionaries[component][word.toLowerCase()]} />
      : word)
  })
}

function Term({ word, meaning }: { word: string; meaning: string }) {
  const [open, setOpen] = useState(false)
  const id = useId()
  return <span className="term">
    <button type="button" className="term-button" aria-expanded={open} aria-describedby={id}
      onClick={() => setOpen(!open)} onBlur={() => setOpen(false)}
      onKeyDown={event => { if (event.key === 'Escape') setOpen(false) }}>{word}</button>
    <span className="definition" id={id} role="tooltip" lang="zh-CN">{meaning}</span>
  </span>
}
