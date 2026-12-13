const m1ChapterAndSectionRoutes = new Set([
  'm1-motion', 'm1-motion-notes',
  'm1-motion-basics', 'm1-motion-st', 'm1-motion-vt', 'm1-motion-independent',
  'm1-forces', 'm1-forces-notes',
  'm1-forces-resultant', 'm1-forces-vertical', 'm1-forces-lifts',
  'm1-planar', 'm1-planar-notes',
  'm1-planar-resolving', 'm1-planar-axes', 'm1-planar-slope', 'm1-planar-resultant',
  'm1-friction', 'm1-friction-notes', 'm1-friction-contact', 'm1-friction-static',
  'm1-friction-inclined-pull', 'm1-friction-turning',
])

export const m1ReviewRoute = 'm1-review'

export function isMechanicsRoute(page: string) {
  return page === 'm1' || page === m1ReviewRoute || m1ChapterAndSectionRoutes.has(page.split('/', 1)[0])
}

export function m1QuestionHref(sectionId: string, questionId: string) {
  return '#' + sectionId + '/' + questionId
}
