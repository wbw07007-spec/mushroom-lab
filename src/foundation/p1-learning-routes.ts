export const p1StudyHome = '#learn/p1'
export function p1ChapterHref(chapter: number) {
  return p1StudyHome + '/' + chapter
}
export const p1LearningDirectory = p1ChapterHref(1)

export function isP1LearningRoute(page: string) {
  return page === 'learn/p1' || /^learn\/p1\/[1-9](?:\/|$)/.test(page)
}

export function p1LessonHref(id: string, questionId?: string, chapter = 1) {
  return p1ChapterHref(chapter) + '/' + id + (questionId ? '/' + questionId : '')
}
