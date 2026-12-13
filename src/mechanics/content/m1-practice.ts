import { motionNoteSections, motionSections, motionTitle } from './m1-motion.ts'
import { resultantForceQuestions, verticalMotionFoundation } from './m1-forces-foundation.ts'
import { liftQuestions, verticalMotionApplication } from './m1-forces-application.ts'
import { extraResultantForceQuestions } from './m1-forces-extension-resultant.ts'
import { extraVerticalForceQuestions } from './m1-forces-extension-vertical.ts'
import { extraLiftQuestions } from './m1-forces-extension-lifts.ts'
import { resolvingDirectionQuestions, resolvingQuestions } from './m1-planar-equilibrium.ts'
import { smoothSlopeQuestions } from './m1-planar-slope.ts'
import { planarResultantQuestions } from './m1-planar-resultant.ts'
import { contactForceQuestions, limitingEquilibriumQuestions } from './m1-friction-foundation.ts'
import { angledSlidingQuestions, frictionAtTurningPointQuestions } from './m1-friction-applications.ts'
import type { Bilingual, MotionSection } from './m1-motion-types.ts'

type NoteSection = { page: number; number: string; title: Bilingual; sectionId: string; questionId?: string }
type M1Chapter = {
  id: string
  ordinal: Bilingual
  title: Bilingual
  pdf: string
  sections: MotionSection[]
  notes: NoteSection[]
}

const forcesSections: MotionSection[] = [
  { id: 'm1-forces-resultant', notePage: 1, title: ['Resultant force & motion', '合力与运动'],
    questions: [...resultantForceQuestions, ...extraResultantForceQuestions] },
  { id: 'm1-forces-vertical', notePage: 2, title: ['Weight & vertical motion', '重力与竖直运动'],
    questions: [...verticalMotionFoundation, ...verticalMotionApplication, ...extraVerticalForceQuestions] },
  { id: 'm1-forces-lifts', notePage: 3, title: ['Normal reaction & lifts', '法向反作用力与电梯'],
    questions: [...liftQuestions, ...extraLiftQuestions] },
]

const planarSections: MotionSection[] = [
  { id: 'm1-planar-resolving', notePage: 1, title: ['Resolving forces & equilibrium', '分解力与平衡'], questions: resolvingQuestions },
  { id: 'm1-planar-axes', notePage: 2, title: ['Choosing resolving directions', '选择分解方向'], questions: resolvingDirectionQuestions },
  { id: 'm1-planar-slope', notePage: 3, title: ['Motion on a smooth slope', '光滑斜面上的运动'], questions: smoothSlopeQuestions },
  { id: 'm1-planar-resultant', notePage: 4, title: ['Resultant & acceleration direction', '合力与加速度方向'], questions: planarResultantQuestions },
]

const frictionSections: MotionSection[] = [
  { id: 'm1-friction-contact', notePage: 15, title: ['Contact force and friction', '接触力与摩擦力'],
    questions: contactForceQuestions },
  { id: 'm1-friction-static', notePage: 16, title: ['Static friction and limiting equilibrium', '静摩擦与临界平衡'],
    questions: limitingEquilibriumQuestions },
  { id: 'm1-friction-inclined-pull', notePage: 17, title: ['Angled pulls and sliding friction', '斜向拉力与滑动摩擦'],
    questions: angledSlidingQuestions },
  { id: 'm1-friction-turning', notePage: 18, title: ['Friction direction at a turning point', '摩擦力的方向与转折点'],
    questions: frictionAtTurningPointQuestions },
]

export const m1Chapters: M1Chapter[] = [
  { id: 'm1-motion', ordinal: ['Chapter 1', '第一章'], title: motionTitle, pdf: 'm1-01.pdf', sections: motionSections, notes: motionNoteSections },
  { id: 'm1-forces', ordinal: ['Chapter 2', '第二章'], title: ['Forces and motion', '力与运动'], pdf: 'm1-02.pdf', sections: forcesSections,
    notes: forcesSections.map((section, i) => ({
      page: i+1, number: ['2.1–2.2', '2.3', '2.4'][i], title: section.title, sectionId: section.id,
    })) },
  { id: 'm1-planar', ordinal: ['Chapter 3', '第三章'], title: ['Forces in two dimensions', '二维力'], pdf: 'm1-03.pdf', sections: planarSections,
    notes: planarSections.map((section, i) => ({
      page: i+1, number: ['3.1', '3.2', '3.4', '3.5'][i], title: section.title, sectionId: section.id,
    })) },
  { id: 'm1-friction', ordinal: ['Chapter 4', '第四章'], title: ['Friction', '摩擦力'],
    pdf: 'm1-chapters-1-9.pdf', sections: frictionSections,
    notes: frictionSections.map((section, index) => ({
      page: 15 + index, number: ['4.1', '4.2', '4.2', '4.3'][index], title: section.title, sectionId: section.id,
    })) },
]

export function findM1Chapter(route: string) {
  return m1Chapters.find(chapter => route === chapter.id || route === chapter.id+'-notes'
    || chapter.sections.some(section => section.id === route))
}
