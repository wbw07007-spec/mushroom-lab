import { factorisationLessons } from './p1-learn-factorisation.ts'
import { completedSquareLessons } from './p1-learn-completed-square.ts'
import { solvingLessons } from './p1-learn-solving.ts'
import { graphLessons } from './p1-learn-graphs.ts'
import type { P1LearningGroup } from './p1-learning-types.ts'
export { p1QuestionTranslations } from './p1-question-translations.ts'

const [squareRoots, formula, hiddenQuadratic] = solvingLessons
const [inequalities, discriminant, intersections, tangency] = graphLessons

export const p1LearningGroups: readonly P1LearningGroup[] = [
  { title: ['Solving by factorisation', '用因式分解解方程'], lessons: factorisationLessons },
  { title: ['Completing the square', '配方法'], lessons: completedSquareLessons },
  { title: ['Solving quadratic equations', '解二次方程'], lessons: [squareRoots, formula, intersections, hiddenQuadratic] },
  { title: ['Inequalities and tangency', '不等式与相切'], lessons: [inequalities, discriminant, tangency] },
]
