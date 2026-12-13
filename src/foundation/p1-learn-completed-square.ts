import type { P1Lesson } from './p1-learning-types.ts'

const tex = String.raw

export const completedSquareLessons: readonly P1Lesson[] = [
  {
    id: 'square-inside-constant',
    title: ['Find the constant inside the square', '确定平方括号内的常数'],
    objective: ['Find $p$ in the square $(x+p)^2$.', '确定平方项 $(x+p)^2$ 中的 $p$。'],
    rule: ['The coefficient of $x$ in $(x+p)^2$ is $2p$. Match it to the original coefficient, including its sign.',
      '$(x+p)^2$ 的一次项系数为 $2p$。比较原式的一次项系数，保留符号再除以二。'],
    notePage: 2,
    example: {
      prompt: ['The coefficient of $x$ in $(x+p)^2$ is $-7$. Find $p$.',
        '$(x+p)^2$ 的一次项系数为 $-7$。求 $p$。'],
      steps: [
        { math: '(x+p)^2=x^2+2px+p^2', reason: ['The two cross products together give $2px$.', '两个交叉乘积相加得到 $2px$。'] },
        { math: '2p=-7', reason: ['Match the coefficient of $x$.', '比较一次项的系数。'] },
        { math: tex`p=-\dfrac72`, reason: ['Divide by $2$ and keep the negative sign.', '两边除以 $2$，保留负号。'] },
      ],
    },
    practice: [
      'p1-foundation-1-inside-square-constant',
      {
        id: 'p1-learn-square-inside-constant-find-p',
        number: 2,
        skill: ['Find the signed constant inside the square', '求带符号的平方括号内常数'],
        prompt: 'Find $p$ if $x^2+9x+4=(x+p)^2+q$ for all real $x$.',
        answer: { type: 'exact', expected: '9/2' },
        marks: 1, seconds: 40,
        solution: [
          tex`The coefficient of $x$ on the right is $2p$.
$2p=9\implies p=\dfrac92$.`,
          tex`右侧的一次项系数为 $2p$。
$2p=9\implies p=\dfrac92$。`,
        ],
        retry: ['Expand $(x+p)^2$ and compare only the coefficient of $x$.', '展开 $(x+p)^2$，只比较一次项系数。'],
      },
    ],
  },
  {
    id: 'square-outside-constant',
    title: ['Find the compensation outside the square', '确定平方括号外的补偿量'],
    objective: ['Find the constant outside a completed square when the bracket is given.',
      '平方括号已知时，求括号外的补偿量。'],
    rule: ['The square introduces a constant. Subtract that same constant so the expression keeps its original value.',
      '写成平方时会补入一个常数。在括号外减去同一个数，原式的值就保持不变。'],
    notePage: 2,
    example: {
      prompt: ['Find $q$ if $x^2-8x+3=(x-4)^2+q$ for all real $x$.',
        '已知对所有实数 $x$，有 $x^2-8x+3=(x-4)^2+q$。求 $q$。'],
      steps: [
        { math: 'x^2-8x+3=x^2-8x+16-16+3', reason: ['Add $16$ to form the square. Subtract $16$ to keep equality.', '补入 $16$ 得到完全平方，同时减去 $16$ 保持等式。'] },
        { math: 'x^2-8x+3=(x-4)^2-16+3', reason: ['Combine the first three terms into the square.', '把前三项写成平方。'] },
        { math: 'x^2-8x+3=(x-4)^2-13', reason: ['Combine the constants left outside the square.', '合并平方括号外剩下的常数。'] },
        { math: 'q=-13', reason: ['Read off the constant outside the square.', '读出平方括号外的常数。'] },
      ],
    },
    practice: [
      'p1-foundation-1-outside-constant',
      {
        id: 'p1-learn-square-outside-constant-find-q',
        number: 2,
        skill: ['Calculate the compensation constant', '独立算出平方括号外的补偿量'],
        prompt: 'Find $q$ if $x^2+6x+2=(x+3)^2+q$ for all real $x$.',
        answer: { type: 'exact', expected: '-7' },
        marks: 1, seconds: 45,
        solution: [
          tex`$\begin{aligned}x^2+6x+2&=x^2+6x+9-9+2\\&=(x+3)^2-7.\end{aligned}$
Hence $q=-7$.`,
          tex`$\begin{aligned}x^2+6x+2&=x^2+6x+9-9+2\\&=(x+3)^2-7.\end{aligned}$
所以 $q=-7$。`,
        ],
        retry: ['Expanding the square gives a constant of $9$. What must you add to $9$ to get $2$?',
          '把平方展开，常数项为 $9$。$9$ 加上什么数才等于 $2$？'],
      },
    ],
  },
  {
    id: 'complete-square-leading-coefficient',
    title: ['Complete the square when the leading coefficient is not 1', '首项系数不为 1 时配方'],
    objective: ['Factor the leading coefficient out before completing the square.', '先提取首项系数，再配方。'],
    rule: ['Take the leading coefficient out of the quadratic and linear terms. It multiplies both the completed square and the compensation inside the bracket.',
      '从二次项和一次项中提取首项系数。配方后，平方项和括号内的补偿项都乘这个系数。'],
    notePage: 2,
    example: {
      prompt: ['Write $3x^2+12x+5$ in completed square form.', '把 $3x^2+12x+5$ 写成配方形式。'],
      steps: [
        { math: '3x^2+12x+5=3(x^2+4x)+5', reason: ['Take $3$ out of the terms containing $x$.', '从含 $x$ 的两项中提出 $3$。'] },
        { math: '3x^2+12x+5=3[(x+2)^2-4]+5', reason: ['Half of $4$ is $2$. Inside the bracket, add and subtract $2^2$.', '一次项系数 $4$ 的一半为 $2$。在括号内补入再减去 $2^2$。'] },
        { math: '3x^2+12x+5=3(x+2)^2-12+5', reason: ['Multiply the compensation $-4$ by $3$ as well.', '括号内的补偿量 $-4$ 也要乘以 $3$。'] },
        { math: '3x^2+12x+5=3(x+2)^2-7', reason: ['Combine the constants.', '合并常数项。'] },
      ],
    },
    practice: ['p1-foundation-1-nonmonic-completed-square', 'p1-foundation-1-complete-square-negative-leading-coefficient'],
  },
  {
    id: 'vertex-from-completed-square',
    title: ['Read the vertex from completed square form', '从配方形式读出顶点'],
    objective: ['Find the coordinates of the turning point of a quadratic in completed square form.',
      '从配方形式确定二次函数图像的顶点坐标。'],
    rule: ['Set the bracket equal to zero to find the vertex’s $x$-coordinate. The constant outside the square is its $y$-coordinate.',
      '令平方括号为零，求出顶点的横坐标。平方括号外的常数就是顶点的纵坐标。'],
    notePage: 2,
    example: {
      prompt: ['Find the vertex of $y=-2(x+2)^2+3$.', '求 $y=-2(x+2)^2+3$ 的顶点。'],
      steps: [
        { math: tex`-2(x+2)^2\le 0`, reason: ['The square is nonnegative. Multiplying by $-2$ makes the graph open downwards.', '平方项非负，乘上负数 $-2$ 后，抛物线开口向下。'] },
        { math: tex`x+2=0\implies x=-2`, reason: ['The maximum occurs when the square is zero.', '平方项为零时，函数取得最大值。'] },
        { math: 'y=-2(0)^2+3=3', reason: ['At that $x$-coordinate, only the outside constant remains.', '在这个横坐标处，函数值就是括号外的常数。'] },
        { math: '(-2,3)', reason: ['Write the vertex as an ordered pair.', '按横坐标、纵坐标的顺序写出顶点。'] },
      ],
      diagram: {
        afterStep: 1,
        prediction: ['Predict the vertex’s $x$-coordinate. Is it $2$ or $-2$?',
          '先预测顶点的横坐标。它是 $2$ 还是 $-2$？'],
        figure: {
          type: 'coordinate-grid', xBounds: [-5, 3], yBounds: [-6, 5],
          points: [{ x: -2, y: 3, label: 'V' }],
          guides: [[[-2, -6], [-2, 4.5]]],
          curves: [Array.from({ length: 41 }, (_, i) => {
            const x = i / 10 - 4
            return [x, -2 * (x + 2) ** 2 + 3] as const
          })],
        },
      },
    },
    practice: [
      'p1-foundation-1-maximum-value',
      {
        id: 'p1-learn-vertex-from-completed-square-read-point',
        number: 2,
        skill: ['Write the vertex coordinates', '写出顶点坐标'],
        prompt: 'Find the coordinates of the vertex of $y=4(x-3)^2-7$.',
        answer: { type: 'point', expected: [3, -7] },
        marks: 1, seconds: 45,
        solution: [
          tex`$x-3=0\implies x=3$.
At $x=3$, $y=4(0)^2-7=-7$. The vertex is $(3,-7)$.`,
          tex`$x-3=0\implies x=3$。
代入得 $y=4(0)^2-7=-7$，所以顶点为 $(3,-7)$。`,
        ],
        retry: ['Set the bracket equal to zero before reading the outside constant.', '先令括号内为零，再读出括号外的常数。'],
        componentRetry: [
          ['Which value of $x$ makes $x-3$ zero?', '哪个 $x$ 值能使 $x-3$ 等于零？'],
          ['Substitute the $x$-coordinate. The entire squared term becomes zero.', '代入横坐标。整个平方项变为零。'],
        ],
      },
    ],
  },
]
