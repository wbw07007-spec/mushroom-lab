import type { P1LearningGroup, P1Lesson } from './p1-learning-types.ts'
import type { FoundationProgress } from './practice-progress.ts'
import type { FoundationChapter, FoundationQuestion, FoundationSection } from './types.ts'

type ReviewItem = { chapter: FoundationChapter; section: FoundationSection; question: FoundationQuestion }
type LessonCorrection = { chapterNumber: number; lesson: P1Lesson; exerciseNumber: number; question: FoundationQuestion }

export function buildPracticeReview(chapters: readonly FoundationChapter[], progress: FoundationProgress,
  learningGroups: readonly P1LearningGroup[] = []) {
  const corrections: (ReviewItem | LessonCorrection)[] = []
  const followUps: ReviewItem[] = []
  const needsCorrection = (id: string) => !progress[id]?.completion && progress[id]?.attempts > 0

  for (const chapter of chapters) {
    for (const section of chapter.sections) {
      for (const question of section.questions) {
        const record = progress[question.id]
        if (!record) continue
        if (needsCorrection(question.id)) corrections.push({ chapter, section, question })
        const needsFollowUp = record.completion === 'assisted' || record.completion === 'retry' || record.solutionSeen
        if (!needsFollowUp || !question.followUpId) continue
        const target = section.questions.find(candidate => candidate.id === question.followUpId)
        if (!target || progress[target.id]?.completion || progress[target.id]?.attempts) continue
        followUps.push({ chapter, section, question: target })
      }
    }
  }

  for (const group of learningGroups) {
    for (const lesson of group.lessons) {
      lesson.practice.forEach((question, index) => {
        // String references already have a chapter entry and keep their existing practice link.
        if (typeof question !== 'string' && needsCorrection(question.id)) {
          corrections.push({ chapterNumber: group.chapter ?? 1, lesson, exerciseNumber: index + 1, question })
        }
      })
    }
  }

  return { corrections, followUps }
}
