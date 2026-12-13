import { p1LearningGroups as groups, p1QuestionTranslations as translations } from './p1-learning.ts'
import type { P1LearningGroup } from './p1-learning-types.ts'
import type { QuestionTranslation } from './types.ts'
import * as chapter2 from './p1-learn-2.ts'
import * as chapter3 from './p1-learn-3.ts'
import * as chapter4 from './p1-learn-4.ts'
import * as chapter5 from './p1-learn-5.ts'
import * as chapter6 from './p1-learn-6.ts'
import * as chapter7 from './p1-learn-7.ts'
import * as chapter8 from './p1-learn-8.ts'
import * as chapter9 from './p1-learn-9.ts'

const chapters = [
  { groups, translations }, chapter2, chapter3, chapter4, chapter5, chapter6, chapter7, chapter8, chapter9,
]

export const p1LearningGroups: readonly P1LearningGroup[] = chapters.flatMap((chapter, index) =>
  chapter.groups.map(group => ({ ...group, chapter: index + 1 })))

export const p1QuestionTranslations: Readonly<Record<string, QuestionTranslation>> =
  Object.fromEntries(chapters.flatMap(chapter => Object.entries(chapter.translations)))
