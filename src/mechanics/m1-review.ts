import type { AttemptHistory } from './attempt-history.ts'
import type { Bilingual } from './content/m1-motion-types.ts'
import { m1Chapters } from './content/m1-practice.ts'
import { m1QuestionHref } from './m1-routes.ts'

type Correction = {
  chapterOrdinal: Bilingual
  chapterTitle: Bilingual
  sectionTitle: Bilingual
  questionNumber: number
  href: string
}

export function buildM1Corrections(histories: Readonly<Partial<Record<string, AttemptHistory>>>) {
  const corrections: Correction[] = []
  for (const chapter of m1Chapters) {
    for (const section of chapter.sections) {
      for (const [index, question] of section.questions.entries()) {
        const record = histories[question.id]
        if (record && record.attempts > 0 && !record.completed) {
          corrections.push({
            chapterOrdinal: chapter.ordinal,
            chapterTitle: chapter.title,
            sectionTitle: section.title,
            questionNumber: index + 1,
            href: m1QuestionHref(section.id, question.id),
          })
        }
      }
    }
  }
  return corrections
}
