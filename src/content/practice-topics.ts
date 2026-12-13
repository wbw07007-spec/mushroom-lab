import { bank } from './questions.ts'
import { quadratics } from './quadratics.ts'
import { functionsCompanions } from './functions-companions.ts'
import { coordinateGeometry } from './coordinate-geometry.ts'
import { circularPractice } from './circular-practice.ts'
import { trigPractice } from './trig-practice.ts'
import { seriesPractice } from './series-practice.ts'
import { differentiationPractice } from './differentiation-practice.ts'
import { applicationsPractice } from './applications-practice.ts'
import { integrationPractice } from './integration-practice.ts'
import { practiceTopicCatalog } from './practice-topic-catalog.ts'
import type { PracticeTopicId } from './practice-topic-catalog.ts'
import type { Exercise } from './questions.ts'

const exercisesByTopic: Record<PracticeTopicId, Exercise[]> = {
  practice: bank.exercises,
  quadratics,
  'functions-companions': functionsCompanions,
  'coordinate-geometry': coordinateGeometry,
  'circular-measure': circularPractice,
  trigonometry: trigPractice,
  series: seriesPractice,
  differentiation: differentiationPractice,
  'applications-of-differentiation': applicationsPractice,
  integration: integrationPractice,
}

export const practiceTopics = practiceTopicCatalog.map(({ id, title }) => {
  const exercises = exercisesByTopic[id]
  return { id, title, exercises, tasks: exercises.flatMap(exercise => exercise.tasks) }
})
