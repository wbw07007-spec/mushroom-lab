import type { FoundationChapter } from './types.ts'

const tex = String.raw

export const p3Chapter8: FoundationChapter = {
  number: 8,
  title: ['Further integration', '进阶积分'],
  sections: [
    // P3 Knowledge Notes, PDF pages 43–44, section 8.4.
    {
      id: 'integration-by-substitution',
      title: ['Integration by substitution', '换元积分'],
      questions: [
        {
          id: 'p3-foundation-8-substitution-differential-factor',
          number: 5,
          skill: ['Keep the differential factor when changing variables', '换元时保留微分带来的系数'],
          context: tex`Use $u=2+x^3$ in $\displaystyle\int \dfrac{5x^2}{(2+x^3)^2}\,\mathrm{d}x$.`,
          prompt: tex`Which integral in $u$ results from the substitution?`,
          answer: {
            type: 'choice',
            options: [
              tex`$5\displaystyle\int u^{-2}\,\mathrm{d}u$`,
              tex`$\dfrac{5}{3}\displaystyle\int u^{-2}\,\mathrm{d}u$`,
              tex`$15\displaystyle\int u^{-2}\,\mathrm{d}u$`,
              tex`$\dfrac{5}{3}\displaystyle\int u^{2}\,\mathrm{d}u$`,
            ],
            correct: 1,
          },
          marks: 1,
          seconds: 45,
          solution: [
            tex`Since $u=2+x^3$, $\mathrm{d}u=3x^2\,\mathrm{d}x$, so $x^2\,\mathrm{d}x=\dfrac{1}{3}\,\mathrm{d}u$.
The reciprocal square becomes $u^{-2}$, giving $\dfrac{5}{3}\displaystyle\int u^{-2}\,\mathrm{d}u$.`,
            tex`由 $u=2+x^3$，得 $\mathrm{d}u=3x^2\,\mathrm{d}x$，所以 $x^2\,\mathrm{d}x=\dfrac{1}{3}\,\mathrm{d}u$。
分母的平方对应 $u^{-2}$，于是得 $\dfrac{5}{3}\displaystyle\int u^{-2}\,\mathrm{d}u$。`,
          ],
          retry: [
            tex`Differentiate $u$ first, then express the whole factor $x^2\,\mathrm{d}x$ in terms of $\mathrm{d}u$.`,
            tex`先对 $u$ 求微分，再把整个因子 $x^2\,\mathrm{d}x$ 用 $\mathrm{d}u$ 表示。`,
          ],
          optionRetry: [
            [tex`The derivative of $x^3$ contributes a factor of $3$. Use it to replace $x^2\,\mathrm{d}x$.`,
              tex`$x^3$ 求导时带来系数 $3$。换掉 $x^2\,\mathrm{d}x$ 时要考虑这个系数。`],
            null,
            [tex`Solve $\mathrm{d}u=3x^2\,\mathrm{d}x$ for $x^2\,\mathrm{d}x$ by dividing by $3$.`,
              tex`把 $\mathrm{d}u=3x^2\,\mathrm{d}x$ 两边同除以 $3$，得到 $x^2\,\mathrm{d}x$ 的表达式。`],
            [tex`The factor $(2+x^3)^2$ is in the denominator. Keep the reciprocal after setting $u=2+x^3$.`,
              tex`$(2+x^3)^2$ 在分母。取 $u=2+x^3$ 后，要保留倒数。`],
          ],
        },
        {
          id: 'p3-foundation-8-substitution-decreasing-limits',
          number: 6,
          skill: ['Handle limits when a substitution decreases', '处理递减换元后的积分上下限'],
          context: tex`Use $u=\cos x$ in $\displaystyle\int_{\frac{\pi}{6}}^{\frac{\pi}{3}}\cos^2x\sin x\,\mathrm{d}x$.`,
          prompt: tex`Which integral in $u$ has the same value?`,
          answer: {
            type: 'choice',
            options: [
              tex`$\displaystyle\int_{\frac{\sqrt{3}}{2}}^{\frac{1}{2}}u^2\,\mathrm{d}u$`,
              tex`$\displaystyle\int_{\frac{\pi}{6}}^{\frac{\pi}{3}}u^2\,\mathrm{d}u$`,
              tex`$\displaystyle\int_{\frac{1}{2}}^{\frac{\sqrt{3}}{2}}u^2\,\mathrm{d}u$`,
              tex`$\displaystyle\int_{\frac{1}{2}}^{\frac{\sqrt{3}}{2}}u\,\mathrm{d}u$`,
            ],
            correct: 2,
          },
          marks: 1,
          seconds: 55,
          solution: [
            tex`With $u=\cos x$, $\sin x\,\mathrm{d}x=-\mathrm{d}u$ and $\cos^2x=u^2$.
The limits $\dfrac{\pi}{6}$ and $\dfrac{\pi}{3}$ give $u=\dfrac{\sqrt{3}}{2}$ and $u=\dfrac{1}{2}$, respectively.
The minus sign can be absorbed by swapping the limits. The integral is $\displaystyle\int_{\frac{1}{2}}^{\frac{\sqrt{3}}{2}}u^2\,\mathrm{d}u$.`,
            tex`取 $u=\cos x$，得到 $\sin x\,\mathrm{d}x=-\mathrm{d}u$，且 $\cos^2x=u^2$。
$x$ 的下限和上限依次为 $\dfrac{\pi}{6}$ 和 $\dfrac{\pi}{3}$，对应的 $u$ 值依次为 $\dfrac{\sqrt{3}}{2}$ 和 $\dfrac{1}{2}$。
交换上下限可以吸收微分带来的负号，得到 $\displaystyle\int_{\frac{1}{2}}^{\frac{\sqrt{3}}{2}}u^2\,\mathrm{d}u$。`,
          ],
          retry: [
            tex`Calculate both $u$-limits and keep track of the minus sign in $\mathrm{d}u=-\sin x\,\mathrm{d}x$.`,
            tex`算出两个 $u$ 值作为新上下限，并留意 $\mathrm{d}u=-\sin x\,\mathrm{d}x$ 中的负号。`,
          ],
          optionRetry: [
            [tex`These limits are in the order obtained from the substitution. That order still requires the minus sign from $\sin x\,\mathrm{d}x=-\mathrm{d}u$.`,
              tex`这是按原顺序换出的上下限。保留这个顺序时，还要写出 $\sin x\,\mathrm{d}x=-\mathrm{d}u$ 带来的负号。`],
            [tex`The integrand is in $u$. Convert each limit by evaluating $u=\cos x$ at the original endpoint.`,
              tex`被积函数已用 $u$ 表示。把原上下限分别代入 $u=\cos x$，算出新上下限。`],
            null,
            [tex`The sign and the limits are correct. Square $u$ when replacing $\cos^2x$.`,
              tex`符号和上下限正确。替换 $\cos^2x$ 时，要把 $u$ 平方。`],
          ],
        },
        {
          id: 'p3-foundation-8-substitution-evaluate-rational-integral',
          number: 7,
          skill: ['Evaluate a definite integral after substitution', '换元后求定积分的精确值'],
          prompt: tex`Use $u=1+2x^2$ to find the exact value of $\displaystyle\int_0^2 \dfrac{3x}{(1+2x^2)^2}\,\mathrm{d}x$.`,
          answer: { type: 'exact', expected: '2/3' },
          marks: 3,
          seconds: 75,
          solution: [
            tex`Since $\mathrm{d}u=4x\,\mathrm{d}x$, the factor $3x\,\mathrm{d}x$ is $\dfrac{3}{4}\,\mathrm{d}u$.
At $x=0$, $u=1$. At $x=2$, $u=9$.
Integrating the transformed expression gives $\dfrac{3}{4}\displaystyle\int_1^9 u^{-2}\,\mathrm{d}u=\dfrac{3}{4}\left[-\dfrac{1}{u}\right]_1^9$.
Subtract the lower endpoint value to obtain $\dfrac{3}{4}\left(-\dfrac{1}{9}+1\right)=\dfrac{2}{3}$.`,
            tex`因为 $\mathrm{d}u=4x\,\mathrm{d}x$，所以 $3x\,\mathrm{d}x=\dfrac{3}{4}\,\mathrm{d}u$。
当 $x=0$ 时，$u=1$。当 $x=2$ 时，$u=9$。
对换元后的式子积分，得 $\dfrac{3}{4}\displaystyle\int_1^9 u^{-2}\,\mathrm{d}u=\dfrac{3}{4}\left[-\dfrac{1}{u}\right]_1^9$。
用上限处的值减去下限处的值，得 $\dfrac{3}{4}\left(-\dfrac{1}{9}+1\right)=\dfrac{2}{3}$。`,
          ],
          retry: [
            tex`Convert the differential and both limits before integrating. The antiderivative of $u^{-2}$ is $-u^{-1}$.`,
            tex`先将微分和上下限都换成 $u$ 再积分。$u^{-2}$ 的原函数是 $-u^{-1}$。`,
          ],
        },
      ],
    },
    // P3 Knowledge Notes, PDF pages 47–48, section 8.6.
    {
      id: 'integration-by-parts',
      title: ['Integration by parts', '分部积分'],
      questions: [
        {
          id: 'p3-foundation-8-parts-choose-u',
          number: 1,
          skill: ['Choose the factor to differentiate', '选择分部积分中要求导的因子'],
          context: tex`Consider $\int (3x-2)\sin(4x)\,\mathrm{d}x$.`,
          prompt: tex`Which choice of $u$ and $\mathrm{d}v$ reproduces the original integrand and lowers the polynomial degree in the remaining integral?`,
          answer: {
            type: 'choice',
            options: [
              tex`$u=\sin(4x),\quad \mathrm{d}v=(3x-2)\,\mathrm{d}x$`,
              tex`$u=3x-2,\quad \mathrm{d}v=\cos(4x)\,\mathrm{d}x$`,
              tex`$u=3x-2,\quad \mathrm{d}v=\sin(4x)\,\mathrm{d}x$`,
              tex`$u=3x-2,\quad \mathrm{d}v=4\sin(4x)\,\mathrm{d}x$`,
            ],
            correct: 2,
          },
          marks: 1,
          seconds: 35,
          solution: [
            tex`Choose $u=3x-2$ so that $\mathrm{d}u=3\,\mathrm{d}x$.
Take $\mathrm{d}v=\sin(4x)\,\mathrm{d}x$, so $v=-\dfrac{\cos(4x)}{4}$.
The remaining integral $\int v\,\mathrm{d}u$ now has a constant in place of the linear factor.`,
            tex`取 $u=3x-2$，则 $\mathrm{d}u=3\,\mathrm{d}x$。
取 $\mathrm{d}v=\sin(4x)\,\mathrm{d}x$，则 $v=-\dfrac{\cos(4x)}{4}$。
剩余积分 $\int v\,\mathrm{d}u$ 中的一次因子已变成常数。`,
          ],
          retry: [
            tex`Differentiate the proposed $u$. Then check that $u\,\mathrm{d}v$ reproduces the original expression.`,
            tex`先对所选的 $u$ 求导，再检查 $u\,\mathrm{d}v$ 是否等于原来的被积式（含微分）。`,
          ],
          optionRetry: [
            [tex`Here the linear factor is being integrated. What happens to its degree after integration?`,
              tex`这种选法要对一次因子积分。积分后它的次数会怎样变化？`],
            [tex`Multiply the two proposed factors. Check which trigonometric function appears in the question.`,
              tex`把所选的两个因子相乘，核对题目中出现的是哪个三角函数。`],
            null,
            [tex`Compare $u\,\mathrm{d}v$ with the original expression. Is the extra factor of $4$ present there?`,
              tex`把 $u\,\mathrm{d}v$ 与原来的被积式比较。题目里有额外的因数 $4$ 吗？`],
          ],
        },
        {
          id: 'p3-foundation-8-parts-remainder',
          number: 2,
          skill: ['Write the remaining integral after applying parts', '正确写出分部积分后的剩余积分'],
          context: tex`Let $I=\int (2x+1)e^{3x}\,\mathrm{d}x$. Use $u=2x+1$ and $v=\dfrac{e^{3x}}{3}$.`,
          prompt: tex`Which line gives $I$ after applying integration by parts once?`,
          answer: {
            type: 'choice',
            options: [
              tex`$\frac{(2x+1)e^{3x}}{3}+\frac{2}{3}\int e^{3x}\,\mathrm{d}x$`,
              tex`$\frac{(2x+1)e^{3x}}{3}-\frac{2}{3}\int e^{3x}\,\mathrm{d}x$`,
              tex`$\frac{(2x+1)e^{3x}}{3}-\frac{1}{3}\int e^{3x}\,\mathrm{d}x$`,
              tex`$\frac{(2x+1)e^{3x}}{3}-2\int e^{3x}\,\mathrm{d}x$`,
            ],
            correct: 1,
          },
          marks: 1,
          seconds: 45,
          solution: [
            tex`Differentiate $u$ to get $\mathrm{d}u=2\,\mathrm{d}x$.
The formula $I=uv-\int v\,\mathrm{d}u$ subtracts the remaining integral. Its coefficient is $2\cdot\dfrac{1}{3}=\dfrac{2}{3}$.
$I=\dfrac{(2x+1)e^{3x}}{3}-\dfrac{2}{3}\int e^{3x}\,\mathrm{d}x$.`,
            tex`对 $u$ 求导，得到 $\mathrm{d}u=2\,\mathrm{d}x$。
由 $I=uv-\int v\,\mathrm{d}u$，剩余积分要相减。它的系数是 $2\cdot\dfrac{1}{3}=\dfrac{2}{3}$。
$I=\dfrac{(2x+1)e^{3x}}{3}-\dfrac{2}{3}\int e^{3x}\,\mathrm{d}x$。`,
          ],
          retry: [
            tex`Work out $v\,\mathrm{d}u$ first. Then check the sign in front of its integral.`,
            tex`先求 $v\,\mathrm{d}u$，再检查它的积分前面的符号。`,
          ],
          optionRetry: [
            [tex`The coefficient of the remaining integral is correct. Check whether that integral is added to or subtracted from $uv$.`,
              tex`剩余积分的系数正确。检查它与 $uv$ 之间用加号还是减号。`],
            null,
            [tex`Differentiate $2x+1$ and include that factor in $v\,\mathrm{d}u$.`,
              tex`对 $2x+1$ 求导，并把得到的因数计入 $v\,\mathrm{d}u$。`],
            [tex`Use the full expression $v=\dfrac{e^{3x}}{3}$ in both terms of the formula.`,
              tex`公式的两项都要代入完整的 $v=\dfrac{e^{3x}}{3}$。`],
          ],
        },
        {
          id: 'p3-foundation-8-parts-definite-sine',
          number: 3,
          followUpId: 'p3-foundation-8-parts-definite-cosine',
          skill: ['Evaluate a definite integral by parts', '用分部积分求定积分的精确值'],
          prompt: tex`Find the exact value of $\displaystyle\int_0^{\frac{\pi}{4}}x\sin(2x)\,\mathrm{d}x$.`,
          answer: { type: 'exact', expected: '1/4' },
          marks: 3,
          seconds: 90,
          solution: [
            tex`Take $u=x$ and $\mathrm{d}v=\sin(2x)\,\mathrm{d}x$.
Then $\mathrm{d}u=\mathrm{d}x$ and $v=-\dfrac{\cos(2x)}{2}$.
Integration by parts gives the antiderivative $-\dfrac{x\cos(2x)}{2}+\dfrac{\sin(2x)}{4}$.
At $x=\dfrac{\pi}{4}$, the cosine term is zero and the sine term is $\dfrac{1}{4}$. At $x=0$, both terms are zero.
The integral equals $\dfrac{1}{4}-0=\dfrac{1}{4}$.`,
            tex`取 $u=x$，$\mathrm{d}v=\sin(2x)\,\mathrm{d}x$。
则 $\mathrm{d}u=\mathrm{d}x$，$v=-\dfrac{\cos(2x)}{2}$。
用分部积分得到原函数 $-\dfrac{x\cos(2x)}{2}+\dfrac{\sin(2x)}{4}$。
当 $x=\dfrac{\pi}{4}$ 时，余弦项为零，正弦项为 $\dfrac{1}{4}$。当 $x=0$ 时两项都为零。
定积分的值为 $\dfrac{1}{4}-0=\dfrac{1}{4}$。`,
          ],
          retry: [
            tex`Differentiate the factor $x$. Remember the inner derivative of $2x$ each time you integrate a trigonometric function. Substitute both bounds into the entire antiderivative.`,
            tex`对因子 $x$ 求导。每一次对三角函数积分时，都要考虑内层 $2x$ 的导数。把上下限分别代入整个原函数。`,
          ],
        },
        {
          id: 'p3-foundation-8-parts-definite-cosine',
          number: 4,
          skill: ['Evaluate a definite integral by parts with a non-zero lower-bound term', '用分部积分求含非零下限项的定积分'],
          prompt: tex`Find the exact value of $\displaystyle\int_0^{\frac{\pi}{4}}x\cos(2x)\,\mathrm{d}x$.`,
          answer: { type: 'exact', expected: '(pi-2)/8' },
          marks: 3,
          seconds: 90,
          solution: [
            tex`Take $u=x$ and $\mathrm{d}v=\cos(2x)\,\mathrm{d}x$. Then $\mathrm{d}u=\mathrm{d}x$ and $v=\dfrac{\sin(2x)}{2}$.
Integration by parts gives $\left[\dfrac{x\sin(2x)}{2}\right]_0^{\frac{\pi}{4}}-\dfrac{1}{2}\int_0^{\frac{\pi}{4}}\sin(2x)\,\mathrm{d}x$.
Equivalently, evaluate $\left[\dfrac{x\sin(2x)}{2}+\dfrac{\cos(2x)}{4}\right]_0^{\frac{\pi}{4}}$.
The bracket gives $\dfrac{\pi}{8}$ at the upper limit and $\dfrac{1}{4}$ at the lower limit. The exact value is $\dfrac{\pi-2}{8}$.`,
            tex`取 $u=x$，$\mathrm{d}v=\cos(2x)\,\mathrm{d}x$。则 $\mathrm{d}u=\mathrm{d}x$，$v=\dfrac{\sin(2x)}{2}$。
分部积分得 $\left[\dfrac{x\sin(2x)}{2}\right]_0^{\frac{\pi}{4}}-\dfrac{1}{2}\int_0^{\frac{\pi}{4}}\sin(2x)\,\mathrm{d}x$。
继续积分，得到 $\left[\dfrac{x\sin(2x)}{2}+\dfrac{\cos(2x)}{4}\right]_0^{\frac{\pi}{4}}$。
括号内的表达式在上限处为 $\dfrac{\pi}{8}$，在下限处为 $\dfrac{1}{4}$。相减得精确值 $\dfrac{\pi-2}{8}$。`,
          ],
          retry: [
            tex`Differentiate $x$ and integrate $\cos(2x)$. When evaluating the antiderivative at $x=0$, check its cosine term separately.`,
            tex`对 $x$ 求导，对 $\cos(2x)$ 积分。把 $x=0$ 代入原函数时，单独检查余弦项的值。`,
          ],
        },
      ],
    },
  ],
}
