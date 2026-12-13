import type { FoundationCourse, Localized } from './types'

export const foundationCheckId = 'foundation-check'

type LastFoundationQuestion = {
  href: string
  chapter: Localized
  section: Localized
  question: Localized
}

const key = (course: FoundationCourse) => `mushroom:${course}-foundation:last-question:v1`
const questionHref = /^#foundation\/(p1|p3|s1|ig0580)\/(?:[1-9]|1[01])\/[a-z0-9-]+\/[a-z0-9-]+$/

export function foundationCourseForRoute(route: string): FoundationCourse | undefined {
  const course = route.startsWith('foundation/') ? route.split('/', 3)[1] : undefined
  return course === 'p1' || course === 'p3' || course === 's1' || course === 'ig0580' ? course : undefined
}

function isBilingual(value: unknown): value is Localized {
  return Array.isArray(value) && value.length === 2 && value.every(text => typeof text === 'string')
}

export function readLastFoundationQuestion(course: FoundationCourse = 'p1'): LastFoundationQuestion | null {
  try {
    const saved = JSON.parse(localStorage.getItem(key(course)) ?? 'null') as Partial<LastFoundationQuestion> | null
    if (!saved || typeof saved.href !== 'string' || questionHref.exec(saved.href)?.[1] !== course ||
      !isBilingual(saved.chapter) || !isBilingual(saved.section) || !isBilingual(saved.question)) return null
    return { href: saved.href, chapter: saved.chapter, section: saved.section, question: saved.question }
  } catch {
    return null
  }
}

export function rememberFoundationQuestion(question: LastFoundationQuestion, course: FoundationCourse = 'p1') {
  try { localStorage.setItem(key(course), JSON.stringify(question)) } catch { /* Practice still works without storage. */ }
}
