import type { FoundationChapter } from './types.ts'

const tex = String.raw

const curve = 'Let $f(x)=2x^2+6x+1$.'
const gradient = curve + ' The gradient function is $f\'(x)=4x+6$.'

export const chapter8: FoundationChapter = {
  number: 8,
  title: ['Applications of differentiation', '微分的应用'],
  sections: [
    {
      id: '8-1-stationary-point',
      title: ['Gradient and stationary points', '导函数与驻点'],
      questions: [
        {
          id: 'p1-foundation-8-stationary-height-substitution',
          number: 9,
          skill: ["Choose the substitution for a stationary point height", "选出求驻点纵坐标的代入式"],
          context: tex`For $g(x)=3x^2+6x-2$, the stationary point has $x=-1$.`,
          prompt: tex`Which expression gives the $y$-coordinate of this stationary point?`,
          answer: {
            type: 'choice',
            options: [tex`$g^{\prime}(-1)$`, tex`$g(-1)$`, tex`$g(1)$`, tex`$g(0)$`],
            correct: 1,
          },
          optionRetry: [
            ["The derivative at the stationary point gives the gradient. Its height comes from the original function.", "驻点处的导数表示梯度。驻点的高度来自原函数。"],
            null,
            [tex`The given $x$-coordinate is negative. Keep the minus sign when substituting.`, "已知横坐标是负数，代入时保留负号。"],
            [tex`The gradient is zero at a stationary point. The input here is $-1$.`, tex`驻点处为零的是梯度。此处的输入值是 $-1$。`],
          ],
          marks: 1,
          seconds: 30,
          solution: [tex`The point lies on $y=g(x)$. Substitute its $x$-coordinate to obtain $g(-1)=3-6-2=-5$.`, tex`驻点在 $y=g(x)$ 上。把它的横坐标代入得 $g(-1)=3-6-2=-5$。`],
          retry: [tex`Use the curve equation to find its height at $x=-1$.`, tex`用曲线方程求它在 $x=-1$ 时的高度。`],
        },
        {
          id: 'ch8-find-gradient-function',
          number: 1,
          skill: ['Find the gradient function', '求梯度函数'],
          context: curve,
          prompt: 'Find $f\'(x)$.',
          answer: {
            type: 'choice',
            options: [tex`$4x+6$`, tex`$4x+7$`, tex`$2x+6$`, tex`$4x^2+6$`],
            correct: 0,
          },
          optionRetry: [
            null,
            [tex`The constant $1$ has derivative zero. Leave it out of the gradient function.`, tex`常数 $1$ 的导数为零，导函数中不保留它。`],
            [tex`Multiply the coefficient of $2x^2$ by its exponent before reducing the power.`, tex`对 $2x^2$ 求导时，先用系数乘指数，再把指数减 1。`],
            [tex`Multiplying by the exponent gives the new coefficient. The power must also drop from $2$ to $1$.`, tex`用系数乘指数得到新系数，指数还要从 $2$ 减到 $1$。`],
          ],
          marks: 1,
          seconds: 60,
          solution: [
            'The power rule gives $(2x^2)\'=2\\cdot 2x=4x$. The derivative of $6x$ is $6$, and the derivative of $1$ is $0$. Hence $f\'(x)=4x+6$.',
            '用幂函数求导法则得 $(2x^2)\'=2\\cdot2x=4x$。$6x$ 的导数是 $6$，常数 $1$ 的导数是 $0$，所以 $f\'(x)=4x+6$。',
          ],
          retry: [
            'Check the derivative of each term. The exponent $2$ multiplies the coefficient of $x^2$, and the constant contributes zero.',
            '逐项检查。求 $2x^2$ 的导数时先把系数乘以指数 $2$，再把幂次减一。常数项的导数为零。',
          ],
        },
        {
          id: 'ch8-stationary-coordinates',
          number: 2,
          skill: ['Find the stationary coordinates', '求驻点坐标'],
          context: gradient,
          prompt: 'Find the coordinates of the stationary point.',
          answer: { type: 'point', expected: [-1.5, -3.5] },
          marks: 2,
          seconds: 90,
          solution: [
            'At a stationary point $f\'(x)=0$. Solving $4x+6=0$ gives $x=-\\tfrac32$. In the original function, $f(-\\tfrac32)=\\tfrac92-9+1=-\\tfrac72$. The point is $(-\\tfrac32,-\\tfrac72)$.',
            '驻点处 $f\'(x)=0$。解 $4x+6=0$ 得 $x=-\\tfrac32$。代入原函数，$f(-\\tfrac32)=\\tfrac92-9+1=-\\tfrac72$，所以驻点坐标为 $(-\\tfrac32,-\\tfrac72)$。',
          ],
          retry: [
            'A zero gradient tells you the $x$-coordinate. Use the original $f(x)$ at that value to get the $y$-coordinate.',
            '导数为零用来找横坐标。把这个横坐标代入原函数 $f(x)$ 求纵坐标。',
          ],
        },
      ],
    },
    {
      id: '8-2-gradient-sign',
      title: ['Increasing and decreasing', '递增与递减'],
      questions: [
        {
          id: 'p1-foundation-8-negative-slope-gradient-sign',
          number: 10,
          skill: ["Identify the negative side of a descending gradient line", "判断下降的梯度直线在哪一侧为负"],
          context: tex`The gradient is $h^{\prime}(x)=4-2x$. Use $h^{\prime}(x)<0$ as the criterion for decreasing.`,
          prompt: tex`For which values of $x$ is $h$ decreasing?`,
          answer: {
            type: 'choice',
            options: [tex`$x<2$`, tex`$x\ge 2$`, tex`$x>-2$`, tex`$x>2$`],
            correct: 3,
          },
          optionRetry: [
            [tex`Check one value below $2$. For example, the gradient at $x=0$ is $4$, which is positive.`, tex`在 $2$ 左边代一个值检验。例如 $x=0$ 时梯度为 $4$，是正数。`],
            [tex`At $x=2$ the gradient is zero. The criterion here uses a strict inequality.`, tex`$x=2$ 时梯度为零。这里使用严格不等式。`],
            [tex`Set $4-2x=0$ to find the boundary. Its value is positive.`, tex`令 $4-2x=0$ 求分界点。它的值为正数。`],
            null,
          ],
          marks: 1,
          seconds: 30,
          solution: [tex`Solve $4-2x<0$ by adding $2x$ to both sides. Then $4<2x$, so the range is $x>2$.`, tex`解 $4-2x<0$。两边加 $2x$ 得 $4<2x$，所以递减范围是 $x>2$。`],
          retry: ["Locate where the gradient is zero. Check one value on each side.", "先找梯度为零的位置，再在分界点两侧各代一个值检验。"],
        },
        {
          id: 'ch8-increasing-range',
          number: 3,
          skill: ['Find the increasing range', '求递增的范围'],
          context: gradient + ' The increasing range here is where $f\'(x)>0$.',
          prompt: 'Find the set of values of $x$ for which $f(x)$ is increasing.',
          answer: {
            type: 'choice',
            options: [tex`$x\ge-\dfrac32$`, tex`$x<-\dfrac32$`, tex`$x>-\dfrac32$`, tex`$x>\dfrac32$`],
            correct: 2,
          },
          optionRetry: [
            ["At the endpoint the gradient is zero. The criterion in the question uses a strict inequality.", "端点处梯度为零。题目用严格不等式界定递增范围。"],
            [tex`This is the side where $4x+6$ is negative. For this question, choose the positive-gradient side.`, tex`这一侧的 $4x+6$ 为负。题目要选梯度为正的一侧。`],
            null,
            [tex`When $4x+6=0$, subtracting $6$ gives $4x=-6$. Check the sign of the boundary.`, tex`令 $4x+6=0$ 后，两边减 $6$ 得 $4x=-6$。检查分界点的符号。`],
          ],
          marks: 1,
          seconds: 60,
          solution: [
            'First solve $4x+6=0$. The gradient graph $y=4x+6$ crosses the $x$-axis at $x=-\\tfrac32$. The line is above the axis to the right, so $x>-\\tfrac32$. At the boundary the gradient is zero.',
            '先解 $4x+6=0$。梯度函数的图像 $y=4x+6$ 在 $x=-\\tfrac32$ 处与横轴相交。直线在交点右侧位于横轴上方，所以 $x>-\\tfrac32$。交点处的梯度为零。',
          ],
          retry: [
            'After finding where $y=4x+6$ crosses the axis, sketch it and look for the side where its height is positive.',
            '先找直线 $y=4x+6$ 与横轴的交点，再画图选出直线在横轴上方的一侧。交点处的梯度为零。',
          ],
        },
        {
          id: 'ch8-decreasing-range',
          number: 4,
          skill: ['Find the decreasing range', '求递减的范围'],
          context: gradient + ' The decreasing range here is where $f\'(x)<0$.',
          prompt: 'Find the set of values of $x$ for which $f(x)$ is decreasing.',
          answer: { type: 'range', boundary: -1.5, direction: 'less' },
          marks: 2,
          seconds: 60,
          solution: [
            'First solve $4x+6=0$. The gradient graph $y=4x+6$ crosses the $x$-axis at $x=-\\tfrac32$. The line lies below the axis to the left, so $x<-\\tfrac32$. At the boundary the gradient is zero.',
            '先解 $4x+6=0$。梯度函数的图像 $y=4x+6$ 在 $x=-\\tfrac32$ 处与横轴相交。直线在交点左侧位于横轴下方，所以 $x<-\\tfrac32$。交点处的梯度为零。',
          ],
          retry: [
            'Use the part of the gradient line below the axis. Its height at $x=-2$ is $-2$, so check which side contains that input.',
            '选梯度直线在横轴下方的部分。把 $x=-2$ 代入得 $-2$，检查这个横坐标在交点的哪一侧。',
          ],
        },
      ],
    },
    {
      id: '8-3-sketch',
      title: ['Sketching with a stationary point', '标出驻点并草绘图像'],
      questions: [
        {
          id: 'p1-foundation-8-horizontal-tangent-in-sketch',
          number: 11,
          skill: ["Identify how a curve is drawn at a stationary point", "识别驻点处曲线的画法"],
          context: tex`The point $P(2,-3)$ is a stationary point of a smooth curve.`,
          prompt: "Which statement must be true in a correct sketch?",
          answer: {
            type: 'choice',
            options: [
              tex`The tangent at $P$ is horizontal.`,
              tex`The tangent at $P$ is vertical.`,
              tex`The curve crosses the $x$-axis at $P$.`,
              tex`The curve goes through $(2,0)$ as its stationary point.`,
            ],
            correct: 0,
          },
          optionRetry: [
            null,
            ["The derivative at a stationary point is zero. A horizontal line has zero gradient.", "驻点处导数为零。水平直线的斜率为零。"],
            [tex`A point on the $x$-axis has $y=0$. This point has $y=-3$.`, tex`横轴上的点纵坐标为零，而 $P$ 的纵坐标是 $-3$。`],
            [tex`The zero in the stationary condition is the gradient, not the height. Plot the given coordinates of $P$.`, tex`驻点条件中为零的是梯度，不是高度。标出题目给出的 $P$ 坐标。`],
          ],
          marks: 1,
          seconds: 30,
          solution: [tex`A stationary point has zero gradient, so the tangent at $P(2,-3)$ must be horizontal.`, tex`驻点处的梯度为零，所以 $P(2,-3)$ 处的切线必须水平。`],
          retry: ["Separate the point coordinates from the gradient at that point.", "区分点的坐标和该点的梯度。"],
        },
        {
          id: 'p1-foundation-8-match-curve-direction-to-gradient',
          number: 12,
          skill: ["Match each side of a stationary point to the sign of the gradient", "根据梯度符号确定驻点两侧的曲线走向"],
          context: tex`A curve has a stationary point at $x=-2$. Its gradient is positive for $x<-2$ and negative for $x>-2$.`,
          prompt: "How does the curve move from left to right?",
          answer: {
            type: 'choice',
            options: [
              tex`It falls on both sides of $x=-2$.`,
              tex`It rises before $x=-2$ and falls after $x=-2$.`,
              tex`It falls before $x=-2$ and rises after $x=-2$.`,
              tex`It rises on both sides of $x=-2$.`,
            ],
            correct: 1,
          },
          optionRetry: [
            [tex`The gradient is positive before $x=-2$. Check what that means for the height of the curve there.`, tex`$x=-2$ 左边梯度为正。检查曲线的高度在这一侧如何变化。`],
            null,
            [tex`Keep the signs on their given sides. A positive gradient means that the curve rises as $x$ increases.`, tex`保留题目给出的左右两侧符号。梯度为正表示曲线随 $x$ 增大而上升。`],
            [tex`The gradient changes to negative after $x=-2$. The curve must fall on that side.`, tex`$x=-2$ 右边梯度变为负，曲线在那一侧应下降。`],
          ],
          marks: 1,
          seconds: 30,
          solution: [tex`A positive gradient makes the curve rise before $x=-2$. A negative gradient makes it fall afterwards.`, tex`$x=-2$ 左边的梯度为正，曲线上升。右边的梯度为负，曲线下降。`],
          retry: ["Read the sign separately on the left side and on the right side.", "分别看驻点左侧和右侧的梯度符号。"],
        },
        {
          id: 'ch8-sketch-with-stationary-point',
          number: 5,
          skill: ['Sketch and mark the stationary point', '草绘图像并标出驻点'],
          context: curve + ' The stationary point is $(-\\tfrac32,-\\tfrac72)$. The curve passes through $(-3,1)$ and $(0,1)$.',
          prompt: 'Sketch the graph of $y=f(x)$, marking the stationary point.',
          answer: {
            type: 'sketch',
            graph: { coefficients: [2, 6, 1], stationary: [-1.5, -3.5], xBounds: [-4, 1], yBounds: [-5, 10] },
          },
          marks: 2,
          seconds: 120,
          solution: [
            'Check that the curve passes through $(-3,1)$ and $(0,1)$ and is horizontal at the labelled point $(-\\tfrac32,-\\tfrac72)$. The curve falls on the left and rises on the right.',
            '核对图像是否经过 $(-3,1)$ 和 $(0,1)$，并在标出的 $(-\\tfrac32,-\\tfrac72)$ 处具有水平切线。图像在驻点左侧下降，在右侧上升。',
          ],
          retry: [
            'Plot the three given points. Connect them with one smooth curve and check that it flattens at the stationary point.',
            '先标出三个已知点，再连成一条光滑曲线，检查驻点处是否变平。',
          ],
        },
      ],
    },
  ],
}
