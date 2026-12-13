import { chapter1 } from './chapter-1.ts'
import { chapter2 } from './chapter-2.ts'
import { chapter3 } from './chapter-3.ts'
import { chapter4 } from './chapter-4.ts'
import { chapter5 } from './chapter-5.ts'
import { chapter6 } from './chapter-6.ts'
import { chapter7 } from './chapter-7.ts'
import { chapter8 } from './chapter-8.ts'
import { chapter9 } from './chapter-9.ts'
import { checks1to3 } from './checks-1-3.ts'
import { checks4to6 } from './checks-4-6.ts'
import { checks7to9 } from './checks-7-9.ts'
import { foundationCheckId } from './learning-navigation.ts'
import type { FoundationChapter } from './types.ts'

export { foundationCheckId }
export const foundationChecks = [...checks1to3, ...checks4to6, ...checks7to9]

export const foundationChapters: readonly FoundationChapter[] = [
  chapter1, chapter2, chapter3, chapter4, chapter5, chapter6, chapter7, chapter8, chapter9,
].map(chapter => {
  const check = foundationChecks.find(sample => sample.chapter === chapter.number)
  if (!check) return chapter
  return {
    ...chapter,
    sections: [
      {
        id: foundationCheckId,
        title: ['Foundation check · ' + check.title[0], '基础小测 · ' + check.title[1]],
        questions: check.questions,
      },
      ...chapter.sections.map(section => ({
        ...section,
        questions: [
          ...section.questions.filter(question => question.answer.type === 'choice'),
          ...section.questions.filter(question => question.answer.type !== 'choice'),
        ],
      })),
    ],
  }
})
