import type { FoundationFigure, FoundationQuestion, Localized } from './types'

export type P1Lesson = {
  id: string
  title: Localized
  objective: Localized
  rule: Localized
  notePage: number
  example: {
    prompt: Localized
    steps: readonly { math: string; reason: Localized }[]
    diagram?: { figure: FoundationFigure; afterStep: number; prediction?: Localized }
  }
  practice: readonly (string | FoundationQuestion)[]
}

export type P1LearningGroup = {
  chapter?: number
  title: Localized
  lessons: readonly P1Lesson[]
}
