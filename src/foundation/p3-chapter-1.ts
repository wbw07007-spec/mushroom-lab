import type { FoundationChapter } from './types.ts'

const tex = String.raw

// P3 Knowledge Notes, PDF pages 2–3, sections 1.1–1.3.
export const p3Chapter1: FoundationChapter = {
  number: 1,
  title: ['Algebra', '代数'],
  sections: [
    {
      id: 'modulus',
      title: ['Modulus', '绝对值'],
      questions: [
        {
          id: 'p3-foundation-1-modulus-branch',
          number: 1,
          skill: ['Choose the correct branch of a linear modulus', '判断一次式绝对值的分段表达式'],
          prompt: tex`Which expression is equal to $\lvert 3-2x\rvert$ for $x>\dfrac{3}{2}$?`,
          answer: {
            type: 'choice',
            options: [tex`$3-2x$`, tex`$2x+3$`, tex`$2x-3$`, tex`$-2x-3$`],
            correct: 2,
          },
          marks: 1,
          seconds: 35,
          solution: [
            tex`For $x>\dfrac{3}{2}$, $3-2x<0$. Taking the modulus gives $-(3-2x)=2x-3$.`,
            tex`当 $x>\dfrac{3}{2}$ 时，$3-2x<0$。取绝对值得 $-(3-2x)=2x-3$。`,
          ],
          retry: [
            tex`Try $x=2$ to check the sign of $3-2x$. Use that sign to choose whether to keep or negate the whole expression.`,
            tex`代入 $x=2$ 检查 $3-2x$ 的符号，再判断应保留原式还是对整个式子取相反数。`,
          ],
          optionRetry: [
            [tex`For this interval $3-2x$ is negative. What sign should a modulus have?`,
              tex`在这个区间内，$3-2x$ 为负。绝对值应满足怎样的符号条件？`],
            [tex`The minus sign in $-(3-2x)$ applies to the constant term as well as the $x$ term.`,
              tex`$-(3-2x)$ 的括号外负号同时作用于常数项和含 $x$ 的项。`],
            null,
            [tex`Check the $x$ term when you expand $-(3-2x)$.`,
              tex`展开 $-(3-2x)$ 时检查含 $x$ 的项的符号。`],
          ],
        },
        {
          id: 'p3-foundation-1-modulus-check-squared-roots',
          number: 2,
          skill: ['Check candidate roots after squaring a modulus equation', '检验绝对值方程平方后得到的候选根'],
          context: tex`Squaring both sides of $\lvert 2x+1\rvert=3x-4$ gives the candidates $x=\dfrac{3}{5}$ and $x=5$.`,
          prompt: 'Which candidate values satisfy the original equation?',
          answer: {
            type: 'choice',
            options: [tex`$x=5$ only`, tex`$x=\dfrac{3}{5}$ only`, tex`Both values`, tex`Neither value`],
            correct: 0,
          },
          marks: 1,
          seconds: 45,
          solution: [
            tex`At $x=\dfrac{3}{5}$, the right-hand side is $-\dfrac{11}{5}$. Reject this value because the modulus is non-negative.
At $x=5$, $\lvert 2(5)+1\rvert=11=3(5)-4$, so $x=5$ is the only solution.`,
            tex`当 $x=\dfrac{3}{5}$ 时，右边等于 $-\dfrac{11}{5}$。绝对值非负，舍去这个值。
当 $x=5$ 时，$\lvert 2(5)+1\rvert=11=3(5)-4$，所以唯一的解为 $x=5$。`,
          ],
          retry: [
            tex`Substitute each candidate into $3x-4$. Reject a negative right-hand side, then check the original equation.`,
            tex`把两个候选值分别代入 $3x-4$。先舍去使右边为负的值，再代入原方程检验。`,
          ],
          optionRetry: [
            null,
            [tex`At $x=\dfrac{3}{5}$, check the sign of $3x-4$ before comparing the two sides.`,
              tex`当 $x=\dfrac{3}{5}$ 时，先判断 $3x-4$ 的正负，再比较方程两边。`],
            [tex`Squaring removes sign information. One candidate makes $3x-4<0$ and so cannot satisfy the original equation.`,
              tex`平方会丢失符号信息。有一个候选值使 $3x-4<0$，因此不满足原方程。`],
            [tex`Substitute $x=5$ into both sides of the original equation and compare their values.`,
              tex`把 $x=5$ 分别代入原方程的两边，比较所得的值。`],
          ],
        },
        {
          id: 'p3-foundation-1-modulus-line-intersections',
          number: 3,
          followUpId: 'p3-foundation-1-modulus-decreasing-line-intersections',
          skill: ['Find both intersections of a modulus graph and a line', '求绝对值图像与直线两个交点的横坐标'],
          prompt: tex`Find the $x$-coordinates of the intersections of $y=\lvert 3x-2\rvert$ and $y=x+3$.`,
          answer: { type: 'set', expected: ['-1/4', '5/2'] },
          marks: 2,
          seconds: 65,
          solution: [
            tex`At an intersection, $\lvert 3x-2\rvert=x+3$. The modulus changes branch at $x=\dfrac{2}{3}$.
For $x\ge\dfrac{2}{3}$, $3x-2=x+3$, so $2x=5$ and $x=\dfrac{5}{2}$.
For $x<\dfrac{2}{3}$, $2-3x=x+3$, so $-4x=1$ and $x=-\dfrac{1}{4}$.
Both values lie in their stated branches, so both are intersections.`,
            tex`交点满足 $\lvert 3x-2\rvert=x+3$。绝对值以 $x=\dfrac{2}{3}$ 为分界点。
当 $x\ge\dfrac{2}{3}$ 时，$3x-2=x+3$，所以 $2x=5$，得 $x=\dfrac{5}{2}$。
当 $x<\dfrac{2}{3}$ 时，$2-3x=x+3$，所以 $-4x=1$，得 $x=-\dfrac{1}{4}$。
两个解都满足各自的分段条件，因此都是交点的横坐标。`,
          ],
          retry: [
            tex`Set $3x-2=0$ to find the branch boundary. Set each branch equal to $x+3$ and check where each solution lies.`,
            tex`令 $3x-2=0$ 找分界点。把两段表达式分别与 $x+3$ 相等，再检查每个解落在哪一段。`,
          ],
        },
        {
          id: 'p3-foundation-1-modulus-decreasing-line-intersections',
          number: 4,
          skill: ['Find the intersections of a modulus graph with a decreasing line', '求绝对值图像与下降直线的交点横坐标'],
          prompt: tex`Find the $x$-coordinates of the intersections of $y=\lvert 3x+1\rvert$ and $y=2-x$.`,
          answer: { type: 'set', expected: ['-3/2', '1/4'] },
          marks: 2,
          seconds: 65,
          solution: [
            tex`At an intersection, $\lvert 3x+1\rvert=2-x$. The modulus changes branch at $x=-\dfrac{1}{3}$.
For $x\ge-\dfrac{1}{3}$, $3x+1=2-x$, so $4x=1$ and $x=\dfrac{1}{4}$.
For $x<-\dfrac{1}{3}$, $-3x-1=2-x$, so $-2x=3$ and $x=-\dfrac{3}{2}$.
Each value lies in its branch, so the required coordinates are $x=-\dfrac{3}{2}$ and $x=\dfrac{1}{4}$.`,
            tex`交点满足 $\lvert 3x+1\rvert=2-x$。绝对值以 $x=-\dfrac{1}{3}$ 为分界点。
当 $x\ge-\dfrac{1}{3}$ 时，$3x+1=2-x$，所以 $4x=1$，得 $x=\dfrac{1}{4}$。
当 $x<-\dfrac{1}{3}$ 时，$-3x-1=2-x$，所以 $-2x=3$，得 $x=-\dfrac{3}{2}$。
两个解分别满足各自的分段条件，所以交点的横坐标为 $x=-\dfrac{3}{2}$ 和 $x=\dfrac{1}{4}$。`,
          ],
          retry: [
            tex`Split at $3x+1=0$. Set each branch equal to $2-x$ and keep the negative coefficient of $x$ on the right when rearranging.`,
            tex`用 $3x+1=0$ 找分界点。把每一段的表达式与 $2-x$ 相等，移项时留意右边 $x$ 的负号。`,
          ],
        },
      ],
    },
    {
      id: 'modulus-inequalities',
      title: ['Modulus inequalities by sketching', '用图像解绝对值不等式'],
      questions: [
        {
          id: 'p3-foundation-1-modulus-inequality-boundaries',
          number: 5,
          skill: ['Find the crossings before sketching a modulus inequality', '画图解绝对值不等式前求交点横坐标'],
          context: tex`To solve $\lvert 2x+1\rvert\le 5$, a student sketches $y=\lvert 2x+1\rvert$ and $y=5$.`,
          prompt: tex`Find the $x$-coordinates of the two crossings.`,
          answer: {
            type: 'choice',
            options: [tex`$-2$ and $3$`, tex`$-3$ and $2$`, tex`$-\dfrac{5}{2}$ and $\dfrac{5}{2}$`, tex`$2$ only`],
            correct: 1,
          },
          marks: 1,
          seconds: 35,
          solutionFigure: {
            type: 'modulus-comparison', left: [2, 1], right: [0, 5], bounds: [-4, 3],
            crossings: [{ x: -3, exact: '-3' }, { x: 2, exact: '2' }],
          },
          solution: [
            tex`At the crossings, $\lvert 2x+1\rvert=5$.
Solve $2x+1=-5$ and $2x+1=5$ to get $x=-3$ and $x=2$.
These are the two points where the horizontal line meets the arms of the V-shaped graph.`,
            tex`两图像相交时，$\lvert 2x+1\rvert=5$。
分别解 $2x+1=-5$ 和 $2x+1=5$，得 $x=-3$ 和 $x=2$。
水平线分别与 V 形图像的两条分支在这里相交。`,
          ],
          retry: [
            tex`Set the two heights equal. Which two values of $2x+1$ have modulus $5$?`,
            tex`令两图像的高度相等。$2x+1$ 取哪两个值时，绝对值等于 $5$？`,
          ],
          optionRetry: [
            [tex`When isolating $2x$, subtract $1$ from both sides of each linear equation.`,
              tex`为了单独留下 $2x$，两个一次方程的两边都要减去 $1$。`],
            null,
            [tex`Keep the $+1$ in $2x+1$ when forming both equations from the modulus.`,
              tex`根据绝对值列出两个方程时，保留 $2x+1$ 中的 $+1$。`],
            [tex`$2x+1=5$ gives one crossing. Solve $2x+1=-5$ for the other one.`,
              tex`$2x+1=5$ 给出一个交点。再解 $2x+1=-5$，找出另一个交点。`],
          ],
        },
        {
          id: 'p3-foundation-1-modulus-line-choose-solution-side',
          number: 6,
          skill: ['Read the side of a crossing that satisfies a strict inequality', '从图像判断严格不等式取交点哪一侧'],
          context: tex`The graphs $y=\lvert x+3\rvert$ and $y=2-x$ cross only at $x=-\dfrac{1}{2}$.`,
          prompt: tex`Find the solution of $\lvert x+3\rvert>2-x$.`,
          answer: {
            type: 'choice',
            options: [
              tex`$x\ge-\dfrac{1}{2}$`,
              tex`$x<-\dfrac{1}{2}$`,
              tex`$x<-3$ or $x>-\dfrac{1}{2}$`,
              tex`$x>-\dfrac{1}{2}$`,
            ],
            correct: 3,
          },
          marks: 1,
          seconds: 45,
          solutionFigure: {
            type: 'modulus-comparison', left: [1, 3], right: [-1, 2], bounds: [-5, 2],
            crossings: [{ x: -0.5, exact: '-1/2' }], solution: 'above',
          },
          solution: [
            tex`The two heights are equal at the stated crossing $x=-\dfrac{1}{2}$, where both have value $\dfrac{5}{2}$.
Sketch the V with vertex $(-3,0)$ and the falling line $y=2-x$. The V lies above the line at $x=0$ and below it at $x=-3$.
Choose the region to the right of the only crossing. The inequality is strict, so $x>-\dfrac{1}{2}$.`,
            tex`在题给的唯一交点 $x=-\dfrac{1}{2}$ 处，两图像的高度都等于 $\dfrac{5}{2}$。
画出顶点为 $(-3,0)$ 的 V 形图像和下降直线 $y=2-x$。在 $x=0$ 处 V 形图像较高，在 $x=-3$ 处则较低。
取唯一交点的右侧。由于是严格不等式，解集为 $x>-\dfrac{1}{2}$。`,
          ],
          retry: [
            tex`Sketch both graphs and compare their heights at $x=0$. Use the given crossing to separate the two regions.`,
            tex`画出两图像，比较它们在 $x=0$ 处的高度。以题给交点为界确定两侧区域。`,
          ],
          optionRetry: [
            [tex`At the crossing the two heights are equal. Does equality satisfy the strict sign $>$?`,
              tex`交点处两图像等高。严格不等号 $>$ 是否允许等号？`],
            [tex`Compare the heights at $x=0$, which lies to the right of the crossing. The question asks where the V lies higher.`,
              tex`比较交点右侧 $x=0$ 处的两图像高度。题目要找的是 V 形图像较高的区域。`],
            [tex`The vertex $(-3,0)$ belongs to the V alone. Check both heights at a point left of the vertex, such as $x=-4$.`,
              tex`$(-3,0)$ 是 V 形图像的顶点。取顶点左侧一点，例如 $x=-4$，比较两图像的高度。`],
            null,
          ],
        },
        {
          id: 'p3-foundation-1-solve-two-moduli-inequality',
          number: 7,
          skill: ['Use two V-shaped graphs to solve an inclusive inequality', '用两个 V 形图像解含等号的绝对值不等式'],
          prompt: tex`Solve $\lvert 3x+1\rvert\ge\lvert x-4\rvert$.`,
          answer: {
            type: 'intervals',
            expected: [
              { min: null, max: -2.5, includeMin: false, includeMax: true },
              { min: 0.75, max: null, includeMin: true, includeMax: false },
            ],
          },
          marks: 3,
          seconds: 85,
          solutionFigure: {
            type: 'modulus-comparison', left: [3, 1], right: [1, -4], rightModulus: true, bounds: [-4, 4.5],
            crossings: [{ x: -2.5, exact: '-5/2' }, { x: 0.75, exact: '3/4' }], solution: 'at-or-above',
          },
          solution: [
            tex`For the crossings, solve $\lvert 3x+1\rvert=\lvert x-4\rvert$. Thus $3x+1=x-4$ or $3x+1=-(x-4)$.
The crossings have $x=-\dfrac{5}{2}$ and $x=\dfrac{3}{4}$.
Sketch the two V-shaped graphs, with vertices at $x=-\dfrac{1}{3}$ and $x=4$. The first V is higher at $x=-3$ and $x=1$, and lower at $x=0$.
The first V lies above the second on the two outer regions. Include both crossings to give $x\le-\dfrac{5}{2}$ or $x\ge\dfrac{3}{4}$.`,
            tex`先令两图像等高，得 $\lvert 3x+1\rvert=\lvert x-4\rvert$，所以 $3x+1=x-4$ 或 $3x+1=-(x-4)$。
解得两个交点横坐标 $x=-\dfrac{5}{2}$ 和 $x=\dfrac{3}{4}$。
画出顶点横坐标分别为 $-\dfrac{1}{3}$ 和 $4$ 的两个 V 形图像。在 $x=-3$ 和 $x=1$ 处第一个较高，在 $x=0$ 处第一个较低。
因此应取两交点外侧区域。等号允许取到两个交点，解集为 $x\le-\dfrac{5}{2}$ 或 $x\ge\dfrac{3}{4}$。`,
          ],
          retry: [
            tex`Find both crossings from equality first. Then sketch both V-shaped graphs. In each region, check where $\lvert 3x+1\rvert$ is greater and decide whether to include the crossings.`,
            tex`先令两绝对值相等，找出两个交点，再画两个 V 形图像。比较各区间内的高度，找出 $\lvert 3x+1\rvert$ 较大的范围，并检查交点是否取到。`,
          ],
        },
      ],
    },
  ],
}
