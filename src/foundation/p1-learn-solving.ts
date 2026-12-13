import type { P1Lesson } from './p1-learning-types.ts'

const tex = String.raw

export const solvingLessons: readonly P1Lesson[] = [
  {
    id: 'square-root-branches',
    title: ['Solving by taking square roots', '开平方解方程'],
    objective: ['Find all real solutions when a squared expression is isolated.', '将平方项单独留在一侧后，求出方程的所有实数解。'],
    rule: [
      tex`First isolate the square. If $u^2=k$ and $k>0$, then $u=\pm\sqrt{k}$. For $k=0$ there is one value, and for $k<0$ there are no real values.`,
      tex`先把平方项单独留在等号一侧。若 $u^2=k$ 且 $k>0$，则 $u=\pm\sqrt{k}$。$k=0$ 时只有一个值，$k<0$ 时无实数解。`,
    ],
    notePage: 2,
    example: {
      prompt: [tex`Solve $4(x-3)^2=36$.`, tex`解方程 $4(x-3)^2=36$。`],
      steps: [
        {
          math: tex`(x-3)^2=9`,
          reason: ['Divide both sides by 4 to isolate the squared bracket.', '等式两边同时除以 4，单独留下平方项。'],
        },
        {
          math: tex`x-3=\pm3`,
          reason: ['Both 3 and −3 have square 9.', '3 和 −3 的平方都是 9。'],
        },
        {
          math: tex`x=3\pm3\quad\Longrightarrow\quad x=0\ \text{or}\ x=6`,
          reason: ['Add 3 in each case to obtain the two values of the original variable.', '两种情况下分别加 3，得到原未知数的两个值。'],
        },
      ],
    },
    practice: [
      {
        id: 'p1-learn-square-root-branches-choose-next-line',
        number: 1,
        skill: ['Keep both square-root branches', '开平方时保留正负两支'],
        context: tex`Consider $2(x-4)^2=10$.`,
        prompt: 'Which line follows after isolating the square and taking square roots?',
        answer: {
          type: 'choice',
          options: [tex`$x-4=\sqrt5$`, tex`$x-4=\pm5$`, tex`$x-4=\pm\sqrt5$`, tex`$x-4=\pm\sqrt{10}$`],
          correct: 2,
        },
        marks: 1,
        seconds: 30,
        solution: [
          tex`Divide by $2$ to get $(x-4)^2=5$. The two possible values of the bracket are $x-4=\pm\sqrt5$.`,
          tex`两边除以 $2$，得 $(x-4)^2=5$。括号内的量有两个可能值，即 $x-4=\pm\sqrt5$。`,
        ],
        retry: [
          tex`Divide by $2$ first. Which signed values square to the resulting right-hand side?`,
          tex`先两边除以 $2$。想一想哪些带符号的数平方后等于此时的右边。`,
        ],
        optionRetry: [
          [tex`What is the square of $-\sqrt5$? Check whether the negative branch also works.`,
            tex`$-\sqrt5$ 的平方是多少？检查负号这一支是否也成立。`],
          [tex`Both signs are present. Now square $5$ and check it against $(x-4)^2=5$.`,
            tex`正负两支都考虑到了。再把 $5$ 平方，看看是否符合 $(x-4)^2=5$。`],
          null,
          [tex`The coefficient $2$ multiplies the square. Divide it out before taking square roots.`,
            tex`$2$ 乘在整个平方项外面。先两边除以 $2$，再开平方。`],
        ],
      },
      'p1-foundation-1-two-square-branches',
    ],
  },
  {
    id: 'quadratic-formula',
    title: ['Using the quadratic formula', '使用二次方程求根公式'],
    objective: ['Substitute signed coefficients correctly and write both roots in exact form.', '正确代入带符号的系数，并写出两个精确根。'],
    rule: [
      tex`For $ax^2+bx+c=0$ with $a\ne0$, use $x=\dfrac{-b\pm\sqrt{b^2-4ac}}{2a}$. Keep the signs of the coefficients and divide the whole numerator by $2a$.`,
      tex`对 $ax^2+bx+c=0$（$a\ne0$），用 $x=\dfrac{-b\pm\sqrt{b^2-4ac}}{2a}$。代入时保留各系数的符号，整个分子都要除以 $2a$。`,
    ],
    notePage: 2,
    example: {
      prompt: [tex`Solve $3x^2-2x-2=0$. Give both roots in exact form.`, tex`解方程 $3x^2-2x-2=0$，给出两个精确根。`],
      steps: [
        { math: tex`a=3,\qquad b=-2,\qquad c=-2`, reason: ['Read the coefficients with their signs.', '读取系数时保留符号。'] },
        {
          math: tex`b^2-4ac=(-2)^2-4(3)(-2)=28`,
          reason: ['Use brackets around negative coefficients when substituting.', '代入负数系数时用括号保留符号。'],
        },
        {
          math: tex`\begin{aligned}x&=\dfrac{2\pm\sqrt{28}}{6}\\&=\dfrac{2\pm2\sqrt7}{6}\\&=\dfrac{1\pm\sqrt7}{3}\end{aligned}`,
          reason: [
            tex`Since $-b=2$, the numerator starts with $2$. Simplify the radical and divide each term in the numerator and the denominator by $2$. The two signs give the two roots.`,
            tex`因为 $-b=2$，所以分子的第一项是 $2$。化简根式后，把分子各项和分母同时除以 $2$。正负号分别给出两个根。`,
          ],
        },
      ],
    },
    practice: ['p1-foundation-1-formula-substitution', 'p1-foundation-1-formula-exact-roots'],
  },
  {
    id: 'hidden-quadratics',
    title: ['Recognising a hidden quadratic', '识别隐含二次结构'],
    objective: ['Use a substitution to find every real root of a quadratic in the square of the variable.', '用代换法解关于未知数平方的二次方程，找出原方程的全部实根。'],
    rule: [
      tex`When $x^4=(x^2)^2$, set $u=x^2$. Solve the quadratic in $u$, keep only $u\ge0$, then solve $x^2=u$ for each value kept.`,
      tex`利用 $x^4=(x^2)^2$，设 $u=x^2$。先解关于 $u$ 的二次方程，只保留 $u\ge0$ 的值，再逐个解 $x^2=u$。`,
    ],
    notePage: 2,
    example: {
      prompt: [tex`Solve $x^4-13x^2+36=0$ for real $x$.`, tex`求 $x^4-13x^2+36=0$ 的所有实根。`],
      steps: [
        {
          math: tex`u=x^2\ge0\quad\Longrightarrow\quad u^2-13u+36=0`,
          reason: [tex`Replace $x^2$ with $u$ and $x^4$ with $u^2$.`, tex`用 $u$ 代替 $x^2$，用 $u^2$ 代替 $x^4$。`],
        },
        {
          math: tex`(u-4)(u-9)=0\quad\Longrightarrow\quad u=4\ \text{or}\ u=9`,
          reason: ['Factorise the quadratic. Both substitute values are non-negative.', '因式分解后求得两个代换值，两者都非负。'],
        },
        {
          math: tex`x^2=4\ \text{or}\ x^2=9\quad\Longrightarrow\quad x=\pm2\ \text{or}\ x=\pm3`,
          reason: ['Return to the original variable and take both square roots of each positive value.', '换回原未知数，每个正值各取正、负两个平方根。'],
        },
      ],
    },
    practice: [
      'p1-foundation-1-hidden-real-roots',
      {
        id: 'p1-learn-hidden-quadratics-solve-real-roots',
        number: 2,
        skill: ['Solve a quadratic in the square of the variable', '解关于未知数平方的二次方程'],
        prompt: tex`Solve $x^4-2x^2-35=0$ for real $x$. Give your answers in exact form.`,
        answer: { type: 'set', expected: ['-sqrt(7)', 'sqrt(7)'] },
        marks: 3,
        seconds: 75,
        solution: [
          tex`Let $u=x^2\ge0$. Then $u^2-2u-35=(u-7)(u+5)=0$, so $u=7$ or $u=-5$.
Discard $u=-5$ because a real square cannot be negative. From $x^2=7$ we obtain $x=\pm\sqrt7$.`,
          tex`设 $u=x^2\ge0$。得到 $u^2-2u-35=(u-7)(u+5)=0$，所以 $u=7$ 或 $u=-5$。
实数的平方不能为负，舍去 $u=-5$。由 $x^2=7$ 得 $x=\pm\sqrt7$。`,
        ],
        retry: [
          tex`Try $u=x^2$. Look for factors of $-35$ that add to $-2$. Check which values of $u$ can be real squares and whether each gives one or two values of $x$.`,
          tex`试设 $u=x^2$。找出乘积为 $-35$、和为 $-2$ 的两个数。检查哪些 $u$ 值能为实数的平方，以及每个保留值对应几个 $x$。`,
        ],
      },
    ],
  },
]
