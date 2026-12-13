import type { P1LearningGroup } from './p1-learning-types.ts'
import type { FoundationQuestion, QuestionTranslation } from './types.ts'

const tex = String.raw
const bank = (suffix: string) => 'p1-foundation-2-' + suffix
const step = (math: string, en: string, zh: string) => ({ math, reason: [en, zh] as const })
const extra = (suffix: string, question: Omit<FoundationQuestion, 'id' | 'number' | 'marks'>, number = 2): FoundationQuestion =>
  ({ id: 'p1-learn-2-' + suffix, number, marks: 1, ...question })

export const groups: readonly P1LearningGroup[] = [
  {
    title: ['Functions, domain and range', '函数、定义域与值域'],
    lessons: [
      {
        id: 'function-mapping', notePage: 5, title: ['One output per input', '每个输入只有一个输出'],
        objective: ['Decide whether a relation is a function.', '判断一个对应关系能否定义函数。'],
        rule: ['Each input in the domain must have exactly one output. Different inputs can share an output.',
          '定义域内的每个输入必须有且只有一个输出。不同的输入可以有相同的输出。'],
        example: {
          prompt: [tex`Do $(1,6),(2,6),(2,8)$ define a function on $\{1,2\}$?`,
            tex`$(1,6),(2,6),(2,8)$ 能否在 $\{1,2\}$ 上定义函数？`],
          steps: [
            step(tex`1\mapsto 6,\quad 2\mapsto 6`, 'Sharing the value $6$ is allowed.', '两个输入都对应 $6$，这是允许的。'),
            step(tex`2\mapsto 6,\quad 2\mapsto 8`, 'Input $2$ has two different outputs, so this relation fails the function test.',
              '输入 $2$ 同时对应两个不同的输出，因此这个对应关系不能定义函数。'),
          ],
        },
        practice: [bank('function-mapping'), extra('matching-output', {
          skill: ['Match repeated inputs', '核对重复的输入'], seconds: 35,
          prompt: 'The pairs $(1,2),(2,k),(2,5),(3,8)$ belong to a function. Find $k$.',
          answer: { type: 'number', expected: 5 },
          solution: ['Both pairs with input $2$ must give the same output, so $k=f(2)=5$.', '输入 $2$ 只有一个输出，所以 $k=f(2)=5$。'],
          retry: ['Compare the second entries of the pairs starting with $2$.', '找出第一项为 $2$ 的两对数，比较它们的第二项。'],
        })],
      },
      {
        id: 'radical-domain', notePage: 5, title: ['Domain of a square root', '根式函数的定义域'],
        objective: ['Find which inputs give a real square root.', '求使平方根有意义的实数输入。'],
        rule: [tex`For $\sqrt{u}$ to be real, $u\geq 0$. Include the input that gives zero.`,
          tex`要使 $\sqrt{u}$ 为实数，必须有 $u\geq 0$。不要漏掉使根号内为零的输入。`],
        example: {
          prompt: [tex`Find the domain of $f(x)=\sqrt{8-2x}$.`, tex`求 $f(x)=\sqrt{8-2x}$ 的定义域。`],
          steps: [
            step(tex`8-2x=0\implies x=4`, 'Find where the expression under the root is zero.', '令根号内的表达式等于零，找出横轴交点。'),
            step('y=8-2x', 'Draw the line through $(0,8)$ and $(4,0)$.', '过 $(0,8)$ 和 $(4,0)$ 画直线。'),
            step(tex`8-2x\geq 0\iff x\leq 4`, 'The line is above the axis on the left. Include the intercept since $f(4)=0$.', '直线在交点左侧位于横轴上方。端点处 $f(4)=0$，故取等号。'),
          ],
          diagram: {
            afterStep: 2,
            prediction: ['Which side of the intercept gives real values?', '交点的哪一侧能使根式有意义？'],
            figure: { type: 'coordinate-grid', xBounds: [-1, 6], yBounds: [-4, 10], separateScales: true, segments: [[[-1, 10], [6, -4]]] },
          },
        },
        practice: [bank('square-root-domain'), extra('radical-start', {
          skill: ['Find the first allowed input', '求定义域的左端点'], seconds: 40,
          prompt: tex`Find the least real value of $x$ for which $\sqrt{3x-15}$ is real.`,
          answer: { type: 'number', expected: 5 },
          solution: [tex`$3x-15=0$ gives $x=5$. The line rises through $(5,0)$, so $3x-15\geq 0$ for $x\geq 5$. Zero is allowed under the root. The least input is $5$.`,
            tex`令 $3x-15=0$ 得 $x=5$。直线经过 $(5,0)$ 且向右上升，故交点及右侧满足 $3x-15\geq 0$。根号内可以为零，最小输入是 $5$。`],
          solutionFigure: { type: 'coordinate-grid', xBounds: [0, 7], yBounds: [-6, 6], separateScales: true, segments: [[[3, -6], [7, 6]]] },
          retry: ['Set the expression under the square root equal to zero.', '令根号下的表达式等于零，找出边界。'],
        })],
      },
      {
        id: 'bounded-range', notePage: 5, title: ['Range on a restricted domain', '限制定义域后求值域'],
        objective: ['Find all possible outputs of a quadratic on a closed interval.', '求二次函数在闭区间上的所有可能输出。'],
        rule: ['Check both endpoints and the vertex if it lies in the interval. Use the smallest and largest outputs.',
          '比较两个端点的函数值。若顶点也在区间内，还要比较顶点的纵坐标。'],
        example: {
          prompt: [tex`Find the range of $f(x)=(x-1)^2+2$ for $0\leq x\leq 4$.`,
            tex`求 $f(x)=(x-1)^2+2$ 在 $0\leq x\leq 4$ 上的值域。`],
          steps: [
            step('f(0)=3,\\quad f(4)=11', 'Evaluate the two endpoints.', '分别代入两个端点。'),
            step('f(1)=2', 'The vertex is inside the given interval.', '顶点横坐标 $1$ 在区间内。'),
            step(tex`2\leq y\leq 11`, 'The curve takes every value between these bounds.', '图像连续，两个边界之间的所有函数值都能取到。'),
          ],
          diagram: {
            afterStep: 1, prediction: ['Is the smaller endpoint value the least output?', '较小的端点函数值一定是最小输出吗？'],
            figure: {
              type: 'coordinate-grid', xBounds: [-1, 5], yBounds: [0, 12], separateScales: true,
              curves: [Array.from({ length: 81 }, (_, i) => [i / 20, (i / 20 - 1) ** 2 + 2] as const)],
              points: [{ x: 0, y: 3, label: 'A' }, { x: 1, y: 2, label: 'V' }, { x: 4, y: 11, label: 'B' }],
            },
          },
        },
        practice: [extra('range-turn', {
          skill: ['Locate the least output', '找出最小输出'], seconds: 40,
          prompt: tex`Find the least value of $f(x)=(x+2)^2-7$ for $-3\leq x\leq 1$.`,
          answer: { type: 'number', expected: -7 },
          solution: [tex`At $x=-2$, $(x+2)^2=0$. The least output is $f(-2)=-7$.`, '取 $x=-2$ 时，平方项为零，最小输出为 $f(-2)=-7$。'],
          retry: ['Give the height of the vertex, not its horizontal coordinate.', '题目问的是顶点的纵坐标。'],
        }, 1), bank('bounded-domain-range')],
      },
    ],
  },
  {
    title: ['One-to-one functions and inverses', '一一函数与反函数'],
    lessons: [
      {
        id: 'one-to-one-test', notePage: 5, title: ['Restrict a parabola', '限制抛物线的定义域'],
        objective: ['Choose a domain on which a quadratic is one-to-one.', '限制定义域使二次函数成为一一函数。'],
        rule: ['Each horizontal line may meet the restricted graph at most once. Keep one side of the vertex.',
          '任意水平线与保留的图像至多有一个交点。可以保留顶点及其一侧的图像。'],
        example: {
          prompt: [tex`Find the least $a$ for which $f(x)=(x-3)^2+1$ is one-to-one on $x\geq a$.`,
            tex`若 $f(x)=(x-3)^2+1$ 在 $x\geq a$ 上为一一函数，求 $a$ 的最小值。`],
          steps: [
            step('f(3-h)=f(3+h)=1+h^2', 'For $h>0$, equal offsets either side of the vertex give the same output.', '当 $h>0$ 时，顶点两侧等距的两个输入对应同一输出。'),
            step(tex`a<3\implies f(a)=f(6-a)`, 'Both inputs would be in the domain and would be distinct.', '若左端点小于 $3$，它和对称点都在定义域内，两个不同输入却给出相同输出。'),
            step(tex`a_{\min}=3`, tex`For $x\geq 3$, the graph rises from the vertex, so no output repeats.`, tex`当 $x\geq3$ 时，图像从顶点开始严格上升，输出不会重复。`),
          ],
          diagram: {
            afterStep: 1, prediction: ['How many inputs give an output of $2$ on the full graph?', '在完整图像上，有几个输入能得到输出 $2$？'],
            figure: {
              type: 'coordinate-grid', xBounds: [0, 6], yBounds: [0, 6],
              curves: [Array.from({ length: 81 }, (_, i) => [1 + i / 20, (i / 20 - 2) ** 2 + 1] as const)],
              guides: [[[0, 2], [6, 2]]], points: [{ x: 2, y: 2, label: 'A' }, { x: 4, y: 2, label: 'B' }],
            },
          },
        },
        practice: [bank('one-to-one-restriction'), extra('one-to-one-end', {
          skill: ['Choose the end of the left branch', '确定左支的右端点'], seconds: 45,
          prompt: tex`Find the greatest $b$ such that $f(x)=6-(x+5)^2$ is one-to-one on $x\leq b$.`,
          answer: { type: 'number', expected: -5 },
          solution: ['The axis is $x=-5$. The left branch ends at $b=-5$.', '对称轴为 $x=-5$，左支的右端点对应 $b=-5$。'],
          retry: ['Which value of $x$ makes the square zero?', '哪个横坐标使平方项为零？'],
        })],
      },
      {
        id: 'linear-inverse', notePage: 5, title: ['Undo a linear function', '求一次函数的反函数'],
        objective: ['Express the original input in terms of the output.', '用输出表示原来的输入。'],
        rule: ['Write $y=f(x)$, solve for $x$, then use $x$ as the input of the inverse.', '写出 $y=f(x)$，解出 $x$，再将反函数的输入变量写成 $x$。'],
        example: {
          prompt: [tex`Find $f^{-1}(x)$ if $f(x)=2x-5$ on $\mathbb R$.`, tex`已知实数集 $\mathbb R$ 上的 $f(x)=2x-5$，求 $f^{-1}(x)$。`],
          steps: [
            step(tex`y=2x-5\implies 2x=y+5`, 'Undo the subtraction first.', '先在等式两边加上 $5$。'),
            step(tex`x=\frac{y+5}{2}`, 'Divide the entire sum by $2$.', '整个和除以 $2$。'),
            step(tex`f^{-1}(x)=\frac{x+5}{2}`, 'Rename the inverse input.', '把反函数的输入变量改写成 $x$。'),
          ],
        },
        practice: [extra('inverse-value', {
          skill: ['Recover an input', '由输出反求输入'], seconds: 40,
          prompt: 'Given $g(x)=7-2x$ for all real $x$, find $g^{-1}(13)$.',
          answer: { type: 'number', expected: -3 },
          solution: [tex`$7-2x=13\implies -2x=6\implies x=-3$.`, tex`$7-2x=13\implies -2x=6\implies x=-3$。`],
          retry: ['Use $13$ as the output of $g$.', '把 $13$ 放在 $g$ 的输出位置。'],
        }, 1), bank('linear-inverse-rule')],
      },
      {
        id: 'inverse-branch', notePage: 5, title: ['Choose the inverse branch', '反函数的根号取哪一支'],
        objective: ['Use the original domain to choose the sign of a square root.', '用原函数的定义域确定根号前的符号。'],
        rule: ['The output of the inverse must belong to the original domain.', '反函数的输出必须落在原函数的定义域内。'],
        example: {
          prompt: [tex`Find the inverse of $f(x)=(x-3)^2+2$ for $x\leq 3$.`,
            tex`已知 $f(x)=(x-3)^2+2$，$x\leq 3$，求反函数。`],
          steps: [
            step(tex`(x-3)^2=y-2`, 'Isolate the square.', '将平方项单独留在等号左边。'),
            step(tex`x-3=-\sqrt{y-2}`, tex`Since $x\leq 3$, the difference $x-3$ cannot be positive.`, tex`由 $x\leq 3$ 知 $x-3$ 非正。`),
            step(tex`f^{-1}(x)=3-\sqrt{x-2}`, tex`The original range gives the inverse domain $x\geq 2$.`, tex`由原函数值域可知反函数的定义域为 $x\geq 2$。`),
          ],
        },
        practice: [bank('inverse-left-branch'), bank('symbolic-inverse-branch'), extra('inverse-right', {
          skill: ['Check the branch against the domain', '根据定义域选根'], seconds: 55,
          prompt: tex`For $g(x)=(x+4)^2-2$, $x\geq-4$, find $g^{-1}(7)$.`,
          answer: { type: 'number', expected: -1 },
          solution: [tex`$(x+4)^2=9$. Since $x+4\geq0$, $x+4=3$, so $x=-1$.`,
            tex`$(x+4)^2=9$。由 $x+4\geq0$ 得 $x+4=3$，所以 $x=-1$。`],
          retry: ['Which of the two inputs is on the right of $-4$?', '两个可能的输入中，哪个在 $-4$ 右侧？'],
        }, 3)],
      },
      {
        id: 'inverse-swap', notePage: 5, title: ['Swap inputs and outputs', '交换输入和输出'],
        objective: ['Read the domain and points of the inverse from the original graph.', '从原图读出反函数的定义域与对应点。'],
        rule: ['The range becomes the domain. Reflect points in $y=x$ by swapping their coordinates.', '原函数的值域变为反函数的定义域。关于 $y=x$ 对称时，横纵坐标互换。'],
        example: {
          prompt: [tex`Suppose $f(3)=-1$ and $f$ is one-to-one. Which point must lie on $y=f^{-1}(x)$?`,
            tex`一一函数 $f$ 满足 $f(3)=-1$。$y=f^{-1}(x)$ 的图像必经过哪个点？`],
          steps: [
            step('f^{-1}(-1)=3', 'Use the old output as the new input.', '原来的输出成为新的输入。'),
            step(tex`(3,-1)\mapsto(-1,3)`, 'Write the input first in the ordered pair.', '在有序数对中先写输入。'),
          ],
          diagram: {
            afterStep: 1, prediction: ['Where does $P$ land after reflection in $y=x$?', '点 $P$ 关于 $y=x$ 的对称点在哪里？'],
            figure: {
              type: 'coordinate-grid', xBounds: [-2, 4], yBounds: [-2, 4],
              segments: [[[-2, -2], [4, 4]]], guides: [[[3, -1], [-1, 3]]],
              points: [{ x: 3, y: -1, label: 'P' }, { x: -1, y: 3, label: 'P′' }],
            },
          },
        },
        practice: [bank('inverse-domain'), bank('inverse-graph-point')],
      },
    ],
  },
  {
    title: ['Composite functions', '复合函数'],
    lessons: [
      {
        id: 'composite-order', notePage: 5, title: ['Apply the inner function first', '先算内层函数'],
        objective: ['Build a composite expression in the correct order.', '按正确的复合顺序写出表达式。'],
        rule: ['In $fg(x)=f(g(x))$, replace every input of $f$ with the entire expression for $g(x)$.',
          '在 $fg(x)=f(g(x))$ 中，将 $g(x)$ 整体代入 $f$ 的每个输入位置。'],
        example: {
          prompt: ['Given $f(x)=x^2+x$ and $g(x)=x-2$ for all real $x$, find $fg(x)$.',
            '对于所有实数 $x$，已知 $f(x)=x^2+x$，$g(x)=x-2$，求 $fg(x)$。'],
          steps: [
            step('fg(x)=f(x-2)', 'Start with the function nearest to $x$.', '从距离 $x$ 最近的函数开始。'),
            step('=(x-2)^2+(x-2)', 'Both occurrences of the input must change.', '两个输入位置都要替换。'),
            step('=x^2-3x+2', 'Expand and collect like terms.', '展开括号、合并同类项。'),
          ],
        },
        practice: [bank('reversed-composite-expression'), bank('composite-expression')],
      },
      {
        id: 'composite-domain', notePage: 5, title: ['Check both domains', '核对内外两层的定义域'],
        objective: ['Find the inputs for which both stages of a composition are defined.', '找出使内外两层都有意义的输入。'],
        rule: ['Keep inputs allowed by $g$ for which $g(x)$ lies in the domain of $f$.', '先限制 $x$ 在 $g$ 的定义域内，再要求 $g(x)$ 落在 $f$ 的定义域内。'],
        example: {
          prompt: [tex`Find the domain of $fg$ if $g(x)=x+3$ for $x\leq 4$ and $f(u)=\sqrt{u-5}$ for $u\geq 5$.`,
            tex`已知 $g(x)=x+3$，$x\leq 4$；$f(u)=\sqrt{u-5}$，$u\geq 5$。求 $fg$ 的定义域。`],
          steps: [
            step(tex`x\leq 4`, 'Keep the inner domain.', '保留内层函数的定义域。'),
            step(tex`x+3=5\implies x=2`, 'Draw $y=x+3$ up to $x=4$ and the line $y=5$. They meet at $(2,5)$.', '画出截止到 $x=4$ 的直线 $y=x+3$ 和水平线 $y=5$，两者交于 $(2,5)$。'),
            step(tex`g(x)\geq 5`, 'Keep the part on or above the horizontal line, starting at the intersection.', '从交点起，保留位于水平线上或上方的部分。'),
            step(tex`2\leq x\leq 4`, 'Take the overlap. Both endpoints are allowed.', '取两个条件的交集。两个端点都可以取到。'),
          ],
          diagram: {
            afterStep: 2, prediction: ['Which part of the rising line reaches the required height?', '上升直线的哪一段达到了要求的高度？'],
            figure: {
              type: 'coordinate-grid', xBounds: [-1, 5], yBounds: [0, 8],
              segments: [[[-1, 2], [4, 7]]], guides: [[[-1, 5], [5, 5]]],
              points: [{ x: 2, y: 5, label: 'A' }, { x: 4, y: 7, label: 'B' }],
            },
          },
        },
        practice: [bank('choose-inner-domain-condition'), bank('composite-domain')],
      },
    ],
  },
  {
    title: ['Graph transformations', '函数图像变换'],
    lessons: [
      {
        id: 'translate-graph', notePage: 6, title: ['Write a translation vector', '用列向量表示平移'],
        objective: ['Read both components of a translation from the equation.', '从方程读出平移向量的两个分量。'],
        rule: [tex`For $y=f(x-h)+k$, the translation vector is $\begin{pmatrix}h\\k\end{pmatrix}$.`,
          tex`由 $y=f(x)$ 变到 $y=f(x-h)+k$ 的平移向量为 $\begin{pmatrix}h\\k\end{pmatrix}$。`],
        example: {
          prompt: ['Give the translation vector from $y=f(x)$ to $y=f(x+3)+2$.', '写出从 $y=f(x)$ 到 $y=f(x+3)+2$ 的平移向量。'],
          steps: [
            step(tex`x+3=x-(-3)`, 'The input shift moves the graph three units left.', '括号内加 $3$，图像向左平移 $3$ 个单位。'),
            step(tex`\begin{pmatrix}-3\\2\end{pmatrix}`, 'The output increases by two. Write the horizontal component first.', '输出增加 $2$。列向量上方写水平分量，下方写竖直分量。'),
          ],
        },
        practice: [bank('choose-horizontal-translation-equation'), bank('translation-column-vector')],
      },
      {
        id: 'reflect-graph', notePage: 6, title: ['Identify the reflection axis', '判断对称轴'],
        objective: ['Distinguish a change of input sign from a change of output sign.', '区分输入变号和输出变号。'],
        rule: ['For $f(-x)$ negate the horizontal coordinate. For $-f(x)$ negate the vertical coordinate.',
          '$f(-x)$ 使横坐标变号，$-f(x)$ 使纵坐标变号。'],
        example: {
          prompt: ['Given $f(3)=2$, find the corresponding point on $y=f(-x)$.', '已知 $f(3)=2$，求 $y=f(-x)$ 上的对应点。'],
          steps: [
            step(tex`-x=3\implies x=-3`, 'Match the input of $f$ to the original input.', '令函数括号里的式子等于原来的输入。'),
            step(tex`(3,2)\mapsto(-3,2)`, 'The height stays fixed. This is reflection in the $y$-axis.', '高度不变，图像关于 $y$ 轴对称。'),
          ],
        },
        practice: [bank('reflection-axis'), bank('reflection-output-axis'), extra('reflect-point', {
          skill: ['Reflect a point', '求对称点'], seconds: 35,
          prompt: 'Given $f(-6)=-2$, find the corresponding point on $y=-f(x)$.',
          answer: { type: 'point', expected: [-6, 2] },
          solution: [tex`$-f(-6)=-(-2)=2$, so the point is $(-6,2)$.`, '$-f(-6)=-(-2)=2$，所以对应点为 $(-6,2)$。'],
          retry: ['The minus sign is outside $f$. Which coordinate is the output?', '负号在 $f$ 外面。哪个坐标表示输出？'],
        }, 3)],
      },
      {
        id: 'stretch-horizontal', notePage: 6, title: ['Horizontal stretch', '水平方向伸缩'],
        objective: ['Find the new horizontal coordinate on $y=f(Bx)$.', '求 $y=f(Bx)$ 上对应点的新横坐标。'],
        rule: [tex`If the old input is $p$, solve $Bx=p$. For $B>0$ the horizontal scale factor is $\frac{1}{B}$.`,
          tex`原输入为 $p$ 时，解 $Bx=p$。当 $B>0$ 时，水平伸缩因子为 $\frac{1}{B}$。`],
        example: {
          prompt: ['Given $f(4)=3$, find the corresponding point on $y=f(2x)$.', '已知 $f(4)=3$，求 $y=f(2x)$ 上的对应点。'],
          steps: [
            step(tex`2x=4\implies x=2`, 'The new input must give the old argument $4$.', '使新的括号内表达式等于原输入 $4$。'),
            step(tex`(4,3)\mapsto(2,3)`, 'There is no change outside $f$, so the height is unchanged.', '$f$ 外部没有变换，纵坐标保持不变。'),
          ],
        },
        practice: [bank('horizontal-stretch-factor'), bank('horizontal-stretch-point'), bank('horizontal-stretch-fractional-input-factor')],
      },
      {
        id: 'stretch-vertical', notePage: 6, title: ['Transform the output', '变换纵坐标'],
        objective: ['Apply a vertical scale factor before a vertical shift.', '先做竖直伸缩，再做竖直平移。'],
        rule: ['If $f(p)=q$, then the point at $x=p$ on $y=Af(x)+k$ has height $Aq+k$.',
          '当 $f(p)=q$ 时，图像 $y=Af(x)+k$ 上横坐标为 $p$ 的点的纵坐标是 $Aq+k$。'],
        example: {
          prompt: ['Given $f(1)=-2$, find the new height on $y=-2f(x)+1$ at $x=1$.', '已知 $f(1)=-2$，求 $y=-2f(x)+1$ 在 $x=1$ 处的纵坐标。'],
          steps: [
            step('-2f(1)=-2(-2)=4', 'Apply the factor including its sign.', '先乘带符号的系数。'),
            step('y=4+1=5', 'Translate one unit up last.', '最后再向上平移一个单位。'),
          ],
        },
        practice: [bank('vertical-stretch-point'), bank('choose-reflected-translated-height'), extra('new-height', {
          skill: ['Calculate the new height', '计算新纵坐标'], seconds: 35,
          prompt: tex`Given $f(3)=-8$, find the value of $y$ on $y=-\frac{1}{2}f(x)-6$ at $x=3$.`,
          answer: { type: 'number', expected: -2 },
          solution: [tex`$y=-\frac{1}{2}(-8)-6=4-6=-2$.`, tex`$y=-\frac{1}{2}(-8)-6=4-6=-2$。`],
          retry: ['Multiply the old height before subtracting $6$.', '先将原来的纵坐标乘以系数，最后减 $6$。'],
        }, 3)],
      },
      {
        id: 'combined-map', notePage: 6, title: ['Map a point under combined changes', '复合变换下的对应点'],
        objective: ['Find both coordinates when the input and output change.', '输入和输出都变化时，求出对应点的两个坐标。'],
        rule: [tex`For $y=Af(B(x-h))+k$ with $AB\ne 0$, match $B(x-h)=p$ to the old input. If $f(p)=q$, the new point has $x=h+\frac{p}{B}$ and $y=Aq+k$.`,
          tex`在 $y=Af(B(x-h))+k$ 中，$AB\ne 0$。若 $f(p)=q$，先令 $B(x-h)=p$，得到新横坐标 $x=h+\frac{p}{B}$，再求新纵坐标 $y=Aq+k$。`],
        example: {
          prompt: ['Given $f(4)=2$, find the corresponding point on $y=3-f(2(x-1))$.',
            '已知 $f(4)=2$，求 $y=3-f(2(x-1))$ 上的对应点。'],
          steps: [
            step(tex`2(x-1)=4\implies x=3`, 'Match the whole expression inside $f$ to $4$.', '令 $f$ 括号内的整个式子等于 $4$。'),
            step('y=3-f(4)=3-2=1', 'Apply the outside changes to the old height.', '把原纵坐标代入外部表达式。'),
            step(tex`(4,2)\mapsto(3,1)`, 'Write the new coordinates in order.', '按横、纵坐标的顺序写出新点。'),
          ],
        },
        practice: [bank('choose-combined-input-equation'), bank('combined-point-map')],
      },
    ],
  },
]

const composite = tex`当 $x\in\mathbb R$ 时，已知 $f(x)=x^2-4$ 和 $g(x)=3x+1$。`
const reflectX = '关于 $x$ 轴对称。'
const reflectY = '关于 $y$ 轴对称。'
const reflectDiagonal = '关于直线 $y=x$ 对称。'
export const translations: Readonly<Record<string, QuestionTranslation>> = {
  [bank('function-mapping')]: { context: tex`以下用有序数对 $(\text{input},\text{output})$ 表示输入和输出，定义域为 $\{1,2,3\}$。`, prompt: '哪一组对应关系定义了一个函数？' },
  [bank('square-root-domain')]: { prompt: tex`输入、输出均为实数，求 $f(x)=\sqrt{2x+6}$ 的定义域。` },
  [bank('bounded-domain-range')]: { context: tex`函数 $f$ 定义为 $f(x)=x^2-5$，其中 $-2\le x\le1$。`, prompt: '求 $f$ 的值域。' },
  [bank('one-to-one-restriction')]: { context: '已知函数 $f(x)=8-(x-4)^2$。', prompt: '在哪个定义域上 $f$ 是一一函数？' },
  [bank('linear-inverse-rule')]: { context: tex`函数 $f$ 定义为 $f(x)=5-3x$，其中 $x\in\mathbb R$。`, prompt: tex`对 $x\in\mathbb R$，求 $f^{-1}(x)$。` },
  [bank('inverse-left-branch')]: { context: tex`函数 $f$ 定义为 $f(x)=(x-2)^2-3$，其中 $x\le2$。`, prompt: '求 $f^{-1}(13)$。' },
  [bank('symbolic-inverse-branch')]: { context: tex`函数 $f$ 定义为 $f(x)=1+(x+3)^2$，其中 $x\le-3$。反函数的定义域为 $x\ge1$。`, prompt: '哪个式子表示 $f^{-1}(x)$？' },
  [bank('inverse-domain')]: { context: tex`函数 $f$ 定义为 $f(x)=(x+1)^2+4$，其中 $x\ge-1$。`, prompt: '求 $f^{-1}$ 的定义域。' },
  [bank('inverse-graph-point')]: { context: '一一函数 $y=f(x)$ 的图像经过点 $(-2,7)$。', prompt: '求 $y=f^{-1}(x)$ 图像上的对应点。' },
  [bank('choose-inner-domain-condition')]: { context: tex`函数 $f(t)=\sqrt{t+3}$ 的定义域是 $t\geq-3$。对实数 $x$，设 $g(x)=2x-1$。`, prompt: '哪个不等式恰好给出使 $f(g(x))$ 有意义的所有 $x$ 值？' },
  [bank('composite-expression')]: { context: composite, prompt: tex`对 $x\in\mathbb R$，求 $f(g(x))$。` },
  [bank('reversed-composite-expression')]: { context: composite, prompt: tex`对 $x\in\mathbb R$，求 $g(f(x))$。` },
  [bank('composite-domain')]: { context: tex`已知 $f(x)=\sqrt{x-2}$，$x\ge2$；$g(x)=6-2x$，$x\ge-1$。`, prompt: '求 $f(g(x))$ 的定义域。' },
  [bank('translation-column-vector')]: { prompt: '将 $y=f(x)$ 的图像平移到 $y=f(x-6)-2$，用列向量表示该平移。' },
  [bank('choose-horizontal-translation-equation')]: { context: tex`将 $y=f(x)$ 的图像按向量 $\begin{pmatrix}-4\\0\end{pmatrix}$ 平移。`, prompt: '哪个方程表示平移后的图像？' },
  [bank('reflection-axis')]: { prompt: '哪种对称变换把 $y=f(x)$ 的图像变为 $y=f(-x)$ 的图像？', options: [reflectX, reflectY, reflectDiagonal] },
  [bank('reflection-output-axis')]: { prompt: '哪种变换把 $y=f(x)$ 的图像变为 $y=-f(x)$ 的图像？', options: [reflectY, reflectX, reflectDiagonal] },
  [bank('horizontal-stretch-factor')]: { prompt: '由 $y=f(x)$ 变到 $y=f(5x)$，求平行于 $x$ 轴的伸缩因子。' },
  [bank('vertical-stretch-point')]: { context: '$y=f(x)$ 的图像经过点 $(-2,3)$。', prompt: '求 $y=5f(x)$ 图像上的对应点。' },
  [bank('horizontal-stretch-point')]: { context: '点 $(-7,6)$ 在 $y=f(x)$ 的图像上。', prompt: '求 $y=f(4x)$ 图像上的对应点。' },
  [bank('horizontal-stretch-fractional-input-factor')]: { context: '点 $(3,-4)$ 在 $y=f(x)$ 的图像上。', prompt: tex`求 $y=f\left(\frac{2}{3}x\right)$ 图像上的对应点。` },
  [bank('choose-reflected-translated-height')]: { context: '$y=f(x)$ 的图像经过 $(2,5)$。', prompt: '在 $y=-3f(x)+2$ 图像上，对应点的纵坐标是多少？' },
  [bank('choose-combined-input-equation')]: { context: '$y=f(x)$ 的图像经过 $(3,1)$。考虑图像 $y=f(2(x-1))$。', prompt: '哪个方程可以求出对应点的横坐标 $x$？' },
  [bank('combined-point-map')]: { context: '$y=f(x)$ 的图像经过点 $(6,-4)$。', prompt: '求 $y=-2f(-3(x+2))-1$ 图像上的对应点。' },
  'p1-learn-2-matching-output': { prompt: '有序数对 $(1,2),(2,k),(2,5),(3,8)$ 属于同一个函数，求 $k$。' },
  'p1-learn-2-radical-start': { prompt: tex`求使 $\sqrt{3x-15}$ 为实数的最小实数 $x$。` },
  'p1-learn-2-range-turn': { prompt: tex`求 $f(x)=(x+2)^2-7$ 在 $-3\leq x\leq 1$ 上的最小值。` },
  'p1-learn-2-one-to-one-end': { prompt: tex`若 $f(x)=6-(x+5)^2$ 在 $x\leq b$ 上是一一函数，求 $b$ 的最大值。` },
  'p1-learn-2-inverse-value': { prompt: '对所有实数 $x$，已知 $g(x)=7-2x$，求 $g^{-1}(13)$。' },
  'p1-learn-2-inverse-right': { prompt: tex`已知 $g(x)=(x+4)^2-2$，$x\geq-4$，求 $g^{-1}(7)$。` },
  'p1-learn-2-reflect-point': { prompt: '已知 $f(-6)=-2$，求 $y=-f(x)$ 图像上的对应点。' },
  'p1-learn-2-new-height': { prompt: tex`已知 $f(3)=-8$，求 $y=-\frac{1}{2}f(x)-6$ 在 $x=3$ 处的 $y$ 值。` },
}
