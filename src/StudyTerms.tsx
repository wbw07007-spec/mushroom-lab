import { createContext, useContext, useState } from 'react'
import { studyTokens, type StudySubject } from './content/study-terms'
import './study-terms.css'

// null keeps the English site and teacher-authored drafts verbatim.
export const StudyLanguage = createContext<StudySubject | null>(null)

type TermProps = {
  zh: string
  en: string
  passive?: boolean
}

function Term({ zh, en, passive }: TermProps) {
  const [shown, setShown] = useState(false)
  const words = <>
    <span className="study-en" lang="en">{en}</span>
    <span className="study-zh" lang="zh-CN">{zh}</span>
  </>
  // Links, labels and other controls already have a keyboard and tap action.
  if (passive) return <span className="study-word study-passive">{words}</span>
  return <button type="button" className="study-word" aria-pressed={shown}
    onPointerEnter={event => { if (event.pointerType === 'mouse') setShown(true) }}
    onPointerLeave={event => { if (event.pointerType === 'mouse') setShown(false) }}
    onFocus={event => { if (event.currentTarget.matches(':focus-visible')) setShown(true) }}
    onBlur={() => setShown(false)}
    onKeyDown={event => { if (event.key === 'Escape') setShown(false) }}
    onClick={event => {
      // A word inside a radio label must never select the option.
      event.preventDefault()
      event.stopPropagation()
      // Mouse clicks follow hover. A tap or keyboard activation toggles the word.
      if ('pointerType' in event.nativeEvent && event.nativeEvent.pointerType === 'mouse') setShown(true)
      else setShown(open => !open)
    }}>{words}</button>
}

export function StudyTerms({ children, passive, english }: {
  children: string
  passive?: boolean
  english?: string
}) {
  const subject = useContext(StudyLanguage)
  if (!subject || !/\p{Script=Han}/u.test(children)) return children
  if (english) return <Term en={english} zh={children} passive={passive} />
  return studyTokens(children, subject).map((part, index) => typeof part === 'string' ? part :
    <Term key={index + part.zh} {...part} passive={passive} />)
}
