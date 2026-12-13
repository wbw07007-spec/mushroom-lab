const topics = [
  { id: 'practice', title: ['Functions & Transformations', '函数与图像变换'], exerciseCount: 16, foundationChapter: 2 },
  { id: 'quadratics', title: ['Quadratics', '二次函数与方程'], exerciseCount: 36, foundationChapter: 1 },
  { id: 'functions-companions', title: ['Functions: Exam-style Practice', '函数真题同类练习'], exerciseCount: 63, foundationChapter: 2 },
  { id: 'coordinate-geometry', title: ['Coordinate Geometry', '坐标几何'], exerciseCount: 44, foundationChapter: 3 },
  { id: 'circular-measure', title: ['Circular Measure', '弧度制'], exerciseCount: 15, foundationChapter: 4 },
  { id: 'trigonometry', title: ['Trigonometry', '三角函数'], exerciseCount: 15, foundationChapter: 5 },
  { id: 'series', title: ['Series', '数列与级数'], exerciseCount: 15, foundationChapter: 6 },
  { id: 'differentiation', title: ['Differentiation', '微分基础'], exerciseCount: 15, foundationChapter: 7 },
  { id: 'applications-of-differentiation', title: ['Applications of Differentiation', '微分应用'], exerciseCount: 15, foundationChapter: 8 },
  { id: 'integration', title: ['Integration', '积分'], exerciseCount: 15, foundationChapter: 9 },
] as const

export type PracticeTopicId = typeof topics[number]['id']

export const practiceTopicCatalog: readonly Readonly<{
  id: PracticeTopicId
  title: readonly [string, string]
  exerciseCount: number
  foundationChapter: number
}>[] = topics
