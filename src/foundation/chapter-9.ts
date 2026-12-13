import type { FoundationChapter } from './types.ts'

const tex = String.raw

export const chapter9: FoundationChapter = {
  number: 9,
  title: ['Integration', '积分'],
  sections: [
    {
      id: 'antiderivatives-and-bounds',
      title: ['Antiderivatives and bounds', '原函数与积分上下限'],
      questions: [
        {
          id: 'p1-foundation-9-polynomial-antiderivative',
          number: 1,
          skill: ['Integrate a polynomial term by term', '逐项积分多项式'],
          prompt: tex`Find $\int (10x^4-9x^2+4)\,\mathrm dx$. Enter the expression before $+C$.`,
          answer: { type: 'expression', expected: '2x^5-3x^3+4x', allowConstantDifference: true },
          marks: 2,
          seconds: 55,
          solution: [
            tex`Raise each exponent by one and divide by the new exponent. The three terms give $2x^5$, $-3x^3$ and $4x$, so the integral is $2x^5-3x^3+4x+C$.`,
            tex`逐项把指数加一，再除以新指数。三项分别得到 $2x^5$、$-3x^3$ 和 $4x$，所以不定积分为 $2x^5-3x^3+4x+C$。`,
          ],
          retry: [
            tex`Keep the minus sign on the middle term. The derivative of $4x$ is $4$.`,
            tex`保留中间项的负号。$4x$ 的导数是 $4$。`,
          ],
        },
        {
          id: 'p1-foundation-9-negative-power-antiderivative',
          number: 2,
          skill: ['Integrate a negative integer power', '对负整数次幂积分'],
          context: tex`Use $x\ne0$.`,
          prompt: tex`Which expression equals $\int 8x^{-3}\,\mathrm dx$?`,
          answer: {
            type: 'choice',
            options: [tex`$-4x^{-2}+C$`, tex`$4x^{-2}+C$`, tex`$-4x^{-4}+C$`, tex`$-24x^{-4}+C$`],
            correct: 0,
          },
          optionRetry: [
            null,
            [tex`The new exponent is $-2$. Dividing $8$ by $-2$ gives a negative coefficient.`, tex`新指数是 $-2$。$8$ 除以 $-2$ 得负系数。`],
            [tex`Increase the exponent by $1$ when integrating. The exponent should be $-2$, not $-4$.`, tex`积分时指数加 $1$。新指数应为 $-2$，不是 $-4$。`],
            [tex`This is the derivative of $8x^{-3}$. For its antiderivative, increase the power and divide by the new exponent.`, tex`这是 $8x^{-3}$ 的导数。求原函数要把指数加 $1$，再除以新指数。`],
          ],
          marks: 1,
          seconds: 45,
          solution: [
            tex`The new exponent is $-3+1=-2$. Divide by $-2$ to get $-4x^{-2}+C$.`,
            tex`新指数为 $-3+1=-2$。系数除以 $-2$，得到 $-4x^{-2}+C$。`,
          ],
          retry: [
            tex`Add $1$ to $-3$, then divide the coefficient by the resulting exponent. Check its sign.`,
            tex`先把 $-3$ 加上 $1$，再用所得指数去除原系数。注意商的正负。`,
          ],
        },
        {
          id: 'p1-foundation-9-linear-power-antiderivative',
          number: 3,
          skill: ['Integrate a power of a linear expression', '对一次式的幂积分'],
          prompt: tex`Find $\int (3x-4)^4\,\mathrm dx$. Enter the expression before $+C$.`,
          answer: { type: 'expression', expected: '(3x-4)^5/15', allowConstantDifference: true },
          marks: 2,
          seconds: 60,
          solution: [
            tex`Raising the power gives $(3x-4)^5$. Differentiating it would give $5(3x-4)^4\cdot3$. Divide by $5\cdot3$ to get $\dfrac{(3x-4)^5}{15}+C$.`,
            tex`把指数加一得到 $(3x-4)^5$。它求导会产生 $5(3x-4)^4\cdot3$，所以要除以 $5\cdot3$，得到 $\dfrac{(3x-4)^5}{15}+C$。`,
          ],
          retry: [
            tex`Differentiate your expression. The inner derivative of $3x-4$ contributes an extra factor of $3$.`,
            tex`对你写的式子求导检查。内层 $3x-4$ 的导数还会带来一个因数 $3$。`,
          ],
        },
        {
          id: 'p1-foundation-9-fractional-power-coefficient',
          number: 4,
          skill: ['Find the coefficient after integrating a fractional power', '确定分数次幂积分后的系数'],
          context: tex`For $x>0$, $\int 15x^{\frac{3}{2}}\,\mathrm dx=kx^{\frac{5}{2}}+C$.`,
          prompt: tex`Find $k$.`,
          answer: {
            type: 'choice',
            options: [tex`$10$`, tex`$\dfrac{75}2$`, tex`$6$`, tex`$\dfrac{45}2$`],
            correct: 2,
          },
          optionRetry: [
            [tex`Dividing by $\dfrac{3}{2}$ uses the original exponent. Divide by the exponent after adding $1$.`, tex`除以 $\dfrac{3}{2}$ 用的是原指数。应先把指数加 $1$，再除以新指数。`],
            [tex`You used the new exponent $\dfrac{5}{2}$. Divide the original coefficient by it instead of multiplying.`, tex`你用对了新指数 $\dfrac{5}{2}$。应把原系数除以它。`],
            null,
            [tex`This multiplies $15$ by the original exponent. To integrate, divide by the new exponent in the antiderivative.`, tex`这个数是 $15$ 乘以原指数。积分要用原系数除以原函数中的新指数。`],
          ],
          marks: 1,
          seconds: 45,
          solution: [
            tex`Divide the original coefficient by the new exponent. Hence $k=15\div\dfrac{5}{2}=6$.`,
            tex`用原系数除以新指数，得到 $k=15\div\dfrac{5}{2}=6$。`,
          ],
          retry: [
            tex`Use the new exponent $\dfrac{5}{2}$. Dividing by $\dfrac{5}{2}$ is multiplying by its reciprocal.`,
            tex`用新指数 $\dfrac{5}{2}$ 计算。除以 $\dfrac{5}{2}$ 等于乘它的倒数。`,
          ],
        },
        {
          id: 'p1-foundation-9-integration-constant',
          number: 5,
          skill: ['Use a point to find the constant of integration', '代入曲线上一点求积分常数'],
          context: tex`A curve has equation $y=2x^3-4x+C$ and passes through $(-2,3)$.`,
          prompt: tex`Find $C$.`,
          answer: {
            type: 'choice',
            options: [tex`$-5$`, tex`$19$`, tex`$27$`, tex`$11$`],
            correct: 3,
          },
          optionRetry: [
            [tex`After substitution the equation reads $3=-8+C$. To isolate $C$, add $8$ to both sides.`, tex`代入得 $3=-8+C$。要求 $C$，要在等号两边加 $8$。`],
            [tex`Substitute $x=-2$ into both the cubic term and the linear term. The linear term contributes $8$.`, tex`把 $x=-2$ 代入三次项和一次项。一次项的值是 $8$。`],
            [tex`Recheck the sign of $-4(-2)$. The product of the two negatives is positive.`, tex`重新检查 $-4(-2)$ 的符号。两个负数相乘为正数。`],
            null,
          ],
          marks: 1,
          seconds: 45,
          solution: [
            tex`Substitute the point: $3=2(-2)^3-4(-2)+C$. This gives $3=-8+C$, so $C=11$.`,
            tex`代入该点，$3=2(-2)^3-4(-2)+C$。化简为 $3=-8+C$，所以 $C=11$。`,
          ],
          retry: [
            tex`Use $x=-2$ and $y=3$. Check the sign of both $(-2)^3$ and $-4(-2)$.`,
            tex`代入 $x=-2$ 和 $y=3$。分别检查 $(-2)^3$ 和 $-4(-2)$ 的符号。`,
          ],
        },
        {
          id: 'p1-foundation-9-substitute-bounds',
          number: 6,
          skill: ['Evaluate a definite integral from its antiderivative', '代入上下限求定积分'],
          context: tex`An antiderivative of $f(x)$ is $F(x)=x^3-2x$.`,
          prompt: tex`Evaluate $\int_{-2}^{1}f(x)\,\mathrm dx$.`,
          answer: {
            type: 'choice',
            options: [tex`$-3$`, tex`$3$`, tex`$-5$`, tex`$-1$`],
            correct: 1,
          },
          optionRetry: [
            ["Subtract the lower-bound value from the upper-bound value. Check the order of your subtraction.", "用上限处的原函数值减去下限处的原函数值。检查相减的顺序。"],
            null,
            [tex`The lower-bound value is $-4$. Subtracting it is different from adding it.`, tex`下限处的原函数值是 $-4$。减去它与加上它不同。`],
            ["This is the upper-bound value alone. The definite integral also uses the value at the lower bound.", "这只是上限处的原函数值。定积分还要用到下限处的原函数值。"],
          ],
          marks: 1,
          seconds: 55,
          solution: [
            tex`$F(1)=1-2=-1$ and $F(-2)=-8+4=-4$. Thus $[F(x)]_{-2}^{1}=(-1)-(-4)=3$.`,
            tex`$F(1)=1-2=-1$，$F(-2)=-8+4=-4$。所求积分为 $[F(x)]_{-2}^{1}=(-1)-(-4)=3$。`,
          ],
          retry: [
            tex`Evaluate $F$ at both bounds. Subtract the entire value $F(-2)$ from $F(1)$.`,
            tex`分别代入上下限，再用 $F(1)$ 减去整个 $F(-2)$。`,
          ],
        },
      ],
    },
    {
      id: 'area',
      title: ['Area from an axis and between curves', '曲线与轴之间及两曲线之间的面积'],
      questions: [
        {
          id: 'p1-foundation-9-area-below-axis',
          number: 7,
          skill: ['Turn a negative signed integral into an area', '由负的定积分求几何面积'],
          context: tex`The curve $y=x^2-9$ is below the $x$-axis for $0\le x\le2$. The signed integral over this interval is $-\dfrac{46}{3}$.`,
          prompt: tex`Find the area between the curve and the $x$-axis over this interval.`,
          answer: {
            type: 'choice',
            options: [tex`$-\dfrac{46}{3}$`, tex`$46$`, tex`$\dfrac{46}{3}$`, tex`$\dfrac{23}{3}$`],
            correct: 2,
          },
          optionRetry: [
            ["The given value is a signed integral. Geometric area below the axis is the positive magnitude of that value.", "给出的是带符号的积分值。横轴下方的几何面积等于它的绝对值。"],
            [tex`Changing the sign leaves the magnitude of the fraction unchanged. Keep the denominator $3$.`, tex`变号不改变分数的大小。保留分母 $3$。`],
            null,
            ["The integral already covers the full interval. There is no need to halve it.", tex`这个积分已覆盖整个区间，无需再除以 $2$。`],
          ],
          marks: 1,
          seconds: 40,
          solution: [
            tex`Every strip lies below the axis, so its height is $0-(x^2-9)$. The area is $-\left(-\frac{46}{3}\right)=\dfrac{46}{3}$ square units.`,
            tex`每个竖条都在轴下方，高度为 $0-(x^2-9)$。因此面积为 $-\left(-\frac{46}{3}\right)=\dfrac{46}{3}$ 平方单位。`,
          ],
          retry: [
            'The signed integral is negative below the axis. Check what sign a geometric area must have.',
            '轴下方的定积分是负数。检查几何面积应取什么符号。',
          ],
        },
        {
          id: 'p1-foundation-9-area-across-axis',
          number: 8,
          followUpId: 'p1-foundation-9-area-positive-then-negative',
          skill: ['Split an area at a crossing of the axis', '在穿过横轴处拆分面积'],
          context: tex`The curve $y=x^2-4$ crosses the $x$-axis at $x=2$ on $0\le x\le3$.`,
          prompt: tex`Find the exact total area between the curve and the $x$-axis for $0\le x\le3$.`,
          answer: { type: 'exact', expected: '23/3' },
          marks: 2,
          seconds: 75,
          solution: [
            tex`Split at $x=2$. Use upper minus lower on each interval.
$\displaystyle A_1=\int_0^2(4-x^2)\,\mathrm dx=\left[4x-\frac{x^3}{3}\right]_0^2=\frac{16}{3}.$
$\displaystyle A_2=\int_2^3(x^2-4)\,\mathrm dx=\left[\frac{x^3}{3}-4x\right]_2^3=\frac{7}{3}.$
Thus $A=A_1+A_2=\dfrac{23}{3}$ square units.`,
            tex`在 $x=2$ 处分段。每段都用上方函数减下方函数。
$\displaystyle A_1=\int_0^2(4-x^2)\,\mathrm dx=\left[4x-\frac{x^3}{3}\right]_0^2=\frac{16}{3}.$
$\displaystyle A_2=\int_2^3(x^2-4)\,\mathrm dx=\left[\frac{x^3}{3}-4x\right]_2^3=\frac{7}{3}.$
总面积为 $A=A_1+A_2=\dfrac{23}{3}$ 平方单位。`,
          ],
          retry: [
            tex`Use a separate integral on each side of $x=2$. Compute the height of each strip as upper minus lower.`,
            tex`在 $x=2$ 两侧分别积分。每段竖条的高度都用上方函数减下方函数来求。`,
          ],
        },
        {
          id: 'p1-foundation-9-area-between-curves',
          number: 9,
          skill: ["Set up an area integral using upper minus lower", "用上方函数减下方函数列面积积分式"],
          context: tex`The line $y=2x+3$ is above $y=x^2+1$ on $0\le x\le2$.`,
          prompt: "Which integral gives the area between the graphs?",
          answer: {
            type: 'choice',
            options: [
              tex`$\displaystyle\int_0^2\big((x^2+1)-(2x+3)\big)\,\mathrm dx$`,
              tex`$\displaystyle\int_0^2\big((2x+3)-x^2+1\big)\,\mathrm dx$`,
              tex`$\displaystyle\int_0^2(2x+3)\,\mathrm dx$`,
              tex`$\displaystyle\int_0^2\big((2x+3)-(x^2+1)\big)\,\mathrm dx$`,
            ],
            correct: 3,
          },
          optionRetry: [
            ["The order is upper curve minus lower curve. The line is the upper curve on this interval.", "应当用上方曲线减下方曲线。在这个区间内，直线在上方。"],
            [tex`Subtract the entire lower expression. Its constant $+1$ also changes sign when the parentheses are removed.`, tex`要减去整个下方函数。去括号时，它的常数项 $+1$ 也要变号。`],
            [tex`This uses the $x$-axis as the lower boundary. The lower boundary in the question is the parabola.`, "这个式子用横轴作下边界。题目的下边界是抛物线。"],
            null,
          ],
          marks: 1,
          seconds: 75,
          solution: [
            tex`The strip height is $(2x+3)-(x^2+1)=-x^2+2x+2$. So $A=\int_0^2(-x^2+2x+2)\,\mathrm dx$. The antiderivative is $-\dfrac{x^3}{3}+x^2+2x$. At the bounds the difference is $-\dfrac{8}{3}+4+4=\dfrac{16}{3}$ square units.`,
            tex`竖条高度为 $(2x+3)-(x^2+1)=-x^2+2x+2$。所以 $A=\int_0^2(-x^2+2x+2)\,\mathrm dx$。原函数为 $-\dfrac{x^3}{3}+x^2+2x$，代入上下限相减得 $-\dfrac{8}{3}+4+4=\dfrac{16}{3}$ 平方单位。`,
          ],
          retry: [
            tex`The line is the upper graph. Keep the whole expression $x^2+1$ in brackets when subtracting.`,
            tex`直线在上方。相减时用括号保留整个下方函数 $x^2+1$。`,
          ],
        },
        {
          id: 'p1-foundation-9-area-positive-then-negative',
          number: 21,
          skill: ['Find the total area when a curve crosses from above to below the axis', '求曲线由轴上方穿到轴下方时的总面积'],
          context: tex`The curve $y=1-x^2$ meets the $x$-axis at $x=1$ on $0\le x\le2$.`,
          prompt: tex`Find the exact total area between the curve and the $x$-axis for $0\le x\le2$.`,
          answer: { type: 'exact', expected: '2' },
          marks: 2,
          seconds: 75,
          solution: [
            tex`The graph is above the $x$-axis before $x=1$ and below it after $x=1$.
$A_1=\displaystyle\int_0^1(1-x^2)\,\mathrm{d}x=\left[x-\frac{x^3}{3}\right]_0^1=\frac{2}{3}$.
$A_2=\displaystyle\int_1^2(x^2-1)\,\mathrm{d}x=\left[\frac{x^3}{3}-x\right]_1^2=\frac{4}{3}$.
The total area is $A_1+A_2=2$ square units.`,
            tex`在 $x=1$ 左侧，曲线在横轴上方。在 $x=1$ 右侧，曲线在横轴下方。
$A_1=\displaystyle\int_0^1(1-x^2)\,\mathrm{d}x=\left[x-\frac{x^3}{3}\right]_0^1=\frac{2}{3}$。
$A_2=\displaystyle\int_1^2(x^2-1)\,\mathrm{d}x=\left[\frac{x^3}{3}-x\right]_1^2=\frac{4}{3}$。
总面积为 $A_1+A_2=2$ 平方单位。`,
          ],
          retry: [
            tex`Use two integrals. At $x=0$ the curve is above the axis, and at $x=2$ it is below. Use upper minus lower for each strip.`,
            tex`分成两段积分。$x=0$ 时曲线在横轴上方，$x=2$ 时曲线在横轴下方。每段用上方函数减下方函数。`,
          ],
        },
      ],
    },
    {
      id: 'simple-improper-integrals',
      title: ['Simple improper integrals', '简单反常积分'],
      questions: [
        {
          id: 'p1-foundation-9-improper-upper-bound-setup',
          number: 19,
          skill: ["Replace an infinite upper bound by a limit", "用极限替换无穷的积分上限"],
          context: tex`The integral is $\displaystyle\int_3^\infty x^{-2}\,\mathrm dx$.`,
          prompt: "Which limit defines the integral?",
          answer: {
            type: 'choice',
            options: [
              tex`$\displaystyle\lim_{b\to\infty}\int_b^3 x^{-2}\,\mathrm dx$`,
              tex`$\displaystyle\lim_{b\to3^+}\int_3^b x^{-2}\,\mathrm dx$`,
              tex`$\displaystyle\lim_{b\to\infty}\int_3^b x^{-2}\,\mathrm dx$`,
              tex`$\displaystyle\lim_{b\to\infty}\int_b^\infty x^{-2}\,\mathrm dx$`,
            ],
            correct: 2,
          },
          optionRetry: [
            [tex`Keep $3$ as the lower bound. Reversing the bounds changes the sign.`, tex`保留 $3$ 作为下限。交换上下限会改变积分的符号。`],
            ["The upper endpoint extends arbitrarily far. The finite upper bound should approach infinity.", "上端点不断向远处延伸，有限上限应趋于无穷。"],
            null,
            [tex`This keeps only the tail beyond $b$. Start at the original lower bound $3$ and extend the upper bound.`, tex`这个式子只保留 $b$ 之后的一段。应从原下限 $3$ 开始，延伸上限。`],
          ],
          marks: 1,
          seconds: 35,
          solution: [tex`Take a finite upper bound $b>3$, keep $3$ fixed, and let $b\to\infty$.`, tex`先取有限上限 $b>3$，下限固定为 $3$，再令 $b\to\infty$。`],
          retry: ["Replace only the infinite upper endpoint by a variable finite bound.", "只把无穷上限换成一个变化的有限上限。"],
        },
        {
          id: 'p1-foundation-9-finite-improper-bound',
          number: 10,
          skill: ["Choose the limit at a finite improper endpoint", "选出有限端点的反常积分极限"],
          context: tex`For $x>0$, an antiderivative of $x^{-\frac{2}{3}}$ is $3x^{\frac{1}{3}}$.`,
          prompt: tex`Which limit evaluates $\displaystyle\int_0^8 x^{-\frac{2}{3}}\,\mathrm dx$?`,
          answer: {
            type: 'choice',
            options: [
              tex`$\displaystyle\lim_{a\to0^+}(3a^{\frac{1}{3}}-6)$`,
              tex`$\displaystyle\lim_{a\to0^+}(6-3a^{\frac{1}{3}})$`,
              tex`$\displaystyle\lim_{a\to0^+}(6-3a^{-\frac{2}{3}})$`,
              tex`$\displaystyle\lim_{a\to0^+}(24-3a^{\frac{1}{3}})$`,
            ],
            correct: 1,
          },
          optionRetry: [
            [tex`Subtract the antiderivative at $a$ from the antiderivative at $8$.`, tex`用原函数在 $8$ 处的值减去它在 $a$ 处的值。`],
            null,
            [tex`Substitute both bounds into the antiderivative. You used the integrand instead at $a$.`, tex`两个上下限都要代入原函数。你在 $a$ 处用了被积函数。`],
            [tex`The upper-bound term is $3(8^{\frac{1}{3}})$. Take the cube root before multiplying by $3$.`, tex`上限项是 $3(8^{\frac{1}{3}})$。先求立方根，再乘以 $3$。`],
          ],
          marks: 1,
          seconds: 65,
          solution: [
            tex`First use a lower bound $a>0$. Then $\int_a^8 x^{-\frac{2}{3}}\,\mathrm dx=6-3a^{\frac{1}{3}}$. As $a\to0^+$, $3a^{\frac{1}{3}}\to0$, so the integral equals $6$.`,
            tex`先用 $a>0$ 作为下限，得 $\int_a^8 x^{-\frac{2}{3}}\,\mathrm dx=6-3a^{\frac{1}{3}}$。当 $a\to0^+$ 时，$3a^{\frac{1}{3}}\to0$，故积分为 $6$。`,
          ],
          retry: [
            tex`Substitute $8$ and a positive lower bound $a$ into the given antiderivative. Then let $a$ approach zero from above.`,
            tex`把 $8$ 和正下限 $a$ 代入已知原函数，再令 $a$ 从正侧趋于零。`,
          ],
        },
        {
          id: 'p1-foundation-9-infinite-upper-bound',
          number: 11,
          skill: ['Evaluate an improper integral with an infinite upper bound', '求上限为无穷大的反常积分'],
          context: tex`An antiderivative of $12x^{-3}$ for $x>0$ is $-\dfrac{6}{x^2}$.`,
          prompt: tex`Evaluate $\int_2^\infty 12x^{-3}\,\mathrm dx$.`,
          answer: { type: 'exact', expected: '3/2' },
          marks: 2,
          seconds: 65,
          solution: [
            tex`Use a finite upper bound $b$. The integral from $2$ to $b$ is $-\dfrac{6}{b^2}-\left(-\frac{6}{4}\right)$. As $b\to\infty$, the first term tends to zero, giving $\dfrac{3}{2}$.`,
            tex`先取有限上限 $b$。从 $2$ 到 $b$ 的积分为 $-\dfrac{6}{b^2}-\left(-\frac{6}{4}\right)$。当 $b\to\infty$ 时，第一项趋于零，故积分为 $\dfrac{3}{2}$。`,
          ],
          retry: [
            tex`The upper-bound term tends to zero. Check the sign when subtracting the antiderivative at $x=2$.`,
            tex`上限对应的项趋于零。减去 $x=2$ 时的原函数值时，检查两个负号。`,
          ],
        },
      ],
    },
    {
      id: 'volumes-of-revolution',
      title: ['Volumes of revolution', '旋转体体积'],
      questions: [
        {
          id: 'p1-foundation-9-outer-radius-below-axis',
          number: 20,
          skill: ["Choose the outer radius when the whole slice is below the axis", "选出轴下切片的外半径"],
          context: tex`At fixed $x\ge0$, a vertical slice runs from $y=-x-4$ to $y=-1$. It is rotated about the $x$-axis.`,
          prompt: "What is the outer radius?",
          answer: {
            type: 'choice',
            options: [tex`$x+4$`, tex`$1$`, tex`$x+3$`, tex`$-x-4$`],
            correct: 0,
          },
          optionRetry: [
            null,
            [tex`A radius of $1$ reaches the nearer boundary. The outer radius reaches the farther boundary.`, tex`半径 $1$ 到达较近的边界。外半径要到达较远的边界。`],
            ["That is the slice thickness measured between the two boundaries. Measure the outer radius from the axis.", "这是两条边界之间的切片长度。外半径从旋转轴量起。"],
            [tex`A radius is a nonnegative distance. Take the distance between $y=-x-4$ and the axis.`, tex`半径是非负距离。求 $y=-x-4$ 到旋转轴的距离。`],
          ],
          marks: 1,
          seconds: 30,
          solution: [tex`The farther end is $y=-x-4$. Its distance from $y=0$ is $\lvert -x-4\rvert=x+4$ for $x\ge0$.`, tex`较远的端点在 $y=-x-4$。当 $x\ge0$ 时，它到 $y=0$ 的距离为 $\lvert -x-4\rvert=x+4$。`],
          retry: [tex`Compare the distances of both boundaries from $y=0$.`, tex`比较两个边界到 $y=0$ 的距离。`],
        },
        {
          id: 'p1-foundation-9-x-axis-disc-volume',
          number: 12,
          skill: ["Set up a disc volume about the x-axis", "列出绕横轴旋转所得圆盘的体积积分式"],
          context: tex`The region $0\le y\le2\sqrt{x}$, $1\le x\le3$, rotates about the $x$-axis.`,
          prompt: "Which integral gives the volume of revolution?",
          answer: {
            type: 'choice',
            options: [
              tex`$\displaystyle\pi\int_1^3 2\sqrt{x}\,\mathrm dx$`,
              tex`$\displaystyle\pi\int_1^3 2x\,\mathrm dx$`,
              tex`$\displaystyle\pi\int_1^3 4x\,\mathrm dx$`,
              tex`$\displaystyle\pi\int_0^3 4x\,\mathrm dx$`,
            ],
            correct: 2,
          },
          optionRetry: [
            [tex`The integrand is based on disc area. Square the radius $2\sqrt{x}$.`, tex`被积函数来自圆盘面积。要把半径 $2\sqrt{x}$ 平方。`],
            [tex`The square applies to both the $2$ and the $\sqrt{x}$.`, tex`平方要同时作用在 $2$ 和 $\sqrt{x}$ 上。`],
            null,
            [tex`The disc area is right. Use the stated horizontal bounds $1$ and $3$.`, tex`圆盘面积正确。使用题目给出的横坐标范围 $1$ 到 $3$。`],
          ],
          marks: 1,
          seconds: 70,
          solution: [
            tex`Each disc has radius $2\sqrt{x}$, so $A(x)=\pi(2\sqrt{x})^2=4\pi x$.
$\displaystyle V=\int_1^3 4\pi x\,\mathrm dx=\pi[2x^2]_1^3.$
$V=\pi(18-2)=16\pi$ cubic units.`,
            tex`每个圆盘的半径是 $2\sqrt{x}$，所以 $A(x)=\pi(2\sqrt{x})^2=4\pi x$。
$\displaystyle V=\int_1^3 4\pi x\,\mathrm dx=\pi[2x^2]_1^3.$
$V=\pi(18-2)=16\pi$ 立方单位。`,
          ],
          retry: [
            tex`Find the area of a disc before integrating. Square both the $2$ and the $\sqrt{x}$ in its radius.`,
            tex`积分前先求圆盘面积。半径中的 $2$ 和 $\sqrt{x}$ 都要平方。`,
          ],
        },
        {
          id: 'p1-foundation-9-slice-crosses-axis',
          number: 13,
          skill: ['Find the cross-sectional area when a slice crosses the axis', '求切片跨越旋转轴时的截面积'],
          context: tex`At a fixed $x$, a vertical slice runs from $y=-5$ to $y=2$ and rotates about the $x$-axis.`,
          prompt: 'Find the exact area of the cross-section.',
          answer: {
            type: 'choice',
            options: [tex`$21\pi$`, tex`$25\pi$`, tex`$49\pi$`, tex`$4\pi$`],
            correct: 1,
          },
          optionRetry: [
            ["The slice passes through the axis. It leaves no hole, so there is no inner disc to subtract.", "切片经过旋转轴，不会留下空隙，因此不减内圆面积。"],
            null,
            [tex`The entire height of the slice is $7$, but a radius is measured from the axis to the farthest part of the slice.`, tex`切片总高为 $7$，但半径是从旋转轴到切片最远处的距离。`],
            [tex`The upper end is $2$ units away. Check whether the lower end is farther from the axis.`, tex`上端距轴 $2$ 个单位。检查下端到轴的距离是否更远。`],
          ],
          marks: 1,
          seconds: 55,
          solution: [
            tex`The farthest point is $5$ units from the axis. The slice includes $y=0$, so the inner radius is zero. The cross-section is a disc of area $\pi(5^2-0^2)=25\pi$ square units.`,
            tex`最远的点离轴 $5$ 个单位。切片包含 $y=0$，内半径为零。因此截面是圆盘，面积为 $\pi(5^2-0^2)=25\pi$ 平方单位。`,
          ],
          retry: [
            tex`Measure each radius from the axis. Does the interval $[-5,2]$ leave a gap next to $y=0$?`,
            tex`半径是到旋转轴的距离。区间 $[-5,2]$ 在 $y=0$ 附近有没有留下空隙？`,
          ],
        },
        {
          id: 'p1-foundation-9-x-axis-washer-volume',
          number: 14,
          skill: ['Find a volume using washers about the x-axis', '用垫片法计算绕横轴的旋转体体积'],
          context: tex`The region $2\le y\le x+2$, $0\le x\le3$, rotates about the $x$-axis.`,
          prompt: 'Find the exact volume of revolution.',
          answer: { type: 'exact', expected: '27*pi' },
          marks: 3,
          seconds: 90,
          solution: [
            tex`The outer radius is $x+2$ and the inner radius is $2$.
$A(x)=\pi((x+2)^2-2^2)=\pi(x^2+4x).$
$\displaystyle V=\pi\int_0^3(x^2+4x)\,\mathrm dx.$
$\displaystyle V=\pi\left[\frac{x^3}{3}+2x^2\right]_0^3.$
$V=\pi(9+18)=27\pi$ cubic units.`,
            tex`外半径是 $x+2$，内半径是 $2$。
$A(x)=\pi((x+2)^2-2^2)=\pi(x^2+4x).$
$\displaystyle V=\pi\int_0^3(x^2+4x)\,\mathrm dx.$
$\displaystyle V=\pi\left[\frac{x^3}{3}+2x^2\right]_0^3.$
$V=\pi(9+18)=27\pi$ 立方单位。`,
          ],
          retry: [
            'Subtract the inner disc area from the outer disc area. Square each radius separately.',
            '用外圆面积减去内圆面积。先分别平方两个半径，再相减。',
          ],
        },
        {
          id: 'p1-foundation-9-y-axis-washer-volume',
          number: 15,
          skill: ['Find a volume using horizontal washers about the y-axis', '用水平垫片计算绕纵轴的旋转体体积'],
          context: tex`The region $1\le x\le y+1$, $1\le y\le3$, rotates about the $y$-axis.`,
          prompt: 'Find the exact volume of revolution.',
          answer: { type: 'exact', expected: '50*pi/3' },
          marks: 3,
          seconds: 90,
          solution: [
            tex`A horizontal slice at height $y$ has outer radius $y+1$ and inner radius $1$.
$A(y)=\pi((y+1)^2-1^2)=\pi(y^2+2y).$
$\displaystyle V=\pi\int_1^3(y^2+2y)\,\mathrm dy.$
$\displaystyle V=\pi\left[\frac{y^3}{3}+y^2\right]_1^3=\pi\left(18-\frac43\right).$
$V=\dfrac{50\pi}{3}$ cubic units.`,
            tex`在高度 $y$ 作水平切片，外半径是 $y+1$，内半径是 $1$。
$A(y)=\pi((y+1)^2-1^2)=\pi(y^2+2y).$
$\displaystyle V=\pi\int_1^3(y^2+2y)\,\mathrm dy.$
$\displaystyle V=\pi\left[\frac{y^3}{3}+y^2\right]_1^3=\pi\left(18-\frac43\right).$
$V=\dfrac{50\pi}{3}$ 立方单位。`,
          ],
          retry: [
            tex`Use a horizontal slice, so the radii are $x$-distances. Use $1$ and $3$ as the bounds for $y$.`,
            tex`用水平切片，所以半径是横向距离。积分变量是 $y$，上下限分别为 $1$ 和 $3$。`,
          ],
        },
      ],
    },
  ],
}
