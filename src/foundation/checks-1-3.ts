import type { FoundationCheck } from './types.ts'

const tex = String.raw

export const checks1to3: readonly FoundationCheck[] = [
  {
    chapter: 1,
    title: ['Completing the square', '配方法中的补偿'],
    questions: [
      {
        id: 'p1-foundation-1-check-compensation',
        number: 21,
        skill: ['Recognise the compensation for a completed square', '辨认配方所需的补偿'],
        prompt: tex`Which expression is equal to $x^2+12x+10$ for all real $x$?`,
        answer: {
          type: 'choice',
          options: [
            tex`$(x+6)^2+10$`,
            tex`$(x+6)^2+46$`,
            tex`$(x+6)^2-26$`,
            tex`$(x-6)^2-26$`,
          ],
          correct: 2,
        },
        marks: 1,
        seconds: 35,
        solution: [
          tex`The square $(x+6)^2$ contains the constant $36$. Subtract $36$ and keep the original constant $10$. Then $x^2+12x+10=(x+6)^2-36+10=(x+6)^2-26$.`,
          tex`平方项 $(x+6)^2$ 含有常数 $36$。减去补入的 $36$，再保留原常数 $10$，得到 $x^2+12x+10=(x+6)^2-36+10=(x+6)^2-26$。`,
        ],
        retry: [
          tex`Expand the square in your choice and compare both the coefficient of $x$ and the constant with the original expression.`,
          tex`展开你所选的平方项，再分别比较一次项系数和常数项。`,
        ],
        optionRetry: [
          [
            tex`The square already contributes $36$. Keeping $+10$ outside without compensating gives a constant of $46$.`,
            tex`平方项已经贡献了 $36$。若括号外只保留 $+10$，展开后的常数会变成 $46$。`,
          ],
          [
            tex`Adding another $36$ outside increases the constant again. The $36$ created by the square must be subtracted.`,
            tex`在括号外再加 $36$ 会使常数进一步增大。平方项产生的 $36$ 需要减去。`,
          ],
          null,
          [
            tex`The constant is right, but $(x-6)^2$ has the linear term $-12x$. The original linear term is $+12x$.`,
            tex`常数项对了，但 $(x-6)^2$ 的一次项是 $-12x$，原式的一次项是 $+12x$。`,
          ],
        ],
      },
      {
        id: 'p1-foundation-1-check-scale-compensation',
        number: 22,
        skill: ['Apply the leading coefficient to the compensation', '补偿项也乘以首项系数'],
        prompt: tex`Which expression is equal to $4\bigl[(x-3)^2-9\bigr]$?`,
        answer: {
          type: 'choice',
          options: [
            tex`$4(x-3)^2-9$`,
            tex`$4(x-3)^2+36$`,
            tex`$(x-3)^2-36$`,
            tex`$4(x-3)^2-36$`,
          ],
          correct: 3,
        },
        marks: 1,
        seconds: 30,
        solution: [
          tex`Multiply both terms inside the brackets by $4$. This gives $4(x-3)^2+4(-9)=4(x-3)^2-36$.`,
          tex`括号内两项都乘以 $4$，得到 $4(x-3)^2+4(-9)=4(x-3)^2-36$。`,
        ],
        retry: [
          tex`Distribute the $4$ to both terms inside the brackets.`,
          tex`用分配律，把括号外的 $4$ 分别乘到括号内的两项上。`,
        ],
        optionRetry: [
          [
            tex`The $4$ multiplies the compensation term $-9$ as well as the square.`,
            tex`括号外的 $4$ 也要乘到补偿项 $-9$ 上。`,
          ],
          [
            tex`The magnitude $36$ is right. Check the sign of the product $4(-9)$.`,
            tex`绝对值 $36$ 对了。请再检查 $4(-9)$ 的符号。`,
          ],
          [
            tex`The compensation is scaled correctly. The square must also keep its multiplier $4$.`,
            tex`补偿项乘对了，平方项前也要保留乘数 $4$。`,
          ],
          null,
        ],
      },
      {
        id: 'p1-foundation-1-check-find-outside-constant',
        number: 23,
        skill: ['Find the outside constant independently', '独立求出平方项外的常数'],
        context: tex`$5x^2+40x+13=5(x+4)^2+q$ for all real $x$.`,
        prompt: tex`Find $q$.`,
        answer: { type: 'number', expected: -67 },
        marks: 1,
        seconds: 45,
        solution: [
          tex`The constant term of $5(x+4)^2$ is $5(4^2)=80$. Comparing constant terms gives $80+q=13$, so $q=-67$.`,
          tex`$5(x+4)^2$ 的常数项是 $5(4^2)=80$。比较等式两边的常数项，得 $80+q=13$，所以 $q=-67$。`,
        ],
        retry: [
          tex`Find the constant of the whole term $5(x+4)^2$ before comparing it with $13$.`,
          tex`先求整个 $5(x+4)^2$ 的常数项，再和 $13$ 比较。`,
        ],
      },
    ],
  },
  {
    chapter: 2,
    title: ['Translations of a function graph', '函数图像的平移'],
    questions: [
      {
        id: 'p1-foundation-2-check-translation-rule',
        number: 18,
        skill: ['Match a translation vector to a function rule', '由平移向量识别函数式'],
        context: tex`The graph of $y=f(x)$ is translated by the vector $\begin{pmatrix}3\\-5\end{pmatrix}$.`,
        prompt: tex`Which rule represents this translation for every function $f$?`,
        answer: {
          type: 'choice',
          options: [
            tex`$y=f(x+3)-5$`,
            tex`$y=f(x-3)-5$`,
            tex`$y=f(x-3)+5$`,
            tex`$y=f(x+5)+3$`,
          ],
          correct: 1,
        },
        marks: 1,
        seconds: 40,
        solution: [
          tex`The vector moves each point $3$ right and $5$ down. At a new position $x$, the old input was $x-3$. The new output is therefore $f(x-3)-5$.`,
          tex`平移向量使每个点向右移 $3$、向下移 $5$。新横坐标为 $x$ 时，原输入是 $x-3$，所以新输出是 $f(x-3)-5$。`,
        ],
        retry: [
          'Read the horizontal and vertical components in order. Recover the old input before adjusting the output.',
          '按顺序读出水平和竖直分量。先从新横坐标找回原输入，再调整函数值。',
        ],
        optionRetry: [
          [
            tex`The move down is correct. A shift right means the old input is smaller than the new $x$, so check the sign inside $f$.`,
            tex`向下平移的方向对了。图像右移后，原输入比新横坐标 $x$ 小，请检查函数内的符号。`,
          ],
          null,
          [
            tex`The horizontal shift in $f(x-3)$ is right. A vertical component of $-5$ lowers the output by $5$.`,
            tex`水平平移部分 $f(x-3)$ 对了。竖直分量为 $-5$，函数值应降低 $5$。`,
          ],
          [
            'The top entry controls the horizontal move. The bottom entry controls the change in output. Check which number you used in each place.',
            '向量上方的数控制水平平移，下方的数控制函数值变化。请检查是否用反了。',
          ],
        ],
      },
      {
        id: 'p1-foundation-2-check-track-old-input',
        number: 19,
        skill: ['Identify the old input for a translated point', '确定平移后的点对应的原输入'],
        context: tex`The graph of $y=f(x)$ contains $P(-2,6)$. Its corresponding point on $y=f(x+5)$ has $x$-coordinate $u$.`,
        prompt: tex`Which equation in $u$ preserves the original input at $P$?`,
        answer: {
          type: 'choice',
          options: [
            tex`$u+5=-2$`,
            tex`$u-5=-2$`,
            tex`$u+5=6$`,
            tex`$u=-2$`,
          ],
          correct: 0,
        },
        marks: 1,
        seconds: 35,
        solution: [
          tex`The original input at $P$ was $-2$. At the new position $u$, the input to $f$ is $u+5$, so $u+5=-2$.`,
          tex`点 $P$ 的原输入是 $-2$。在新横坐标 $u$ 处，传给 $f$ 的输入变为 $u+5$，所以 $u+5=-2$。`,
        ],
        retry: [
          tex`Read the argument of $f$ at the new point, then match it to the old $x$-coordinate.`,
          tex`写出新点处传入 $f$ 的式子，并把它与原来的横坐标相等。`,
        ],
        optionRetry: [
          null,
          [
            tex`The new rule contains $x+5$. Substitute $u$ for $x$ before deciding where the point moves.`,
            tex`新函数式里是 $x+5$。请先用 $u$ 替换 $x$，再判断点的移动方向。`,
          ],
          [
            tex`$6$ is the old output. Match the argument to the input, which is the horizontal coordinate of $P$.`,
            tex`$6$ 是原来的输出值。函数的自变量应与点 $P$ 的横坐标相对应。`,
          ],
          [
            tex`Keeping $u=-2$ would feed $-2+5$ into $f$. Preserve the old argument $-2$ instead.`,
            tex`若仍令 $u=-2$，传入 $f$ 的就成了 $-2+5$。题目要求保留原输入 $-2$。`,
          ],
        ],
      },
      {
        id: 'p1-foundation-2-check-translated-point',
        number: 20,
        skill: ['Find the image of a point under a translation', '独立求平移后对应点的坐标'],
        context: tex`The graph of $y=f(x)$ contains the point $(3,-2)$.`,
        prompt: tex`Find the corresponding point on the graph of $y=f(x+7)-4$.`,
        answer: { type: 'point', expected: [-4, -6] },
        marks: 2,
        seconds: 50,
        solution: [
          tex`To keep the old input $3$, the new coordinate satisfies $x+7=3$, so $x=-4$. The output is $f(3)-4=-2-4=-6$. The corresponding point is $(-4,-6)$.`,
          tex`要保留原输入 $3$，新横坐标应满足 $x+7=3$，所以 $x=-4$。新的函数值是 $f(3)-4=-2-4=-6$。对应点为 $(-4,-6)$。`,
        ],
        retry: [
          tex`Handle the horizontal move and the vertical move separately. The old input is $3$ and the old output is $-2$.`,
          tex`分别处理水平和竖直平移。原输入是 $3$，原函数值是 $-2$。`,
        ],
        componentRetry: [
          [tex`Equate the new argument $x+7$ to the old input $3$.`, tex`令新的自变量式 $x+7$ 等于原输入 $3$。`],
          [tex`Subtract $4$ from the old output $-2$.`, tex`把原函数值 $-2$ 再减去 $4$。`],
        ],
      },
    ],
  },
  {
    chapter: 3,
    title: ['Gradients and line equations', '斜率与直线方程'],
    questions: [
      {
        id: 'p1-foundation-3-check-gradient-setup',
        number: 18,
        skill: ['Select a consistent gradient calculation', '识别坐标相减顺序一致的斜率算式'],
        context: tex`The points $A(2,-4)$ and $B(8,5)$ lie on a straight line.`,
        prompt: 'Which calculation gives the gradient of the line?',
        answer: {
          type: 'choice',
          options: [
            tex`$\dfrac{8-2}{5-(-4)}$`,
            tex`$\dfrac{5-(-4)}{8-2}$`,
            tex`$\dfrac{5-(-4)}{2-8}$`,
            tex`$\dfrac{5-4}{8-2}$`,
          ],
          correct: 1,
        },
        marks: 1,
        seconds: 35,
        solution: [
          tex`Use change in $y$ over change in $x$. Subtract the coordinates of $A$ from those of $B$ in both places: $m=\dfrac{5-(-4)}{8-2}=\dfrac{9}{6}=\dfrac32$.`,
          tex`斜率等于纵坐标变化量除以横坐标变化量。分子、分母都按点 $B$ 减点 $A$ 的顺序计算，得 $m=\dfrac{5-(-4)}{8-2}=\dfrac{9}{6}=\dfrac32$。`,
        ],
        retry: [
          'Use change in height divided by change in horizontal position. Take the points in the same order for both differences.',
          '用高度变化量除以水平位置变化量。分子与分母必须按相同的点的顺序相减。',
        ],
        optionRetry: [
          [
            tex`The changes are both correct, but the $y$-change belongs in the numerator.`,
            tex`两个变化量都对了，但纵坐标变化量应放在分子上。`,
          ],
          null,
          [
            tex`The $y$-coordinates are subtracted as $B-A$. Use the same order for the $x$-coordinates.`,
            tex`纵坐标按点 $B$ 减点 $A$ 的顺序相减，横坐标也应使用相同顺序。`,
          ],
          [
            tex`The $y$-coordinate of $A$ is $-4$. Keep the parentheses when subtracting it.`,
            tex`点 $A$ 的纵坐标是 $-4$。相减时请保留负数外的括号。`,
          ],
        ],
      },
      {
        id: 'p1-foundation-3-check-perpendicular-gradient',
        number: 19,
        skill: ['Identify a negative reciprocal gradient', '辨认垂线斜率的负倒数'],
        context: tex`A straight line has gradient $-\dfrac{5}{2}$.`,
        prompt: 'What is the gradient of a perpendicular line?',
        answer: {
          type: 'choice',
          options: [
            tex`$\dfrac{2}{5}$`,
            tex`$\dfrac{5}{2}$`,
            tex`$-\dfrac{2}{5}$`,
            tex`$-\dfrac{5}{2}$`,
          ],
          correct: 0,
        },
        marks: 1,
        seconds: 30,
        solution: [
          tex`The product of the perpendicular gradients is $-1$. Therefore the other gradient is $\dfrac{-1}{-\frac{5}{2}}=\dfrac{2}{5}$.`,
          tex`两条垂直直线的斜率乘积为 $-1$，所以另一条直线的斜率是 $\dfrac{-1}{-\frac{5}{2}}=\dfrac{2}{5}$。`,
        ],
        retry: [
          tex`Check whether the two gradients multiply to $-1$.`,
          tex`检查两个斜率的乘积是否等于 $-1$。`,
        ],
        optionRetry: [
          null,
          [
            'The sign changed correctly. Now take the reciprocal as well.',
            '符号改对了。分子和分母还需要互换。',
          ],
          [
            tex`Taking the reciprocal alone gives a product of $1$. The product for perpendicular gradients must be $-1$.`,
            tex`只取倒数时，两斜率的乘积是 $1$。垂直直线的斜率乘积应为 $-1$。`,
          ],
          [
            'Equal gradients give the same direction. Use the negative reciprocal for the perpendicular direction.',
            '相同的斜率表示方向相同。要得到垂直方向，应取原斜率的负倒数。',
          ],
        ],
      },
      {
        id: 'p1-foundation-3-check-line-through-point',
        number: 20,
        skill: ['Write a line equation from its gradient and a point', '独立由斜率和一点写直线方程'],
        prompt: tex`Find an equation of the straight line with gradient $\dfrac{3}{4}$ passing through $(-4,2)$.`,
        answer: { type: 'line', expected: 'y=3x/4+5' },
        marks: 2,
        seconds: 55,
        solution: [
          tex`Use the point $(-4,2)$ in point-gradient form: $y-2=\dfrac{3}{4}(x-(-4))=\dfrac{3}{4}(x+4)$. An equivalent equation is $y=\dfrac{3}{4}x+5$.`,
          tex`把点 $(-4,2)$ 代入点斜式，得 $y-2=\dfrac{3}{4}(x-(-4))=\dfrac{3}{4}(x+4)$。等价的方程为 $y=\dfrac{3}{4}x+5$。`,
        ],
        retry: [
          tex`Use $y-y_1=m(x-x_1)$ and note that $x_1=-4$. Check that your equation gives $y=2$ when $x=-4$.`,
          tex`用 $y-y_1=m(x-x_1)$，注意 $x_1=-4$。再将 $x=-4$ 代入方程，检查是否得到 $y=2$。`,
        ],
      },
    ],
  },
]
