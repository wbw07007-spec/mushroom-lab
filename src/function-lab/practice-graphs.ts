import { p1LessonHref } from '../foundation/p1-learning-routes.ts'

type Graph = {
  expression: string
  secondExpression?: string
  caption: readonly [string, string]
  viewport: { x: number; y: number; scale: number }
  transformation?: { a: number; b: number; h: number; k: number }
}

type PracticeGraph = Graph & { questionId: string; sectionId: string }
export type PracticeGraphContext = Graph & {
  questionId: string
  returnHref: string
  sectionId?: string
  lessonId?: string
}

const routePrefix = 'function-lab/practice/'
const graphs: readonly PracticeGraph[] = [
  {
    questionId: 'p1-foundation-2-square-root-domain',
    sectionId: 'functions-domain-and-range',
    expression: 'sqrt(2x+6)',
    caption: ['Locate the first real point on the curve.', '观察这条曲线最左侧的实数点。'],
    viewport: { x: -1, y: 1, scale: 44 },
  },
  {
    questionId: 'p1-foundation-2-translation-column-vector',
    sectionId: 'graph-transformations',
    expression: 'x^2',
    caption: ['Use $f(x)=x^2$ to compare the two vertices and check the translation vector.',
      '以 $f(x)=x^2$ 为例，对照两个顶点，核对平移向量。'],
    viewport: { x: 3, y: 0, scale: 32 },
    transformation: { a: 1, b: 1, h: 6, k: -2 },
  },
  {
    questionId: 'p1-foundation-2-reflection-axis',
    sectionId: 'graph-transformations',
    expression: '(x-2)^2-1',
    caption: ['Use $f(x)=(x-2)^2-1$ to compare $f(x)$ and $f(-x)$.',
      '以 $f(x)=(x-2)^2-1$ 为例，对照 $f(x)$ 和 $f(-x)$。'],
    viewport: { x: 0, y: 0, scale: 38 },
    transformation: { a: 1, b: -1, h: 0, k: 0 },
  },
]

export function practiceGraphHref(questionId: string) {
  return graphs.some(graph => graph.questionId === questionId) ? '#' + routePrefix + questionId : undefined
}

// These curves are from the worked examples, never the independent exercises.
const lessonPrefix = 'function-lab/lesson/'
const lessonGraphs: readonly (Graph & { lessonId: string; chapter?: number })[] = [
  {
    lessonId: 'standard-form', expression: 'x^2+4x', secondExpression: '7-2x',
    caption: ['The curves show the two sides of the equation. Where is their difference zero?',
      '两条图像分别表示方程的左右两边。哪些横坐标处，两者之差为零？'],
    viewport: { x: -3, y: 8.5, scale: 9 },
  },
  {
    lessonId: 'monic-factorisation', expression: 'x^2+x-12',
    caption: ['Which factor is zero at each intercept on the $x$-axis?',
      '图像与 $x$ 轴的两个交点分别使哪个因式为零？'],
    viewport: { x: -0.5, y: -5, scale: 15 },
  },
  {
    lessonId: 'nonmonic-factorisation', expression: '6x^2-x-2',
    caption: ['Compare the intercepts on the $x$-axis with the zeros of $3x-2$ and $2x+1$.',
      '将图像与 $x$ 轴交点的横坐标和 $3x-2$、$2x+1$ 的零点对照。'],
    viewport: { x: 0, y: 0, scale: 48 },
  },
  {
    lessonId: 'zero-product', expression: '(3x-8)(x+2)',
    caption: ['What happens to the product when either factor is zero?',
      '当任意一个因式为零时，乘积在图上对应的纵坐标是多少？'],
    viewport: { x: 1 / 3, y: -7, scale: 12 },
  },
  {
    lessonId: 'square-inside-constant', expression: '(x-7/2)^2',
    caption: ['At the vertex, $x+p=0$. How does the sign of the vertex’s $x$-coordinate compare with the sign of $p$?',
      '在顶点处，$x+p=0$。顶点横坐标的符号与 $p$ 的符号有什么关系？'],
    viewport: { x: 2, y: 3, scale: 24 },
  },
  {
    lessonId: 'square-outside-constant', expression: 'x^2-8x+3', secondExpression: '(x-4)^2',
    caption: ['How far and in which direction must the second curve move vertically to match the first?',
      '要让第二条曲线与第一条重合，需要沿竖直方向向哪边平移多少个单位？'],
    viewport: { x: 4, y: -5, scale: 14 },
  },
  {
    lessonId: 'complete-square-leading-coefficient', expression: '3x^2+12x+5',
    caption: ['Use the vertex to check the two constants in the completed square form.',
      '用顶点坐标核对配方后括号内和平方项外的两个常数。'],
    viewport: { x: -1.75, y: -2.5, scale: 23 },
  },
  {
    lessonId: 'vertex-from-completed-square', expression: '-2(x+2)^2+3',
    caption: ['Change the constant outside the square. Which coordinate of the vertex stays fixed?',
      '改变平方项外的常数。顶点的哪个坐标保持不变？'],
    viewport: { x: -1.5, y: 0, scale: 36 },
  },
  {
    lessonId: 'square-root-branches', expression: '(x-3)^2', secondExpression: '9',
    caption: ['After dividing both sides by $4$, compare the two intersections with the line $x=3$.',
      '方程两边同除以 $4$ 后，观察两个交点相对于直线 $x=3$ 的位置。'],
    viewport: { x: 3, y: 4.5, scale: 22 },
  },
  {
    lessonId: 'quadratic-formula', expression: '3x^2-2x-2',
    caption: ['Estimate the two roots from the graph, then compare them with the exact values in the example.',
      '从图像估计两个根，再与例题中求出的精确值比较。'],
    viewport: { x: 1 / 3, y: 0, scale: 43 },
  },
  {
    lessonId: 'line-parabola-intersections', expression: 'x+2', secondExpression: 'x^2-2x-2',
    caption: ['At which values of $x$ do the line and parabola have the same value of $y$?',
      '当 $x$ 取哪些值时，直线和抛物线的纵坐标相等？'],
    viewport: { x: 1.5, y: 1.5, scale: 23 },
  },
  {
    lessonId: 'hidden-quadratics', expression: 'x^4-13x^2+36',
    caption: ['Pair up the intercepts on the $x$-axis that give the same value of $x^2$.',
      '观察图像与 $x$ 轴的交点。哪些交点的横坐标平方后相等？'],
    viewport: { x: 0, y: -0.5, scale: 16 },
  },
  {
    lessonId: 'quadratic-inequalities', expression: 'x^2-x-12',
    caption: ['Locate the intercepts first. Where is the curve on or below the $x$-axis?',
      '先找出与横轴的交点，再判断曲线在哪些位置位于 $x$ 轴上或下方。'],
    viewport: { x: 0.5, y: -5, scale: 15 },
  },
  {
    lessonId: 'discriminant', expression: '3x^2+4x+2',
    caption: ['How does the position of the vertex explain the number of real roots in the example?',
      '根据顶点的位置和开口方向，如何解释例题中实根的个数？'],
    viewport: { x: -2 / 3, y: 1.8, scale: 48 },
  },
  {
    lessonId: 'tangency', expression: 'x^2-4x+7', secondExpression: '2x-2',
    caption: ['Change the intercept of the line $y=2x+k$. How many intersections are there on either side of tangency?',
      '改变直线 $y=2x+k$ 的纵截距。将直线从相切位置向上或向下平移，交点个数如何变化？'],
    viewport: { x: 2, y: 3, scale: 31 },
  },
  {
    chapter: 2, lessonId: 'radical-domain', expression: 'sqrt(8-2x)',
    caption: ['What happens to the graph at $x=4$? Try changing the constant under the root.', '观察 $x=4$ 处的图像。改变根号内的常数，看看端点怎样移动。'],
    viewport: { x: 1, y: 1.5, scale: 30 },
  },
  {
    chapter: 2, lessonId: 'one-to-one-test', expression: '(x-3)^2+1', secondExpression: '2',
    caption: ['Move the horizontal line up. How many intersections remain if you keep only the right branch?',
      '向上移动水平线。如果只保留抛物线的右支，还剩几个交点？'],
    viewport: { x: 2.5, y: 2, scale: 35 },
  },
  {
    chapter: 2, lessonId: 'linear-inverse', expression: '2x-5', secondExpression: '(x+5)/2',
    caption: ['Add $y=x$ as a third line. How do the original and inverse graphs compare?', '再画一条直线 $y=x$，比较原函数与反函数图像的位置关系。'],
    viewport: { x: 1, y: 1, scale: 18 },
  },
  {
    chapter: 2, lessonId: 'inverse-branch', expression: '3-sqrt(x-2)', secondExpression: '3',
    caption: ['Why is the inverse graph never above $y=3$? Change the minus to a plus and compare.',
      '为什么反函数图像始终不高于 $y=3$？试着把根号前的负号改为正号。'],
    viewport: { x: 3, y: 1.5, scale: 27 },
  },
  {
    chapter: 2, lessonId: 'composite-order', expression: '(x-2)^2+(x-2)', secondExpression: 'x^2+x-2',
    caption: ['Compare $fg$ with $gf$. Do they give the same output at $x=0$?', '比较 $fg$ 与 $gf$。当 $x=0$ 时，两者的输出相同吗？'],
    viewport: { x: 0.5, y: 1, scale: 30 },
  },
  {
    chapter: 2, lessonId: 'translate-graph', expression: 'x^2',
    transformation: { a: 1, b: 1, h: -3, k: 2 },
    caption: ['Use the vertex of $y=x^2$ to check the direction of the translation.', '以 $y=x^2$ 为例，用顶点核对平移方向。'],
    viewport: { x: -1.5, y: 2, scale: 34 },
  },
  {
    chapter: 2, lessonId: 'reflect-graph', expression: '(x-3)^2+2',
    transformation: { a: 1, b: -1, h: 0, k: 0 },
    caption: ['Compare the vertex at $(3,2)$ with its reflection. Which coordinate changes sign?', '比较顶点 $(3,2)$ 和它的对称点。哪个坐标变号？'],
    viewport: { x: 0, y: 2.5, scale: 23 },
  },
  {
    chapter: 2, lessonId: 'stretch-horizontal', expression: '(x-4)^2+3',
    transformation: { a: 1, b: 2, h: 0, k: 0 },
    caption: ['Track the vertex $(4,3)$ as you change the input factor.', '改变括号内的系数，观察顶点 $(4,3)$ 的移动。'],
    viewport: { x: 2, y: 3, scale: 32 },
  },
  {
    chapter: 2, lessonId: 'stretch-vertical', expression: '(x-1)^2-2',
    transformation: { a: -2, b: 1, h: 0, k: 1 },
    caption: ['Compare the two heights at $x=1$. Which transformation turns the curve upside down?', '比较 $x=1$ 处的两个高度。哪一步改变了开口方向？'],
    viewport: { x: 1, y: 1.5, scale: 29 },
  },
  {
    chapter: 2, lessonId: 'combined-map', expression: '(x-4)^2+2',
    transformation: { a: -1, b: 2, h: 1, k: 3 },
    caption: ['Follow the vertex $(4,2)$ to its new position. Check the input and the output separately.', '观察顶点 $(4,2)$ 的新位置，分别核对输入和输出。'],
    viewport: { x: 2.5, y: 1.5, scale: 32 },
  },
  {
    chapter: 3, lessonId: 'perpendicular-bisector', expression: '(-2x+5)/3', secondExpression: '3(x-1)/2+1',
    caption: ['Locate the midpoint where the two lines meet. How do their gradients compare?', '在两线交点处找出线段中点，比较两条直线的斜率。'],
    viewport: { x: 1, y: 1, scale: 27 },
  },
  {
    chapter: 5, lessonId: 'trig-transformations', expression: '1-2cos(3x)', secondExpression: '1',
    caption: ['Use the midline to read the amplitude. Measure one period in radians.', '借助中线读出振幅，用弧度量出一个周期。'],
    viewport: { x: 1, y: 1, scale: 44 },
  },
  {
    chapter: 5, lessonId: 'trig-tangent-branch', expression: 'tan(x-pi/4)',
    caption: ['Focus on the branch crossing the horizontal axis at $x=\\frac{\\pi}{4}$. Where are its two asymptotes?',
      '观察经过横轴上 $x=\\frac{\\pi}{4}$ 处的这一支，两侧的渐近线在哪里？'],
    viewport: { x: Math.PI / 4, y: 0, scale: 48 },
  },
  {
    chapter: 5, lessonId: 'trig-inner-angle', expression: 'sin(2x+pi/6)', secondExpression: '1/2',
    caption: ['Count intersections for $0\\leq x<\\pi$. Which endpoint is excluded?', '只数 $0\\leq x<\\pi$ 内的交点。哪个端点不能取？'],
    viewport: { x: Math.PI / 2, y: 0, scale: 58 },
  },
  {
    chapter: 7, lessonId: 'secant-gradient', expression: 'x^2-1', secondExpression: '4x-4',
    caption: ['Read the two intersections. Compare this secant with the tangent $y=2x-2$ at $(1,0)$.', '读出两个交点，比较这条割线和 $(1,0)$ 处的切线 $y=2x-2$。'],
    viewport: { x: 1.5, y: 3.5, scale: 22 },
  },
  {
    chapter: 7, lessonId: 'tangent-equation', expression: '(x-1)^2', secondExpression: '2x-3',
    caption: ['Zoom in near $(2,1)$. Compare the slopes of the line and curve there.', '放大 $(2,1)$ 附近的图像，比较直线与曲线在该点的斜率。'],
    viewport: { x: 1.3, y: 1.5, scale: 44 },
  },
  {
    chapter: 7, lessonId: 'normal-equation', expression: '(x-1)^2', secondExpression: '-x/2+2',
    caption: ['Add the tangent $y=2x-3$ to check the angle at $(2,1)$.', '再画出切线 $y=2x-3$，核对 $(2,1)$ 处的夹角。'],
    viewport: { x: 1.5, y: 1.5, scale: 42 },
  },
  {
    chapter: 8, lessonId: 'stationary-point', expression: 'x^2+2x-3', secondExpression: '-4',
    caption: ['Where does the horizontal tangent touch the curve?', '水平切线与曲线相切于哪一点？'],
    viewport: { x: -1, y: -1.5, scale: 34 },
  },
  {
    chapter: 8, lessonId: 'gradient-sign', expression: '2x+2',
    caption: ['This is the derivative graph. Where is it below the horizontal axis?', '这是导函数图像。它在哪一段位于横轴下方？'],
    viewport: { x: -0.5, y: 0, scale: 36 },
  },
  {
    chapter: 8, lessonId: 'stationary-sketch', expression: 'x^2+2x-3',
    caption: ['Check the intercepts and the stationary point against your sketch.', '对照自己的草图，检查坐标轴交点与驻点。'],
    viewport: { x: -1, y: -1.5, scale: 34 },
  },
  {
    chapter: 9, lessonId: 'area-between-curves', expression: '2x', secondExpression: 'x^2',
    caption: ['Between the intersections, which graph is higher?', '两个交点之间，哪条图像在上方？'],
    viewport: { x: 1, y: 2, scale: 42 },
  },
  {
    chapter: 9, lessonId: 'area-across-axis', expression: '2x-4',
    caption: ['Locate the zero. Where do you split the integral to find the total area?', '先找零点。求总面积时，应在哪里将积分分段？'],
    viewport: { x: 2, y: 0, scale: 18 },
  },
]

export function lessonGraphHref(lessonId: string) {
  return lessonGraphs.some(graph => graph.lessonId === lessonId) ? '#' + lessonPrefix + lessonId : undefined
}

// Frame the same features on a narrow phone or a wide classroom display.
export function lessonViewport(view: Graph['viewport'], width: number, height: number) {
  const factor = Math.min(width / 260, height / 280)
  return { ...view, scale: Math.max(6, view.scale * factor) }
}

export function getPracticeGraph(page: string): PracticeGraphContext | undefined {
  const route = page.replace(/^#/, '')
  if (route.startsWith(lessonPrefix)) {
    const graph = lessonGraphs.find(item => item.lessonId === route.slice(lessonPrefix.length))
    return graph && { ...graph, questionId: 'example-' + graph.lessonId, returnHref: p1LessonHref(graph.lessonId, undefined, graph.chapter) }
  }
  if (!route.startsWith(routePrefix)) return undefined
  const graph = graphs.find(item => item.questionId === route.slice(routePrefix.length))
  return graph && { ...graph, returnHref: '#foundation/p1/2/' + graph.sectionId + '/' + graph.questionId }
}
