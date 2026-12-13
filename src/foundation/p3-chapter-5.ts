import type { FoundationChapter } from './types.ts'

const tex = String.raw

// P3 Knowledge Notes, §§5.1–5.2, PDF pages 27–28.
export const p3Chapter5: FoundationChapter = {
  number: 5,
  title: ['Integration essentials', '积分基础'],
  sections: [
    {
      id: 'exponential-integrals',
      title: ['Exponential integrals', '指数函数的积分'],
      questions: [
        {
          id: 'p3-foundation-5-exponential-integral-inner-coefficient',
          number: 1,
          skill: ['Use the reciprocal of the inner coefficient', '用内层系数的倒数求指数函数的积分'],
          prompt: tex`Which expression is equal to $\displaystyle\int 5e^{1-4x}\,\mathrm{d}x$?`,
          answer: {
            type: 'choice',
            options: [
              tex`$\dfrac{5}{4}e^{1-4x}+C$`,
              tex`$-20e^{1-4x}+C$`,
              tex`$-\dfrac{5}{4}e^{1-4x}+C$`,
              tex`$5e^{1-4x}+C$`,
            ],
            correct: 2,
          },
          marks: 1,
          seconds: 40,
          solution: [
            tex`Differentiating $e^{1-4x}$ introduces a factor of $-4$.
Divide the coefficient $5$ by $-4$ to obtain $-\dfrac{5}{4}e^{1-4x}+C$.`,
            tex`对 $e^{1-4x}$ 求导会产生因数 $-4$。
将系数 $5$ 除以 $-4$，得 $-\dfrac{5}{4}e^{1-4x}+C$。`,
          ],
          retry: [
            tex`Differentiate your proposed antiderivative. The coefficient after differentiation should be $5$.`,
            tex`对你选出的原函数求导。求导后的系数应为 $5$。`,
          ],
          optionRetry: [
            [tex`The inner derivative is negative. Check the sign needed so that the final coefficient after differentiation is positive.`,
              tex`内层导数为负。要得到正的被积函数系数，原函数的系数应取什么符号？`],
            [tex`Differentiation multiplies by $-4$. Integration requires the inverse operation.`,
              tex`求导时要乘以 $-4$。积分时用这个运算的逆运算。`],
            null,
            [tex`Differentiating $e^{1-4x}$ changes the coefficient. Account for the inner derivative of $1-4x$.`,
              tex`对 $e^{1-4x}$ 求导时系数会改变。把 $1-4x$ 的导数考虑进去。`],
          ],
        },
        {
          id: 'p3-foundation-5-exponential-integral-bound-order',
          number: 2,
          skill: ['Substitute the bounds in the correct order', '按正确顺序代入积分上下限'],
          context: tex`An antiderivative of $3e^{-2x}$ is $F(x)=-\dfrac{3}{2}e^{-2x}$. Let $b=\dfrac{\ln 2}{2}$.`,
          prompt: tex`Which expression gives $\displaystyle\int_0^b 3e^{-2x}\,\mathrm{d}x$?`,
          answer: {
            type: 'choice',
            options: [
              tex`$F(0)-F(b)$`,
              tex`$F(b)$`,
              tex`$F(b)+F(0)$`,
              tex`$F(b)-F(0)$`,
            ],
            correct: 3,
          },
          marks: 1,
          seconds: 40,
          solution: [
            tex`Evaluate the antiderivative at the upper limit and subtract its value at the lower limit to obtain $F(b)-F(0)$.
Here $F(b)=-\dfrac{3}{4}$ and $F(0)=-\dfrac{3}{2}$. The difference is $\dfrac{3}{4}$.`,
            tex`先把上限代入原函数，再减去下限对应的原函数值，得 $F(b)-F(0)$。
本题 $F(b)=-\dfrac{3}{4}$，$F(0)=-\dfrac{3}{2}$，两者相减得 $\dfrac{3}{4}$。`,
          ],
          retry: [
            tex`Apply the upper limit minus lower limit rule to the values of $F$.`,
            tex`用 $F$ 在上限处的值减去它在下限处的值。`,
          ],
          optionRetry: [
            [tex`The limits are reversed in this expression. Write the value at the upper limit first.`,
              tex`这个式子把上下限的顺序颠倒了。应先写上限对应的值。`],
            [tex`The lower limit is zero, but $F(0)$ is nonzero. Include its contribution.`,
              tex`下限是零，但 $F(0)$ 不为零，仍需代入计算。`],
            [tex`Subtract the lower value of $F$, including its negative sign.`,
              tex`需要减去原函数在下限处的值，并保留这个值本身的负号。`],
            null,
          ],
        },
        {
          id: 'p3-foundation-5-evaluate-exponential-definite-integral',
          number: 3,
          skill: ['Evaluate a definite integral of an exponential', '求指数函数定积分的精确值'],
          prompt: tex`Find the exact value of $\displaystyle\int_{\frac{\ln 2}{2}}^{\ln 2} 5e^{-2x}\,\mathrm{d}x$.`,
          answer: { type: 'exact', expected: '5/8' },
          marks: 3,
          seconds: 85,
          solution: [
            tex`An antiderivative is $F(x)=-\dfrac{5}{2}e^{-2x}$.
At the upper limit, $e^{-2\ln 2}=\dfrac{1}{4}$, so $F(\ln 2)=-\dfrac{5}{8}$.
At the lower limit, $e^{-\ln 2}=\dfrac{1}{2}$, so $F\left(\dfrac{\ln 2}{2}\right)=-\dfrac{5}{4}$.
Subtract the lower value to get $-\dfrac{5}{8}-\left(-\dfrac{5}{4}\right)=\dfrac{5}{8}$.`,
            tex`一个原函数为 $F(x)=-\dfrac{5}{2}e^{-2x}$。
代入上限时，$e^{-2\ln 2}=\dfrac{1}{4}$，所以 $F(\ln 2)=-\dfrac{5}{8}$。
代入下限时，$e^{-\ln 2}=\dfrac{1}{2}$，所以 $F\left(\dfrac{\ln 2}{2}\right)=-\dfrac{5}{4}$。
上限处的值减去下限处的值，得 $-\dfrac{5}{8}-\left(-\dfrac{5}{4}\right)=\dfrac{5}{8}$。`,
          ],
          retry: [
            tex`Divide by the inner coefficient before substituting both bounds. Use $e^{\ln 2}=2$ to evaluate the exponentials exactly.`,
            tex`先除以内层系数，再分别代入上下限。用 $e^{\ln 2}=2$ 求出指数项的精确值。`,
          ],
        },
      ],
    },
    {
      id: 'reciprocal-linear-integrals',
      title: ['Reciprocal linear integrals', '一次式倒数的积分'],
      questions: [
        {
          id: 'p3-foundation-5-logarithm-inner-coefficient',
          number: 4,
          skill: ['Match the coefficient of a logarithmic antiderivative', '确定对数原函数的系数'],
          context: tex`Let $F(x)=k\ln|2-5x|$ for $x\ne\dfrac{2}{5}$.`,
          prompt: tex`What value of $k$ makes $F'(x)=\dfrac{12}{2-5x}$?`,
          answer: {
            type: 'choice',
            options: [tex`$-60$`, tex`$\dfrac{12}{5}$`, tex`$-\dfrac{12}{5}$`, tex`$12$`],
            correct: 2,
          },
          marks: 1,
          seconds: 45,
          solution: [
            tex`By the chain rule, $F'(x)=\dfrac{-5k}{2-5x}$.
Match the numerators to get $-5k=12$.
Divide by $-5$ to obtain $k=-\dfrac{12}{5}$.`,
            tex`由链式法则，$F'(x)=\dfrac{-5k}{2-5x}$。
比较分子，得 $-5k=12$。
两边除以 $-5$，得到 $k=-\dfrac{12}{5}$。`,
          ],
          retry: [
            tex`Differentiate $\ln|2-5x|$ and identify the factor multiplying $k$ in the numerator.`,
            tex`对 $\ln|2-5x|$ 求导，找出分子中与 $k$ 相乘的因数。`,
          ],
          optionRetry: [
            [tex`Differentiation already multiplies $k$ by $-5$. How do you undo that multiplication to find $k$?`,
              tex`求导时已经把 $k$ 乘以 $-5$。求 $k$ 时，怎样逆转这一步？`],
            [tex`The derivative of $2-5x$ is negative. Check the sign of $k$ needed to give the positive numerator $12$.`,
              tex`$2-5x$ 的导数为负。检查要得到正分子 $12$ 时，$k$ 应取什么符号。`],
            null,
            [tex`$12$ is the numerator after differentiation. Include the inner derivative when finding $k$.`,
              tex`$12$ 是求导后得到的分子。求 $k$ 时，要考虑内层的导数。`],
          ],
        },
        {
          id: 'p3-foundation-5-reciprocal-integral-valid-interval',
          number: 5,
          skill: ['Check that a reciprocal integrand is defined throughout the interval', '检查倒数型被积函数在整个积分区间上是否有定义'],
          context: tex`An antiderivative of $\dfrac{2}{5x-7}$ is $F(x)=\dfrac{2}{5}\ln|5x-7|$ wherever $5x-7\ne 0$.`,
          prompt: tex`Over which interval can the definite integral be found by substituting both limits directly into $F$?`,
          answer: {
            type: 'choice',
            options: [
              tex`$\left[\dfrac{7}{5},2\right]$`,
              tex`$[0,1]$`,
              tex`$[1,2]$`,
              tex`$\left[0,\dfrac{7}{5}\right]$`,
            ],
            correct: 1,
          },
          marks: 1,
          seconds: 45,
          solution: [
            tex`The only zero of $5x-7$ is $x=\dfrac{7}{5}$. This value must be absent from the entire interval, including the limits.
On $[0,1]$, $5x-7$ remains negative and $|5x-7|$ is positive. Both limits can be substituted directly.`,
            tex`$5x-7$ 只在 $x=\dfrac{7}{5}$ 时为零。整个区间（包括端点）都须避开这个值。
在 $[0,1]$ 上，$5x-7$ 始终为负，$|5x-7|$ 为正，可以直接代入两个端点。`,
          ],
          retry: [
            tex`Find where $5x-7=0$ and check whether that value lies inside the interval or at an endpoint.`,
            tex`先找出使 $5x-7=0$ 的值，再检查它是否出现在区间内部或端点。`,
          ],
          optionRetry: [
            [tex`The lower limit makes $5x-7$ zero. You cannot evaluate $F$ there.`,
              tex`下限使 $5x-7$ 为零，无法在那里计算 $F$ 的值。`],
            null,
            [tex`Both endpoints give finite values of $F$, but the denominator vanishes between them. Check the full interval.`,
              tex`两个端点处的 $F$ 都有值，但分母在它们之间为零。还要检查区间内部。`],
            [tex`The upper limit makes $5x-7$ zero. You cannot evaluate $F$ there.`,
              tex`上限使 $5x-7$ 为零，无法在那里计算 $F$ 的值。`],
          ],
        },
        {
          id: 'p3-foundation-5-evaluate-reciprocal-linear-integral',
          number: 6,
          skill: ['Evaluate a reciprocal linear integral exactly', '求一次式倒数定积分的精确值'],
          context: tex`The value of $\displaystyle\int_0^1\dfrac{9}{4x-8}\,\mathrm{d}x$ is $k\ln 2$.`,
          prompt: tex`Find the exact value of $k$.`,
          answer: { type: 'exact', expected: '-9/4' },
          marks: 3,
          seconds: 90,
          solution: [
            tex`An antiderivative is $F(x)=\dfrac{9}{4}\ln|4x-8|$. The denominator stays negative throughout $[0,1]$.
The upper value is $F(1)=\dfrac{9}{4}\ln 4$ and the lower value is $F(0)=\dfrac{9}{4}\ln 8$.
Subtract to obtain $\dfrac{9}{4}(\ln 4-\ln 8)=\dfrac{9}{4}\ln\left(\dfrac{1}{2}\right)=-\dfrac{9}{4}\ln 2$.
Thus $k=-\dfrac{9}{4}$.`,
            tex`一个原函数是 $F(x)=\dfrac{9}{4}\ln|4x-8|$。整个 $[0,1]$ 区间上的分母都为负。
上限处 $F(1)=\dfrac{9}{4}\ln 4$，下限处 $F(0)=\dfrac{9}{4}\ln 8$。
用上限值减去下限值，得 $\dfrac{9}{4}(\ln 4-\ln 8)=\dfrac{9}{4}\ln\left(\dfrac{1}{2}\right)=-\dfrac{9}{4}\ln 2$。
所以 $k=-\dfrac{9}{4}$。`,
          ],
          retry: [
            tex`Use the absolute value inside the logarithm and subtract the lower value from the upper value. The integrand is negative throughout, so what sign should $k$ have?`,
            tex`对数真数先取绝对值，再用上限值减去下限值。被积函数始终为负，$k$ 应取什么符号？`,
          ],
        },
      ],
    },
  ],
}
