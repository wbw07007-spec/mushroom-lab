import { functionNotes } from './content/function-notes'
import { MathText } from './MathText'
import { StudyTerms } from './StudyTerms'
import { GraphLink } from './StudyTools'

type Translate = (en: string, cn: string) => string

export function FunctionRevisionNotes({ t }: { t: Translate }) {
  return <details className="function-notes">
    <summary>{t('Functions quick reference', 'Functions 知识点速查')}</summary>
    {functionNotes.map(note => <section key={note.title[0]}>
      <h3><StudyTerms>{t(note.title[0], note.title[1])}</StudyTerms></h3>
      <p><MathText value={t(note.rule[0], note.rule[1])} translate /></p>
      <p><MathText value={t(note.example[0], note.example[1])} translate /></p>
    </section>)}
    <div className="actions">
      <a className="button" href="#foundation/p1/2">{t('Practise this topic','练习这一专题')} →</a>
      <GraphLink t={t} />
    </div>
  </details>
}
