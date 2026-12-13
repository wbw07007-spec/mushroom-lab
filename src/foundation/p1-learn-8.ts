import type { P1LearningGroup } from './p1-learning-types.ts'
import type { QuestionTranslation } from './types.ts'

const tex = String.raw
const exampleCurve = Array.from({ length: 81 }, (_, index) => {
  const x = -3.5 + index / 16
  return [x, x ** 2 + 2 * x - 3] as const
})

export const groups: readonly P1LearningGroup[] = [
  {
    title: ['Monotonicity and stationary points', '单调性与驻点'],
    lessons: [
      {
        id: 'stationary-point',
        title: ['Coordinates of a stationary point', '驻点坐标'],
        objective: ['Use the gradient to find the horizontal coordinate, then find the height on the curve.', '先用导函数求横坐标，再回到曲线求纵坐标。'],
        rule: [
          tex`At a stationary point the tangent is horizontal. Solve $f'(x)=0$ for $x$, then evaluate $f(x)$ at that value.`,
          tex`驻点处的切线水平。解 $f'(x)=0$ 求出 $x$，再将这个值代入 $f(x)$。`,
        ],
        notePage: 22,
        example: {
          prompt: [
            tex`Find the stationary point of $f(x)=x^2+2x-3$.`,
            tex`求 $f(x)=x^2+2x-3$ 的驻点坐标。`,
          ],
          steps: [
            { math: tex`f'(x)=2x+2`, reason: ['Differentiate to find the gradient at any point.', '求导，得到曲线上任一点的切线斜率。'] },
            { math: tex`2x+2=0\ \Rightarrow\ x=-1`, reason: ['Set the gradient equal to zero.', '令切线斜率为零，解出横坐标。'] },
            { math: tex`f(-1)=(-1)^2+2(-1)-3=-4`, reason: [tex`Substitute into the original function. The value $f'(-1)=0$ tells us the gradient only.`, tex`将横坐标代入原函数。$f'(-1)=0$ 只说明斜率为零。`] },
            { math: tex`P=(-1,-4)`, reason: ['Write the coordinates as an ordered pair.', '按先横坐标、后纵坐标的顺序写出驻点。'] },
          ],
        },
        practice: ['ch8-find-gradient-function', 'p1-foundation-8-stationary-height-substitution', 'ch8-stationary-coordinates'],
      },
      {
        id: 'gradient-sign',
        title: ['Increasing and decreasing', '递增与递减区间'],
        objective: ['Read the sign of the gradient on each side of a stationary point.', '根据导函数图像判断驻点两侧的斜率符号。'],
        rule: [
          tex`We use $f'(x)>0$ for increasing and $f'(x)<0$ for decreasing. Find where the graph of $f'$ meets the horizontal axis, then read where it lies above or below it.`,
          tex`本节用 $f'(x)>0$ 判断递增，用 $f'(x)<0$ 判断递减。先求导函数图像与横轴的交点，再画图看哪一段在横轴上方或下方。`,
        ],
        notePage: 22,
        example: {
          prompt: [
            tex`The gradient function is $f'(x)=2x+2$. Find the values of $x$ for which $f$ is decreasing.`,
            tex`已知导函数 $f'(x)=2x+2$。求函数 $f$ 递减时 $x$ 的取值范围。`,
          ],
          steps: [
            { math: tex`2x+2=0\ \Rightarrow\ x=-1`, reason: [tex`The gradient graph meets the horizontal axis at $(-1,0)$.`, tex`令导函数等于零，得到导函数图像与横轴的交点 $(-1,0)$。`] },
            { math: tex`f'(0)=2`, reason: [tex`Draw the straight line through $(-1,0)$ and $(0,2)$. This is the graph of $f'$.`, tex`过 $(-1,0)$ 与 $(0,2)$ 画直线，得到导函数 $f'$ 的图像。`] },
            { math: tex`f'(x)<0\ \Longleftrightarrow\ x<-1`, reason: [tex`The line is below the axis on the left. Exclude $x=-1$ because the gradient there is zero.`, tex`直线在交点左侧位于横轴下方。$x=-1$ 处斜率为零，因此不取该端点。`] },
          ],
          diagram: {
            afterStep: 2,
            prediction: [tex`On which side of $x=-1$ is the gradient negative?`, tex`在 $x=-1$ 的哪一侧，曲线的斜率为负？`],
            figure: {
              type: 'coordinate-grid',
              xBounds: [-4, 2], yBounds: [-5, 5], separateScales: true,
              axisLabels: [['x', 'x'], ['f′(x)', 'f′(x)']],
              segments: [[[-3.5, -5], [1.5, 5]]],
            },
          },
        },
        practice: ['ch8-increasing-range', 'p1-foundation-8-negative-slope-gradient-sign', 'ch8-decreasing-range'],
      },
      {
        id: 'stationary-sketch',
        title: ['Sketch and mark a stationary point', '画草图并标出驻点'],
        objective: ['Draw a smooth curve consistent with its stationary point and gradient signs.', '利用驻点坐标和两侧的斜率符号画出光滑曲线。'],
        rule: [
          tex`Plot the stationary point and draw a short horizontal tangent there. Follow the signs of $f'$ from left to right and check the intercepts.`,
          tex`标出驻点，在该点画一小段水平切线。从左往右，根据 $f'$ 的符号画出曲线走势，再检查与坐标轴的交点。`,
        ],
        notePage: 22,
        example: {
          prompt: [
            tex`Sketch $y=x^2+2x-3$, marking its stationary point $P(-1,-4)$.`,
            tex`画出 $y=x^2+2x-3$ 的草图，标出驻点 $P(-1,-4)$。`,
          ],
          steps: [
            { math: tex`(x+3)(x-1)=0\ \Rightarrow\ x=-3,\ 1`, reason: [tex`Set $y=0$ to find the two crossings of the horizontal axis.`, tex`令 $y=0$，确定曲线与横轴的两个交点。`] },
            { math: tex`f(0)=-3,\quad f'(-1)=0`, reason: [tex`Plot $(0,-3)$ and draw a short horizontal tangent at $P$.`, tex`标出纵轴截点 $(0,-3)$，在 $P$ 处画一小段水平切线。`] },
            { math: tex`f'(x)=2(x+1)`, reason: [tex`The gradient is negative for $x<-1$ and positive for $x>-1$. Draw a smooth curve falling towards $P$ and rising after $P$.`, tex`$x<-1$ 时斜率为负，$x>-1$ 时斜率为正。从左向右画出先下降至 $P$，再上升的光滑曲线。`] },
            { math: tex`P=(-1,-4)`, reason: [tex`Check the sketch. The curve is horizontal at $P$ and passes through both intercepts on the horizontal axis.`, tex`检查草图，曲线在 $P$ 处切线水平，并经过两个横轴截点。`] },
          ],
          diagram: {
            afterStep: 3,
            prediction: ['Sketch the curve on paper before comparing it with the graph.', '先在纸上画草图，再展开图像核对。'],
            figure: {
              type: 'coordinate-grid',
              xBounds: [-4, 2], yBounds: [-5, 3], separateScales: true,
              curves: [exampleCurve],
              guides: [[[-2, -4], [0, -4]]],
              points: [{ x: -1, y: -4, label: 'P' }],
            },
          },
        },
        practice: ['p1-foundation-8-horizontal-tangent-in-sketch', 'p1-foundation-8-match-curve-direction-to-gradient', 'ch8-sketch-with-stationary-point'],
      },
    ],
  },
]

const curve = '设 $f(x)=2x^2+6x+1$。'
const gradient = curve + tex`导函数为 $f'(x)=4x+6$。`

export const translations: Readonly<Record<string, QuestionTranslation>> = {
  'ch8-find-gradient-function': {
    context: curve,
    prompt: tex`求 $f'(x)$。`,
  },
  'p1-foundation-8-stationary-height-substitution': {
    context: '已知 $g(x)=3x^2+6x-2$ 的驻点横坐标为 $x=-1$。',
    prompt: '以下哪个式子给出该驻点的 $y$ 坐标？',
  },
  'ch8-stationary-coordinates': {
    context: gradient,
    prompt: '求驻点的坐标。',
  },
  'ch8-increasing-range': {
    context: gradient + tex`本题将满足 $f'(x)>0$ 的范围作为递增区间。`,
    prompt: '求 $f(x)$ 递增时 $x$ 的取值范围。',
  },
  'p1-foundation-8-negative-slope-gradient-sign': {
    context: tex`已知导函数 $h^{\prime}(x)=4-2x$，用 $h^{\prime}(x)<0$ 判断递减。`,
    prompt: '当 $x$ 取哪些值时，$h$ 递减？',
  },
  'ch8-decreasing-range': {
    context: gradient + tex`本题将满足 $f'(x)<0$ 的范围作为递减区间。`,
    prompt: '求 $f(x)$ 递减时 $x$ 的取值范围。',
  },
  'p1-foundation-8-horizontal-tangent-in-sketch': {
    context: '点 $P(2,-3)$ 是某条光滑曲线上的驻点。',
    prompt: '在正确的草图中，下列哪种说法一定成立？',
    options: ['曲线在 $P$ 处的切线水平。', '曲线在 $P$ 处的切线竖直。', '曲线在 $P$ 处穿过 $x$ 轴。', '曲线经过 $(2,0)$，且该点为驻点。'],
  },
  'p1-foundation-8-match-curve-direction-to-gradient': {
    context: '某曲线在 $x=-2$ 处有一个驻点。$x<-2$ 时斜率为正，$x>-2$ 时斜率为负。',
    prompt: '从左向右看，曲线的走势如何？',
    options: ['在 $x=-2$ 两侧都下降。', '在 $x=-2$ 左侧上升，在 $x=-2$ 右侧下降。', '在 $x=-2$ 左侧下降，在 $x=-2$ 右侧上升。', '在 $x=-2$ 两侧都上升。'],
  },
  'ch8-sketch-with-stationary-point': {
    context: curve + tex`驻点为 $(-\tfrac32,-\tfrac72)$。曲线经过 $(-3,1)$ 和 $(0,1)$。`,
    prompt: '画出 $y=f(x)$ 的草图，并标出驻点。',
  },
}
