import type { P1Lesson } from './p1-learning-types.ts'

const tex = String.raw

export const factorisationLessons: readonly P1Lesson[] = [
  {
    id: 'standard-form',
    title: ['Make the right-hand side zero', '整理为右边等于零'],
    objective: [
      'Rearrange a quadratic equation so all its terms are on the left and the right-hand side is zero.',
      '将二次方程的各项整理到左边，使右边为零。',
    ],
    rule: [
      tex`Subtract the entire right-hand side from both sides, then collect like terms to obtain $ax^2+bx+c=0$, where $a\ne0$.`,
      tex`方程两边同时减去整个右式，再合并同类项，写成 $ax^2+bx+c=0$，其中 $a\ne0$。`,
    ],
    notePage: 2,
    example: {
      prompt: [
        tex`Write $x^2+4x=7-2x$ with zero on the right-hand side.`,
        tex`把 $x^2+4x=7-2x$ 整理为右边等于零的形式。`,
      ],
      steps: [
        {
          math: tex`x^2+4x-(7-2x)=0`,
          reason: [
            tex`Subtract the entire expression $7-2x$ from both sides.`,
            tex`两边同时减去整个表达式 $7-2x$。`,
          ],
        },
        {
          math: tex`x^2+4x-7+2x=0`,
          reason: [
            'The minus sign before the brackets changes the sign of each term inside.',
            '括号前有负号，去括号时括号内的每一项都要变号。',
          ],
        },
        {
          math: tex`x^2+6x-7=0`,
          reason: [tex`Combine $4x$ and $2x$.`, tex`合并 $4x$ 与 $2x$。`],
        },
      ],
    },
    practice: [
      {
        id: 'p1-learn-standard-form-equivalent-equation',
        number: 1,
        skill: ['Choose an equivalent quadratic equation with zero on the right', '辨认等价的二次方程标准形式'],
        context: tex`The original equation is $2x^2+3=7x$.`,
        prompt: 'Which equivalent equation has zero on the right-hand side?',
        answer: {
          type: 'choice',
          options: [
            tex`$2x^2+7x+3=0$`,
            tex`$2x^2-7x-3=0$`,
            tex`$2x^2-7x+3=0$`,
            tex`$2x^2-7x=0$`,
          ],
          correct: 2,
        },
        optionRetry: [
          [tex`Subtract $7x$ from the left as well as the right. Check the sign of that new term.`, tex`左右两边都要减去 $7x$。检查左边新增这一项的符号。`],
          [tex`The $+3$ was already on the left and stays the same when subtracting $7x$.`, tex`$+3$ 原本就在左边，两边减去 $7x$ 时它保持不变。`],
          null,
          [tex`Subtracting $7x$ changes only the linear term. Keep the constant $3$.`, tex`减去 $7x$ 只改变一次项，常数 $3$ 仍要保留。`],
        ],
        marks: 1,
        seconds: 30,
        solution: [
          tex`Subtract $7x$ from both sides to get $2x^2+3-7x=0$. Order the terms by degree to obtain $2x^2-7x+3=0$.`,
          tex`两边同时减去 $7x$，得 $2x^2+3-7x=0$。按次数从高到低整理，得到 $2x^2-7x+3=0$。`,
        ],
        retry: [
          tex`Write the operation that turns the right-hand side $7x$ into zero. Apply it to the left-hand side as well.`,
          tex`先写出使右边 $7x$ 变成零的运算，再对左边做同样的运算。`,
        ],
      },
      {
        id: 'p1-learn-standard-form-collect-both-sides',
        number: 2,
        skill: ['Collect the terms from both sides of a quadratic equation', '把二次方程两边的项移到一边并合并同类项'],
        context: tex`The equation is $3x^2+x-6=2x-4$.`,
        prompt: tex`Rearrange the equation to $3x^2+bx+c=0$. Enter only $3x^2+bx+c$.`,
        answer: { type: 'expression', expected: '3x^2-x-2' },
        marks: 2,
        seconds: 45,
        solution: [
          tex`Subtract $2x-4$ from both sides, then collect like terms. $\begin{aligned}3x^2+x-6-(2x-4)&=0\\3x^2+x-6-2x+4&=0\\3x^2-x-2&=0\end{aligned}$`,
          tex`两边同时减去 $2x-4$，再合并同类项。$\begin{aligned}3x^2+x-6-(2x-4)&=0\\3x^2+x-6-2x+4&=0\\3x^2-x-2&=0\end{aligned}$`,
        ],
        retry: [
          tex`Put brackets around $2x-4$ before subtracting it. Check what subtracting $-4$ does to the constant on the left.`,
          tex`减去右式时，先把 $2x-4$ 括起来。检查减去 $-4$ 后，左边的常数项如何变化。`,
        ],
      },
    ],
  },
  {
    id: 'monic-factorisation',
    title: ['Factorise when the leading coefficient is one', '因式分解首项系数为 1 的二次式'],
    objective: [
      'Find the two constants in the linear factors by matching both the linear coefficient and the constant term.',
      '同时比较一次项的系数和常数项，找出两个一次因式中的常数。',
    ],
    rule: [
      tex`For $x^2+bx+c=(x+p)(x+q)$, choose $p$ and $q$ so that $p+q=b$ and $pq=c$.`,
      tex`要使 $x^2+bx+c=(x+p)(x+q)$，选取满足 $p+q=b$、$pq=c$ 的 $p$ 与 $q$。`,
    ],
    notePage: 2,
    example: {
      prompt: [tex`Factorise $x^2+x-12$.`, tex`因式分解 $x^2+x-12$。`],
      steps: [
        {
          math: tex`p+q=1,\qquad pq=-12`,
          reason: [
            tex`Match the coefficients of $x$ and the constant term after expanding $(x+p)(x+q)$.`,
            tex`展开 $(x+p)(x+q)$，对照原式的一次项系数和常数项。`,
          ],
        },
        {
          math: tex`p=4,\qquad q=-3`,
          reason: [
            tex`The sum $4+(-3)$ is $1$ and the product $4(-3)$ is $-12$.`,
            tex`$4+(-3)=1$，且 $4(-3)=-12$，同时满足和与积的条件。`,
          ],
        },
        {
          math: tex`x^2+x-12=(x+4)(x-3)`,
          reason: [tex`Put the constants into $(x+p)(x+q)$.`, tex`把选出的常数代入 $(x+p)(x+q)$。`],
        },
      ],
    },
    practice: [
      'p1-foundation-1-monic-roots',
      {
        id: 'p1-learn-monic-factorisation-factor-constants',
        number: 2,
        skill: ['Find the constants of two monic linear factors', '求两个首项系数为 1 的一次因式中的常数'],
        context: tex`$x^2+2x-15=(x+p)(x+q)$ for all real $x$.`,
        prompt: tex`Find $p$ and $q$.`,
        answer: { type: 'set', expected: ['5', '-3'] },
        marks: 2,
        seconds: 45,
        solution: [
          tex`The constants add to $2$ and multiply to $-15$. The pair $5$ and $-3$ satisfies both conditions, giving $x^2+2x-15=(x+5)(x-3)$.`,
          tex`两个常数的和为 $2$、积为 $-15$。$5$ 和 $-3$ 同时满足这两个条件，所以 $x^2+2x-15=(x+5)(x-3)$。`,
        ],
        retry: [
          tex`List opposite-sign factor pairs of $-15$. Use the sum to decide which pair fits the linear term.`,
          tex`先列出积为 $-15$ 的异号因数对，再用两数之和确定哪一对符合一次项。`,
        ],
      },
    ],
  },
  {
    id: 'nonmonic-factorisation',
    title: ['Factorise when the leading coefficient is greater than one', '因式分解首项系数大于 1 的二次式'],
    objective: [
      'Split the middle term and factorise by grouping.',
      '拆分一次项，再分组提取公因式。',
    ],
    rule: [
      tex`For $ax^2+bx+c$, split $bx$ into $mx+nx$ with $m+n=b$ and $mn=ac$. Factor each group and take out the common bracket.`,
      tex`对二次式 $ax^2+bx+c$，把 $bx$ 拆成 $mx+nx$，其中 $m+n=b$、$mn=ac$。分组后分别提取公因式，再提取共同的括号。`,
    ],
    notePage: 2,
    example: {
      prompt: [tex`Factorise $6x^2-x-2$.`, tex`因式分解 $6x^2-x-2$。`],
      steps: [
        {
          math: tex`m+n=-1,\qquad mn=6(-2)=-12`,
          reason: [
            'Keep the same linear coefficient and use the product of the leading coefficient and the constant.',
            '拆分后的两个系数之和等于原一次项系数，积等于首项系数乘常数项。',
          ],
        },
        {
          math: tex`m=3,\qquad n=-4`,
          reason: [tex`$3$ and $-4$ meet both conditions.`, tex`$3$ 与 $-4$ 同时满足和与积的条件。`],
        },
        {
          math: tex`6x^2-x-2=6x^2+3x-4x-2`,
          reason: [tex`Split $-x$ into $3x-4x$.`, tex`把 $-x$ 拆成 $3x-4x$。`],
        },
        {
          math: tex`6x^2+3x-4x-2=3x(2x+1)-2(2x+1)`,
          reason: [
            tex`Take out $3x$ from the first pair of terms and $-2$ from the last pair.`,
            tex`从前两项提出 $3x$，从后两项提出 $-2$。`,
          ],
        },
        {
          math: tex`3x(2x+1)-2(2x+1)=(3x-2)(2x+1)`,
          reason: [tex`Factor out the common bracket $2x+1$.`, tex`提取共同的括号 $2x+1$。`],
        },
      ],
    },
    practice: [
      'p1-foundation-1-select-middle-term-split',
      'p1-foundation-1-nonmonic-roots',
    ],
  },
  {
    id: 'zero-product',
    title: ['Find roots from a product equal to zero', '用零乘积法则求根'],
    objective: [
      'Solve an already factorised equation by setting each factor equal to zero.',
      '对已经分解因式的方程，分别令每个因式等于零来求根。',
    ],
    rule: [
      tex`If $AB=0$, at least one factor is zero. Solve $A=0$ and $B=0$ separately, and keep the solutions from either equation.`,
      tex`若 $AB=0$，至少有一个因式为零。分别解 $A=0$ 和 $B=0$，保留两个方程各自得到的解。`,
    ],
    notePage: 2,
    example: {
      prompt: [tex`Solve $(3x-8)(x+2)=0$.`, tex`解方程 $(3x-8)(x+2)=0$。`],
      steps: [
        {
          math: tex`3x-8=0\quad\text{or}\quad x+2=0`,
          reason: ['At least one factor is zero.', '乘积为零，至少有一个因式为零。'],
        },
        {
          math: tex`3x=8\quad\text{or}\quad x=-2`,
          reason: [
            tex`Add $8$ in the first equation and subtract $2$ in the second equation.`,
            tex`第一个方程两边加 $8$，第二个方程两边减 $2$。`,
          ],
        },
        {
          math: tex`x=\dfrac{8}{3}\quad\text{or}\quad x=-2`,
          reason: [tex`Divide the first equation by $3$ and keep both roots.`, tex`第一个方程两边除以 $3$，最后保留两个根。`],
        },
      ],
    },
    practice: [
      {
        id: 'p1-learn-zero-product-choose-branches',
        number: 1,
        skill: ['Recognise the two equations implied by a zero product', '辨认零乘积对应的两个一次方程'],
        context: tex`The equation is $(x-3)(x+2)=0$.`,
        prompt: 'Which statement describes all possible solutions?',
        answer: {
          type: 'choice',
          options: [
            tex`$x-3=0$ and $x+2=0$`,
            tex`$x-3=0$ or $x+2=0$`,
            tex`$x-3=0$ only`,
            tex`$x-3=x+2$`,
          ],
          correct: 1,
        },
        optionRetry: [
          [tex`One zero factor makes the whole product zero. The other factor can have a nonzero value.`, tex`只要一个因式为零，整个乘积就为零。另一个因式可以不为零。`],
          null,
          [tex`The second factor can also be zero. Include the equation it gives.`, tex`第二个因式也可能为零。把它对应的方程也列出来。`],
          [tex`The product is zero when a factor is zero. Check each factor against zero.`, tex`一个因式为零时乘积就为零。把两个因式分别与零比较。`],
        ],
        marks: 1,
        seconds: 25,
        solution: [
          tex`A product is zero if at least one factor is zero. Thus $x-3=0$ or $x+2=0$.`,
          tex`至少有一个因式为零时，乘积为零。因此 $x-3=0$ 或 $x+2=0$。`,
        ],
        retry: [
          'Think about what happens when just one bracket is zero. Check both possibilities.',
          '想一想只有一个括号为零时，乘积是多少。分别检查两个括号为零的情况。',
        ],
      },
      'p1-foundation-1-zero-product-roots',
    ],
  },
]
