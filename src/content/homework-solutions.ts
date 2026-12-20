export type HomeworkCourse = 'p1' | 'p3'
type Solution = {
  chapter: number
  title: readonly [string, string]
  pages: number
  file: string
  version: string
  selected?: boolean
}

// One catalogue for the library and chapter pages. The version is the first
// eight characters of the PDF's SHA-256, so a revised file bypasses old caches.
export const homeworkSolutions: Record<HomeworkCourse, readonly Solution[]> = {
  p1: [
    { chapter: 1, title: ['Quadratics', '二次式'], pages: 81, file: 'p1-01-quadratics.pdf', version: '4931ec76' },
    { chapter: 2, title: ['Functions', '函数'], pages: 85, file: 'p1-02-functions.pdf', version: 'e307e27f' },
    { chapter: 3, title: ['Coordinate Geometry', '坐标几何'], pages: 58, file: 'p1-03-coordinate-geometry.pdf', version: 'afabf90c' },
    { chapter: 4, title: ['Circular Measure', '弧度制'], pages: 28, file: 'p1-04-circular-measure.pdf', version: '11444140' },
    { chapter: 5, title: ['Trigonometry', '三角学'], pages: 79, file: 'p1-05-trigonometry.pdf', version: '13a79f63' },
    { chapter: 6, title: ['Series', '级数'], pages: 58, file: 'p1-06-series.pdf', version: '770a075a' },
    { chapter: 9, title: ['Integration', '积分'], pages: 16, file: 'p1-09-integration.pdf', version: '2d35ff10', selected: true },
  ],
  p3: [
    { chapter: 1, title: ['Algebra', '代数'], pages: 42, file: 'p3-01-algebra.pdf', version: 'e2072fdf' },
    { chapter: 2, title: ['Logarithmic and Exponential Functions', '对数函数与指数函数'], pages: 55, file: 'p3-02-logarithmic-and-exponential-functions.pdf', version: '335153da' },
    { chapter: 3, title: ['Trigonometry', '三角学'], pages: 55, file: 'p3-03-trigonometry.pdf', version: 'f2418e9a' },
    { chapter: 4, title: ['Differentiation', '微分'], pages: 51, file: 'p3-04-differentiation.pdf', version: 'a8b4eb9f' },
    { chapter: 5, title: ['Integration', '积分'], pages: 30, file: 'p3-05-integration.pdf', version: '6ea9074c' },
    { chapter: 6, title: ['Numerical Solutions of Equations', '方程的数值解'], pages: 22, file: 'p3-06-numerical-solutions.pdf', version: '6a531574' },
    { chapter: 7, title: ['Further Algebra', '进阶代数'], pages: 33, file: 'p3-07-further-algebra.pdf', version: 'bd23ece1' },
    { chapter: 8, title: ['Further Calculus', '进阶微积分'], pages: 44, file: 'p3-08-further-calculus.pdf', version: 'fd2ea24e' },
    { chapter: 9, title: ['Vectors', '向量'], pages: 25, file: 'p3-09-vectors.pdf', version: '57f95c0d' },
    { chapter: 10, title: ['Differential Equations', '微分方程'], pages: 27, file: 'p3-10-differential-equations.pdf', version: '7b098efd' },
    { chapter: 11, title: ['Complex Numbers', '复数'], pages: 29, file: 'p3-11-complex-numbers.pdf', version: '867fcf0c' },
  ],
}

export function homeworkHref(solution: Solution) {
  return import.meta.env.BASE_URL + 'homework-solutions/' + solution.file + '?v=' + solution.version
}
