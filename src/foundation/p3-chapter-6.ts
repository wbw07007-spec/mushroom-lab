import type { FoundationChapter } from './types.ts'

const tex = String.raw

// P3 Knowledge Notes, PDF pages 31–32.
export const p3Chapter6: FoundationChapter = {
  number: 6,
  title: ['Numerical solution of equations', '方程的数值解'],
  sections: [
    {
      id: 'locating-roots-and-iteration',
      title: ['Locating roots and iteration', '定位根与迭代'],
      questions: [
        {
          id: 'p3-foundation-6-locate-root-by-sign-change',
          number: 1,
          skill: ['Locate a root from a change of sign', '用函数值变号定位根'],
          context: tex`The polynomial $f(x)=x^3+x-5$ has values $f(1.2)=-2.072$, $f(1.5)=-0.125$, $f(1.6)=0.696$ and $f(1.8)=2.632$.`,
          prompt: tex`Which is the narrowest listed interval where a change of sign guarantees a root of $f(x)=0$?`,
          answer: {
            type: 'choice',
            options: [tex`$(1.2,1.5)$`, tex`$(1.6,1.8)$`, tex`$(1.5,1.6)$`, tex`$(1.2,1.6)$`],
            correct: 2,
          },
          marks: 1,
          seconds: 35,
          solution: [
            tex`A polynomial is continuous. Since $f(1.5)<0<f(1.6)$, there is at least one root in $(1.5,1.6)$. Among the brackets with a change of sign, this is the narrower one.`,
            tex`多项式函数连续。因为 $f(1.5)<0<f(1.6)$，所以 $(1.5,1.6)$ 内至少有一个根。这是两个变号区间中较窄的一个。`,
          ],
          retry: [
            tex`Look for two endpoint values with opposite signs, then compare the widths of the resulting intervals.`,
            tex`找出函数值异号的两个端点，再比较所得区间的宽度。`,
          ],
          optionRetry: [
            [tex`Both values $f(1.2)$ and $f(1.5)$ are negative. Look for a change of sign.`,
              tex`$f(1.2)$ 和 $f(1.5)$ 均为负。找函数值变号的区间。`],
            [tex`Both values $f(1.6)$ and $f(1.8)$ are positive. Look for a change of sign.`,
              tex`$f(1.6)$ 和 $f(1.8)$ 均为正。找函数值变号的区间。`],
            null,
            [tex`These values do have opposite signs. Can you keep a change of sign in a narrower interval?`,
              tex`这两个函数值确实异号。能否在更窄的区间上保留变号？`],
          ],
        },
        {
          id: 'p3-foundation-6-choose-rounding-boundaries',
          number: 2,
          skill: ['Choose endpoints to verify decimal-place accuracy', '选出验证小数位精度的端点'],
          context: tex`A continuous function $f$ has exactly one root in $(1.4,1.5)$. An iteration suggests that the root is $1.417$ correct to $3$ decimal places.`,
          prompt: tex`Which two values of $x$ are the rounding boundaries for checking this claim using $f$?`,
          answer: {
            type: 'choice',
            options: [
              tex`$1.416$ and $1.418$`,
              tex`$1.4165$ and $1.4175$`,
              tex`$1.417$ and $1.418$`,
              tex`$1.415$ and $1.425$`,
            ],
            correct: 1,
          },
          marks: 1,
          seconds: 40,
          solution: [
            tex`The gap between consecutive values at $3$ decimal places is $0.001$.
The rounding boundaries are half that gap from $1.417$, giving $1.4165$ and $1.4175$.
If the original function takes opposite signs there, the root lies strictly between these bounds and rounds to $1.417$.`,
            tex`保留三位小数后，相邻数之间的间距是 $0.001$。
从 $1.417$ 向两侧各移动半个间距，得到舍入边界 $1.4165$ 与 $1.4175$。
若原函数在两点的值异号，根便严格位于这两个端点之间，保留三位小数为 $1.417$。`,
          ],
          retry: [
            tex`Use half the value of one unit in the third decimal place on each side of $1.417$.`,
            tex`从 $1.417$ 向两侧各移动第三位小数上一个单位的一半。`,
          ],
          optionRetry: [
            [tex`You moved one full unit in the third decimal place. Find the midpoint on each side instead.`,
              tex`你移动的是第三位小数上的一个完整单位。请取两侧各自的中点。`],
            null,
            [tex`The proposed rounded value sits between its two rounding boundaries. Find a boundary on each side.`,
              tex`预期的舍入值位于两个舍入边界之间。应在它的两侧各找一个边界。`],
            [tex`The two boundaries must be closer together for $3$ decimal places. What is the gap between $1.416$ and $1.417$?`,
              tex`验证三位小数时，两个边界应相距更近。$1.416$ 与 $1.417$ 相差多少？`],
          ],
        },
        {
          id: 'p3-foundation-6-iterate-with-guard-digits',
          number: 3,
          skill: ['Calculate an iterate without rounding intermediate values', '保留中间值精度求指定迭代值'],
          context: tex`Use $x_{n+1}=\sqrt{4+x_n}$ with $x_0=1.7$.`,
          prompt: tex`Find $x_4$ correct to $4$ decimal places.`,
          answer: { type: 'number', expected: 2.5602 },
          marks: 2,
          seconds: 55,
          solution: [
            tex`Starting at $x_0$, use each full calculator value as the next input.
$x_1\approx 2.387467277$ and $x_2\approx 2.527343917$.
$x_3\approx 2.554866712$ and $x_4\approx 2.560247393$.
Round the final iterate to obtain $x_4\approx 2.5602$ to $4$ decimal places.`,
            tex`从 $x_0$ 开始，将计算器保留的完整结果作为下一次输入。
$x_1\approx 2.387467277$，$x_2\approx 2.527343917$。
$x_3\approx 2.554866712$，$x_4\approx 2.560247393$。
只对最后一次结果舍入，得 $x_4\approx 2.5602$，保留四位小数。`,
          ],
          retry: [
            tex`Make four substitutions, starting at $x_0$. Use the full calculator value at each step, and round only at $x_4$.`,
            tex`从 $x_0$ 起代入四次。每一步带入计算器中的完整结果，只在求出 $x_4$ 后舍入。`,
          ],
        },
      ],
    },
  ],
}
