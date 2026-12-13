import { functionNotes } from './content/function-notes'
import { MathText } from './MathText'
import { StudyTerms } from './StudyTerms'
import { GraphLink } from './StudyTools'

type Translate = (en: string, cn: string) => string

export function FunctionRevisionNotes({ t }: { t: Translate }) {
  return <article className="card reading function-notes">
    <p className="eyebrow">9709 / P1 / 1.2</p>
    <h2><StudyTerms>{t('Functions revision notes','函数复习笔记')}</StudyTerms></h2>
    {functionNotes.map(note => <section key={note.title[0]}>
      <h3><StudyTerms>{t(note.title[0], note.title[1])}</StudyTerms></h3>
      <p><MathText value={t(note.rule[0], note.rule[1])} /></p>
      <p><MathText value={t(note.example[0], note.example[1])} /></p>
    </section>)}
    <div className="actions">
      <a className="button" href="#foundation/p1/2">{t('Practise this topic','练习这一专题')} →</a>
      <GraphLink t={t} />
    </div>
  </article>
}
