import type { P1Lesson } from './p1-learning-types.ts'

const tex = String.raw

export const graphLessons: readonly P1Lesson[] = [
  {
    id: 'quadratic-inequalities',
    title: ['Quadratic inequalities by sketching', '画图解二次不等式'],
    objective: ['Use the graph to describe the solution interval with the correct endpoints.', '用图像确定解集，并判断端点是否取到。'],
    rule: [
      tex`Set the quadratic equal to zero to find the intercepts. Sketch the parabola with the correct opening. Then read where it lies above or below the $x$-axis. Include an intercept when the inequality allows equality.`,
      tex`先令二次式等于零，求出与横轴的交点。按正确的开口方向画抛物线，再判断图像在哪些范围位于 $x$ 轴的上方或下方。含等号的不等式取到横截点。`,
    ],
    notePage: 3,
    example: {
      prompt: [tex`Solve $x^2-x-12\le 0$ by sketching the graph.`, tex`画图解不等式 $x^2-x-12\le 0$。`],
      steps: [
        {
          math: tex`x^2-x-12=0`,
          reason: ['Set the quadratic equal to zero to find where its graph meets the horizontal axis.',
            '先令二次式等于零，求出图像与横轴的交点。'],
        },
        {
          math: tex`(x+3)(x-4)=0`,
          reason: [tex`The factors give a constant term of $-12$ and a coefficient of $-1$ for $x$.`,
            tex`两个因式展开后的常数项为 $-12$，一次项系数为 $-1$。`],
        },
        {
          math: tex`x=-3\quad\text{or}\quad x=4`,
          reason: [tex`Set each factor equal to zero. The coefficient of $x^2$ is positive, so the graph opens upwards through these intercepts.`,
            tex`分别令两个因式等于零。$x^2$ 的系数为正，所以经过这两个横截点的抛物线开口向上。`],
        },
        {
          math: tex`-3<x<4\quad\Longrightarrow\quad y<0`,
          reason: [tex`Read the sketch of $y=x^2-x-12$. The curve lies below the horizontal axis between the intercepts.`,
            tex`观察 $y=x^2-x-12$ 的示意图。两横截点之间的曲线在横轴下方。`],
        },
        {
          math: tex`-3\le x\le 4`,
          reason: [tex`The value of the quadratic is zero at both intercepts. The sign $\le$ includes both endpoints.`,
            tex`二次式在两个横截点处都等于零。不等号 $\le$ 包含这两个端点。`],
        },
      ],
      diagram: {
        figure: {
          type: 'quadratic-sign',
          graph: { roots: [-3, 4], labels: ['−3', '4'], variable: 'x', quantity: 'y', region: 'inside', includeRoots: true },
        },
        afterStep: 3,
        prediction: [
          tex`Will the curve be below the $x$-axis between the intercepts or on the two outer branches?`,
          tex`预测一下，图像在 $x$ 轴下方的部分是在两横截点之间，还是在两侧？`,
        ],
      },
    },
    practice: ['p1-foundation-1-upward-strict-interval', 'p1-foundation-1-read-inequality-from-graph'],
  },
  {
    id: 'discriminant',
    title: ['The discriminant', '判别式'],
    objective: ['Use the sign of the discriminant to determine how many distinct real roots a quadratic has.',
      '根据判别式的正负，判断二次方程有几个不同的实根。'],
    rule: [
      tex`For $ax^2+bx+c=0$ with $a\ne0$, calculate $\Delta=b^2-4ac$. When $\Delta>0$ there are two distinct real roots, when $\Delta=0$ there is a repeated real root, and when $\Delta<0$ there are no real roots.`,
      tex`对于 $ax^2+bx+c=0$（$a\ne0$），计算 $\Delta=b^2-4ac$。$\Delta>0$ 时有两个不同的实根，$\Delta=0$ 时有一个实数重根，$\Delta<0$ 时没有实根。`,
    ],
    notePage: 3,
    example: {
      prompt: [
        tex`Use the discriminant to determine the number of real roots of $3x^2+4x+2=0$.`,
        tex`用判别式判断 $3x^2+4x+2=0$ 的实根个数。`,
      ],
      steps: [
        {
          math: tex`a=3,\qquad b=4,\qquad c=2`,
          reason: ['The equation is already in standard form. Read the three coefficients with their signs.',
            '方程已写成标准形式。读出三个带符号的系数。'],
        },
        {
          math: tex`\Delta=4^2-4(3)(2)=-8`,
          reason: [tex`Substitute into $b^2-4ac$.`, tex`将三个系数代入 $b^2-4ac$。`],
        },
        {
          math: tex`\Delta<0\quad\Longrightarrow\quad\text{no real roots}`,
          reason: ['The square root of the discriminant in the quadratic formula has no real value.',
            '求根公式中的判别式为负，其平方根没有实数值。'],
        },
      ],
    },
    practice: [
      'p1-foundation-1-zero-discriminant',
      {
        id: 'p1-learn-discriminant-negative-constant',
        number: 2,
        skill: ['Calculate the discriminant with signed coefficients', '用带符号的系数计算判别式'],
        prompt: tex`Find the discriminant of $2x^2-5x-4=0$.`,
        answer: { type: 'number', expected: 57 },
        marks: 1,
        seconds: 45,
        solution: [
          tex`Use $a=2$, $b=-5$ and $c=-4$. Then $\Delta=(-5)^2-4(2)(-4)=25+32=57$.`,
          tex`代入 $a=2$、$b=-5$ 和 $c=-4$，得 $\Delta=(-5)^2-4(2)(-4)=25+32=57$。`,
        ],
        retry: [
          tex`Square the whole coefficient $-5$. Work out the sign of $4ac$ before subtracting it.`,
          tex`将整个系数 $-5$ 平方。先判断 $4ac$ 的正负，再把它减掉。`,
        ],
      },
    ],
  },
  {
    id: 'line-parabola-intersections',
    title: ['Finding line–parabola intersections', '求直线与抛物线的交点'],
    objective: ['Find the horizontal coordinates shared by a line and a parabola.', '求出直线和抛物线交点的横坐标。'],
    rule: [
      tex`At an intersection, the two expressions for $y$ agree at the same $x$. Substitute the expression from the line into the parabola equation. Rearrange the resulting quadratic and solve it for $x$.`,
      tex`在共同的横坐标处，交点的两个纵坐标表达式相等。用直线的表达式代入抛物线方程，将所得二次方程整理后求 $x$。`,
    ],
    notePage: 2,
    example: {
      prompt: [
        tex`Find the $x$-coordinates of the intersections of $y=x+2$ and $y=x^2-2x-2$.`,
        tex`求直线 $y=x+2$ 和抛物线 $y=x^2-2x-2$ 交点的横坐标。`,
      ],
      steps: [
        {
          math: tex`x^2-2x-2=x+2`,
          reason: [tex`At an intersection, use the line's expression for $y$ in the parabola equation.`,
            tex`在交点处，把直线的纵坐标表达式代入抛物线方程。`],
        },
        {
          math: tex`x^2-3x-4=0`,
          reason: [tex`Subtract the whole expression $x+2$ from both sides.`,
            tex`等式两边同时减去整个表达式 $x+2$。`],
        },
        {
          math: tex`(x+1)(x-4)=0`,
          reason: [tex`Factorise using $1$ and $-4$, whose sum is $-3$ and product is $-4$.`,
            tex`用和为 $-3$、积为 $-4$ 的 $1$ 与 $-4$ 进行因式分解。`],
        },
        {
          math: tex`x=-1\quad\text{or}\quad x=4`,
          reason: ['Set each factor equal to zero. The roots are the required horizontal coordinates.',
            '分别令两个因式等于零。所得根就是所求交点的横坐标。'],
        },
      ],
    },
    practice: [
      'p1-foundation-1-intersection-x-values',
      {
        id: 'p1-learn-line-parabola-intersections-equation',
        number: 2,
        skill: ['Set up the intersection equation', '建立交点方程'],
        context: tex`A line $y=2x-5$ intersects the parabola $y=x^2+3x-7$.`,
        prompt: 'Which quadratic equation determines the horizontal coordinates of the intersections?',
        answer: {
          type: 'choice',
          options: [
            tex`$x^2+x-12=0$`,
            tex`$x^2+5x-12=0$`,
            tex`$x^2+x-2=0$`,
            tex`$x^2+3x-2=0$`,
          ],
          correct: 2,
        },
        marks: 1,
        seconds: 45,
        solution: [
          tex`Equate the two values of $y$. Then $x^2+3x-7=2x-5$, so $x^2+3x-7-(2x-5)=0$, which simplifies to $x^2+x-2=0$.`,
          tex`令两个纵坐标表达式相等，得 $x^2+3x-7=2x-5$。两边减去 $2x-5$，得 $x^2+3x-7-(2x-5)=0$，化简为 $x^2+x-2=0$。`,
        ],
        retry: [
          tex`Treat $2x-5$ as one bracket. Subtract it from both sides of the equality.`,
          tex`将 $2x-5$ 看成一个整体。等式两边都减去这个括号。`,
        ],
        optionRetry: [
          [
            tex`Check the constant term after subtracting $-5$.`,
            tex`减去 $-5$ 后，重新核对常数项。`,
          ],
          [
            tex`Start with $x^2+3x-7=2x-5$. Subtract the line's expression from both sides to leave zero on the right.`,
            tex`从 $x^2+3x-7=2x-5$ 出发。两边减去直线的表达式，让右边等于零。`,
          ],
          null,
          [
            tex`The line contributes the term $2x$. Include it when collecting the terms in $x$.`,
            tex`直线表达式中含有 $2x$。合并一次项时也要计入它。`,
          ],
        ],
      },
    ],
  },
  {
    id: 'tangency',
    title: ['Tangency and repeated roots', '相切与重根'],
    objective: ['Find the parameter for which a line is tangent to a parabola.', '求出使直线与抛物线相切的参数。'],
    rule: [
      tex`For a line $y=mx+k$ tangent to the parabola $y=f(x)$, the equation $f(x)=mx+k$ has a repeated root. Set its discriminant equal to zero. The repeated root is the horizontal coordinate of the contact point.`,
      tex`当直线 $y=mx+k$ 与抛物线 $y=f(x)$ 相切时，交点方程 $f(x)=mx+k$ 有一个重根。令这个方程的判别式为零，重根就是切点的横坐标。`,
    ],
    notePage: 4,
    example: {
      prompt: [
        tex`The line $y=2x+k$ is tangent to the parabola $y=x^2-4x+7$. Find $k$.`,
        tex`直线 $y=2x+k$ 与抛物线 $y=x^2-4x+7$ 相切。求 $k$。`,
      ],
      steps: [
        {
          math: tex`x^2-4x+7=2x+k`,
          reason: ['The line and parabola have the same vertical coordinate at the point of contact.',
            '直线与抛物线在切点处的纵坐标相等。'],
        },
        {
          math: tex`x^2-6x+(7-k)=0`,
          reason: [tex`Subtract $2x+k$ and collect the terms. The constant term is the whole expression $7-k$.`,
            tex`减去 $2x+k$ 并合并同类项。常数项是整个表达式 $7-k$。`],
        },
        {
          math: tex`\Delta=0`,
          reason: ['The intersection equation has a repeated root at tangency.',
            '相切时，交点方程有重根。'],
        },
        {
          math: tex`(-6)^2-4(1)(7-k)=0`,
          reason: [tex`Substitute $a=1$, $b=-6$ and $c=7-k$ into the discriminant.`,
            tex`将 $a=1$、$b=-6$ 和 $c=7-k$ 代入判别式。`],
        },
        {
          math: tex`8+4k=0`,
          reason: ['Expand the brackets and combine the constant terms.',
            '展开括号并合并常数项。'],
        },
        {
          math: tex`k=-2`,
          reason: ['Subtract 8 and divide by 4 to obtain the tangent parameter.',
            '两边减去 8，再除以 4，得到相切时的参数。'],
        },
      ],
    },
    practice: ['p1-foundation-1-tangent-parameter', 'p1-foundation-1-point-of-contact'],
  },
]
