import type { FoundationFigure, FoundationSection } from './types.ts'

const tex = String.raw
type CoordinateGrid = Extract<FoundationFigure, { type: 'coordinate-grid' }>

function curvePoints(from: number, to: number, y: (x: number) => number, intervals = 100) {
  return Array.from({ length: intervals + 1 }, (_, index) => {
    const x = from + (to - from) * index / intervals
    return [x, y(x)] as const
  })
}

const reciprocalGraph: CoordinateGrid = {
  type: 'coordinate-grid',
  xBounds: [-4, 4],
  yBounds: [-3, 7],
  separateScales: true,
  curves: [curvePoints(-4, -0.4, x => 2 / x + 2), curvePoints(0.4, 4, x => 2 / x + 2)],
  guides: [[[-4, 2], [4, 2]]],
}

const rootsGraph: CoordinateGrid = {
  type: 'coordinate-grid',
  xBounds: [-4, 3],
  yBounds: [-3, 8],
  separateScales: true,
  curves: [curvePoints(-3.5, 2.5, x => (x + 2) * (x - 1), 120)],
}

const distanceGraph: CoordinateGrid = {
  type: 'coordinate-grid',
  xBounds: [0, 11],
  yBounds: [0, 13],
  separateScales: true,
  axisLabels: [['Time (s)', '时间（秒）'], ['Distance travelled (m)', '已行距离（米）']],
  segments: [[[0, 0], [3, 6]], [[3, 6], [6, 6]], [[6, 6], [10, 12]]],
}

const brakingGraph: CoordinateGrid = {
  type: 'coordinate-grid',
  xBounds: [0, 10],
  yBounds: [0, 10],
  separateScales: true,
  axisLabels: [['Time (s)', '时间（秒）'], ['Speed (metres per second)', '速率（米每秒）']],
  segments: [[[0, 2], [2, 8]], [[2, 8], [5, 8]], [[5, 8], [9, 0]]],
}

const tripGraph: CoordinateGrid = {
  type: 'coordinate-grid',
  xBounds: [0, 11],
  yBounds: [0, 7],
  separateScales: true,
  axisLabels: [['Time (s)', '时间（秒）'], ['Speed (metres per second)', '速率（米每秒）']],
  segments: [[[0, 0], [2, 5]], [[2, 5], [6, 5]], [[6, 5], [10, 0]]],
}

const tangentGraph: CoordinateGrid = {
  type: 'coordinate-grid',
  xBounds: [-1, 5],
  yBounds: [-3, 10],
  separateScales: true,
  curves: [curvePoints(-1, 4.3, x => x * x / 2)],
  guides: [[[0, -2], [4, 6]]],
  points: [{ x: 1, y: 0, label: 'P' }, { x: 3, y: 4, label: 'Q' }],
}

const intersectionGraph: CoordinateGrid = {
  type: 'coordinate-grid',
  xBounds: [-2.5, 2.5],
  yBounds: [-5, 7],
  separateScales: true,
  curves: [curvePoints(-2.3, 2.3, x => x ** 3 - 3 * x + 1, 92)],
  guides: [[[-2.5, -1], [2.5, -1]]],
}

export const ig0580Chapter2GraphSections: readonly FoundationSection[] = [
  {
    id: 'graphs-and-graphical-solutions',
    title: ['Graphs and graphical solutions', '函数图像与图解'],
    notePage: 10,
    questions: [
      {
        id: 'ig0580-foundation-2-recognise-translated-reciprocal',
        number: 40,
        skill: ['Recognise a translated reciprocal graph', '识别平移后的反比例函数图像'],
        figure: reciprocalGraph,
        prompt: 'Which equation matches the graph?',
        answer: { type: 'choice', options: [
          tex`$y=\dfrac{2}{x}-2$`, tex`$y=x^2+2$`, tex`$y=\dfrac{2}{x}+2$`, tex`$y=\dfrac{2}{x^2}+2$`,
        ], correct: 2 },
        marks: 1,
        seconds: 45,
        solution: [
          tex`The two reciprocal branches approach the horizontal line $y=2$.
At $x=1$ the graph gives $y=4$, consistent with $y=\dfrac{2}{x}+2$.`,
          tex`两条反比例曲线的分支均趋近水平线 $y=2$。
当 $x=1$ 时，图上读到 $y=4$，符合 $y=\dfrac{2}{x}+2$。`,
        ],
        retry: ['Read the height of the broken horizontal line. Compare the branches on the two sides of the vertical axis.',
          '读出水平虚线所在高度，再比较纵轴两侧的分支。'],
        optionRetry: [
          [tex`That graph approaches $y=-2$. Read the height of the dashed horizontal line shown.`,
            tex`这个式子的图像趋近 $y=-2$。请读出题图中水平虚线的高度。`],
          ['A parabola is continuous through the vertical axis. Check the behaviour of the two branches near it.',
            '抛物线连续地通过纵轴。请观察图中两支曲线在纵轴附近的变化。'],
          null,
          [tex`A square in the denominator makes the branches symmetric about the vertical axis. Compare the two sides of $x=0$.`,
            tex`分母平方会使两条分支关于纵轴对称。请比较 $x=0$ 两侧的图像。`],
        ],
      },
      {
        id: 'ig0580-foundation-2-read-two-graphical-roots',
        number: 41,
        skill: ['Read a pair of roots from graph intercepts', '由图像与横轴的交点读出两个根'],
        context: tex`The graph shows $y=g(x)$.`,
        figure: rootsGraph,
        prompt: tex`Which values of $x$ solve $g(x)=0$?`,
        answer: { type: 'choice', options: [
          '$x=-2$ and $x=1$', '$x=0$ and $x=1$', '$x=-2$ only', '$x=-2$ and $x=-1$',
        ], correct: 0 },
        marks: 1,
        seconds: 40,
        solution: [
          tex`For a root, the graph has height zero.
It crosses the horizontal axis at $(-2,0)$ and $(1,0)$, giving $x=-2$ and $x=1$.`,
          tex`方程的根对应图像纵坐标为零的位置。
图像与横轴相交于 $(-2,0)$ 和 $(1,0)$，所以 $x=-2$ 或 $x=1$。`,
        ],
        retry: ['Locate the crossings of the horizontal axis and read their horizontal coordinates.',
          '找出图像与横轴的交点，再读出交点的横坐标。'],
        optionRetry: [
          null,
          [tex`At $x=0$ the curve lies below the horizontal axis. Check where its height is zero.`,
            tex`当 $x=0$ 时，曲线在横轴下方。请查找纵坐标为零的位置。`],
          ['This is one crossing. Check the other side of the vertical axis for a second crossing.',
            '这是其中一个交点。再检查纵轴另一侧是否还有一个交点。'],
          ['The right-hand crossing lies to the right of the vertical axis. Check its sign.',
            '右边的交点位于纵轴右侧。请核对它的横坐标符号。'],
        ],
      },
      {
        id: 'ig0580-foundation-2-complete-cubic-value-table',
        number: 42,
        skill: ['Evaluate a missing entry in a graphing table', '求函数图像取值表中的缺项'],
        context: tex`The table will be used to draw the graph of $y=x^3-2x+1$.`,
        figure: {
          type: 'statistics-frequency-table',
          headers: [['$x$', '$x$'], ['$y$', '$y$']],
          rows: [['$-2$', '$-3$'], ['$-1$', '$2$'], ['$0$', '$1$'], ['$1$', '$0$'], ['$2$', '?']],
        },
        prompt: 'Find the missing value.',
        answer: { type: 'exact', expected: '5' },
        marks: 1,
        seconds: 45,
        solution: [
          tex`Substitute $x=2$ into each term.
$y=2^3-2(2)+1=8-4+1=5$.`,
          tex`把 $x=2$ 代入每一项。
$y=2^3-2(2)+1=8-4+1=5$。`,
        ],
        retry: ['Cube the x-value and subtract twice that x-value before adding one.',
          '先求横坐标的立方，再减去横坐标的两倍，最后加一。'],
      },
    ],
  },
  {
    id: 'practical-travel-graphs',
    title: ['Practical travel graphs', '实际情境中的行程图像'],
    notePage: 11,
    questions: [
      {
        id: 'ig0580-foundation-2-rest-on-distance-time',
        number: 43,
        skill: ['Identify a pause on a distance–time graph', '从距离—时间图识别静止时段'],
        context: 'A robot moves along a walkway. The graph shows the distance it has travelled.',
        figure: distanceGraph,
        prompt: 'During which time interval is the robot stationary?',
        answer: { type: 'choice', options: [
          'From 0 to 3 seconds', 'From 3 to 6 seconds', 'From 6 to 10 seconds', 'From 0 to 10 seconds',
        ], correct: 1 },
        marks: 1,
        seconds: 40,
        solution: [
          tex`From $3$ to $6$ seconds, the graph is horizontal at a distance of $6$ metres.
Its gradient is zero, so the robot is stationary during this interval.`,
          tex`从 $3$ 到 $6$ 秒，图像在 $6$ 米处保持水平。
这一段斜率为零，说明机器人在这段时间静止。`,
        ],
        retry: ['Find the part of the graph where the distance stays constant and read its start and end times.',
          '找出已行路程不变的一段，再读出这一段的起止时间。'],
        optionRetry: [
          ['The first segment rises. The robot is covering more distance as time passes.',
            '第一段向上倾斜，说明机器人走过的路程在增加。'],
          null,
          ['The last segment has a positive gradient. Look for a segment with gradient zero.',
            '最后一段的斜率为正。请找斜率为零的一段。'],
          ['Some parts of the graph rise. Check just the interval on which the graph is level.',
            '图中有些线段向上。请只读水平线段对应的时段。'],
        ],
      },
      {
        id: 'ig0580-foundation-2-braking-acceleration',
        number: 44,
        skill: ['Read a negative acceleration from a speed–time gradient', '从速率—时间图的斜率求负加速度'],
        context: 'The speed–time graph shows a cyclist travelling in a straight line.',
        figure: brakingGraph,
        prompt: 'Find the acceleration between 5 and 9 seconds.',
        answer: { type: 'choice', options: [
          tex`$2\,\mathrm{m\,s^{-2}}$`, tex`$-8\,\mathrm{m\,s^{-2}}$`,
          tex`$-\dfrac12\,\mathrm{m\,s^{-2}}$`, tex`$-2\,\mathrm{m\,s^{-2}}$`,
        ], correct: 3 },
        marks: 1,
        seconds: 50,
        solution: [
          tex`Read the endpoints $(5,8)$ and $(9,0)$ of the last segment.
$a=\dfrac{\text{change in speed}}{\text{change in time}}=\dfrac{0-8}{9-5}=-2\,\mathrm{m\,s^{-2}}$.
The negative sign shows that the cyclist is slowing down.`,
          tex`末段的两个端点为 $(5,8)$ 和 $(9,0)$。
$a=\dfrac{\text{change in speed}}{\text{change in time}}=\dfrac{0-8}{9-5}=-2\,\mathrm{m\,s^{-2}}$。
负号表示骑行者正在减速。`,
        ],
        retry: ['Subtract the earlier speed from the later speed. Divide by the time difference.',
          '用较晚的速率减去较早的速率，再除以时间差。'],
        optionRetry: [
          ['The speed is falling. Check the sign of the final speed minus the initial speed.',
            '速率在减小。请检查末速率减初速率的符号。'],
          ['This is the change in speed. Divide it by the elapsed time for acceleration.',
            '这是速率变化量。再除以所用时间，才得到加速度。'],
          ['This uses the time difference divided by the change in speed. The graph gradient uses the change in the vertical value first.',
            '这里用时间差除以速率变化量。求图像斜率时，分子是纵坐标的变化量。'],
          null,
        ],
      },
      {
        id: 'ig0580-foundation-2-distance-from-speed-area',
        number: 45,
        skill: ['Find total distance using area under a speed–time graph', '用速率—时间图下方的面积求总路程'],
        context: 'The speed–time graph shows the full motion of a trolley.',
        figure: tripGraph,
        solutionFigure: { ...tripGraph,
          regions: [[[0, 0], [2, 0], [2, 5]], [[2, 0], [6, 0], [6, 5], [2, 5]], [[6, 0], [10, 0], [6, 5]]],
          guides: [[[2, 0], [2, 5]], [[6, 0], [6, 5]]],
        },
        prompt: 'Find the total distance travelled, in metres.',
        answer: { type: 'exact', expected: '35' },
        marks: 2,
        seconds: 55,
        solution: [
          tex`Split the region under the graph into a triangle, a rectangle and a triangle.
Their widths are $2$, $6-2=4$ and $10-6=4$ seconds. Their heights are all $5\,\mathrm{m\,s^{-1}}$.
\[\text{Distance}=\dfrac12(2)(5)+(4)(5)+\dfrac12(4)(5)=35\,\mathrm m.\]`,
          tex`把图线下方分成一个三角形、一个矩形和另一个三角形。
三部分的宽分别为 $2$、$6-2=4$ 和 $10-6=4$ 秒，高都是 $5\,\mathrm{m\,s^{-1}}$。
\[\text{Distance}=\dfrac12(2)(5)+(4)(5)+\dfrac12(4)(5)=35\,\mathrm m.\]`,
        ],
        retry: ['Use the area below the three segments. The widths are the time differences for those segments.',
          '求图线三段下方的面积。每部分的宽等于该段的时间差。'],
      },
    ],
  },
  {
    id: 'differentiation-and-tangent-gradients',
    title: ['Differentiation and tangent gradients', '求导与切线斜率'],
    notePage: 11,
    questions: [
      {
        id: 'ig0580-foundation-2-differentiate-a-polynomial',
        number: 46,
        skill: ['Differentiate a polynomial term by term', '对多项式逐项求导'],
        context: tex`The equation of a curve is $y=2x^3-5x^2+7$.`,
        prompt: tex`Find $\dfrac{\mathrm dy}{\mathrm dx}$.`,
        answer: { type: 'choice', options: [
          '$6x^2-10x+7$', '$6x^3-10x^2$', '$6x^2-10x$', '$2x^2-5x$',
        ], correct: 2 },
        marks: 1,
        seconds: 45,
        solution: [
          tex`For a term $ax^n$ with $n>0$, multiply by the original exponent $n$ and reduce the exponent by one.
$\dfrac{\mathrm dy}{\mathrm dx}=2(3)x^{3-1}-5(2)x^{2-1}+0=6x^2-10x$.`,
          tex`对 $n>0$ 的一项 $ax^n$ 求导时，系数乘原指数 $n$，指数减一。
$\dfrac{\mathrm dy}{\mathrm dx}=2(3)x^{3-1}-5(2)x^{2-1}+0=6x^2-10x$。`,
        ],
        retry: ['Multiply each power’s coefficient by its original exponent and then reduce that exponent by one. The constant differentiates to zero.',
          '每个幂的系数乘原指数，指数再减一。常数的导数为零。'],
        optionRetry: [
          ['The constant makes no contribution to the derivative.', '常数项的导数是零。'],
          ['The coefficients have been updated. Reduce the original exponent of each term by one as well.',
            '系数已经更新。每项的原指数也要减一。'],
          null,
          ['The powers are reduced correctly. Multiply each coefficient by the corresponding original exponent.',
            '次数降得正确。还要把各项系数乘上对应的原指数。'],
        ],
      },
      {
        id: 'ig0580-foundation-2-measure-drawn-tangent-gradient',
        number: 47,
        skill: ['Find the gradient of a tangent using points on its line', '用切线上的两点求切线斜率'],
        context: 'The dashed line is a tangent to the curve. Points P and Q are on this line.',
        figure: tangentGraph,
        prompt: 'Find the gradient of the dashed line.',
        answer: { type: 'choice', options: ['$4$', tex`$\dfrac12$`, '$1$', '$2$'], correct: 3 },
        marks: 1,
        seconds: 45,
        solution: [
          tex`Read $P=(1,0)$ and $Q=(3,4)$ from the tangent.
$\text{Gradient}=\dfrac{4-0}{3-1}=\dfrac{4}{2}=2$.`,
          tex`在切线上读出 $P=(1,0)$ 和 $Q=(3,4)$。
$\text{Gradient}=\dfrac{4-0}{3-1}=\dfrac{4}{2}=2$。`,
        ],
        retry: ['Read the vertical and horizontal differences between the marked points on the dashed line.',
          '读取虚线上两个标记点的纵坐标差和横坐标差。'],
        optionRetry: [
          ['This is the rise between P and Q. Divide it by the run.',
            '这是 P 到 Q 的纵向变化量。还要除以横向变化量。'],
          ['This reverses the vertical and horizontal differences. The vertical difference belongs in the numerator.',
            '这里把纵向差与横向差颠倒了。分子要写纵坐标差。'],
          ['Check the intervals on the axes. From P to Q the rise is larger than the run.',
            '请核对坐标轴刻度。从 P 到 Q 的纵向变化量比横向变化量大。'],
          null,
        ],
      },
      {
        id: 'ig0580-foundation-2-gradient-at-negative-x',
        number: 48,
        skill: ['Evaluate a derivative at a negative x-coordinate', '在负横坐标处代入导函数求斜率'],
        context: tex`A curve has equation $y=2x^3+x^2-4$.`,
        prompt: tex`Find the gradient of the curve at $x=-2$.`,
        answer: { type: 'exact', expected: '20' },
        marks: 2,
        seconds: 50,
        solution: [
          tex`$\dfrac{\mathrm dy}{\mathrm dx}=6x^2+2x$.
At $x=-2$, the gradient is $6(-2)^2+2(-2)=24-4=20$.`,
          tex`$\dfrac{\mathrm dy}{\mathrm dx}=6x^2+2x$。
在 $x=-2$ 处，斜率为 $6(-2)^2+2(-2)=24-4=20$。`,
        ],
        retry: ['Substitute into the derivative. Use parentheses around the negative value before squaring.',
          '代入导函数。平方前先给负数加括号。'],
      },
    ],
  },
  {
    id: 'turning-points-and-intersections',
    title: ['Turning points and number of solutions', '转折点与解的个数'],
    notePage: 12,
    questions: [
      {
        id: 'ig0580-foundation-2-classify-gradient-sign-change',
        number: 49,
        skill: ['Classify a stationary point using the gradient signs', '用斜率变号判断驻点类型'],
        context: tex`A curve is stationary at $x=3$. The table gives its gradient signs immediately before and after this point.`,
        figure: {
          type: 'statistics-frequency-table',
          headers: [['Position', '位置'], [tex`Just left of $3$`, tex`恰在 $3$ 左侧`],
            ['$3$', '$3$'], [tex`Just right of $3$`, tex`恰在 $3$ 右侧`]],
          rows: [[tex`$\dfrac{\mathrm dy}{\mathrm dx}$`, '$-$', '$0$', '$+$']],
        },
        prompt: tex`What type of stationary point occurs at $x=3$?`,
        answer: { type: 'choice', options: [
          'A local minimum', 'A local maximum', 'Neither a local maximum nor a local minimum',
          'The type cannot be decided without the y-coordinate',
        ], correct: 0 },
        marks: 1,
        seconds: 45,
        solution: [
          tex`The gradient is negative on the left and positive on the right.
The curve decreases towards the point and increases away from it, so $x=3$ gives a local minimum.`,
          tex`左侧斜率为负，右侧斜率为正。
曲线先下降到此点再上升，所以 $x=3$ 处是局部最小点。`,
        ],
        retry: ['Read the signs left to right and decide whether the curve goes down then up, or up then down.',
          '从左到右读斜率的符号，判断曲线是先降后升，还是先升后降。'],
        optionRetry: [
          null,
          ['A local maximum has positive gradient before the point and negative gradient after it. Read the actual order of signs.',
            '局部最大点前呈正斜率，之后呈负斜率。请核对本题的符号顺序。'],
          ['There is a sign change. Use the change to determine the turning behaviour.',
            '这里发生了变号。请根据变号判断曲线的转折方向。'],
          ['The gradient signs already tell you whether the ordinate increases or decreases near the point.',
            '斜率符号已告诉你在点附近纵坐标是先增后减，还是先减后增。'],
        ],
      },
      {
        id: 'ig0580-foundation-2-count-tangent-and-crossing-solutions',
        number: 50,
        skill: ['Count distinct curve intersections including tangency', '数出包括相切点在内的不同交点'],
        context: tex`The diagram shows a cubic $y=g(x)$ and a horizontal line $y=-1$.`,
        figure: intersectionGraph,
        prompt: tex`How many distinct real solutions does $g(x)=-1$ have?`,
        answer: { type: 'choice', options: ['$1$', '$3$', '$2$', '$0$'], correct: 2 },
        marks: 1,
        seconds: 45,
        solution: [
          tex`The line crosses the curve at $x=-2$ and touches it at the minimum at $x=1$.
The tangency gives one distinct solution, so there are two distinct real solutions in total.`,
          tex`直线在 $x=-2$ 处穿过曲线，在最低转折点 $x=1$ 处与曲线相切。
相切点给出一个不同的解，所以共有两个不同的实数解。`,
        ],
        retry: ['Count distinct points shared by the line and the curve. A point of tangency also counts.',
          '数出直线与曲线共有的不同点。相切点也要计入。'],
        optionRetry: [
          ['There is one crossing. The line also touches the curve at the local minimum.',
            '有一处穿过。直线还与曲线在局部最小点相切。'],
          ['A cubic can have three distinct intersections with some lines. This line touches a turning point, which counts only once.',
            '有些直线确实与三次曲线有三个不同交点。这条直线在转折点相切，相切点只计一次。'],
          null,
          ['Trace the dashed line across the diagram. Mark every point where it meets the curve.',
            '沿虚线从左向右看，找出每一个与曲线相交或相切的点。'],
        ],
      },
      {
        id: 'ig0580-foundation-2-stationary-point-coordinates',
        number: 51,
        skill: ['Find both coordinates of a stationary point', '求驻点的两个坐标'],
        context: tex`A curve has equation $y=2x^2+12x+13$.`,
        prompt: 'Find the coordinates of its stationary point.',
        answer: { type: 'point', expected: [-3, -5] },
        marks: 2,
        seconds: 60,
        solution: [
          tex`$\dfrac{\mathrm dy}{\mathrm dx}=4x+12$.
At a stationary point, $4x+12=0$, so $x=-3$.
$y=2(-3)^2+12(-3)+13=18-36+13=-5$.
The stationary point is $(-3,-5)$.`,
          tex`$\dfrac{\mathrm dy}{\mathrm dx}=4x+12$。
驻点处的斜率为零，$4x+12=0$，所以 $x=-3$。
$y=2(-3)^2+12(-3)+13=18-36+13=-5$。
驻点坐标为 $(-3,-5)$。`,
        ],
        retry: ['Set the derivative equal to zero to find x. Use the original curve equation to find y.',
          '令导数为零求横坐标，再代入原函数求纵坐标。'],
        componentRetry: [
          ['The y-coordinate is right. Solve the derivative equation for the x-coordinate.',
            '纵坐标正确。用导数等于零的方程求横坐标。'],
          ['The x-coordinate is right. Substitute it into the original curve equation for y.',
            '横坐标正确。代入原函数求纵坐标。'],
        ],
      },
    ],
  },
]
