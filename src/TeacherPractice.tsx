import { Question } from './LegacyQuestion'
import { TeacherEditor } from './TeacherEditor'

export function TeacherPractice({ t }: { t: (en: string, cn: string) => string }) {
  return <TeacherEditor t={t} preview={(task, context) =>
    <Question key={JSON.stringify(task)} task={task} context={context} t={t} onCorrect={() => {}} />} />
}
